import { parseIsoDateStrict } from '../pdfTextSafety';

export type RescueIssueStatus = 'pending' | 'rejected' | 'not_delivered';
export type SubmissionDateStatus = 'valid' | 'empty' | 'invalid' | 'future';
export type SlaVerdict =
  | 'WITHIN_SLA'
  | 'OVERDUE'
  | 'REJECTED'
  | 'NOT_DELIVERED'
  | 'INVALID_DATE';
export type AuthorityLevel = 'STATE_TS' | 'CENTRAL';
export type TelanganaRtiTier = 'VILLAGE' | 'MANDAL' | 'DISTRICT_STATE';

export interface SubmissionDateValidation {
  valid: boolean;
  status: SubmissionDateStatus;
  parsedDate: Date | null;
}

export function getLocalIsoDate(date: Date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function validateSubmissionDate(
  submittedDateIso: string,
  today: Date = new Date(),
): SubmissionDateValidation {
  const trimmed = submittedDateIso.trim();
  if (!trimmed) {
    return { valid: false, status: 'empty', parsedDate: null };
  }

  const parsed = parseIsoDateStrict(trimmed);
  if (!parsed) {
    return { valid: false, status: 'invalid', parsedDate: null };
  }

  const todayMidnight = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  if (parsed.getTime() > todayMidnight.getTime()) {
    return { valid: false, status: 'future', parsedDate: parsed };
  }

  return { valid: true, status: 'valid', parsedDate: parsed };
}

export const TELANGANA_RTI_FEES: Record<TelanganaRtiTier, number> = {
  VILLAGE: 0,
  MANDAL: 5,
  DISTRICT_STATE: 10,
};

export function resolveRtiFeeInr(
  authorityLevel: AuthorityLevel,
  tsTier: TelanganaRtiTier,
  isBplExempt: boolean,
): number {
  if (isBplExempt) return 0;
  if (authorityLevel === 'CENTRAL') return 10;
  return TELANGANA_RTI_FEES[tsTier];
}

interface EscalationStep {
  level: 1 | 2 | 3;
  titleEn: string;
  titleTe: string;
  actionEn: string;
  actionTe: string;
  portalUrl: string;
  portalLabel: string;
  helpline?: string;
}

interface AuthorityVariant {
  id: string;
  labelEn: string;
  labelTe: string;
  authorityLevel: AuthorityLevel;
  defaultTsRtiTier: TelanganaRtiTier;
  departmentEn: string;
  departmentTe: string;
  pioDesignationEn: string;
  grievanceEmail: string;
  helpline: string;
  steps: readonly EscalationStep[];
}

export interface ServiceRescueProfile {
  slug: string;
  slaDays: number;
  authorityLevel: AuthorityLevel;
  defaultTsRtiTier: TelanganaRtiTier;
  departmentEn: string;
  departmentTe: string;
  pioDesignationEn: string;
  grievanceEmail: string;
  helpline: string;
  steps: readonly EscalationStep[];
  authorityVariants?: readonly AuthorityVariant[];
}

export interface SlaDiagnosis {
  profile: ServiceRescueProfile;
  dateStatus: SubmissionDateStatus;
  isDateValid: boolean;
  elapsedDays: number | null;
  slaDays: number;
  overdueDays: number;
  verdict: SlaVerdict;
}

const STATE_LEVEL_2: EscalationStep = {
  level: 2,
  titleEn: 'Telangana Prajavani / District Collectorate Grievance',
  titleTe: 'తెలంగాణ ప్రజావాణి / జిల్లా కలెక్టరేట్ ఫిర్యాదు',
  actionEn:
    'Escalate overdue Mandal/Department files via Prajavani (every Monday at District Collectorate / Praja Bhavan) or the State Grievance Portal with your acknowledgement slip.',
  actionTe:
    'మీ అప్లికేషన్ రసీదుతో ప్రతి సోమవారం జిల్లా కలెక్టరేట్‌లో జరిగే ప్రజావాణిలో లేదా రాష్ట్ర గ్రీవెన్స్ పోర్టల్‌లో ఫిర్యాదు చేయండి.',
  portalUrl: 'https://ts.meeseva.telangana.gov.in',
  portalLabel: 'ts.meeseva.telangana.gov.in',
  helpline: '1100',
};

const STATE_LEVEL_3: EscalationStep = {
  level: 3,
  titleEn: 'File Offline Statutory RTI (Section 6(1), RTI Act 2005)',
  titleTe: 'ఆఫ్‌లైన్ చట్టబద్ధ RTI దరఖాస్తు (సెక్షన్ 6(1), RTI చట్టం 2005)',
  actionEn:
    'Telangana State departments do not use the Central rtionline.gov.in portal. Print the A4 RTI PDF on the right, affix the statutory Court Fee Stamp or Indian Postal Order (IPO) (₹0 Village / ₹5 Mandal / ₹10 District or State; ₹0 if BPL), and send via Speed Post / Registered Post to the concerned Telangana PIO. If unanswered in 30 days, escalate via Telangana State Information Commission (TSIC).',
  actionTe:
    'తెలంగాణ రాష్ట్ర శాఖలకు కేంద్ర rtionline.gov.in పోర్టల్ వర్తించదు. కుడివైపు ఉన్న A4 RTI PDF ప్రింట్ తీసి, అధికారిక కోర్ట్ ఫీజు స్టాంప్ లేదా ఇండియన్ పోస్టల్ ఆర్డర్ (IPO) (గ్రామం ₹0 / మండలం ₹5 / జిల్లా-రాష్ట్రం ₹10; BPL అయితే ₹0) జతచేసి సంబంధిత తెలంగాణ PIO కు స్పీడ్ పోస్ట్ / రిజిస్టర్డ్ పోస్ట్ చేయండి. 30 రోజుల్లో జవాబు రాకపోతే తెలంగాణ రాష్ట్ర సమాచార కమిషన్ (TSIC) ను ఆశ్రయించండి.',
  portalUrl: 'https://tsic.telangana.gov.in',
  portalLabel: 'tsic.telangana.gov.in',
};

const CENTRAL_LEVEL_2: EscalationStep = {
  level: 2,
  titleEn: 'CPGRAMS — Central Public Grievance Portal',
  titleTe: 'CPGRAMS — కేంద్ర ప్రభుత్వ ఫిర్యాదుల పోర్టల్',
  actionEn:
    'Lodge a formal grievance on CPGRAMS (pgportal.gov.in) selecting the concerned Central Ministry. Tracked directly by senior nodal officers with a 21–30 day disposal mandate.',
  actionTe:
    'CPGRAMS (pgportal.gov.in) లో సంబంధిత కేంద్ర మంత్రిత్వ శాఖపై అధికారిక ఫిర్యాదు నమోదు చేయండి. ఉన్నతాధికారులు నేరుగా పర్యవేక్షిస్తారు.',
  portalUrl: 'https://pgportal.gov.in',
  portalLabel: 'pgportal.gov.in',
};

const CENTRAL_LEVEL_3: EscalationStep = {
  level: 3,
  titleEn: 'File ₹10 Central Online RTI (Section 6(1), RTI Act 2005)',
  titleTe: '₹10 కేంద్ర ఆన్‌లైన్ RTI దరఖాస్తు (సెక్షన్ 6(1), RTI చట్టం 2005)',
  actionEn:
    'Submit online at rtionline.gov.in (₹10 via UPI/Card; ₹0 for BPL) or send the generated print-ready A4 RTI PDF by Speed Post to the CPIO. Legally forces a written status reply in 30 days.',
  actionTe:
    'rtionline.gov.in లో ఆన్‌లైన్‌లో ₹10 చెల్లించి (BPL అయితే ₹0) దరఖాస్తు చేయండి లేదా ప్రింట్ చేసిన A4 RTI PDF ను CPIO కు స్పీడ్ పోస్ట్ చేయండి.',
  portalUrl: 'https://rtionline.gov.in',
  portalLabel: 'rtionline.gov.in',
};

function makeVariant(config: {
  id: string;
  labelEn: string;
  labelTe: string;
  authorityLevel: AuthorityLevel;
  defaultTsRtiTier?: TelanganaRtiTier;
  departmentEn: string;
  departmentTe: string;
  pioDesignationEn: string;
  grievanceEmail: string;
  helpline: string;
  level1: Omit<EscalationStep, 'level'>;
}): AuthorityVariant {
  return {
    id: config.id,
    labelEn: config.labelEn,
    labelTe: config.labelTe,
    authorityLevel: config.authorityLevel,
    defaultTsRtiTier: config.defaultTsRtiTier ?? 'DISTRICT_STATE',
    departmentEn: config.departmentEn,
    departmentTe: config.departmentTe,
    pioDesignationEn: config.pioDesignationEn,
    grievanceEmail: config.grievanceEmail,
    helpline: config.helpline,
    steps: [
      { level: 1, ...config.level1 },
      config.authorityLevel === 'CENTRAL' ? CENTRAL_LEVEL_2 : STATE_LEVEL_2,
      config.authorityLevel === 'CENTRAL' ? CENTRAL_LEVEL_3 : STATE_LEVEL_3,
    ],
  };
}

function makeProfile(config: {
  slug: string;
  slaDays: number;
  authorityLevel: AuthorityLevel;
  defaultTsRtiTier?: TelanganaRtiTier;
  departmentEn: string;
  departmentTe: string;
  pioDesignationEn: string;
  grievanceEmail: string;
  helpline: string;
  level1: Omit<EscalationStep, 'level'>;
  authorityVariants?: readonly AuthorityVariant[];
}): ServiceRescueProfile {
  return {
    slug: config.slug,
    slaDays: config.slaDays,
    authorityLevel: config.authorityLevel,
    defaultTsRtiTier: config.defaultTsRtiTier ?? 'DISTRICT_STATE',
    departmentEn: config.departmentEn,
    departmentTe: config.departmentTe,
    pioDesignationEn: config.pioDesignationEn,
    grievanceEmail: config.grievanceEmail,
    helpline: config.helpline,
    steps: [
      { level: 1, ...config.level1 },
      config.authorityLevel === 'CENTRAL' ? CENTRAL_LEVEL_2 : STATE_LEVEL_2,
      config.authorityLevel === 'CENTRAL' ? CENTRAL_LEVEL_3 : STATE_LEVEL_3,
    ],
    ...(config.authorityVariants ? { authorityVariants: config.authorityVariants } : {}),
  };
}

const RESCUE_PROFILES: readonly ServiceRescueProfile[] = [
  makeProfile({
    slug: 'indian-passport',
    slaDays: 30,
    authorityLevel: 'CENTRAL',
    departmentEn: 'Regional Passport Office (RPO), Ministry of External Affairs',
    departmentTe: 'రీజినల్ పాస్‌పోర్ట్ ఆఫీస్ (RPO), విదేశాంగ మంత్రిత్వ శాఖ',
    pioDesignationEn: 'Central Public Information Officer (CPIO), Regional Passport Office, Secunderabad',
    grievanceEmail: 'rpo.hyderabad@mea.gov.in',
    helpline: '1800-258-1800',
    level1: {
      titleEn: 'Passport Seva Grievance & RPO Enquiry Desk',
      titleTe: 'పాస్‌పోర్ట్ సేవా గ్రీవెన్స్ & RPO ఎంక్వైరీ డెస్క్',
      actionEn:
        'Check exact ARN status on passportindia.gov.in, call toll-free 1800-258-1800, or book a free RPO Enquiry appointment if Police Verification is stuck >15 days.',
      actionTe:
        'passportindia.gov.in లో ARN స్టేటస్ చూసి, 1800-258-1800 కు కాల్ చేయండి లేదా పోలీస్ వెరిఫికేషన్ 15 రోజులు దాటితే RPO ఎంక్వైరీ స్లాట్ బుక్ చేయండి.',
      portalUrl: 'https://www.passportindia.gov.in',
      portalLabel: 'passportindia.gov.in',
      helpline: '1800-258-1800',
    },
  }),
  makeProfile({
    slug: 'police-clearance-certificate',
    slaDays: 21,
    authorityLevel: 'CENTRAL',
    departmentEn: 'Regional Passport Office (PCC Cell) / Telangana Police',
    departmentTe: 'రీజినల్ పాస్‌పోర్ట్ ఆఫీస్ (PCC) / తెలంగాణ పోలీస్',
    pioDesignationEn: 'Central Public Information Officer (CPIO), Regional Passport Office, Secunderabad',
    grievanceEmail: 'rpo.hyderabad@mea.gov.in',
    helpline: '1800-258-1800',
    level1: {
      titleEn: 'Passport Seva PCC Grievance & Local PS Follow-Up',
      titleTe: 'పాస్‌పోర్ట్ సేవా PCC ఫిర్యాదు & పోలీస్ స్టేషన్ ఫాలో-అప్',
      actionEn:
        'Confirm your local Police Station Special Branch uploaded the verification report; escalate on passportindia.gov.in Feedback/Grievance.',
      actionTe:
        'స్థానిక పోలీస్ స్టేషన్ స్పెషల్ బ్రాంచ్ వెరిఫికేషన్ అప్‌లోడ్ చేసిందో నిర్ధారించుకొని passportindia.gov.in లో గ్రీవెన్స్ నమోదు చేయండి.',
      portalUrl: 'https://www.passportindia.gov.in',
      portalLabel: 'passportindia.gov.in',
      helpline: '1800-258-1800',
    },
  }),
  makeProfile({
    slug: 'telangana-driving-licence',
    slaDays: 15,
    authorityLevel: 'STATE_TS',
    departmentEn: 'Telangana Transport Department (RTA)',
    departmentTe: 'తెలంగాణ రవాణా శాఖ (RTA)',
    pioDesignationEn: 'Public Information Officer (PIO), Office of the Regional Transport Authority (RTA)',
    grievanceEmail: 'tstransport@telangana.gov.in',
    helpline: '040-23370081',
    level1: {
      titleEn: 'Telangana RTA / Sarathi Parivahan Grievance',
      titleTe: 'తెలంగాణ RTA / సారథి పరివాహన్ ఫిర్యాదు',
      actionEn:
        'Track application & Speed Post consignment on transport.telangana.gov.in; escalate pending Smart Card printing or test approval at your jurisdictional RTA Administrative Officer.',
      actionTe:
        'transport.telangana.gov.in లో అప్లికేషన్ & స్పీడ్ పోస్ట్ స్టేటస్ చూసి, ఆలస్యమైతే మీ RTA అడ్మినిస్ట్రేటివ్ ఆఫీసర్‌ను సంప్రదించండి.',
      portalUrl: 'https://transport.telangana.gov.in',
      portalLabel: 'transport.telangana.gov.in',
      helpline: '040-23370081',
    },
  }),
  makeProfile({
    slug: 'telangana-vehicle-rc-transfer',
    slaDays: 15,
    authorityLevel: 'STATE_TS',
    departmentEn: 'Telangana Transport Department (RTA — Vehicle Registration)',
    departmentTe: 'తెలంగాణ రవాణా శాఖ (RTA — వాహన రిజిస్ట్రేషన్)',
    pioDesignationEn: 'Public Information Officer (PIO), Office of the Regional Transport Authority (RTA)',
    grievanceEmail: 'tstransport@telangana.gov.in',
    helpline: '040-23370081',
    level1: {
      titleEn: 'Telangana RTA RC Tracking & Grievance',
      titleTe: 'తెలంగాణ RTA RC ట్రాకింగ్ & ఫిర్యాదు',
      actionEn:
        'Check pending objections (e.g., unpaid e-Challan or financier NOC mismatch) on transport.telangana.gov.in and raise an online grievance.',
      actionTe:
        'transport.telangana.gov.in లో పెండింగ్ అభ్యంతరాలు (చలాన్లు లేదా NOC) తనిఖీ చేసి ఆన్‌లైన్ ఫిర్యాదు చేయండి.',
      portalUrl: 'https://transport.telangana.gov.in',
      portalLabel: 'transport.telangana.gov.in',
      helpline: '040-23370081',
    },
  }),
  makeProfile({
    slug: 'telangana-income-certificate',
    slaDays: 10,
    authorityLevel: 'STATE_TS',
    defaultTsRtiTier: 'MANDAL',
    departmentEn: 'Telangana Revenue Department (MRO / Tahsildar — MeeSeva)',
    departmentTe: 'తెలంగాణ రెవెన్యూ శాఖ (తహసీల్దార్ / MRO — మీసేవ)',
    pioDesignationEn: 'Public Information Officer (PIO), Office of the Tahsildar / Mandal Revenue Officer',
    grievanceEmail: 'meesevasupport@telangana.gov.in',
    helpline: '1100',
    level1: {
      titleEn: 'MeeSeva Helpline (1100) & Tahsildar Office Follow-Up',
      titleTe: 'మీసేవ హెల్ప్‌లైన్ (1100) & తహసీల్దార్ ఆఫీస్ ఫాలో-అప్',
      actionEn:
        'Check "Know Your Application Status" on ts.meeseva.telangana.gov.in to see if the file is stuck with the Mandal RI or Tahsildar, and log a complaint via MeeSeva 1100.',
      actionTe:
        'ts.meeseva.telangana.gov.in లో ఫైల్ RI వద్ద ఉందా లేక తహసీల్దార్ వద్ద ఉందో చూసి, మీసేవ 1100 లో ఫిర్యాదు నమోదు చేయండి.',
      portalUrl: 'https://ts.meeseva.telangana.gov.in',
      portalLabel: 'ts.meeseva.telangana.gov.in',
      helpline: '1100',
    },
  }),
  makeProfile({
    slug: 'telangana-caste-certificate',
    slaDays: 15,
    authorityLevel: 'STATE_TS',
    defaultTsRtiTier: 'MANDAL',
    departmentEn: 'Telangana Revenue Department (MRO / RDO — Integrated Community)',
    departmentTe: 'తెలంగాణ రెవెన్యూ శాఖ (తహసీల్దార్ / RDO — కుల ధృవీకరణ)',
    pioDesignationEn: 'Public Information Officer (PIO), Office of the Tahsildar / Mandal Revenue Officer',
    grievanceEmail: 'meesevasupport@telangana.gov.in',
    helpline: '1100',
    level1: {
      titleEn: 'MeeSeva Tracking (1100) & Mandal Revenue Enquiry Check',
      titleTe: 'మీసేవ ట్రాకింగ్ (1100) & మండల రెవెన్యూ విచారణ',
      actionEn:
        'Check exact RI/Tahsildar remarks on ts.meeseva.telangana.gov.in. If rejected without field visit, request written rejection grounds via MeeSeva Grievance.',
      actionTe:
        'ts.meeseva.telangana.gov.in లో RI/తహసీల్దార్ రిమార్కులు చూడండి. విచారణ లేకుండా తిరస్కరిస్తే మీసేవ గ్రీవెన్స్ వేయండి.',
      portalUrl: 'https://ts.meeseva.telangana.gov.in',
      portalLabel: 'ts.meeseva.telangana.gov.in',
      helpline: '1100',
    },
  }),
  makeProfile({
    slug: 'telangana-residence-certificate',
    slaDays: 10,
    authorityLevel: 'STATE_TS',
    defaultTsRtiTier: 'MANDAL',
    departmentEn: 'Telangana Revenue Department (MRO / Tahsildar — Residence)',
    departmentTe: 'తెలంగాణ రెవెన్యూ శాఖ (తహసీల్దార్ / MRO — నివాస పత్రం)',
    pioDesignationEn: 'Public Information Officer (PIO), Office of the Tahsildar / Mandal Revenue Officer',
    grievanceEmail: 'meesevasupport@telangana.gov.in',
    helpline: '1100',
    level1: {
      titleEn: 'MeeSeva Status & Helpline 1100 Escalation',
      titleTe: 'మీసేవ స్టేటస్ & హెల్ప్‌లైన్ 1100 ఫిర్యాదు',
      actionEn:
        'Verify your Transaction ID on ts.meeseva.telangana.gov.in and confirm Revenue Mandal mapping via helpline 1100.',
      actionTe:
        'ts.meeseva.telangana.gov.in లో ట్రాన్సాక్షన్ ఐడి తనిఖీ చేసి, 1100 హెల్ప్‌లైన్ ద్వారా ఫిర్యాదు చేయండి.',
      portalUrl: 'https://ts.meeseva.telangana.gov.in',
      portalLabel: 'ts.meeseva.telangana.gov.in',
      helpline: '1100',
    },
  }),
  makeProfile({
    slug: 'telangana-epass-scholarship',
    slaDays: 45,
    authorityLevel: 'STATE_TS',
    departmentEn: 'Telangana Social / BC / Tribal Welfare Department (ePASS)',
    departmentTe: 'తెలంగాణ సంక్షేమ శాఖ (ePASS స్కాలర్‌షిప్ విభాగం)',
    pioDesignationEn: 'Public Information Officer (PIO), District Welfare Officer (ePASS Cell)',
    grievanceEmail: 'help.telanganaepass@cgg.gov.in',
    helpline: '040-23390228',
    level1: {
      titleEn: 'ePASS Grievance Portal & College Nodal Officer Check',
      titleTe: 'ePASS గ్రీవెన్స్ పోర్టల్ & కాలేజీ నోడల్ అధికారి తనిఖీ',
      actionEn:
        'Check "Know Your Application Status" on telanganaepass.cgg.gov.in to verify if pending at College Principal, District Officer, or Bank NPCI failure, and submit an ePASS Grievance ticket.',
      actionTe:
        'telanganaepass.cgg.gov.in లో అప్లికేషన్ కాలేజీ వద్ద ఉందా లేక జిల్లా ఆఫీస్ / బ్యాంక్ NPCI వద్ద ఆగిందో చూసి ePASS గ్రీవెన్స్ నమోదు చేయండి.',
      portalUrl: 'https://telanganaepass.cgg.gov.in',
      portalLabel: 'telanganaepass.cgg.gov.in',
      helpline: '040-23390228',
    },
  }),
  makeProfile({
    slug: 'telangana-ration-card',
    slaDays: 30,
    authorityLevel: 'STATE_TS',
    departmentEn: 'Telangana Civil Supplies Department (EPDS / FSC)',
    departmentTe: 'తెలంగాణ పౌర సరఫరాల శాఖ (EPDS / రేషన్ కార్డు)',
    pioDesignationEn: 'Public Information Officer (PIO), Office of the District Civil Supplies Officer / ASO',
    grievanceEmail: 'commr_cs@telangana.gov.in',
    helpline: '1967',
    level1: {
      titleEn: 'Civil Supplies Helpline (1967) & EPDS Status Check',
      titleTe: 'పౌర సరఫరాల హెల్ప్‌లైన్ (1967) & EPDS స్టేటస్',
      actionEn:
        'Verify FSC application status on epds.telangana.gov.in and report pending ASO/MRO enquiry on toll-free helpline 1967 or 1800-425-00333.',
      actionTe:
        'epds.telangana.gov.in లో FSC స్టేటస్ చూసి, 1967 లేదా 1800-425-00333 టోల్-ఫ్రీ నంబర్‌లో ఫిర్యాదు చేయండి.',
      portalUrl: 'https://epds.telangana.gov.in',
      portalLabel: 'epds.telangana.gov.in',
      helpline: '1967',
    },
  }),
  makeProfile({
    slug: 'telangana-birth-death-certificate',
    slaDays: 15,
    authorityLevel: 'STATE_TS',
    departmentEn: 'GHMC / Telangana Municipal Administration (CDMA — Birth & Death)',
    departmentTe: 'GHMC / తెలంగాణ మున్సిపల్ శాఖ (జనన & మరణ నమోదు)',
    pioDesignationEn: 'Public Information Officer (PIO), Registrar of Births & Deaths (GHMC / Municipality)',
    grievanceEmail: 'commissioner-ghmc@telangana.gov.in',
    helpline: '040-21111111',
    level1: {
      titleEn: 'GHMC Grievance (040-21111111) / Municipal Registrar Desk',
      titleTe: 'GHMC ఫిర్యాదు (040-21111111) / మున్సిపల్ రిజిస్ట్రార్',
      actionEn:
        'Contact GHMC Citizen Helpline (040-21111111) or your Municipal Medical Officer of Health with your MeeSeva/Hospital acknowledgement number.',
      actionTe:
        'మీసేవ/ఆసుపత్రి రసీదు నంబర్‌తో GHMC హెల్ప్‌లైన్ (040-21111111) లేదా మున్సిపల్ హెల్త్ ఆఫీసర్‌కు ఫిర్యాదు చేయండి.',
      portalUrl: 'https://ts.meeseva.telangana.gov.in',
      portalLabel: 'ts.meeseva.telangana.gov.in',
      helpline: '040-21111111',
    },
  }),
  makeProfile({
    slug: 'telangana-marriage-registration',
    slaDays: 7,
    authorityLevel: 'STATE_TS',
    departmentEn: 'Telangana Stamps & Registration Department (IGRS / SRO)',
    departmentTe: 'తెలంగాణ స్టాంప్స్ & రిజిస్ట్రేషన్ శాఖ (IGRS / SRO)',
    pioDesignationEn: 'Public Information Officer (PIO), Office of the Sub-Registrar (IGRS Telangana)',
    grievanceEmail: 'igrs_support@telangana.gov.in',
    helpline: '1800-599-4788',
    level1: {
      titleEn: 'IGRS Telangana Support & District Registrar Escalation',
      titleTe: 'IGRS తెలంగాణ సపోర్ట్ & జిల్లా రిజిస్ట్రార్ ఫిర్యాదు',
      actionEn:
        'Check slot/certificate status on registration.telangana.gov.in and escalate pending certificate issuance to the District Registrar or IGRS helpline.',
      actionTe:
        'registration.telangana.gov.in లో స్టేటస్ చూసి, ఆలస్యమైతే జిల్లా రిజిస్ట్రార్ లేదా IGRS హెల్ప్‌లైన్‌లో ఫిర్యాదు చేయండి.',
      portalUrl: 'https://registration.telangana.gov.in',
      portalLabel: 'registration.telangana.gov.in',
      helpline: '1800-599-4788',
    },
  }),
  makeProfile({
    slug: 'pan-card',
    slaDays: 15,
    authorityLevel: 'CENTRAL',
    departmentEn: 'Income Tax Department (PAN Services — Protean / UTIITSL)',
    departmentTe: 'ఆదాయపు పన్ను శాఖ (పాన్ సేవలు — Protean / UTIITSL)',
    pioDesignationEn: 'Central Public Information Officer (CPIO), Directorate of Income Tax (Systems)',
    grievanceEmail: 'tininfo@proteantech.in',
    helpline: '1800-103-0025',
    level1: {
      titleEn: 'Income Tax e-Nivaran & Aaykar Sampark Kendra',
      titleTe: 'ఆదాయపు పన్ను e-Nivaran & హెల్ప్‌లైన్',
      actionEn:
        'Submit a grievance under e-Nivaran on incometax.gov.in quoting your 15-digit PAN acknowledgement number or call 1800-103-0025.',
      actionTe:
        '15-అంకెల పాన్ రసీదు నంబర్‌తో incometax.gov.in లో e-Nivaran ఫిర్యాదు నమోదు చేయండి లేదా 1800-103-0025 కు కాల్ చేయండి.',
      portalUrl: 'https://www.incometax.gov.in/iec/foportal/',
      portalLabel: 'incometax.gov.in',
      helpline: '1800-103-0025',
    },
  }),
  makeProfile({
    slug: 'aadhaar-card-update',
    slaDays: 30,
    authorityLevel: 'CENTRAL',
    departmentEn: 'Unique Identification Authority of India (UIDAI — Regional Office Hyderabad)',
    departmentTe: 'భారత విశిష్ట గుర్తింపు ప్రాధికార సంస్థ (UIDAI — హైదరాబాద్)',
    pioDesignationEn: 'Central Public Information Officer (CPIO), UIDAI Regional Office, Hyderabad',
    grievanceEmail: 'help@uidai.gov.in',
    helpline: '1947',
    level1: {
      titleEn: 'UIDAI Toll-Free 1947 & myAadhaar Grievance Portal',
      titleTe: 'UIDAI టోల్-ఫ్రీ 1947 & myAadhaar ఫిర్యాదు',
      actionEn:
        'Check exact URN/SRN rejection reason on myaadhaar.uidai.gov.in → File a Complaint, or call 1947 with your 14-digit URN.',
      actionTe:
        '14-అంకెల URN తో myaadhaar.uidai.gov.in → File a Complaint లో ఫిర్యాదు చేయండి లేదా 1947 కు కాల్ చేయండి.',
      portalUrl: 'https://myaadhaar.uidai.gov.in',
      portalLabel: 'myaadhaar.uidai.gov.in',
      helpline: '1947',
    },
  }),
  makeProfile({
    slug: 'voter-id-card',
    slaDays: 30,
    authorityLevel: 'CENTRAL',
    departmentEn: 'Election Commission of India (Electoral Registration Officer — ERO)',
    departmentTe: 'భారత ఎన్నికల సంఘం (ఎలక్టోరల్ రిజిస్ట్రేషన్ అధికారి — ERO)',
    pioDesignationEn: 'Public Information Officer (PIO), Office of the Electoral Registration Officer (ERO)',
    grievanceEmail: 'complaints@eci.gov.in',
    helpline: '1950',
    level1: {
      titleEn: 'ECI National Grievance Portal (NGSP) & Helpline 1950',
      titleTe: 'ECI ఫిర్యాదు పోర్టల్ (NGSP) & హెల్ప్‌లైన్ 1950',
      actionEn:
        'Track Reference ID on voters.eci.gov.in and file an official complaint on NGSP or call Voter Helpline 1950 if BLO verification is overdue.',
      actionTe:
        'voters.eci.gov.in లో రిఫరెన్స్ ఐడి చూసి, BLO పరిశీలన ఆలస్యమైతే 1950 కు కాల్ చేసి ఫిర్యాదు నమోదు చేయండి.',
      portalUrl: 'https://voters.eci.gov.in',
      portalLabel: 'voters.eci.gov.in',
      helpline: '1950',
    },
  }),
  makeProfile({
    slug: 'abha-aarogyasri-health-card',
    slaDays: 7,
    authorityLevel: 'STATE_TS',
    defaultTsRtiTier: 'DISTRICT_STATE',
    departmentEn: 'Rajiv Aarogyasri Health Care Trust (Government of Telangana)',
    departmentTe: 'రాజీవ్ ఆరోగ్యశ్రీ హెల్త్ కేర్ ట్రస్ట్ (తెలంగాణ ప్రభుత్వం)',
    pioDesignationEn: 'Public Information Officer (PIO), Aarogyasri Health Care Trust, Hyderabad',
    grievanceEmail: 'asri_grievance@telangana.gov.in',
    helpline: '104',
    level1: {
      titleEn: 'Telangana Aarogyasri 24×7 Helpline (104) & Hospital Aarogyamitra Desk',
      titleTe: 'తెలంగాణ ఆరోగ్యశ్రీ 24×7 హెల్ప్‌లైన్ (104) & ఆరోగ్యమిత్ర డెస్క్',
      actionEn:
        'Call 104 immediately if a network hospital delays cashless pre-authorization or denies eligible Telangana Rajiv Aarogyasri coverage.',
      actionTe:
        'నెట్‌వర్క్ ఆసుపత్రి నగదు రహిత చికిత్సను ఆలస్యం చేసినా లేదా తెలంగాణ రాజీవ్ ఆరోగ్యశ్రీని నిరాకరించినా వెంటనే 104 కు కాల్ చేయండి.',
      portalUrl: 'https://aarogyasri.telangana.gov.in',
      portalLabel: 'aarogyasri.telangana.gov.in',
      helpline: '104',
    },
    authorityVariants: [
      makeVariant({
        id: 'aarogyasri-state',
        labelEn: 'Telangana Rajiv Aarogyasri (State)',
        labelTe: 'తెలంగాణ రాజీవ్ ఆరోగ్యశ్రీ (రాష్ట్రం)',
        authorityLevel: 'STATE_TS',
        defaultTsRtiTier: 'DISTRICT_STATE',
        departmentEn: 'Rajiv Aarogyasri Health Care Trust (Government of Telangana)',
        departmentTe: 'రాజీవ్ ఆరోగ్యశ్రీ హెల్త్ కేర్ ట్రస్ట్ (తెలంగాణ ప్రభుత్వం)',
        pioDesignationEn: 'Public Information Officer (PIO), Aarogyasri Health Care Trust, Hyderabad',
        grievanceEmail: 'asri_grievance@telangana.gov.in',
        helpline: '104',
        level1: {
          titleEn: 'Telangana Aarogyasri 24×7 Helpline (104) & Hospital Aarogyamitra Desk',
          titleTe: 'తెలంగాణ ఆరోగ్యశ్రీ 24×7 హెల్ప్‌లైన్ (104) & ఆరోగ్యమిత్ర డెస్క్',
          actionEn:
            'Call 104 immediately if a network hospital delays cashless pre-authorization or denies eligible Telangana Rajiv Aarogyasri coverage.',
          actionTe:
            'నెట్‌వర్క్ ఆసుపత్రి నగదు రహిత చికిత్సను ఆలస్యం చేసినా లేదా తెలంగాణ రాజీవ్ ఆరోగ్యశ్రీని నిరాకరించినా వెంటనే 104 కు కాల్ చేయండి.',
          portalUrl: 'https://aarogyasri.telangana.gov.in',
          portalLabel: 'aarogyasri.telangana.gov.in',
          helpline: '104',
        },
      }),
      makeVariant({
        id: 'abha-central',
        labelEn: 'National ABHA Health ID (Central NHA)',
        labelTe: 'జాతీయ ABHA హెల్త్ ఐడి (కేంద్ర NHA)',
        authorityLevel: 'CENTRAL',
        departmentEn: 'National Health Authority (NHA / ABDM), Ministry of Health & Family Welfare',
        departmentTe: 'నేషనల్ హెల్త్ అథారిటీ (NHA / ABDM), కేంద్ర ఆరోగ్య మంత్రిత్వ శాఖ',
        pioDesignationEn: 'Central Public Information Officer (CPIO), National Health Authority (ABDM), New Delhi',
        grievanceEmail: 'abdm@nha.gov.in',
        helpline: '1800-11-4477',
        level1: {
          titleEn: 'National Health Authority (ABDM) Helpline (1800-11-4477 / 14555)',
          titleTe: 'నేషనల్ హెల్త్ అథారిటీ (ABDM) హెల్ప్‌లైన్ (1800-11-4477 / 14555)',
          actionEn:
            'Call NHA ABDM Toll-Free 1800-11-4477 (or 14555) or raise a grievance on abha.abdm.gov.in for ABHA 14-digit ID linking, demographic correction, or deletion issues.',
          actionTe:
            'ABHA 14-అంకెల ఐడి లింకింగ్, వివరాల సవరణ లేదా సాంకేతిక సమస్యలకు 1800-11-4477 (లేదా 14555) కు కాల్ చేసి abha.abdm.gov.in లో ఫిర్యాదు చేయండి.',
          portalUrl: 'https://abha.abdm.gov.in',
          portalLabel: 'abha.abdm.gov.in',
          helpline: '1800-11-4477',
        },
      }),
    ],
  }),
  makeProfile({
    slug: 'digilocker-setup',
    slaDays: 1,
    authorityLevel: 'CENTRAL',
    departmentEn: 'Ministry of Electronics & IT (NeGD — DigiLocker Support)',
    departmentTe: 'కేంద్ర ఎలక్ట్రానిక్స్ & ఐటీ మంత్రిత్వ శాఖ (NeGD — డిజిలాకర్)',
    pioDesignationEn: 'Central Public Information Officer (CPIO), National e-Governance Division (NeGD), MeitY',
    grievanceEmail: 'support@digitallocker.gov.in',
    helpline: '1800-11-1555',
    level1: {
      titleEn: 'DigiLocker Official Helpdesk & Issuer Pull Ticket',
      titleTe: 'డిజిలాకర్ అధికారిక హెల్ప్‌డెస్క్ & ఇష్యూయర్ టికెట్',
      actionEn:
        'Raise a support ticket at support.digilocker.gov.in with your issuer name (TS SSC / TSBIE / MoRTH / MeeSeva) and screenshot of the error message.',
      actionTe:
        'support.digilocker.gov.in లో మీ శాఖ పేరు (TS SSC / TSBIE / MoRTH / మీసేవ) మరియు ఎర్రర్ స్క్రీన్‌షాట్‌తో టికెట్ నమోదు చేయండి.',
      portalUrl: 'https://www.digilocker.gov.in',
      portalLabel: 'digilocker.gov.in',
      helpline: '1800-11-1555',
    },
  }),
  makeProfile({
    slug: 'apaar-abc-student-id',
    slaDays: 7,
    authorityLevel: 'CENTRAL',
    departmentEn: 'Ministry of Education (APAAR / National Academic Depository — ABC)',
    departmentTe: 'కేంద్ర విద్యా మంత్రిత్వ శాఖ (APAAR / నేషనల్ అకడమిక్ డిపాజిటరీ — ABC)',
    pioDesignationEn: 'Central Public Information Officer (CPIO), Department of School / Higher Education, MoE',
    grievanceEmail: 'nad-support@digilocker.gov.in',
    helpline: '1800-889-3511',
    level1: {
      titleEn: 'APAAR / ABC Toll-Free Helpline (1800-889-3511) & School/College Nodal Cell',
      titleTe: 'APAAR / ABC టోల్-ఫ్రీ హెల్ప్‌లైన్ (1800-889-3511) & విద్యా సంస్థ నోడల్ సెల్',
      actionEn:
        'Call 1800-889-3511 or check UDISE+ / University NAD demographic verification status via your school headmaster or college exam cell.',
      actionTe:
        '1800-889-3511 కు కాల్ చేయండి లేదా మీ స్కూల్ హెడ్‌మాస్టర్ / కాలేజీ ఎగ్జామ్ సెల్ ద్వారా UDISE+ / NAD స్టేటస్ తనిఖీ చేయండి.',
      portalUrl: 'https://apaar.education.gov.in',
      portalLabel: 'apaar.education.gov.in',
      helpline: '1800-889-3511',
    },
  }),
  makeProfile({
    slug: 'telangana-ews-certificate',
    slaDays: 15,
    authorityLevel: 'STATE_TS',
    defaultTsRtiTier: 'MANDAL',
    departmentEn: 'Telangana Revenue Department (MRO / Tahsildar — EWS / EBC MeeSeva)',
    departmentTe: 'తెలంగాణ రెవెన్యూ శాఖ (తహసీల్దార్ / MRO — EWS / EBC మీసేవ)',
    pioDesignationEn: 'Public Information Officer (PIO), Office of the Tahsildar / Mandal Revenue Officer',
    grievanceEmail: 'meesevasupport@telangana.gov.in',
    helpline: '1100',
    level1: {
      titleEn: 'MeeSeva Helpline (1100) & Mandal Tahsildar Follow-Up',
      titleTe: 'మీసేవ హెల్ప్‌లైన్ (1100) & మండల తహసీల్దార్ ఫాలో-అప్',
      actionEn:
        'Check Transaction ID remarks on ts.meeseva.telangana.gov.in to confirm whether the RI field report is pending and log a grievance via MeeSeva 1100.',
      actionTe:
        'ts.meeseva.telangana.gov.in లో RI ఫీల్డ్ రిపోర్ట్ పెండింగ్ ఉందో చూసి మీసేవ 1100 ద్వారా ఫిర్యాదు నమోదు చేయండి.',
      portalUrl: 'https://ts.meeseva.telangana.gov.in',
      portalLabel: 'ts.meeseva.telangana.gov.in',
      helpline: '1100',
    },
  }),
  makeProfile({
    slug: 'telangana-death-certificate',
    slaDays: 15,
    authorityLevel: 'STATE_TS',
    defaultTsRtiTier: 'DISTRICT_STATE',
    departmentEn: 'GHMC / Telangana Municipal Administration (CDMA — Registrar of Deaths)',
    departmentTe: 'GHMC / తెలంగాణ మున్సిపల్ శాఖ (CDMA — మరణ నమోదు రిజిస్ట్రార్)',
    pioDesignationEn: 'Public Information Officer (PIO), Registrar of Births & Deaths (GHMC / Municipality)',
    grievanceEmail: 'commissioner-ghmc@telangana.gov.in',
    helpline: '040-21111111',
    level1: {
      titleEn: 'GHMC Citizen Helpline (040-21111111) / Municipal Medical Officer Desk',
      titleTe: 'GHMC హెల్ప్‌లైన్ (040-21111111) / మున్సిపల్ హెల్త్ ఆఫీసర్',
      actionEn:
        'Quote your MeeSeva/Hospital Form 4 acknowledgement number to GHMC Helpline (040-21111111) or your Municipal Registrar (CDMA) to expedite pending approval.',
      actionTe:
        'మీసేవ లేదా ఆసుపత్రి ఫారమ్ 4 రసీదు నంబర్‌తో GHMC హెల్ప్‌లైన్ (040-21111111) లేదా మున్సిపల్ రిజిస్ట్రార్‌కు ఫిర్యాదు చేయండి.',
      portalUrl: 'https://cdma.telangana.gov.in',
      portalLabel: 'cdma.telangana.gov.in',
      helpline: '040-21111111',
    },
  }),
  makeProfile({
    slug: 'telangana-family-member-certificate',
    slaDays: 15,
    authorityLevel: 'STATE_TS',
    defaultTsRtiTier: 'MANDAL',
    departmentEn: 'Telangana Revenue Department (MRO / Tahsildar — Family Member Certificate)',
    departmentTe: 'తెలంగాణ రెవెన్యూ శాఖ (తహసీల్దార్ / MRO — కుటుంబ సభ్యుల పత్రం)',
    pioDesignationEn: 'Public Information Officer (PIO), Office of the Tahsildar / Mandal Revenue Officer',
    grievanceEmail: 'meesevasupport@telangana.gov.in',
    helpline: '1100',
    level1: {
      titleEn: 'MeeSeva Helpline (1100) & Mandal RI Inquiry Status',
      titleTe: 'మీసేవ హెల్ప్‌లైన్ (1100) & మండల RI విచారణ స్టేటస్',
      actionEn:
        'Verify your Transaction ID on ts.meeseva.telangana.gov.in to see whether Panchanama / RI field inquiry is pending, and escalate via MeeSeva 1100.',
      actionTe:
        'ts.meeseva.telangana.gov.in లో పంచనామా / RI క్షేత్ర విచారణ పెండింగ్ ఉందో చూసి మీసేవ 1100 లో ఫిర్యాదు చేయండి.',
      portalUrl: 'https://ts.meeseva.telangana.gov.in',
      portalLabel: 'ts.meeseva.telangana.gov.in',
      helpline: '1100',
    },
  }),
  makeProfile({
    slug: 'telangana-gruha-jyothi',
    slaDays: 30,
    authorityLevel: 'STATE_TS',
    defaultTsRtiTier: 'MANDAL',
    departmentEn: 'Telangana Energy Department (TGSPDCL / TGNPDCL & Praja Palana Seva Kendra)',
    departmentTe: 'తెలంగాణ విద్యుత్ శాఖ (TGSPDCL / TGNPDCL & ప్రజాపాలన సేవా కేంద్రం)',
    pioDesignationEn: 'Public Information Officer (PIO), Office of the MPDO / Municipal Commissioner / ADE DISCOM',
    grievanceEmail: 'meesevasupport@telangana.gov.in',
    helpline: '1912',
    level1: {
      titleEn: 'Electricity Helpline (1912) & Praja Palana Seva Kendra Check',
      titleTe: 'విద్యుత్ హెల్ప్‌లైన్ (1912) & ప్రజాపాలన సేవా కేంద్రం తనిఖీ',
      actionEn:
        'Check Gruha Jyothi linking status at your MPDO / Ward Office Praja Palana Seva Kendra with your USC Number and FSC Ration Card, or call DISCOM helpline 1912.',
      actionTe:
        'మీ USC నంబర్ మరియు రేషన్ కార్డుతో MPDO / వార్డు ప్రజాపాలన సేవా కేంద్రంలో స్టేటస్ తనిఖీ చేయండి లేదా 1912 కు కాల్ చేయండి.',
      portalUrl: 'https://prajapalana.telangana.gov.in',
      portalLabel: 'prajapalana.telangana.gov.in',
      helpline: '1912',
    },
  }),
  makeProfile({
    slug: 'telangana-mahalakshmi-scheme',
    slaDays: 30,
    authorityLevel: 'STATE_TS',
    defaultTsRtiTier: 'MANDAL',
    departmentEn: 'Telangana Civil Supplies & Transport Department (Mahalakshmi Scheme)',
    departmentTe: 'తెలంగాణ పౌర సరఫరాలు & రవాణా శాఖ (మహాలక్ష్మి పథకం)',
    pioDesignationEn: 'Public Information Officer (PIO), Office of the District Civil Supplies Officer / MPDO',
    grievanceEmail: 'commr_cs@telangana.gov.in',
    helpline: '1967',
    level1: {
      titleEn: 'Civil Supplies Helpline (1967) & Praja Palana LPG Linking Check',
      titleTe: 'పౌర సరఫరాల హెల్ప్‌లైన్ (1967) & ప్రజాపాలన LPG లింకింగ్ తనిఖీ',
      actionEn:
        'Verify your 17-digit LPG Consumer ID & e-KYC status at your MPDO/Ward Praja Palana Seva Kendra and escalate delayed ₹500 LPG subsidy on helpline 1967.',
      actionTe:
        'మీ 17-అంకెల LPG ID మరియు e-KYC స్టేటస్‌ను ప్రజాపాలన సేవా కేంద్రంలో తనిఖీ చేసి, సబ్సిడీ ఆలస్యమైతే 1967 కు ఫిర్యాదు చేయండి.',
      portalUrl: 'https://prajapalana.telangana.gov.in',
      portalLabel: 'prajapalana.telangana.gov.in',
      helpline: '1967',
    },
  }),
  makeProfile({
    slug: 'telangana-indiramma-indlu',
    slaDays: 60,
    authorityLevel: 'STATE_TS',
    defaultTsRtiTier: 'MANDAL',
    departmentEn: 'Telangana Housing Corporation Limited (Indiramma Indlu)',
    departmentTe: 'తెలంగాణ హౌసింగ్ కార్పొరేషన్ (ఇందిరమ్మ ఇండ్లు పథకం)',
    pioDesignationEn: 'Public Information Officer (PIO), Project Director (Housing) / MPDO',
    grievanceEmail: 'md_tshcl@telangana.gov.in',
    helpline: '1800-599-5991',
    level1: {
      titleEn: 'Indiramma Indlu Toll-Free Helpline (1800-599-5991) & Portal Status',
      titleTe: 'ఇందిరమ్మ ఇండ్లు టోల్-ఫ్రీ హెల్ప్‌లైన్ (1800-599-5991) & పోర్టల్ స్టేటస్',
      actionEn:
        'Check L1/L2/L3 survey status and milestone payment release on indirammaindlu.telangana.gov.in or report delays/bribery demands on 1800-599-5991.',
      actionTe:
        'indirammaindlu.telangana.gov.in లో L1/L2 స్టేటస్ మరియు బిల్లుల విడుదల చూసి, ఆలస్యం లేదా లంచం డిమాండ్లపై 1800-599-5991 కు ఫిర్యాదు చేయండి.',
      portalUrl: 'https://indirammaindlu.telangana.gov.in',
      portalLabel: 'indirammaindlu.telangana.gov.in',
      helpline: '1800-599-5991',
    },
  }),
  makeProfile({
    slug: 'telangana-kalyana-lakshmi',
    slaDays: 60,
    authorityLevel: 'STATE_TS',
    defaultTsRtiTier: 'MANDAL',
    departmentEn: 'Telangana Welfare & Revenue Department (Kalyana Lakshmi / Shaadi Mubarak — ePASS)',
    departmentTe: 'తెలంగాణ సంక్షేమ & రెవెన్యూ శాఖ (కళ్యాణ లక్ష్మి / షాదీ ముబారక్ — ePASS)',
    pioDesignationEn: 'Public Information Officer (PIO), Office of the Tahsildar / District Welfare Officer',
    grievanceEmail: 'help.telanganaepass@cgg.gov.in',
    helpline: '040-23390228',
    level1: {
      titleEn: 'ePASS Application Status & Mandal Tahsildar Verification Check',
      titleTe: 'ePASS అప్లికేషన్ స్టేటస్ & మండల తహసీల్దార్ పరిశీలన తనిఖీ',
      actionEn:
        'Track your Kalyana Lakshmi / Shaadi Mubarak Application ID on telanganaepass.cgg.gov.in to confirm whether pending at RI inquiry, Tahsildar approval, or RDO cheque sanction.',
      actionTe:
        'telanganaepass.cgg.gov.in లో అప్లికేషన్ ఐడితో RI విచారణ, తహసీల్దార్ ఆమోదం లేదా RDO చెక్ మంజూరు స్థితి తనిఖీ చేయండి.',
      portalUrl: 'https://telanganaepass.cgg.gov.in',
      portalLabel: 'telanganaepass.cgg.gov.in',
      helpline: '040-23390228',
    },
  }),
  makeProfile({
    slug: 'telangana-cheyutha-pension',
    slaDays: 30,
    authorityLevel: 'STATE_TS',
    defaultTsRtiTier: 'MANDAL',
    departmentEn: 'Telangana SERP / Rural Development Department (Cheyutha / Aasara Pensions)',
    departmentTe: 'తెలంగాణ SERP / గ్రామీణాభివృద్ధి శాఖ (చేయూత / ఆసరా పెన్షన్లు)',
    pioDesignationEn: 'Public Information Officer (PIO), Office of the MPDO / Municipal Commissioner (SERP Cell)',
    grievanceEmail: 'ceoserp@telangana.gov.in',
    helpline: '1100',
    level1: {
      titleEn: 'MPDO / Ward Office Pension Desk & Helpline 1100',
      titleTe: 'MPDO / వార్డు ఆఫీస్ పెన్షన్ డెస్క్ & హెల్ప్‌లైన్ 1100',
      actionEn:
        'Verify your Pension ID, Aadhaar-bank seeding, or SADAREM mapping at your Gram Panchayat / MPDO / Ward Office and log a grievance if monthly credit stopped.',
      actionTe:
        'మీ పెన్షన్ ఐడి, ఆధార్-బ్యాంక్ సీడింగ్ లేదా SADAREM స్థితిని MPDO / వార్డు ఆఫీసులో తనిఖీ చేసి, పెన్షన్ నిలిచిపోతే ఫిర్యాదు చేయండి.',
      portalUrl: 'https://cheyutha.telangana.gov.in',
      portalLabel: 'cheyutha.telangana.gov.in',
      helpline: '1100',
    },
  }),
  makeProfile({
    slug: 'telangana-rythu-bharosa',
    slaDays: 30,
    authorityLevel: 'STATE_TS',
    defaultTsRtiTier: 'MANDAL',
    departmentEn: 'Telangana Agriculture Department (Rythu Bharosa — AEO / MAO)',
    departmentTe: 'తెలంగాణ వ్యవసాయ శాఖ (రైతు భరోసా — AEO / MAO)',
    pioDesignationEn: 'Public Information Officer (PIO), Mandal Agriculture Officer (MAO) / District Agriculture Officer',
    grievanceEmail: 'comag-ts@nic.in',
    helpline: '1800-425-1110',
    level1: {
      titleEn: 'Mandal Agriculture Officer (AEO/MAO) & Kisan Helpline (1800-425-1110)',
      titleTe: 'మండల వ్యవసాయ అధికారి (AEO/MAO) & రైతు హెల్ప్‌లైన్ (1800-425-1110)',
      actionEn:
        'Check your Pattadar Passbook & NPCI DBT credit status with your cluster AEO at Rythu Vedika or call 1800-425-1110 if seasonal credit failed.',
      actionTe:
        'రైతు వేదికలోని మీ క్లస్టర్ AEO వద్ద పట్టాదార్ పాస్‌బుక్ మరియు NPCI DBT స్టేటస్ చూసి, జమ కాకపోతే 1800-425-1110 కు కాల్ చేయండి.',
      portalUrl: 'https://rythubharosa.telangana.gov.in',
      portalLabel: 'rythubharosa.telangana.gov.in',
      helpline: '1800-425-1110',
    },
  }),
  makeProfile({
    slug: 'telangana-rajiv-yuva-vikasam',
    slaDays: 60,
    authorityLevel: 'STATE_TS',
    defaultTsRtiTier: 'DISTRICT_STATE',
    departmentEn: 'Telangana SC / ST / BC / Minority / EBC Finance Corporations (TGOBMMS — Rajiv Yuva Vikasam)',
    departmentTe: 'తెలంగాణ SC / ST / BC / మైనారిటీ / EBC కార్పొరేషన్లు (రాజీవ్ యువ వికాసం)',
    pioDesignationEn: 'Public Information Officer (PIO), Executive Director — District Welfare Finance Corporation',
    grievanceEmail: 'helpdesk.tgobmms@cgg.gov.in',
    helpline: '040-23120334',
    level1: {
      titleEn: 'TGOBMMS Helpdesk (040-23120334) & Mandal Screening Committee Check',
      titleTe: 'TGOBMMS హెల్ప్‌డెస్క్ (040-23120334) & మండల కమిటీ తనిఖీ',
      actionEn:
        'Check application screening status and bank consent on tgobmmsnew.cgg.gov.in or call the official Rajiv Yuva Vikasam helpdesk at 040-23120334.',
      actionTe:
        'tgobmmsnew.cgg.gov.in లో స్క్రీనింగ్ మరియు బ్యాంక్ ఆమోద స్థితి చూసి, ఆలస్యమైతే 040-23120334 హెల్ప్‌డెస్క్‌కు కాల్ చేయండి.',
      portalUrl: 'https://tgobmmsnew.cgg.gov.in',
      portalLabel: 'tgobmmsnew.cgg.gov.in',
      helpline: '040-23120334',
    },
  }),
  makeProfile({
    slug: 'pm-kisan-samman-nidhi',
    slaDays: 30,
    authorityLevel: 'CENTRAL',
    departmentEn: 'Ministry of Agriculture & Farmers Welfare (PM-KISAN Cell)',
    departmentTe: 'కేంద్ర వ్యవసాయ & రైతు సంక్షేమ మంత్రిత్వ శాఖ (PM-KISAN విభాగం)',
    pioDesignationEn: 'Central Public Information Officer (CPIO), PM-KISAN Division, Department of Agriculture & Farmers Welfare',
    grievanceEmail: 'pmkisan-ict@gov.in',
    helpline: '155261',
    level1: {
      titleEn: 'PM-KISAN Helpdesk (155261 / 1800-11-5526) & Know Your Status Check',
      titleTe: 'PM-KISAN హెల్ప్‌డెస్క్ (155261) & స్టేటస్ తనిఖీ',
      actionEn:
        'Check e-KYC, Land Seeding, and Aadhaar Bank Seeding flags under "Know Your Status" on pmkisan.gov.in and register a query via the PM-KISAN Help Desk or helpline 155261.',
      actionTe:
        'pmkisan.gov.in లో "Know Your Status" ద్వారా e-KYC, భూమి సీడింగ్ మరియు బ్యాంక్ సీడింగ్ తనిఖీ చేసి 155261 కు ఫిర్యాదు చేయండి.',
      portalUrl: 'https://pmkisan.gov.in',
      portalLabel: 'pmkisan.gov.in',
      helpline: '155261',
    },
  }),
  makeProfile({
    slug: 'pm-ujjwala-yojana',
    slaDays: 15,
    authorityLevel: 'CENTRAL',
    departmentEn: 'Ministry of Petroleum & Natural Gas (PMUY — IOCL / BPCL / HPCL)',
    departmentTe: 'కేంద్ర పెట్రోలియం & సహజ వాయువు మంత్రిత్వ శాఖ (PM ఉజ్వల యోజన)',
    pioDesignationEn: 'Central Public Information Officer (CPIO), LPG Division, Ministry of Petroleum & Natural Gas',
    grievanceEmail: 'pmuy@petroleum.nic.in',
    helpline: '1800-266-6696',
    level1: {
      titleEn: 'PMUY Toll-Free Helpline (1800-266-6696) & OMC Distributor Escalation',
      titleTe: 'PMUY టోల్-ఫ్రీ హెల్ప్‌లైన్ (1800-266-6696) & గ్యాస్ కంపెనీ ఫిర్యాదు',
      actionEn:
        'Report pending LPG connection issuance or illegal deposit/stove-bundling demands by a gas agency on PMUY helpline 1800-266-6696 or mylpg.in.',
      actionTe:
        'గ్యాస్ కనెక్షన్ ఆలస్యం లేదా అక్రమంగా డిపాజిట్/స్టవ్ డబ్బు అడిగితే 1800-266-6696 టోల్-ఫ్రీ నంబర్‌లో ఫిర్యాదు చేయండి.',
      portalUrl: 'https://www.pmuy.gov.in',
      portalLabel: 'pmuy.gov.in',
      helpline: '1800-266-6696',
    },
  }),
  makeProfile({
    slug: 'pm-awas-yojana',
    slaDays: 90,
    authorityLevel: 'CENTRAL',
    departmentEn: 'Ministry of Housing & Urban Affairs (PMAY-U 2.0) / Ministry of Rural Development (PMAY-G)',
    departmentTe: 'కేంద్ర గృహ నిర్మాణ & పట్టణ/గ్రామీణ అభివృద్ధి మంత్రిత్వ శాఖ (PMAY)',
    pioDesignationEn: 'Central Public Information Officer (CPIO), Housing for All (HFA) Directorate, MoHUA / MoRD',
    grievanceEmail: 'pmaymis-mhupa@gov.in',
    helpline: '1800-11-6446',
    level1: {
      titleEn: 'PMAY Tracking & Toll-Free Helpline (1800-11-6446 / 1800-11-3377)',
      titleTe: 'PMAY ట్రాకింగ్ & టోల్-ఫ్రీ హెల్ప్‌లైన్ (1800-11-6446)',
      actionEn:
        'Track your Assessment ID / AwaasSoft registration on pmay-urban.gov.in (or pmayg.nic.in) and call 1800-11-6446 for delayed ULB verification or interest subsidy.',
      actionTe:
        'pmay-urban.gov.in లేదా pmayg.nic.in లో మీ అప్లికేషన్ స్టేటస్ చూసి, సబ్సిడీ ఆలస్యమైతే 1800-11-6446 కు కాల్ చేయండి.',
      portalUrl: 'https://pmay-urban.gov.in',
      portalLabel: 'pmay-urban.gov.in',
      helpline: '1800-11-6446',
    },
  }),
  makeProfile({
    slug: 'atal-pension-yojana',
    slaDays: 7,
    authorityLevel: 'CENTRAL',
    departmentEn: 'Pension Fund Regulatory and Development Authority (PFRDA — Atal Pension Yojana)',
    departmentTe: 'పెన్షన్ ఫండ్ నియంత్రణ & అభివృద్ధి ప్రాధికార సంస్థ (PFRDA — అటల్ పెన్షన్ యోజన)',
    pioDesignationEn: 'Central Public Information Officer (CPIO), Atal Pension Yojana Division, PFRDA',
    grievanceEmail: 'info.cra@proteantech.in',
    helpline: '1800-110-069',
    level1: {
      titleEn: 'APY Toll-Free Helpline (1800-110-069) & CGMS Grievance Portal',
      titleTe: 'APY టోల్-ఫ్రీ హెల్ప్‌లైన్ (1800-110-069) & CGMS ఫిర్యాదు పోర్టల్',
      actionEn:
        'Verify your 12-digit PRAN status on npscra.nsdl.co.in and lodge a complaint on PFRDA CGMS or call 1800-110-069 for missing auto-debit credits or delayed exit settlement.',
      actionTe:
        'npscra.nsdl.co.in లో మీ 12-అంకెల PRAN స్టేటస్ చూసి, ఖాతా లేదా పెన్షన్ సమస్యలకు 1800-110-069 కు కాల్ చేయండి.',
      portalUrl: 'https://www.npscra.nsdl.co.in',
      portalLabel: 'npscra.nsdl.co.in',
      helpline: '1800-110-069',
    },
  }),
  makeProfile({
    slug: 'sukanya-samriddhi-yojana',
    slaDays: 3,
    authorityLevel: 'CENTRAL',
    departmentEn: 'Department of Posts (India Post) / Department of Economic Affairs (Small Savings)',
    departmentTe: 'భారత తపాలా శాఖ (ఇండియా పోస్ట్) / చిన్న పొదుపు పథకాల విభాగం (SSY)',
    pioDesignationEn: 'Central Public Information Officer (CPIO), Superintendent of Post Offices / Nodal Bank Officer',
    grievanceEmail: 'ccc@indiapost.gov.in',
    helpline: '1800-266-6868',
    level1: {
      titleEn: 'India Post Helpline (1800-266-6868) & Branch Manager Escalation',
      titleTe: 'ఇండియా పోస్ట్ హెల్ప్‌లైన్ (1800-266-6868) & బ్రాంచ్ మేనేజర్ ఫిర్యాదు',
      actionEn:
        'Raise a complaint on indiapost.gov.in (or your bank grievance desk) if SSY account opening, passbook issuance, transfer, or premature closure is delayed.',
      actionTe:
        'SSY ఖాతా ప్రారంభం, పాస్‌బుక్ లేదా బదిలీ ఆలస్యమైతే indiapost.gov.in లో లేదా 1800-266-6868 హెల్ప్‌లైన్‌లో ఫిర్యాదు చేయండి.',
      portalUrl: 'https://www.indiapost.gov.in',
      portalLabel: 'indiapost.gov.in',
      helpline: '1800-266-6868',
    },
  }),
  makeProfile({
    slug: 'pm-svanidhi-loan',
    slaDays: 23,
    authorityLevel: 'CENTRAL',
    departmentEn: 'Ministry of Housing & Urban Affairs (PM SVANidhi — Street Vendors Micro-Credit)',
    departmentTe: 'కేంద్ర గృహ నిర్మాణ & పట్టణ వ్యవహారాల మంత్రిత్వ శాఖ (PM స్వనిధి)',
    pioDesignationEn: 'Central Public Information Officer (CPIO), PM SVANidhi Directorate, MoHUA',
    grievanceEmail: 'pmsvanidhi-mohua@gov.in',
    helpline: '1800-11-1979',
    level1: {
      titleEn: 'PM SVANidhi Toll-Free Helpline (1800-11-1979) & ULB / Bank Escalation',
      titleTe: 'PM స్వనిధి టోల్-ఫ్రీ హెల్ప్‌లైన్ (1800-11-1979) & ULB / బ్యాంక్ ఫిర్యాదు',
      actionEn:
        'Check Letter of Recommendation (LoR) or bank sanction status on pmsvanidhi.mohua.gov.in and report unfair collateral demands or delays on 1800-11-1979.',
      actionTe:
        'pmsvanidhi.mohua.gov.in లో LoR లేదా బ్యాంక్ లోన్ స్థితి చూసి, తాకట్టు డిమాండ్ లేదా ఆలస్యంపై 1800-11-1979 కు ఫిర్యాదు చేయండి.',
      portalUrl: 'https://pmsvanidhi.mohua.gov.in',
      portalLabel: 'pmsvanidhi.mohua.gov.in',
      helpline: '1800-11-1979',
    },
  }),
  makeProfile({
    slug: 'nsp-central-scholarships',
    slaDays: 45,
    authorityLevel: 'CENTRAL',
    departmentEn: 'Ministry of Electronics & IT / Respective Central Ministries (National Scholarship Portal)',
    departmentTe: 'కేంద్ర ప్రభుత్వ మంత్రిత్వ శాఖలు (నేషనల్ స్కాలర్‌షిప్ పోర్టల్ — NSP)',
    pioDesignationEn: 'Central Public Information Officer (CPIO), Scholarship Division — Concerned Central Ministry / NSP Cell',
    grievanceEmail: 'helpdesk@nsp.gov.in',
    helpline: '0120-6619540',
    level1: {
      titleEn: 'NSP Helpdesk (0120-6619540) & Institute / District Nodal Officer Escalation',
      titleTe: 'NSP హెల్ప్‌డెస్క్ (0120-6619540) & ఇన్‌స్టిట్యూట్ / జిల్లా నోడల్ అధికారి ఫిర్యాదు',
      actionEn:
        'Check your OTR application status on scholarships.gov.in to confirm if stuck at INO, DNO/SNO, or PFMS NPCI seeding, and email helpdesk@nsp.gov.in with your Application ID.',
      actionTe:
        'scholarships.gov.in లో మీ OTR దరఖాస్తు INO, DNO లేదా PFMS వద్ద ఆగిందో చూసి అప్లికేషన్ ఐడితో helpdesk@nsp.gov.in కు ఫిర్యాదు చేయండి.',
      portalUrl: 'https://scholarships.gov.in',
      portalLabel: 'scholarships.gov.in',
      helpline: '0120-6619540',
    },
  }),
  makeProfile({
    slug: 'telangana-bonafide-gap-certificate',
    slaDays: 7,
    authorityLevel: 'STATE_TS',
    defaultTsRtiTier: 'MANDAL',
    departmentEn: 'Telangana School / Higher Education & Revenue Department (Bonafide / MRO Residence)',
    departmentTe: 'తెలంగాణ విద్యా & రెవెన్యూ శాఖ (బోనఫైడ్ / MRO నివాస పత్రం)',
    pioDesignationEn: 'Public Information Officer (PIO), Mandal Education Officer (MEO) / Office of the Tahsildar',
    grievanceEmail: 'meesevasupport@telangana.gov.in',
    helpline: '1100',
    level1: {
      titleEn: 'MEO / DEO Office or MeeSeva Helpline (1100) Follow-Up',
      titleTe: 'MEO / DEO ఆఫీస్ లేదా మీసేవ హెల్ప్‌లైన్ (1100) ఫాలో-అప్',
      actionEn:
        'If a school/college refuses to issue Study/Bonafide records, escalate to the Mandal Education Officer (MEO) / DEO; for MeeSeva Residence fallback delays, call 1100.',
      actionTe:
        'పాఠశాల/కాలేజీ బోనఫైడ్ ఇవ్వకపోతే MEO/DEO కు ఫిర్యాదు చేయండి; మీసేవ నివాస పత్రం ఆలస్యమైతే 1100 కు కాల్ చేయండి.',
      portalUrl: 'https://ts.meeseva.telangana.gov.in',
      portalLabel: 'ts.meeseva.telangana.gov.in',
      helpline: '1100',
    },
  }),
  makeProfile({
    slug: 'telangana-deet-employment-exchange',
    slaDays: 1,
    authorityLevel: 'STATE_TS',
    defaultTsRtiTier: 'DISTRICT_STATE',
    departmentEn: 'Department of Employment and Training, Telangana (DEET / District Employment Exchange)',
    departmentTe: 'తెలంగాణ ఉపాధి & శిక్షణ శాఖ (DEET / జిల్లా ఎంప్లాయ్‌మెంట్ ఎక్స్ఛేంజ్)',
    pioDesignationEn: 'Public Information Officer (PIO), District Employment Officer (DET Telangana)',
    grievanceEmail: 'support@tsdeet.com',
    helpline: '040-23220309',
    level1: {
      titleEn: 'District Employment Officer Desk & DEET / NCS Support',
      titleTe: 'జిల్లా ఎంప్లాయ్‌మెంట్ అధికారి & DEET / NCS సపోర్ట్',
      actionEn:
        'Contact your District Employment Exchange with your X-10 registration slip & Aadhaar if qualification upgrade, seniority check, or renewal fails on deet.telangana.gov.in.',
      actionTe:
        'deet.telangana.gov.in లో X-10 రెన్యూవల్ లేదా అర్హత అప్‌గ్రేడ్ ఆలస్యమైతే ఆధార్ & X-10 స్లిప్‌తో జిల్లా ఎంప్లాయ్‌మెంట్ ఆఫీస్‌ను సంప్రదించండి.',
      portalUrl: 'https://deet.telangana.gov.in',
      portalLabel: 'deet.telangana.gov.in',
      helpline: '040-23220309',
    },
  }),
  makeProfile({
    slug: 'pm-vidyalaxmi-education-loan',
    slaDays: 30,
    authorityLevel: 'CENTRAL',
    departmentEn: 'Department of Higher Education, Ministry of Education & RBI Banking Ombudsman (PM-Vidyalaxmi)',
    departmentTe: 'కేంద్ర ఉన్నత విద్యా విభాగం & బ్యాంకింగ్ అంబుడ్స్‌మన్ (PM-విద్యాలక్ష్మి)',
    pioDesignationEn: 'Central Public Information Officer (CPIO), Department of Higher Education / Nodal Bank Grievance Cell',
    grievanceEmail: 'support@pmvidyalaxmi.co.in',
    helpline: '1800-11-0001',
    level1: {
      titleEn: 'PM-Vidyalaxmi Portal Grievance & Bank Regional Nodal Officer',
      titleTe: 'PM-విద్యాలక్ష్మి పోర్టల్ ఫిర్యాదు & బ్యాంక్ రీజినల్ నోడల్ అధికారి',
      actionEn:
        'Track your bank sanction status on pmvidyalaxmi.co.in; if a branch illegally demands collateral for a notified QHEI admission or delays past 15–30 days, escalate to the Bank Zonal Office & RBI CMS.',
      actionTe:
        'pmvidyalaxmi.co.in లో స్టేటస్ చూసి, QHEI సీటుకు బ్యాంక్ అక్రమంగా తాకట్టు అడిగితే లేదా ఆలస్యం చేస్తే బ్యాంక్ జోనల్ ఆఫీస్ & RBI CMS కు ఫిర్యాదు చేయండి.',
      portalUrl: 'https://pmvidyalaxmi.co.in',
      portalLabel: 'pmvidyalaxmi.co.in',
      helpline: '1800-11-0001',
    },
  }),
  makeProfile({
    slug: 'telangana-overseas-scholarship',
    slaDays: 60,
    authorityLevel: 'STATE_TS',
    defaultTsRtiTier: 'DISTRICT_STATE',
    departmentEn: 'Telangana SC / ST / BC / Minority Welfare Directorates (Overseas Scholarship — ePASS)',
    departmentTe: 'తెలంగాణ SC / ST / BC / మైనారిటీ సంక్షేమ డైరెక్టరేట్లు (ఓవర్సీస్ స్కాలర్‌షిప్)',
    pioDesignationEn: 'Public Information Officer (PIO), Commissioner / Director of Concerned Welfare Department, Hyderabad',
    grievanceEmail: 'help.telanganaepass@cgg.gov.in',
    helpline: '040-23390228',
    level1: {
      titleEn: 'ePASS Overseas Helpdesk (040-23390228) & Welfare Directorate Follow-Up',
      titleTe: 'ePASS ఓవర్సీస్ హెల్ప్‌డెస్క్ (040-23390228) & సంక్షేమ డైరెక్టరేట్ ఫాలో-అప్',
      actionEn:
        'Verify your Overseas Application ID screening status & installment release on telanganaepass.cgg.gov.in and file an official ePASS grievance if installment disbursement is overdue.',
      actionTe:
        'telanganaepass.cgg.gov.in లో ఓవర్సీస్ స్క్రీనింగ్ & వాయిదా విడుదల స్థితి చూసి, ఆలస్యమైతే ePASS గ్రీవెన్స్ నమోదు చేయండి.',
      portalUrl: 'https://telanganaepass.cgg.gov.in',
      portalLabel: 'telanganaepass.cgg.gov.in',
      helpline: '040-23390228',
    },
  }),
  makeProfile({
    slug: 'ayushman-bharat-vay-vandana',
    slaDays: 7,
    authorityLevel: 'CENTRAL',
    departmentEn: 'National Health Authority (NHA — Ayushman Bharat PM-JAY & Vay Vandana)',
    departmentTe: 'నేషనల్ హెల్త్ అథారిటీ (NHA — ఆయుష్మాన్ భారత్ PM-JAY & వయ వందన)',
    pioDesignationEn: 'Central Public Information Officer (CPIO), National Health Authority (NHA), New Delhi',
    grievanceEmail: 'webmaster-pmjay@nha.gov.in',
    helpline: '14555',
    level1: {
      titleEn: 'National Toll-Free Helpline (14555) & NHA CGMS Portal',
      titleTe: 'జాతీయ టోల్-ఫ్రీ హెల్ప్‌లైన్ (14555) & NHA ఫిర్యాదు పోర్టల్',
      actionEn:
        'Call 14555 (24×7) or submit a grievance on cgrms.pmjay.gov.in / beneficiary.nha.gov.in if your 70+ Vay Vandana card approval or cashless hospital admission is delayed or denied.',
      actionTe:
        '70+ వయ వందన కార్డు ఆమోదం లేదా ఆసుపత్రిలో నగదు రహిత చికిత్స నిరాకరిస్తే వెంటనే 14555 కు కాల్ చేయండి లేదా NHA పోర్టల్‌లో ఫిర్యాదు చేయండి.',
      portalUrl: 'https://beneficiary.nha.gov.in',
      portalLabel: 'beneficiary.nha.gov.in',
      helpline: '14555',
    },
  }),
  makeProfile({
    slug: 'telangana-sadarem-udid-card',
    slaDays: 30,
    authorityLevel: 'STATE_TS',
    defaultTsRtiTier: 'DISTRICT_STATE',
    departmentEn: 'Telangana SERP / Dept. for Empowerment of Persons with Disabilities (SADAREM & UDID)',
    departmentTe: 'తెలంగాణ దివ్యాంగుల సంక్షేమ శాఖ & SERP (సదరం / UDID)',
    pioDesignationEn: 'Public Information Officer (PIO), District Welfare Officer / Hospital Medical Superintendent (CMO)',
    grievanceEmail: 'disability-affairs@gov.in',
    helpline: '1100',
    level1: {
      titleEn: 'Swavlamban UDID Tracking & District Welfare Officer / CMO Escalation',
      titleTe: 'స్వావలంబన్ UDID ట్రాకింగ్ & జిల్లా సంక్షేమ అధికారి / CMO ఫిర్యాదు',
      actionEn:
        'Track your Enrolment / UDID number on swavlambancard.gov.in; if CMO signature or Speed Post dispatch is delayed past 30 days, escalate to the District Welfare Officer or helpline 1100.',
      actionTe:
        'swavlambancard.gov.in లో UDID స్టేటస్ చూసి, 30 రోజులు దాటినా CMO ఆమోదం రాకపోతే జిల్లా సంక్షేమ అధికారి లేదా 1100 కు ఫిర్యాదు చేయండి.',
      portalUrl: 'https://swavlambancard.gov.in',
      portalLabel: 'swavlambancard.gov.in',
      helpline: '1100',
    },
  }),
  makeProfile({
    slug: 'telangana-senior-citizen-card',
    slaDays: 15,
    authorityLevel: 'STATE_TS',
    defaultTsRtiTier: 'DISTRICT_STATE',
    departmentEn: 'Telangana Dept. for Empowerment of Persons with Disabilities & Senior Citizens (MeeSeva)',
    departmentTe: 'తెలంగాణ వృద్ధుల & దివ్యాంగుల సంక్షేమ శాఖ (మీసేవ)',
    pioDesignationEn: 'Public Information Officer (PIO), District Welfare Officer (Senior Citizens Cell)',
    grievanceEmail: 'meesevasupport@telangana.gov.in',
    helpline: '14567',
    level1: {
      titleEn: 'Elderline Toll-Free Helpline (14567) & MeeSeva Tracking (1100)',
      titleTe: 'ఎల్డర్‌లైన్ టోల్-ఫ్రీ హెల్ప్‌లైన్ (14567) & మీసేవ ట్రాకింగ్ (1100)',
      actionEn:
        'Check your MeeSeva Transaction ID on ts.meeseva.telangana.gov.in and escalate pending Senior Citizen ID approvals via MeeSeva 1100 or National Senior Citizen Elderline 14567.',
      actionTe:
        'ts.meeseva.telangana.gov.in లో మీసేవ ఐడి చూసి, ఆలస్యమైతే 1100 లేదా వృద్ధుల టోల్-ఫ్రీ హెల్ప్‌లైన్ 14567 లో ఫిర్యాదు చేయండి.',
      portalUrl: 'https://ts.meeseva.telangana.gov.in',
      portalLabel: 'ts.meeseva.telangana.gov.in',
      helpline: '14567',
    },
  }),
  makeProfile({
    slug: 'telangana-learners-licence-llr',
    slaDays: 1,
    authorityLevel: 'STATE_TS',
    defaultTsRtiTier: 'DISTRICT_STATE',
    departmentEn: 'Telangana Transport Department (RTA — Learner Licence Cell)',
    departmentTe: 'తెలంగాణ రవాణా శాఖ (RTA — లెర్నర్స్ లైసెన్స్ విభాగం)',
    pioDesignationEn: 'Public Information Officer (PIO), Regional Transport Officer (RTO)',
    grievanceEmail: 'jtc_it_tr@telangana.gov.in',
    helpline: '040-23370081',
    level1: {
      titleEn: 'Telangana RTA Helpdesk (040-23370081) & RTO Counter Escalation',
      titleTe: 'తెలంగాణ RTA హెల్ప్‌డెస్క్ (040-23370081) & RTO కౌంటర్ ఫిర్యాదు',
      actionEn:
        'Check Sarathi / tgtransport.net application status and contact your jurisdictional RTO or Telangana Transport helpline 040-23370081 if LLR issuance or slot confirmation is stuck.',
      actionTe:
        'సారథి / tgtransport.net లో అప్లికేషన్ స్టేటస్ చూసి, LLR ఆలస్యమైతే మీ RTO ఆఫీస్ లేదా 040-23370081 కు ఫిర్యాదు చేయండి.',
      portalUrl: 'https://tgtransport.net',
      portalLabel: 'tgtransport.net',
      helpline: '040-23370081',
    },
  }),
  makeProfile({
    slug: 'telangana-hypothecation-termination',
    slaDays: 15,
    authorityLevel: 'STATE_TS',
    defaultTsRtiTier: 'DISTRICT_STATE',
    departmentEn: 'Telangana Transport Department (RTA — Vehicle Registration & Hypothecation)',
    departmentTe: 'తెలంగాణ రవాణా శాఖ (RTA — వాహన రిజిస్ట్రేషన్ & హైపోథికేషన్)',
    pioDesignationEn: 'Public Information Officer (PIO), Regional Transport Officer (RTO)',
    grievanceEmail: 'jtc_it_tr@telangana.gov.in',
    helpline: '040-23370081',
    level1: {
      titleEn: 'Telangana Transport Helpline (040-23370081) & RTO Scrutiny Check',
      titleTe: 'తెలంగాణ ట్రాన్స్‌పోర్ట్ హెల్ప్‌లైన్ (040-23370081) & RTO తనిఖీ',
      actionEn:
        'Track Form 35 / HP Termination status on tgtransport.net; if stuck past 15 days or if your bank failed to upload digital NOC, escalate to your RTO & Bank Nodal Officer.',
      actionTe:
        'tgtransport.net లో ఫారమ్ 35 స్టేటస్ చూసి, 15 రోజులు దాటినా ఆమోదం రాకపోతే మీ RTO ఆఫీస్ & 040-23370081 లో ఫిర్యాదు చేయండి.',
      portalUrl: 'https://tgtransport.net',
      portalLabel: 'tgtransport.net',
      helpline: '040-23370081',
    },
  }),
  makeProfile({
    slug: 'telangana-hsrp-echallan',
    slaDays: 7,
    authorityLevel: 'STATE_TS',
    defaultTsRtiTier: 'DISTRICT_STATE',
    departmentEn: 'Telangana Traffic Police (e-Challan) & Transport Department (HSRP)',
    departmentTe: 'తెలంగాణ ట్రాఫిక్ పోలీస్ (e-చలాన్) & రవాణా శాఖ (HSRP)',
    pioDesignationEn: 'Public Information Officer (PIO), Addl. DCP Traffic (e-Challan) / Regional Transport Officer',
    grievanceEmail: 'echallan@tspolice.gov.in',
    helpline: '040-27852721',
    level1: {
      titleEn: 'Traffic Police e-Challan Helpdesk (040-27852721) & Wrong-Challan Dispute',
      titleTe: 'ట్రాఫిక్ పోలీస్ e-చలాన్ హెల్ప్‌డెస్క్ (040-27852721) & తప్పు చలాన్ ఫిర్యాదు',
      actionEn:
        'For wrong/cloned-plate e-Challans, email vehicle photo + RC + challan screenshot to echallan@tspolice.gov.in; for HSRP dealer delays, escalate via tgtransport.net (040-23370081).',
      actionTe:
        'తప్పు చలాన్ పడితే వాహన ఫోటో + RC తో echallan@tspolice.gov.in కు పంపండి; HSRP ఆలస్యానికి 040-23370081 లో ఫిర్యాదు చేయండి.',
      portalUrl: 'https://echallan.tspolice.gov.in',
      portalLabel: 'echallan.tspolice.gov.in',
      helpline: '040-27852721',
    },
  }),
  makeProfile({
    slug: 'telangana-encumbrance-certificate-ec',
    slaDays: 1,
    authorityLevel: 'STATE_TS',
    defaultTsRtiTier: 'DISTRICT_STATE',
    departmentEn: 'Telangana Registration & Stamps Department (IGRS — Sub-Registrar Office)',
    departmentTe: 'తెలంగాణ స్టాంప్స్ & రిజిస్ట్రేషన్ శాఖ (IGRS — సబ్-రిజిస్ట్రార్ ఆఫీస్)',
    pioDesignationEn: 'Public Information Officer (PIO), Office of the Sub-Registrar / District Registrar (IGRS Telangana)',
    grievanceEmail: 'igrs_support@telangana.gov.in',
    helpline: '1800-599-4788',
    level1: {
      titleEn: 'IGRS Telangana Toll-Free (1800-599-4788) & District Registrar Desk',
      titleTe: 'IGRS తెలంగాణ టోల్-ఫ్రీ (1800-599-4788) & జిల్లా రిజిస్ట్రార్',
      actionEn:
        'Quote your Certified EC application number on registration.telangana.gov.in or call 1800-599-4788 if computerized/manual EC issuance or Section 22-A clarification is overdue.',
      actionTe:
        'registration.telangana.gov.in లో EC స్టేటస్ చూసి, ఆలస్యమైతే 1800-599-4788 కు కాల్ చేసి జిల్లా రిజిస్ట్రార్‌కు ఫిర్యాదు చేయండి.',
      portalUrl: 'https://registration.telangana.gov.in',
      portalLabel: 'registration.telangana.gov.in',
      helpline: '1800-599-4788',
    },
  }),
  makeProfile({
    slug: 'telangana-bhu-bharati-land-records',
    slaDays: 30,
    authorityLevel: 'STATE_TS',
    defaultTsRtiTier: 'MANDAL',
    departmentEn: 'Telangana Revenue Department (Bhu Bharati — Tahsildar / RDO / District Collector)',
    departmentTe: 'తెలంగాణ రెవెన్యూ శాఖ (భూ భారతి — తహసీల్దార్ / RDO / జిల్లా కలెక్టర్)',
    pioDesignationEn: 'Public Information Officer (PIO), Office of the Tahsildar / Revenue Divisional Officer (RDO)',
    grievanceEmail: 'ccla-ts@telangana.gov.in',
    helpline: '040-29313999',
    level1: {
      titleEn: 'Bhu Bharati Helpline (040-29313999) & Statutory 60-Day RDO Appeal',
      titleTe: 'భూ భారతి హెల్ప్‌లైన్ (040-29313999) & 60 రోజుల RDO అప్పీల్',
      actionEn:
        'Track your Bhu Bharati Application ID on bhubharati.telangana.gov.in or call 040-29313999; under the Bhu Bharati Act 2025, file a first appeal to the RDO/Collector within 60 days of any adverse order.',
      actionTe:
        'bhubharati.telangana.gov.in లో స్టేటస్ చూసి 040-29313999 కు కాల్ చేయండి; ఉత్తర్వులపై 60 రోజులలోపు RDO/కలెక్టర్‌కు అప్పీల్ చేయవచ్చు.',
      portalUrl: 'https://bhubharati.telangana.gov.in',
      portalLabel: 'bhubharati.telangana.gov.in',
      helpline: '040-29313999',
    },
  }),
  makeProfile({
    slug: 'tgspdcl-electricity-connection',
    slaDays: 15,
    authorityLevel: 'STATE_TS',
    defaultTsRtiTier: 'DISTRICT_STATE',
    departmentEn: 'Telangana Southern Power Distribution Company Ltd. (TGSPDCL / CGRF)',
    departmentTe: 'తెలంగాణ దక్షిణ విద్యుత్ పంపిణీ సంస్థ (TGSPDCL / CGRF)',
    pioDesignationEn: 'Public Information Officer (PIO), Divisional Engineer (Operations), TGSPDCL',
    grievanceEmail: 'customerservice@tgsouthernpower.org',
    helpline: '1912',
    level1: {
      titleEn: 'TGSPDCL 24×7 Toll-Free (1912) & Consumer Grievance Redressal Forum (CGRF)',
      titleTe: 'TGSPDCL 24×7 టోల్-ఫ్రీ (1912) & వినియోగదారుల ఫిర్యాదుల వేదిక (CGRF)',
      actionEn:
        'Log a complaint with your CSC Registration / USC number on 1912 or tgsouthernpower.org; if new meter release or name transfer exceeds 15 days, escalate to ADE / DE Operations or CGRF.',
      actionTe:
        'మీ CSC రిజిస్ట్రేషన్ / USC నంబర్‌తో 1912 లో ఫిర్యాదు చేయండి; 15 రోజులు దాటితే DE ఆపరేషన్స్ లేదా CGRF కు ఫిర్యాదు చేయండి.',
      portalUrl: 'https://tgsouthernpower.org',
      portalLabel: 'tgsouthernpower.org',
      helpline: '1912',
    },
  }),
  makeProfile({
    slug: 'hmwssb-water-sewerage-connection',
    slaDays: 30,
    authorityLevel: 'STATE_TS',
    defaultTsRtiTier: 'DISTRICT_STATE',
    departmentEn: 'Hyderabad Metropolitan Water Supply & Sewerage Board (HMWSSB — Single Window Cell)',
    departmentTe: 'హైదరాబాద్ మెట్రోపాలిటన్ వాటర్ బోర్డ్ (HMWSSB — సింగిల్ విండో సెల్)',
    pioDesignationEn: 'Public Information Officer (PIO), General Manager (Single Window Cell), HMWSSB Khairatabad',
    grievanceEmail: 'customerservice@hyderabadwater.gov.in',
    helpline: '155313',
    level1: {
      titleEn: 'HMWSSB Metro Customer Care (155313) & Single Window Cell Escalation',
      titleTe: 'HMWSSB మెట్రో కస్టమర్ కేర్ (155313) & సింగిల్ విండో సెల్ ఫిర్యాదు',
      actionEn:
        'Track your Single Window Cell file on hyderabadwater.gov.in and register a docket on 24×7 helpline 155313 if feasibility inspection, road-cutting, or tap release exceeds 30 days.',
      actionTe:
        'hyderabadwater.gov.in లో ఫైల్ స్టేటస్ చూసి, 30 రోజులు దాటినా నల్లా విడుదల కాకపోతే 155313 లో ఫిర్యాదు డాకెట్ నమోదు చేయండి.',
      portalUrl: 'https://www.hyderabadwater.gov.in',
      portalLabel: 'hyderabadwater.gov.in',
      helpline: '155313',
    },
  }),
  makeProfile({
    slug: 'udyam-msme-registration',
    slaDays: 3,
    authorityLevel: 'CENTRAL',
    departmentEn: 'Ministry of Micro, Small & Medium Enterprises (MSME — Champions / Udyam Portal)',
    departmentTe: 'కేంద్ర సూక్ష్మ, చిన్న & మధ్య తరహా పరిశ్రమల మంత్రిత్వ శాఖ (MSME — ఉద్యమ్)',
    pioDesignationEn: 'Central Public Information Officer (CPIO), Office of the Development Commissioner (MSME), New Delhi',
    grievanceEmail: 'champions@gov.in',
    helpline: '1800-11-6446',
    level1: {
      titleEn: 'MSME CHAMPIONS Grievance Portal (champions.gov.in) & Hyderabad DIC Desk',
      titleTe: 'MSME ఛాంపియన్స్ ఫిర్యాదు పోర్టల్ (champions.gov.in) & జిల్లా DIC డెస్క్',
      actionEn:
        'Log a grievance on champions.gov.in if PAN/ITR verification stalls your Udyam Certificate past 3 days or to report private websites charging illegal Udyam fees.',
      actionTe:
        '3 రోజులు దాటినా ఉద్యమ్ సర్టిఫికేట్ రాకపోయినా లేదా నకిలీ ఫీజు సైట్లపై ఫిర్యాదుకు champions.gov.in లో నమోదు చేయండి.',
      portalUrl: 'https://udyamregistration.gov.in',
      portalLabel: 'udyamregistration.gov.in',
      helpline: '1800-11-6446',
    },
  }),
  makeProfile({
    slug: 'fssai-basic-food-registration',
    slaDays: 15,
    authorityLevel: 'CENTRAL',
    departmentEn: 'Food Safety and Standards Authority of India (FSSAI — FoSCoS / Telangana Designated Officer)',
    departmentTe: 'భారత ఆహార భద్రత & ప్రమాణాల ప్రాధికార సంస్థ (FSSAI — FoSCoS)',
    pioDesignationEn: 'Central Public Information Officer (CPIO), FSSAI / State Food Safety Designated Officer',
    grievanceEmail: 'helpdesk-foscos@fssai.gov.in',
    helpline: '1800-11-2100',
    level1: {
      titleEn: 'FSSAI Toll-Free Helpline (1800-11-2100) & FoSCoS Ticket Desk',
      titleTe: 'FSSAI టోల్-ఫ్రీ హెల్ప్‌లైన్ (1800-11-2100) & FoSCoS టికెట్ డెస్క్',
      actionEn:
        'Check for pending officer queries on foscos.fssai.gov.in (reply within 30 days) and escalate overdue Form A registrations to helpdesk-foscos@fssai.gov.in or 1800-11-2100.',
      actionTe:
        'foscos.fssai.gov.in లో అధికారి క్వెరీలు ఉన్నాయో చూసి, 15 రోజులు దాటినా ఆమోదం రాకపోతే 1800-11-2100 లో ఫిర్యాదు చేయండి.',
      portalUrl: 'https://foscos.fssai.gov.in',
      portalLabel: 'foscos.fssai.gov.in',
      helpline: '1800-11-2100',
    },
  }),
];

export function getRescueProfile(slug: string | null | undefined): ServiceRescueProfile | null {
  if (!slug) return null;
  return RESCUE_PROFILES.find((p) => p.slug === slug) ?? null;
}

function resolveProfileAuthority(
  profile: ServiceRescueProfile,
  authorityVariantId?: string,
): ServiceRescueProfile {
  if (!profile.authorityVariants?.length) return profile;
  const chosen =
    profile.authorityVariants.find((v) => v.id === authorityVariantId) ??
    profile.authorityVariants[0];
  return {
    ...profile,
    authorityLevel: chosen.authorityLevel,
    defaultTsRtiTier: chosen.defaultTsRtiTier,
    departmentEn: chosen.departmentEn,
    departmentTe: chosen.departmentTe,
    pioDesignationEn: chosen.pioDesignationEn,
    grievanceEmail: chosen.grievanceEmail,
    helpline: chosen.helpline,
    steps: chosen.steps,
  };
}

export function diagnoseSlaBreach(
  serviceSlug: string,
  submittedDateIso: string,
  status: RescueIssueStatus,
  today: Date = new Date(),
  authorityVariantId?: string,
): SlaDiagnosis | null {
  const baseProfile = getRescueProfile(serviceSlug);
  if (!baseProfile) return null;
  const profile = resolveProfileAuthority(baseProfile, authorityVariantId);
  const dateValidation = validateSubmissionDate(submittedDateIso, today);

  if (!dateValidation.valid || !dateValidation.parsedDate) {
    return {
      profile,
      dateStatus: dateValidation.status,
      isDateValid: false,
      elapsedDays: null,
      slaDays: profile.slaDays,
      overdueDays: 0,
      verdict: 'INVALID_DATE',
    };
  }

  const todayMidnight = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  const elapsedDays = Math.max(
    0,
    Math.round(
      (todayMidnight.getTime() - dateValidation.parsedDate.getTime()) / (1000 * 60 * 60 * 24),
    ),
  );
  const overdueDays = Math.max(0, elapsedDays - profile.slaDays);

  let verdict: SlaVerdict;
  if (status === 'rejected') {
    verdict = 'REJECTED';
  } else if (status === 'not_delivered') {
    verdict = 'NOT_DELIVERED';
  } else if (overdueDays > 0) {
    verdict = 'OVERDUE';
  } else {
    verdict = 'WITHIN_SLA';
  }

  return {
    profile,
    dateStatus: 'valid',
    isDateValid: true,
    elapsedDays,
    slaDays: profile.slaDays,
    overdueDays,
    verdict,
  };
}

export interface GrievanceEmailDraft {
  to: string;
  subject: string;
  body: string;
  mailtoHref: string;
}

export function buildGrievanceEmailDraft(input: {
  serviceTitleEn: string;
  applicationNumber: string;
  submittedDateIso: string;
  officeLocation: string;
  applicantName: string;
  status: RescueIssueStatus;
  diagnosis: SlaDiagnosis;
}): GrievanceEmailDraft {
  // Never construct a misleading actionable grievance from an invalid/empty/future submission date
  if (
    !input.diagnosis.isDateValid ||
    input.diagnosis.verdict === 'INVALID_DATE' ||
    input.diagnosis.elapsedDays === null
  ) {
    return {
      to: input.diagnosis.profile.grievanceEmail,
      subject: '',
      body: '',
      mailtoHref: '',
    };
  }

  const ref = input.applicationNumber.trim() || '[APPLICATION_NUMBER]';
  const name = input.applicantName.trim() || '[APPLICANT_NAME]';
  const office = input.officeLocation.trim() || 'Concerned Office / Mandal';
  const submitted = input.submittedDateIso.trim();
  const elapsedDays = input.diagnosis.elapsedDays;
  const slaDays = input.diagnosis.slaDays;
  const overdueDays = input.diagnosis.overdueDays;
  const elapsedWord = elapsedDays === 1 ? 'day' : 'days';
  const overdueWord = overdueDays === 1 ? 'day' : 'days';

  let subject: string;
  let statusPhrase: string;
  let requestLine1: string;
  let requestLine2: string;

  if (input.status === 'rejected') {
    subject = `Grievance: ${input.serviceTitleEn} (Ref: ${ref}) — Request for Written Rejection Grounds`;
    statusPhrase = 'was rejected without a clear written reason';
    requestLine1 =
      '1. Review the current file status and identify the concerned officer holding the application.';
    requestLine2 =
      '2. Provide the exact written grounds for rejection and clarify the corrective document required.';
  } else if (input.status === 'not_delivered') {
    subject = `Request for Delivery of Approved Certificate: ${input.serviceTitleEn} (Ref: ${ref})`;
    statusPhrase = `shows approved/processed, but the certificate/card has not yet been delivered (${elapsedDays} ${elapsedWord} since submission; official guide timeline: ${slaDays} days)`;
    requestLine1 =
      '1. Confirm the current dispatch status and share Speed Post / consignment or download details for this application.';
    requestLine2 =
      '2. Arrange prompt delivery or issuance of the approved certificate/card at the earliest.';
  } else if (overdueDays > 0) {
    subject = `Grievance: ${input.serviceTitleEn} (Ref: ${ref}) — ${overdueDays} ${overdueDays === 1 ? 'Day' : 'Days'} Beyond ${slaDays}-Day SLA`;
    statusPhrase = `has been pending for ${elapsedDays} ${elapsedWord}, exceeding the official ${slaDays}-day SLA by ${overdueDays} ${overdueWord}`;
    requestLine1 =
      '1. Review the current file status and identify the concerned officer holding the application.';
    requestLine2 = '2. Expedite verification and disposal of my application at the earliest.';
  } else {
    subject = `Application Status Enquiry: ${input.serviceTitleEn} (Ref: ${ref})`;
    statusPhrase =
      elapsedDays === 0
        ? `was submitted today (${submitted}) and is currently pending processing (official guide timeline: ${slaDays} days)`
        : `has been pending since ${submitted} (${elapsedDays} of ${slaDays} official processing days elapsed)`;
    requestLine1 = '1. Share the current processing status of my application.';
    requestLine2 =
      '2. Confirm whether any additional document or verification is pending from my side, along with the expected completion date.';
  }

  const body = [
    `To,`,
    `The Grievance Redressal Officer,`,
    `${input.diagnosis.profile.departmentEn}`,
    `Office / Area: ${office}`,
    ``,
    `Respected Sir / Madam,`,
    ``,
    `I submitted an application for ${input.serviceTitleEn} (Application / Reference No.: ${ref}) on ${submitted}.`,
    ``,
    `My application ${statusPhrase}.`,
    ``,
    `I kindly request you to:`,
    requestLine1,
    requestLine2,
    ``,
    `Thank you for your assistance.`,
    ``,
    `Sincerely,`,
    `${name}`,
    `Application Ref: ${ref}`,
  ].join('\n');

  const mailtoHref = `mailto:${encodeURIComponent(input.diagnosis.profile.grievanceEmail)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  return {
    to: input.diagnosis.profile.grievanceEmail,
    subject,
    body,
    mailtoHref,
  };
}

export function buildRtiFilename(serviceSlug: string, now: Date = new Date()): string {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  const safeSlug = serviceSlug.replace(/[^a-z0-9-]/gi, '-').toLowerCase() || 'application';
  return `rti-${safeSlug}-${y}-${m}-${d}.pdf`;
}
