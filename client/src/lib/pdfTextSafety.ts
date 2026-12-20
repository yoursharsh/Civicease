/**
 * Detects characters that cannot be represented in PDF Standard WinAnsi (Helvetica) encoding
 * after normal punctuation substitutions (smart quotes, em/en dashes, ₹ -> Rs.).
 * Keeps validation shared between UI and Web Worker without importing pdf-lib on the main thread.
 */
export function hasNonPdfLatinChars(text: string): boolean {
  if (!text) return false;
  const normalized = text.replace(/[—–‘’“”₹\r\n\t]/g, '');
  return /[^\x20-\x7E]/.test(normalized);
}

/**
 * Validates that an ISO YYYY-MM-DD string represents an actual calendar date (e.g. rejects 2026-02-31).
 */
export function parseIsoDateStrict(isoDate: string): Date | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate.trim());
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  if (month < 1 || month > 12 || day < 1 || day > 31) return null;
  const parsed = new Date(year, month - 1, day);
  if (
    Number.isNaN(parsed.getTime()) ||
    parsed.getFullYear() !== year ||
    parsed.getMonth() !== month - 1 ||
    parsed.getDate() !== day
  ) {
    return null;
  }
  return parsed;
}
