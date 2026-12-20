export type PortalPresetId = 'epass' | 'meeseva' | 'passport' | 'rta' | 'custom';
export type OutputMode = 'pdf' | 'jpg';
export type WatermarkStyle = 'single' | 'tiled';

export interface PortalPreset {
  id: PortalPresetId;
  labelKey: string;
  targetKb: number;
  maxLongEdge: number;
  defaultOutput: OutputMode;
  defaultPurposeEn: string;
}

export interface WatermarkOptions {
  enabled: boolean;
  text: string;
  opacity: number; // 0.10 to 0.45
  style: WatermarkStyle;
}

export const MAX_STUDIO_FILES = 10;
export const MAX_FILE_SIZE_BYTES = 15 * 1024 * 1024; // 15 MB per input file
export const MIN_CUSTOM_KB = 50;
export const MAX_CUSTOM_KB = 1000;

export const ALLOWED_MIME_TYPES = [
  'image/jpeg',
  'image/png',
  'image/webp',
  'application/pdf',
] as const;

type AllowedMimeType = (typeof ALLOWED_MIME_TYPES)[number];

export const PORTAL_PRESETS: readonly PortalPreset[] = [
  {
    id: 'epass',
    labelKey: 'prepStudio.presets.epass',
    targetKb: 100,
    maxLongEdge: 1400,
    defaultOutput: 'pdf',
    defaultPurposeEn: 'TELANGANA ePASS',
  },
  {
    id: 'meeseva',
    labelKey: 'prepStudio.presets.meeseva',
    targetKb: 200,
    maxLongEdge: 1600,
    defaultOutput: 'pdf',
    defaultPurposeEn: 'TELANGANA MEESEVA',
  },
  {
    id: 'passport',
    labelKey: 'prepStudio.presets.passport',
    targetKb: 500,
    maxLongEdge: 1600,
    defaultOutput: 'pdf',
    defaultPurposeEn: 'PASSPORT SEVA',
  },
  {
    id: 'rta',
    labelKey: 'prepStudio.presets.rta',
    targetKb: 200,
    maxLongEdge: 1600,
    defaultOutput: 'pdf',
    defaultPurposeEn: 'TELANGANA RTA / PARIVAHAN',
  },
  {
    id: 'custom',
    labelKey: 'prepStudio.presets.custom',
    targetKb: 250,
    maxLongEdge: 1600,
    defaultOutput: 'pdf',
    defaultPurposeEn: 'OFFICIAL KYC',
  },
] as const;

export function canUseSingleJpgMode(items: readonly { kind: 'image' | 'pdf' }[]): boolean {
  return items.length === 1 && items[0].kind === 'image';
}

export function getPortalPreset(id: PortalPresetId): PortalPreset {
  return PORTAL_PRESETS.find((p) => p.id === id) ?? PORTAL_PRESETS[0];
}

export function getPresetForServiceSlug(slug: string | null | undefined): PortalPresetId {
  if (!slug) return 'meeseva';
  if (slug.includes('epass')) return 'epass';
  if (slug.includes('passport') || slug.includes('police-clearance')) return 'passport';
  if (slug.includes('driving-licence') || slug.includes('vehicle-rc')) return 'rta';
  return 'meeseva';
}

const MONTHS_UPPER = [
  'JAN',
  'FEB',
  'MAR',
  'APR',
  'MAY',
  'JUN',
  'JUL',
  'AUG',
  'SEP',
  'OCT',
  'NOV',
  'DEC',
] as const;

export function buildDefaultWatermarkText(servicePurposeEn?: string, now: Date = new Date()): string {
  const day = String(now.getDate()).padStart(2, '0');
  const month = MONTHS_UPPER[now.getMonth()];
  const year = now.getFullYear();
  const cleanPurpose = (servicePurposeEn?.trim() || 'OFFICIAL KYC')
    .replace(/\s+/g, ' ')
    .toUpperCase();
  return `FOR ${cleanPurpose} ONLY — ${day} ${month} ${year}`;
}

export function buildOutputFilename(
  presetId: PortalPresetId,
  ext: 'pdf' | 'jpg',
  now: Date = new Date(),
): string {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${presetId}-documents-${y}-${m}-${d}.${ext}`;
}

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

type FileValidationErrorCode = 'MAX_FILES' | 'FILE_TOO_LARGE' | 'UNSUPPORTED_TYPE';

export interface FileValidationError {
  code: FileValidationErrorCode;
  fileName: string;
}

export interface FileLike {
  name: string;
  size: number;
  type: string;
}

function isAllowedMimeType(mime: string): mime is AllowedMimeType {
  return (ALLOWED_MIME_TYPES as readonly string[]).includes(mime);
}

export function validateIncomingFiles<T extends FileLike>(
  existingCount: number,
  incoming: readonly T[],
): { accepted: T[]; errors: FileValidationError[] } {
  const accepted: T[] = [];
  const errors: FileValidationError[] = [];

  for (const file of incoming) {
    if (!isAllowedMimeType(file.type)) {
      errors.push({ code: 'UNSUPPORTED_TYPE', fileName: file.name });
      continue;
    }
    if (file.size > MAX_FILE_SIZE_BYTES) {
      errors.push({ code: 'FILE_TOO_LARGE', fileName: file.name });
      continue;
    }
    if (existingCount + accepted.length >= MAX_STUDIO_FILES) {
      errors.push({ code: 'MAX_FILES', fileName: file.name });
      continue;
    }
    accepted.push(file);
  }

  return { accepted, errors };
}
