import type { PdfBundleInputItem } from './pdfAssembler';
import type { PdfWorkerRequest, PdfWorkerResponse } from './pdfWorker';
import type { WatermarkOptions } from './presets';
import type { RtiPdfPayload } from '../rescue/rtiPdfGenerator';

export interface PdfWorkerHandle {
  assemble: (
    items: readonly PdfBundleInputItem[],
    watermark: WatermarkOptions,
  ) => Promise<Uint8Array>;
  generateRtiPdf: (payload: RtiPdfPayload) => Promise<Uint8Array>;
  terminate: () => void;
}

export function createPdfWorkerHandle(): PdfWorkerHandle {
  let worker: Worker | null = null;
  let seq = 0;

  const getOrCreateWorker = (): Worker | null => {
    if (typeof Worker === 'undefined') return null;
    if (!worker) {
      worker = new Worker(new URL('./pdfWorker.ts', import.meta.url), { type: 'module' });
    }
    return worker;
  };

  const sendRequest = (
    buildRequest: (id: number) => { req: PdfWorkerRequest; transferables?: Transferable[] },
  ): Promise<Uint8Array> => {
    const instance = getOrCreateWorker();
    if (!instance) {
      return Promise.reject(
        new Error('Web Workers are required for offline PDF generation in this browser.'),
      );
    }

    const id = ++seq;
    const { req, transferables } = buildRequest(id);

    return new Promise<Uint8Array>((resolve, reject) => {
      const onMessage = (ev: MessageEvent<PdfWorkerResponse>) => {
        if (ev.data.id !== id) return;
        cleanup();
        if (ev.data.ok && ev.data.pdfBytes) {
          resolve(ev.data.pdfBytes);
        } else {
          reject(new Error(ev.data.error || 'Worker failed to build PDF'));
        }
      };

      const onError = (ev: ErrorEvent) => {
        cleanup();
        reject(new Error(ev.message || 'Web Worker crashed during PDF processing'));
      };

      const cleanup = () => {
        instance.removeEventListener('message', onMessage);
        instance.removeEventListener('error', onError);
      };

      instance.addEventListener('message', onMessage);
      instance.addEventListener('error', onError);

      if (transferables && transferables.length > 0) {
        instance.postMessage(req, transferables);
      } else {
        instance.postMessage(req);
      }
    });
  };

  return {
    assemble: (items, watermark) =>
      sendRequest((id) => {
        const clonedItems: PdfBundleInputItem[] = items.map((item) => ({
          kind: item.kind,
          bytes: item.bytes.slice(),
        }));
        return {
          req: { type: 'ASSEMBLE_BUNDLE', id, items: clonedItems, watermark },
          transferables: clonedItems.map((i) => i.bytes.buffer),
        };
      }),

    generateRtiPdf: (payload) =>
      sendRequest((id) => ({
        req: { type: 'GENERATE_RTI_PDF', id, payload },
      })),

    terminate: () => {
      if (worker) {
        worker.terminate();
        worker = null;
      }
    },
  };
}
