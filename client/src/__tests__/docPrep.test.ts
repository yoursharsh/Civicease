import { describe, expect, it } from 'vitest';
import { PDFDocument } from 'pdf-lib';
import {
  MAX_FILE_SIZE_BYTES,
  MAX_STUDIO_FILES,
  PORTAL_PRESETS,
  buildDefaultWatermarkText,
  buildOutputFilename,
  canUseSingleJpgMode,
  formatBytes,
  getPortalPreset,
  getPresetForServiceSlug,
  validateIncomingFiles,
} from '../lib/docPrep/presets';
import { assemblePdfBytes } from '../lib/docPrep/pdfAssembler';

describe('Document Prep Studio — Presets, Watermark & Validation', () => {
  it('defines accurate Indian & Telangana portal KB presets and maps service slugs cleanly', () => {
    expect(PORTAL_PRESETS.map((p) => p.id)).toEqual([
      'epass',
      'meeseva',
      'passport',
      'rta',
      'custom',
    ]);
    expect(getPortalPreset('epass').targetKb).toBe(100);
    expect(getPortalPreset('meeseva').targetKb).toBe(200);
    expect(getPortalPreset('passport').targetKb).toBe(500);
    expect(getPortalPreset('rta').targetKb).toBe(200);

    expect(getPresetForServiceSlug('telangana-epass-scholarship')).toBe('epass');
    expect(getPresetForServiceSlug('indian-passport')).toBe('passport');
    expect(getPresetForServiceSlug('police-clearance-certificate')).toBe('passport');
    expect(getPresetForServiceSlug('telangana-driving-licence')).toBe('rta');
    expect(getPresetForServiceSlug('telangana-vehicle-rc-transfer')).toBe('rta');
    expect(getPresetForServiceSlug('telangana-income-certificate')).toBe('meeseva');
  });

  it('formats default KYC watermark text and clean portal output filenames', () => {
    const fixedDate = new Date(2026, 11, 18); // 18 Dec 2026
    expect(buildDefaultWatermarkText('Telangana ePASS', fixedDate)).toBe(
      'FOR TELANGANA EPASS ONLY — 18 DEC 2026',
    );
    expect(buildDefaultWatermarkText(undefined, fixedDate)).toBe(
      'FOR OFFICIAL KYC ONLY — 18 DEC 2026',
    );
    expect(buildOutputFilename('epass', 'pdf', fixedDate)).toBe(
      'epass-documents-2026-12-18.pdf',
    );
    expect(formatBytes(148 * 1024)).toBe('148 KB');
    expect(formatBytes(4.6 * 1024 * 1024)).toBe('4.60 MB');
  });

  it('enforces max file count (10), max per-file size (15 MB), and allowed MIME types', () => {
    const incoming = [
      { name: 'aadhaar.jpg', size: 1_200_000, type: 'image/jpeg' },
      { name: 'ssc.png', size: 800_000, type: 'image/png' },
      { name: 'bonafide.pdf', size: 400_000, type: 'application/pdf' },
      { name: 'huge.jpg', size: MAX_FILE_SIZE_BYTES + 1, type: 'image/jpeg' },
      { name: 'archive.zip', size: 50_000, type: 'application/zip' },
    ];

    const res = validateIncomingFiles(0, incoming);
    expect(res.accepted.map((f) => f.name)).toEqual(['aadhaar.jpg', 'ssc.png', 'bonafide.pdf']);
    expect(res.errors).toEqual([
      { code: 'FILE_TOO_LARGE', fileName: 'huge.jpg' },
      { code: 'UNSUPPORTED_TYPE', fileName: 'archive.zip' },
    ]);

    // Enforces MAX_STUDIO_FILES cap
    const capRes = validateIncomingFiles(MAX_STUDIO_FILES - 1, [
      { name: 'tenth.webp', size: 100_000, type: 'image/webp' },
      { name: 'eleventh.jpg', size: 100_000, type: 'image/jpeg' },
    ]);
    expect(capRes.accepted).toHaveLength(1);
    expect(capRes.errors).toEqual([{ code: 'MAX_FILES', fileName: 'eleventh.jpg' }]);
  });

  it('allows Single JPG mode only when exactly 1 image is queued', () => {
    expect(canUseSingleJpgMode([])).toBe(false);
    expect(canUseSingleJpgMode([{ kind: 'image' }])).toBe(true);
    expect(canUseSingleJpgMode([{ kind: 'pdf' }])).toBe(false);
    expect(canUseSingleJpgMode([{ kind: 'image' }, { kind: 'image' }])).toBe(false);
    expect(canUseSingleJpgMode([{ kind: 'image' }, { kind: 'pdf' }])).toBe(false);
  });
});

describe('Document Prep Studio — Client-Side PDF Bundler', () => {
  it('merges multiple PDFs into one valid watermarked PDF with exact page count', async () => {
    const docA = await PDFDocument.create();
    docA.addPage([595, 842]);
    const bytesA = await docA.save();

    const docB = await PDFDocument.create();
    docB.addPage([595, 842]);
    docB.addPage([595, 842]);
    const bytesB = await docB.save();

    const bundled = await assemblePdfBytes(
      [
        { kind: 'pdf', bytes: bytesA },
        { kind: 'pdf', bytes: bytesB },
      ],
      {
        enabled: true,
        text: 'FOR TELANGANA EPASS ONLY — 18 DEC 2026',
        opacity: 0.25,
        style: 'single',
      },
    );

    const header = new TextDecoder().decode(bundled.slice(0, 5));
    expect(header).toBe('%PDF-');

    const loaded = await PDFDocument.load(bundled);
    expect(loaded.getPageCount()).toBe(3);
    expect(loaded.getCreator() ?? '').not.toMatch(/civicease/i);
    expect(loaded.getProducer() ?? '').not.toMatch(/civicease/i);

    // Tiled watermark mode also produces a valid 1-page PDF and normalizes ₹, curly quotes, and em-dashes
    const tiled = await assemblePdfBytes([{ kind: 'pdf', bytes: bytesA }], {
      enabled: true,
      text: '“FOR MEESEVA” — ₹80 FEE’S COPY',
      opacity: 0.2,
      style: 'tiled',
    });
    const loadedTiled = await PDFDocument.load(tiled);
    expect(loadedTiled.getPageCount()).toBe(1);
  });

  it('rejects empty bundle input and non-Latin PDF watermark text cleanly', async () => {
    await expect(
      assemblePdfBytes([], { enabled: false, text: '', opacity: 0.2, style: 'single' }),
    ).rejects.toThrow(/At least one file/i);

    const docA = await PDFDocument.create();
    docA.addPage([595, 842]);
    const bytesA = await docA.save();

    await expect(
      assemblePdfBytes([{ kind: 'pdf', bytes: bytesA }], {
        enabled: true,
        text: 'తెలంగాణ మీసేవ కోసం మాత్రమే',
        opacity: 0.25,
        style: 'single',
      }),
    ).rejects.toThrow(/English\/Latin characters/i);
  });
});
