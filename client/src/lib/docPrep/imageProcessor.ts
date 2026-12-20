import type { WatermarkOptions } from './presets';

const MIN_JPEG_QUALITY = 0.18;
const MAX_JPEG_QUALITY = 0.92;
const MAX_BINARY_SEARCH_STEPS = 7;
const MAX_DIMENSION_DOWNSCALES = 3;
const DIMENSION_STEP_FACTOR = 0.82;

interface LoadedBitmap {
  width: number;
  height: number;
  drawTo: (ctx: CanvasRenderingContext2D, w: number, h: number) => void;
  cleanup: () => void;
}

async function loadImageSource(file: File): Promise<LoadedBitmap> {
  if (typeof createImageBitmap === 'function') {
    const bitmap = await createImageBitmap(file);
    return {
      width: bitmap.width,
      height: bitmap.height,
      drawTo: (ctx, w, h) => ctx.drawImage(bitmap, 0, 0, w, h),
      cleanup: () => bitmap.close(),
    };
  }

  const objectUrl = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error(`Unable to decode image ${file.name}`));
      el.src = objectUrl;
    });

    return {
      width: img.naturalWidth || img.width,
      height: img.naturalHeight || img.height,
      drawTo: (ctx, w, h) => ctx.drawImage(img, 0, 0, w, h),
      cleanup: () => {},
    };
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}

function paintWatermarkOnCanvas(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  watermark: WatermarkOptions,
): void {
  const text = watermark.text.trim();
  if (!watermark.enabled || !text) return;

  ctx.save();
  ctx.globalAlpha = Math.min(0.45, Math.max(0.1, watermark.opacity));
  ctx.fillStyle = '#111111';
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.7)';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  const baseSize = Math.max(16, Math.round(Math.min(width, height) * (watermark.style === 'tiled' ? 0.036 : 0.048)));
  ctx.font = `700 ${baseSize}px "Instrument Sans", system-ui, sans-serif`;
  ctx.lineWidth = Math.max(2, Math.round(baseSize * 0.1));

  const angle = (-32 * Math.PI) / 180;

  if (watermark.style === 'single') {
    ctx.translate(width / 2, height / 2);
    ctx.rotate(angle);
    ctx.strokeText(text, 0, 0, width * 1.1);
    ctx.fillText(text, 0, 0, width * 1.1);
  } else {
    const diag = Math.hypot(width, height);
    const stepX = Math.max(260, Math.round(ctx.measureText(text).width * 1.25));
    const stepY = Math.max(140, Math.round(baseSize * 4.2));

    ctx.translate(width / 2, height / 2);
    ctx.rotate(angle);
    for (let y = -diag / 2; y <= diag / 2; y += stepY) {
      for (let x = -diag / 2; x <= diag / 2; x += stepX) {
        ctx.strokeText(text, x, y);
        ctx.fillText(text, x, y);
      }
    }
  }

  ctx.restore();
}

function canvasToJpegBlob(canvas: HTMLCanvasElement, quality: number): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (!blob) {
          reject(new Error('Browser failed to encode JPEG blob'));
          return;
        }
        resolve(blob);
      },
      'image/jpeg',
      quality,
    );
  });
}

export interface CompressedImageResult {
  blob: Blob;
  bytes: Uint8Array;
  width: number;
  height: number;
  qualityUsed: number;
}

export async function compressAndWatermarkImage(
  file: File,
  options: {
    targetBytes: number;
    maxLongEdge: number;
    watermark: WatermarkOptions;
  },
): Promise<CompressedImageResult> {
  const source = await loadImageSource(file);
  const canvas = document.createElement('canvas');

  try {
    const initialScale = Math.min(1, options.maxLongEdge / Math.max(source.width, source.height));
    let width = Math.max(1, Math.round(source.width * initialScale));
    let height = Math.max(1, Math.round(source.height * initialScale));

    let bestBlob: Blob | null = null;
    let bestQuality = MIN_JPEG_QUALITY;
    let bestWidth = width;
    let bestHeight = height;

    for (let dimPass = 0; dimPass <= MAX_DIMENSION_DOWNSCALES; dimPass++) {
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d', { alpha: false });
      if (!ctx) throw new Error('Canvas 2D context unavailable');

      // White page background so transparent PNGs never turn black in JPEG
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, width, height);
      source.drawTo(ctx, width, height);
      paintWatermarkOnCanvas(ctx, width, height, options.watermark);

      // Quick check at max quality first
      const highBlob = await canvasToJpegBlob(canvas, MAX_JPEG_QUALITY);
      if (highBlob.size <= options.targetBytes) {
        bestBlob = highBlob;
        bestQuality = MAX_JPEG_QUALITY;
        bestWidth = width;
        bestHeight = height;
        break;
      }

      // Deterministic binary search over [0.18, 0.92] (max 7 iterations)
      let low = MIN_JPEG_QUALITY;
      let high = MAX_JPEG_QUALITY;
      let passBest: Blob | null = null;
      let passQuality = MIN_JPEG_QUALITY;

      for (let iter = 0; iter < MAX_BINARY_SEARCH_STEPS; iter++) {
        const mid = Number(((low + high) / 2).toFixed(3));
        const candidate = await canvasToJpegBlob(canvas, mid);
        if (candidate.size <= options.targetBytes) {
          passBest = candidate;
          passQuality = mid;
          low = mid;
        } else {
          high = mid;
        }
      }

      if (passBest) {
        bestBlob = passBest;
        bestQuality = passQuality;
        bestWidth = width;
        bestHeight = height;
        break;
      }

      // Fallback at minimum quality for this dimension pass
      const minBlob = await canvasToJpegBlob(canvas, MIN_JPEG_QUALITY);
      bestBlob = minBlob;
      bestQuality = MIN_JPEG_QUALITY;
      bestWidth = width;
      bestHeight = height;

      if (minBlob.size <= options.targetBytes || Math.max(width, height) <= 640) {
        break;
      }

      // Step down dimensions gracefully to preserve legible compression ratio
      width = Math.max(320, Math.round(width * DIMENSION_STEP_FACTOR));
      height = Math.max(320, Math.round(height * DIMENSION_STEP_FACTOR));
    }

    if (!bestBlob) {
      throw new Error(`Could not compress ${file.name}`);
    }

    const bytes = new Uint8Array(await bestBlob.arrayBuffer());
    return {
      blob: bestBlob,
      bytes,
      width: bestWidth,
      height: bestHeight,
      qualityUsed: bestQuality,
    };
  } finally {
    source.cleanup();
    // Explicitly release Canvas backing memory on mobile browsers
    canvas.width = 0;
    canvas.height = 0;
  }
}
