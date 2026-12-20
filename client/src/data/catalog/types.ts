export type CatalogCategoryId =
  | 'identity'
  | 'meeseva'
  | 'ts-welfare'
  | 'central-welfare'
  | 'students'
  | 'transport'
  | 'health'
  | 'utilities-msme';

export type AudienceRole = 'student' | 'farmer' | 'family' | 'senior' | 'driver' | 'business';

type Jurisdiction = 'TS' | 'CENTRAL';

export type CatalogIconKey =
  | 'passport'
  | 'credit-card'
  | 'fingerprint'
  | 'vote'
  | 'shield'
  | 'file-badge'
  | 'badge-check'
  | 'home'
  | 'baby'
  | 'heart-handshake'
  | 'shopping-basket'
  | 'graduation-cap'
  | 'car'
  | 'truck'
  | 'heart-pulse';

export interface CatalogServiceSummary {
  slug: string;
  category: CatalogCategoryId;
  titleEn: string;
  titleTe: string;
  taglineEn: string;
  taglineTe: string;
  keywords: readonly string[];
  officialFeeLabel: string;
  slaDays: number;
  jurisdiction: Jurisdiction;
  audiences: readonly AudienceRole[];
  icon: CatalogIconKey;
}

export const CATALOG_CATEGORIES: readonly CatalogCategoryId[] = [
  'identity',
  'meeseva',
  'ts-welfare',
  'central-welfare',
  'students',
  'transport',
  'health',
  'utilities-msme',
] as const;

export const AUDIENCE_ROLES: readonly AudienceRole[] = [
  'student',
  'farmer',
  'family',
  'senior',
  'driver',
  'business',
] as const;
