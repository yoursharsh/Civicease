import { assemblePdfBytes, type PdfBundleInputItem } from './pdfAssembler';
import type { WatermarkOptions } from './presets';
import { generateRtiPdfBytes, type RtiPdfPayload } from '../rescue/rtiPdfGenerator';

export type PdfWorkerRequest =
  | {
      type: 'ASSEMBLE_BUNDLE';
      id: number;
      items: PdfBundleInputItem[];
      watermark: WatermarkOptions;
    }
  | {
      type: 'GENERATE_RTI_PDF';
      id: number;
      payload: RtiPdfPayload;
    };

export interface PdfWorkerResponse {
  id: number;
  ok: boolean;
  pdfBytes?: Uint8Array;
  error?: string;
}

interface PdfWorkerScope {
  onmessage: ((event: MessageEvent<PdfWorkerRequest>) => void | Promise<void>) | null;
  postMessage: (message: PdfWorkerResponse, transfer?: Transferable[]) => void;
}

const workerScope = self as unknown as PdfWorkerScope;

workerScope.onmessage = async (event: MessageEvent<PdfWorkerRequest>) => {
  const req = event.data;
  try {
    const pdfBytes =
      req.type === 'GENERATE_RTI_PDF'
        ? await generateRtiPdfBytes(req.payload)
        : await assemblePdfBytes(req.items, req.watermark);

    const response: PdfWorkerResponse = { id: req.id, ok: true, pdfBytes };
    workerScope.postMessage(response, [pdfBytes.buffer]);
  } catch (err) {
    const response: PdfWorkerResponse = {
      id: req.id,
      ok: false,
      error: err instanceof Error ? err.message : 'PDF generation failed',
    };
    workerScope.postMessage(response);
  }
};
