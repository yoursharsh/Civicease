type ConditionMap = Record<string, string[]>;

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
