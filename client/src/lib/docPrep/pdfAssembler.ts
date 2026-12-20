import { hasNonPdfLatinChars } from '../pdfTextSafety';
import type { WatermarkOptions } from './presets';

export interface PdfBundleInputItem {
  kind: 'image' | 'pdf';
  bytes: Uint8Array;
}

// Standard A4 dimensions in PDF points (72 pt = 1 inch)
const A4_WIDTH_PT = 595.28;
const A4_HEIGHT_PT = 841.89;
const PAGE_MARGIN_PT = 18;

function toWinAnsiSafeText(input: string): string {
  // Standard PDF Helvetica supports WinAnsi; normalize common punctuation cleanly before filtering
  return input
    .replace(/[—–]/g, '-')
    .replace(/[‘’]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/₹/g, 'Rs. ')
    .replace(/[^\x20-\x7E]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export async function assemblePdfBytes(
  items: readonly PdfBundleInputItem[],
  watermark: WatermarkOptions,
): Promise<Uint8Array> {
  if (items.length === 0) {
    throw new Error('At least one file is required to build a PDF bundle');
  }

  if (watermark.enabled && hasNonPdfLatinChars(watermark.text)) {
    throw new Error(
      'PDF watermark text must use English/Latin characters so no text is lost.',
    );
  }

  const { PDFDocument, StandardFonts, degrees, rgb } = await import('pdf-lib');
  const merged = await PDFDocument.create();

  const safeWatermark = watermark.enabled ? toWinAnsiSafeText(watermark.text) : '';
  const font = safeWatermark ? await merged.embedFont(StandardFonts.HelveticaBold) : null;
  const opacity = Math.min(0.45, Math.max(0.1, watermark.opacity));

  for (const item of items) {
    if (item.kind === 'image') {
      const embedded = await merged.embedJpg(item.bytes);
      const isLandscape = embedded.width > embedded.height;
      const pageW = isLandscape ? A4_HEIGHT_PT : A4_WIDTH_PT;
      const pageH = isLandscape ? A4_WIDTH_PT : A4_HEIGHT_PT;

      const page = merged.addPage([pageW, pageH]);
      const availW = pageW - PAGE_MARGIN_PT * 2;
      const availH = pageH - PAGE_MARGIN_PT * 2;
      const scale = Math.min(availW / embedded.width, availH / embedded.height);
      const drawW = embedded.width * scale;
      const drawH = embedded.height * scale;

      page.drawImage(embedded, {
        x: (pageW - drawW) / 2,
        y: (pageH - drawH) / 2,
        width: drawW,
        height: drawH,
      });
    } else {
      const sourcePdf = await PDFDocument.load(item.bytes, { ignoreEncryption: true });
      const indices = sourcePdf.getPageIndices();
      const copiedPages = await merged.copyPages(sourcePdf, indices);

      for (const page of copiedPages) {
        merged.addPage(page);

        if (font && safeWatermark) {
          const { width, height } = page.getSize();
          const fontSize = Math.max(12, Math.min(26, Math.round(Math.min(width, height) * 0.036)));
          const textWidth = font.widthOfTextAtSize(safeWatermark, fontSize);

          if (watermark.style === 'single') {
            page.drawText(safeWatermark, {
              x: Math.max(24, (width - textWidth * 0.8) / 2),
              y: height * 0.38,
              size: fontSize,
              font,
              color: rgb(0.12, 0.12, 0.14),
              opacity,
              rotate: degrees(32),
            });
          } else {
            const tileSize = Math.max(10, Math.round(fontSize * 0.72));
            const tileStepX = Math.max(190, font.widthOfTextAtSize(safeWatermark, tileSize) + 48);
            const tileStepY = 140;
            for (let y = 40; y < height; y += tileStepY) {
              for (let x = -40; x < width; x += tileStepX) {
                page.drawText(safeWatermark, {
                  x,
                  y,
                  size: tileSize,
                  font,
                  color: rgb(0.12, 0.12, 0.14),
                  opacity,
                  rotate: degrees(32),
                });
              }
            }
          }
        }
      }
    }
  }

  return merged.save({ useObjectStreams: true });
}
