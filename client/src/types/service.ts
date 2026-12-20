import type { CatalogCategoryId } from '../data/catalog/types';

export type AppLang = 'en' | 'te';
export type ConditionMap = Record<string, string[]>;

interface DecisionOption {
  value: string;
  labelEn: string;
  labelTe: string;
  hintEn?: string;
  hintTe?: string;
}

export interface DecisionQuestion {
  id: string;
  questionEn: string;
  questionTe: string;
  options: DecisionOption[];
}

export interface FeeTier {
  id: string;
  labelEn: string;
  labelTe: string;
  amountInr: number;
  breakdownEn: string;
  breakdownTe: string;
  noteEn?: string;
  noteTe?: string;
  when?: ConditionMap;
}

export interface ServiceDocument {
  id: string;
  nameEn: string;
  nameTe: string;
  required: boolean;
  originalsNeeded: boolean;
  attestationEn: string;
  attestationTe: string;
  alternativesEn: string[];
  alternativesTe: string[];
  tipEn: string;
  tipTe: string;
  when?: ConditionMap;
}

export interface ServiceStep {
  order: number;
  titleEn: string;
  titleTe: string;
  detailEn: string;
  detailTe: string;
  when?: ConditionMap;
}

export interface RejectionTrap {
  id: string;
  titleEn: string;
  titleTe: string;
  whyEn: string;
  whyTe: string;
  fixEn: string;
  fixTe: string;
  severity: 'high' | 'medium';
  when?: ConditionMap;
}

export interface ServiceBlueprint {
  id: string;
  slug: string;
  category: CatalogCategoryId | string;
  titleEn: string;
  titleTe: string;
  summaryEn: string;
  summaryTe: string;
  officialPortalUrl: string;
  estimatedTimeEn: string;
  estimatedTimeTe: string;
  feesJson: FeeTier[];
  decisionTreeJson: DecisionQuestion[];
  documentsJson: ServiceDocument[];
  stepsJson: ServiceStep[];
  rejectionTrapsJson: RejectionTrap[];
  searchAliases?: string[];
  lastVerifiedAt: string;
  isActive: boolean;
  updatedAt?: string;
}

export type ReportIssueType = 'FEE_CHANGED' | 'DOC_CHANGED' | 'BROKEN_LINK' | 'OTHER';
type ReportStatus = 'OPEN' | 'REVIEWED' | 'RESOLVED';

export interface OutdatedReportRecord {
  id: string;
  serviceSlug: string;
  issueType: ReportIssueType;
  description: string;
  reporterEmail: string | null;
  status: ReportStatus;
  createdAt: string;
  service?: {
    slug: string;
    titleEn: string;
    titleTe: string;
  };
}
