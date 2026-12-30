import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import '../i18n';
import { switchLanguage } from '../i18n';
import type { CompressedImageResult } from '../lib/docPrep/imageProcessor';
import { PrepStudio } from '../pages/PrepStudio';

type Deferred<T> = {
  promise: Promise<T>;
  resolve: (value: T) => void;
  reject: (err: Error) => void;
};

function createDeferred<T>(): Deferred<T> {
  let resolve!: (value: T) => void;
  let reject!: (err: Error) => void;
  const promise = new Promise<T>((res, rej) => {
    resolve = res;
    reject = rej;
  });
  return { promise, resolve, reject };
}

const pendingAssembleJobs: Array<Deferred<Uint8Array>> = [];
const pendingImageJobs: Array<Deferred<CompressedImageResult>> = [];
const terminateSpy = vi.fn();

vi.mock('../lib/docPrep/workerClient', () => ({
  createPdfWorkerHandle: () => ({
    assemble: vi.fn(() => {
      const d = createDeferred<Uint8Array>();
      pendingAssembleJobs.push(d);
      return d.promise;
    }),
    generateRtiPdf: vi.fn(),
    terminate: terminateSpy,
  }),
}));

vi.mock('../lib/docPrep/imageProcessor', () => ({
  compressAndWatermarkImage: vi.fn(() => {
    const d = createDeferred<CompressedImageResult>();
    pendingImageJobs.push(d);
    return d.promise;
  }),
}));

function makePdfFile(name = 'income.pdf'): File {
  const bytes = new Uint8Array([0x25, 0x50, 0x44, 0x46, 0x2d, 0x31, 0x2e, 0x37]);
  const file = new File([bytes], name, { type: 'application/pdf' });
  Object.defineProperty(file, 'arrayBuffer', {
    value: () => Promise.resolve(bytes.buffer.slice(0)),
  });
  return file;
}

function makeCompressedImage(sizeBytes: number): CompressedImageResult {
  const bytes = new Uint8Array(sizeBytes).fill(0xff);
  return {
    blob: new Blob([bytes], { type: 'image/jpeg' }),
    bytes,
    width: 800,
    height: 600,
    qualityUsed: 0.72,
  };
}

