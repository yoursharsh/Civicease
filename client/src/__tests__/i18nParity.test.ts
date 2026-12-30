import { describe, expect, it } from 'vitest';
import en from '../i18n/en.json';
import te from '../i18n/te.json';

function flattenLeaves(value: unknown, prefix = ''): Record<string, string> {
  if (typeof value === 'string') {
    return { [prefix]: value };
  }
  if (Array.isArray(value)) {
    const out: Record<string, string> = {};
    value.forEach((item, idx) => {
      Object.assign(out, flattenLeaves(item, `${prefix}[${idx}]`));
    });
    return out;
  }
  if (typeof value === 'object' && value !== null) {
    const out: Record<string, string> = {};
    for (const [k, v] of Object.entries(value)) {
      const nextKey = prefix ? `${prefix}.${k}` : k;
      Object.assign(out, flattenLeaves(v, nextKey));
    }
    return out;
  }
  return {};
}

function extractPlaceholders(text: string): string[] {
  const matches = text.match(/\{\{[^}]+\}\}/g) ?? [];
  return [...new Set(matches)].sort();
}

describe('i18n English / Telugu Parity (UX-03)', () => {
  const enLeaves = flattenLeaves(en);
  const teLeaves = flattenLeaves(te);
  const enKeys = Object.keys(enLeaves).sort();
  const teKeys = Object.keys(teLeaves).sort();

  it('has identical key trees and array lengths in en.json and te.json', () => {
    expect(teKeys).toEqual(enKeys);
  });

  it('has non-empty translations and matching interpolation placeholders for every key', () => {
    for (const key of enKeys) {
      expect(enLeaves[key].trim().length, `Empty EN string at ${key}`).toBeGreaterThan(0);
      expect(teLeaves[key].trim().length, `Empty TE string at ${key}`).toBeGreaterThan(0);
      expect(
        extractPlaceholders(teLeaves[key]),
        `Mismatched placeholders at ${key}`,
      ).toEqual(extractPlaceholders(enLeaves[key]));
    }
  });
});