describe('PrepStudio UX — Single Compressed JPG Toggle, Queue Order & Stale-Result Race Protection', () => {
  let blobCounter = 0;

  afterEach(() => {
    cleanup();
  });

  beforeEach(async () => {
    pendingAssembleJobs.length = 0;
    pendingImageJobs.length = 0;
    terminateSpy.mockClear();
    blobCounter = 0;
    await switchLanguage('en');
    URL.createObjectURL = vi.fn(() => `blob:mock-${++blobCounter}`);
    URL.revokeObjectURL = vi.fn();
  });

  it('enables Single Compressed JPG for a single PNG or JPG and disables with helper note for 0, multi-file, or PDF queues', () => {
    render(
      <MemoryRouter initialEntries={['/prep-studio']}>
        <PrepStudio />
      </MemoryRouter>,
    );

    const fileInput = screen.getByLabelText(/Choose files/i) as HTMLInputElement;
    const singleJpgBtn = screen.getByRole('button', { name: /Single Compressed JPG/i });

    // 0 files -> disabled with inline helper note
    expect(singleJpgBtn).toBeDisabled();
    expect(screen.getByText(/Single JPG is available when 1 image is queued/i)).toBeInTheDocument();

    // Upload 1 PNG -> Single Compressed JPG MUST be enabled & clickable (even on MeeSeva default preset)
    const pngFile = new File(['mock-png'], 'aadhaar.png', { type: 'image/png' });
    fireEvent.change(fileInput, { target: { files: [pngFile] } });

    expect(singleJpgBtn).toBeEnabled();
    expect(screen.queryByText(/Single JPG is available when 1 image is queued/i)).not.toBeInTheDocument();
    fireEvent.click(singleJpgBtn);
    expect(singleJpgBtn).toHaveAttribute('aria-pressed', 'true');

    // Add a second JPG -> Single Compressed JPG disables cleanly and falls back to Merged PDF
    const jpgFile = new File(['mock-jpg'], 'ssc-memo.jpg', { type: 'image/jpeg' });
    fireEvent.change(fileInput, { target: { files: [jpgFile] } });

    expect(singleJpgBtn).toBeDisabled();
    expect(screen.getByText(/Single JPG is available when 1 image is queued/i)).toBeInTheDocument();

    // Clear all, upload 1 PDF -> Single Compressed JPG stays disabled
    fireEvent.click(screen.getByRole('button', { name: /Clear all/i }));
    const pdfFile = makePdfFile('income.pdf');
    fireEvent.change(fileInput, { target: { files: [pdfFile] } });

    expect(singleJpgBtn).toBeDisabled();
    expect(screen.getByText(/Single JPG is available when 1 image is queued/i)).toBeInTheDocument();
  });

  it('FE-02 Test 1: discards stale PDF output and re-enables processing when watermark text changes mid-flight', async () => {
    render(
      <MemoryRouter initialEntries={['/prep-studio']}>
        <PrepStudio />
      </MemoryRouter>,
    );

    const fileInput = screen.getByLabelText(/Choose files/i);
    fireEvent.change(fileInput, { target: { files: [makePdfFile('doc1.pdf')] } });

    fireEvent.click(screen.getByRole('button', { name: /Compress & Bundle Locally/i }));
    await waitFor(() => expect(pendingAssembleJobs).toHaveLength(1));
    expect(screen.getByRole('button', { name: /Processing in browser/i })).toBeDisabled();

    // Edit watermark text while worker job #1 is still pending
    fireEvent.change(screen.getByLabelText(/Diagonal watermark text/i), {
      target: { value: 'FOR TELANGANA MEESEVA ONLY - 2026' },
    });

    // Process CTA unlocks immediately without waiting for stale job
    const cta = screen.getByRole('button', { name: /Compress & Bundle Locally/i });
    expect(cta).toBeEnabled();

    // Resolve stale job #1 -> must NOT publish download link or create output blob URL
    await act(async () => {
      pendingAssembleJobs[0].resolve(new Uint8Array([0x25, 0x50, 0x44, 0x46, 0x2d]));
      await Promise.resolve();
    });

    expect(screen.queryByRole('link', { name: /Download Portal-Ready File/i })).not.toBeInTheDocument();
    expect(URL.createObjectURL).not.toHaveBeenCalled();
    expect(screen.getByRole('button', { name: /Compress & Bundle Locally/i })).toBeEnabled();
  });

  it('FE-02 Test 2: keeps newer operation B output when B finishes before older operation A', async () => {
    render(
      <MemoryRouter initialEntries={['/prep-studio']}>
        <PrepStudio />
      </MemoryRouter>,
    );

    fireEvent.change(screen.getByLabelText(/Choose files/i), {
      target: { files: [makePdfFile('cert.pdf')] },
    });

    // Start operation A
    fireEvent.click(screen.getByRole('button', { name: /Compress & Bundle Locally/i }));
    await waitFor(() => expect(pendingAssembleJobs).toHaveLength(1));

    // Change portal preset -> invalidates A, unlocks button
    fireEvent.click(screen.getByRole('button', { name: /Passport Seva/i }));

    // Start operation B
    fireEvent.click(screen.getByRole('button', { name: /Compress & Bundle Locally/i }));
    await waitFor(() => expect(pendingAssembleJobs).toHaveLength(2));

    // Resolve B FIRST with distinctive 2048-byte PDF
    await act(async () => {
      pendingAssembleJobs[1].resolve(new Uint8Array(2048).fill(0x42));
      await Promise.resolve();
    });

    const downloadLink = await screen.findByRole('link', { name: /Download Portal-Ready File/i });
    const blobUrlB = downloadLink.getAttribute('href');
    expect(blobUrlB).toBe('blob:mock-1');
    expect(downloadLink.getAttribute('download')).toContain('passport');

    // Resolve stale operation A AFTERWARD with 4096-byte PDF -> MUST NOT overwrite B
    await act(async () => {
      pendingAssembleJobs[0].resolve(new Uint8Array(4096).fill(0x41));
      await Promise.resolve();
    });

    const currentLink = screen.getByRole('link', { name: /Download Portal-Ready File/i });
    expect(currentLink.getAttribute('href')).toBe(blobUrlB);
    expect(currentLink.getAttribute('download')).toContain('passport');
    expect(URL.createObjectURL).toHaveBeenCalledTimes(1);
  });

  it('FE-02 Test 3: discards pending PDF result when queued file is removed mid-flight', async () => {
    render(
      <MemoryRouter initialEntries={['/prep-studio']}>
        <PrepStudio />
      </MemoryRouter>,
    );

    fireEvent.change(screen.getByLabelText(/Choose files/i), {
      target: { files: [makePdfFile('to-remove.pdf')] },
    });

    fireEvent.click(screen.getByRole('button', { name: /Compress & Bundle Locally/i }));
    await waitFor(() => expect(pendingAssembleJobs).toHaveLength(1));

    // Remove the queued file while job is still pending
    fireEvent.click(screen.getByRole('button', { name: /Remove to-remove\.pdf/i }));

    await act(async () => {
      pendingAssembleJobs[0].resolve(new Uint8Array([0x25, 0x50, 0x44, 0x46]));
      await Promise.resolve();
    });

    expect(screen.queryByRole('link', { name: /Download Portal-Ready File/i })).not.toBeInTheDocument();
    expect(URL.createObjectURL).not.toHaveBeenCalled();
  });

  it('FE-02 Test 4: discards stale JPG compression output when watermark opacity changes mid-flight', async () => {
    render(
      <MemoryRouter initialEntries={['/prep-studio']}>
        <PrepStudio />
      </MemoryRouter>,
    );

    const imgFile = new File(['mock-image-bytes'], 'photo.jpg', { type: 'image/jpeg' });
    fireEvent.change(screen.getByLabelText(/Choose files/i), { target: { files: [imgFile] } });
    // Preview blob URL is blob:mock-1
    expect(URL.createObjectURL).toHaveBeenCalledTimes(1);

    fireEvent.click(screen.getByRole('button', { name: /Single Compressed JPG/i }));
    fireEvent.click(screen.getByRole('button', { name: /Compress & Bundle Locally/i }));
    await waitFor(() => expect(pendingImageJobs).toHaveLength(1));

    // Change watermark opacity while JPG compression is running
    fireEvent.change(screen.getByLabelText(/Opacity/i), { target: { value: '0.35' } });
    expect(screen.getByRole('button', { name: /Compress & Bundle Locally/i })).toBeEnabled();

    // Resolve stale JPG job -> must NOT publish download or allocate output blob URL
    await act(async () => {
      pendingImageJobs[0].resolve(makeCompressedImage(5120));
      await Promise.resolve();
    });

    expect(screen.queryByRole('link', { name: /Download Portal-Ready File/i })).not.toBeInTheDocument();
    expect(URL.createObjectURL).toHaveBeenCalledTimes(1); // Only the initial preview URL
  });

  it('FE-02 Test 5: stale error from invalidated job A does not show error or clear loading state of active job B', async () => {
    render(
      <MemoryRouter initialEntries={['/prep-studio']}>
        <PrepStudio />
      </MemoryRouter>,
    );

    fireEvent.change(screen.getByLabelText(/Choose files/i), {
      target: { files: [makePdfFile('cert.pdf')] },
    });

    // Start job A
    fireEvent.click(screen.getByRole('button', { name: /Compress & Bundle Locally/i }));
    await waitFor(() => expect(pendingAssembleJobs).toHaveLength(1));

    // Toggle watermark style -> invalidates A
    fireEvent.click(screen.getByRole('button', { name: /Tiled Grid/i }));

    // Start job B
    fireEvent.click(screen.getByRole('button', { name: /Compress & Bundle Locally/i }));
    await waitFor(() => expect(pendingAssembleJobs).toHaveLength(2));
    expect(screen.getByRole('button', { name: /Processing in browser/i })).toBeDisabled();

    // Reject stale job A -> MUST NOT display alert or clear B's loading state
    await act(async () => {
      pendingAssembleJobs[0].reject(new Error('Stale job A failure'));
      await Promise.resolve();
    });

    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Processing in browser/i })).toBeDisabled();

    // Resolve active job B -> succeeds cleanly
    await act(async () => {
      pendingAssembleJobs[1].resolve(new Uint8Array(1024).fill(0x55));
      await Promise.resolve();
    });

    expect(await screen.findByRole('link', { name: /Download Portal-Ready File/i })).toBeInTheDocument();
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });

  it('FE-02 Test 6: cleans up object URLs and ignores late worker resolution after unmount', async () => {
    const { unmount } = render(
      <MemoryRouter initialEntries={['/prep-studio']}>
        <PrepStudio />
      </MemoryRouter>,
    );

    const imgFile = new File(['mock-image-bytes'], 'id.png', { type: 'image/png' });
    fireEvent.change(screen.getByLabelText(/Choose files/i), { target: { files: [imgFile] } });
    // Preview blob URL = blob:mock-1
    fireEvent.click(screen.getByRole('button', { name: /Compress & Bundle Locally/i }));
    await waitFor(() => expect(pendingImageJobs).toHaveLength(1));

    unmount();

    expect(URL.revokeObjectURL).toHaveBeenCalledWith('blob:mock-1');

    // Resolving pending compression after unmount must not allocate new output URLs or throw
    await act(async () => {
      pendingImageJobs[0].resolve(makeCompressedImage(2048));
      await Promise.resolve();
    });

    expect(URL.createObjectURL).toHaveBeenCalledTimes(1);
  });

  it('FUN-04: shows truthful byte summary for exact-target, above-target, and larger-than-original outputs, opens local JPG/PDF previews, and invalidates active preview on edit', async () => {
    render(
      <MemoryRouter initialEntries={['/prep-studio']}>
        <PrepStudio />
      </MemoryRouter>,
    );

    // 1. Single JPG exactly equal to 200 KB limit (204800 bytes) -> within selected limit + JPG preview modal
    const largeImg = new File([new Uint8Array(300 * 1024)], 'photo-scan.jpg', {
      type: 'image/jpeg',
    });
    fireEvent.change(screen.getByLabelText(/Choose files/i), { target: { files: [largeImg] } });
    fireEvent.click(screen.getByRole('button', { name: /Single Compressed JPG/i }));
    fireEvent.click(screen.getByRole('button', { name: /Compress & Bundle Locally/i }));
    await waitFor(() => expect(pendingImageJobs).toHaveLength(1));

    await act(async () => {
      pendingImageJobs[0].resolve(makeCompressedImage(200 * 1024));
      await Promise.resolve();
    });

    const summary = await screen.findByTestId('prep-output-summary');
    expect(summary).toHaveTextContent('Your document is ready');
    expect(summary).toHaveTextContent(/Within your selected size limit/i);
    expect(summary).toHaveTextContent('300 KB');
    expect(summary).toHaveTextContent('200 KB');
    expect(summary).toHaveTextContent('-33.3%');
    expect(
      Object.keys(localStorage).filter((k) => k !== 'civicease-lang'),
    ).toEqual([]);

    // Open JPG preview modal -> displays actual generated blob URL
    fireEvent.click(screen.getByRole('button', { name: /Preview/i }));
    const dialog = screen.getByRole('dialog', { name: /Local Document Preview/i });
    expect(dialog).toBeInTheDocument();
    const previewImg = screen.getByAltText(/Prepared image preview/i);
    expect(previewImg).toHaveAttribute('src', 'blob:mock-2');

    // Editing watermark closes active preview and invalidates output
    fireEvent.change(screen.getByLabelText(/Diagonal watermark text/i), {
      target: { value: 'EDITED WATERMARK TEXT' },
    });
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(screen.queryByTestId('prep-output-summary')).not.toBeInTheDocument();

    // 2. Output above target AND larger than original -> truthful warning, no portal-ready guarantee, PDF preview fallback
    fireEvent.click(screen.getByRole('button', { name: /Clear all/i }));
    const tinyPdf = makePdfFile('tiny.pdf');
    fireEvent.change(screen.getByLabelText(/Choose files/i), { target: { files: [tinyPdf] } });
    fireEvent.click(screen.getByRole('button', { name: /Compress & Bundle Locally/i }));
    await waitFor(() => expect(pendingAssembleJobs).toHaveLength(1));

    await act(async () => {
      // 250 KB > 200 KB MeeSeva target and larger than 8-byte original
      pendingAssembleJobs[0].resolve(new Uint8Array(250 * 1024).fill(0x31));
      await Promise.resolve();
    });

    const overSummary = await screen.findByTestId('prep-output-summary');
    expect(overSummary).toHaveTextContent('Above your selected limit');
    expect(overSummary).toHaveTextContent(/larger than the original input/i);
    expect(overSummary).not.toHaveTextContent(/Within your selected size limit/i);
    expect(screen.getByRole('button', { name: /Adjust limit with Custom Target/i })).toBeInTheDocument();

    // PDF preview opens cleanly with CSP-compatible iframe (zero <object>) + Open in new tab fallback
    fireEvent.click(screen.getByRole('button', { name: /Preview/i }));
    const pdfDialog = screen.getByRole('dialog', { name: /Local Document Preview/i });
    expect(pdfDialog).toBeInTheDocument();
    const pdfIframe = pdfDialog.querySelector('iframe');
    expect(pdfIframe).not.toBeNull();
    expect(pdfIframe).toHaveAttribute('src', 'blob:mock-3');
    expect(pdfDialog.querySelector('object')).toBeNull();
    expect(screen.getByRole('link', { name: /Open in new tab/i })).toHaveAttribute('href', 'blob:mock-3');
  });

  it('D2-02 (P09, P10, P11, P12, P13): supports close/reopen, revokes replaced blob URLs, renders honest fallback when pdfViewerEnabled=false, restores focus on Escape, and localizes in Telugu', async () => {
    const originalPdfViewerDesc = Object.getOwnPropertyDescriptor(
      window.navigator,
      'pdfViewerEnabled',
    );

    try {
      Object.defineProperty(window.navigator, 'pdfViewerEnabled', {
        value: true,
        configurable: true,
      });

      render(
        <MemoryRouter initialEntries={['/prep-studio']}>
          <PrepStudio />
        </MemoryRouter>,
      );

      fireEvent.change(screen.getByLabelText(/Choose files/i), {
        target: { files: [makePdfFile('sample.pdf')] },
      });
      fireEvent.click(screen.getByRole('button', { name: /Compress & Bundle Locally/i }));
      await waitFor(() => expect(pendingAssembleJobs).toHaveLength(1));

      await act(async () => {
        pendingAssembleJobs[0].resolve(new Uint8Array(1024).fill(0x25));
        await Promise.resolve();
      });

      // P09 & P12: open -> Escape closes -> focus returns -> reopen works with same blob URL (no extra createObjectURL)
      const previewBtn = await screen.findByRole('button', { name: /^Preview$/i });
      previewBtn.focus();
      fireEvent.click(previewBtn);
      expect(screen.getByRole('dialog')).toBeInTheDocument();
      expect(URL.createObjectURL).toHaveBeenCalledTimes(1);

      fireEvent.keyDown(document, { key: 'Escape' });
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
      expect(document.activeElement).toBe(previewBtn);

      fireEvent.click(previewBtn);
      expect(screen.getByRole('dialog').querySelector('iframe')).toHaveAttribute('src', 'blob:mock-1');
      expect(URL.createObjectURL).toHaveBeenCalledTimes(1);
      fireEvent.keyDown(document, { key: 'Escape' });

      // P10: regenerating output revokes obsolete blob:mock-1 and publishes blob:mock-2
      fireEvent.click(screen.getByRole('button', { name: /Compress & Bundle Locally/i }));
      await waitFor(() => expect(pendingAssembleJobs).toHaveLength(2));
      expect(URL.revokeObjectURL).toHaveBeenCalledWith('blob:mock-1');

      await act(async () => {
        pendingAssembleJobs[1].resolve(new Uint8Array(1536).fill(0x26));
        await Promise.resolve();
      });

      // P11: browser without inline PDF support renders honest fallback instead of empty iframe
      Object.defineProperty(window.navigator, 'pdfViewerEnabled', {
        value: false,
        configurable: true,
      });
      fireEvent.click(await screen.findByRole('button', { name: /^Preview$/i }));
      const fallbackDialog = screen.getByRole('dialog');
      expect(fallbackDialog.querySelector('iframe')).toBeNull();
      expect(fallbackDialog.querySelector('object')).toBeNull();
      expect(screen.getByTestId('pdf-preview-fallback')).toHaveTextContent(
        /Inline PDF preview is not available/i,
      );
      expect(screen.getByRole('link', { name: /Open in new tab/i })).toHaveAttribute('href', 'blob:mock-2');
      expect(
        fallbackDialog.querySelector('a[download]'),
      ).toHaveAttribute('href', 'blob:mock-2');

      // P13: Telugu labels remain accurate for fallback and actions
      await act(async () => {
        await switchLanguage('te');
      });
      expect(screen.getByRole('dialog', { name: /లోకల్ డాక్యుమెంట్ ప్రివ్యూ/ })).toBeInTheDocument();
      expect(screen.getByTestId('pdf-preview-fallback')).toBeInTheDocument();
      expect(screen.getByRole('link', { name: /కొత్త ట్యాబ్‌లో ఓపెన్ చేయండి/ })).toBeInTheDocument();
    } finally {
      if (originalPdfViewerDesc) {
        Object.defineProperty(window.navigator, 'pdfViewerEnabled', originalPdfViewerDesc);
      } else {
        delete (window.navigator as { pdfViewerEnabled?: unknown }).pdfViewerEnabled;
      }
    }
  });
});
