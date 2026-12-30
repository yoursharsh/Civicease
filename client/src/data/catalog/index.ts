import type { ServiceBlueprint } from '../../types/service';
import {
  CATALOG_CATEGORIES,
  type CatalogCategoryId,
  type CatalogServiceSummary,
} from './types';

export const CATALOG_INDEX: readonly CatalogServiceSummary[] = [
  {
    slug: 'indian-passport',
    category: 'identity',
    titleEn: 'Indian Passport',
    titleTe: 'భారతీయ పాస్‌పోర్ట్',
    taglineEn: 'Fresh, Re-issue, Minor, Normal, Tatkaal & ECNR/ECR checklist for PSK/POPSK.',
    taglineTe: 'కొత్త, రెన్యూవల్, మైనర్, నార్మల్, తత్కాల్ & ECNR/ECR కోసం PSK పూర్తి జాబితా.',
    keywords: ['pass port', 'psk', 'tatkal', 'passport renewal', 'పాస్పోర్ట్'],
    officialFeeLabel: '₹1,000 – ₹3,500',
    slaDays: 30,
    jurisdiction: 'CENTRAL',
    audiences: ['student', 'family', 'senior', 'business'],
    icon: 'passport',
  },
  {
    slug: 'telangana-driving-licence',
    category: 'transport',
    titleEn: 'Driving Licence — Telangana RTA',
    titleTe: 'డ్రైవింగ్ లైసెన్స్ — తెలంగాణ RTA',
    taglineEn: 'LLR & Permanent 2W/4W driving licence fees, slot booking & track test prep.',
    taglineTe: 'LLR మరియు పర్మనెంట్ 2W/4W డ్రైవింగ్ లైసెన్స్ ఫీజులు, స్లాట్ & ట్రాక్ టెస్ట్ గైడ్.',
    keywords: ['dl', 'llr', 'sarathi', 'parivahan', 'mcwg', 'lmv', 'bike license', 'లెర్నర్స్ లైసెన్స్'],
    officialFeeLabel: '₹200 – ₹1,000',
    slaDays: 15,
    jurisdiction: 'TS',
    audiences: ['driver', 'student'],
    icon: 'car',
  },
  {
    slug: 'telangana-income-certificate',
    category: 'meeseva',
    titleEn: 'Income Certificate — Telangana MeeSeva',
    titleTe: 'ఆదాయ ధృవీకరణ పత్రం — తెలంగాణ మీసేవ',
    taglineEn: 'MRO/Tahsildar income certificate for ePASS, fee reimbursement & welfare at ₹80.',
    taglineTe: 'ePASS స్కాలర్‌షిప్, ఫీజు రీయింబర్స్‌మెంట్ & సంక్షేమ పథకాల కోసం ₹80 మీసేవ ఆదాయ పత్రం.',
    keywords: ['income certificate', 'mee seva', 'annual income', 'ఇన్కమ్ సర్టిఫికేట్'],
    officialFeeLabel: '₹80',
    slaDays: 10,
    jurisdiction: 'TS',
    audiences: ['student', 'farmer', 'family', 'business'],
    icon: 'file-badge',
  },
  {
    slug: 'telangana-caste-certificate',
    category: 'meeseva',
    titleEn: 'Caste / Community & EWS Certificate — Telangana MeeSeva',
    titleTe: 'కుల & EWS ధృవీకరణ పత్రం — తెలంగాణ మీసేవ',
    taglineEn: 'Integrated SC, ST, BC (Creamy/Non-Creamy) & EWS certificate checklist.',
    taglineTe: 'SC, ST, BC & EWS ఇంటిగ్రేటెడ్ కుల ధృవీకరణ పత్రం కోసం పత్రాలు & విధానం.',
    keywords: ['caste certificate', 'community certificate', 'obc', 'non creamy layer', 'క్యాస్ట్ సర్టిఫికేట్'],
    officialFeeLabel: '₹80',
    slaDays: 15,
    jurisdiction: 'TS',
    audiences: ['student', 'farmer', 'family'],
    icon: 'badge-check',
  },
  {
    slug: 'telangana-epass-scholarship',
    category: 'students',
    titleEn: 'Telangana ePASS Post-Matric Scholarship',
    titleTe: 'తెలంగాణ ePASS పోస్ట్-మెట్రిక్ స్కాలర్‌షిప్',
    taglineEn: 'Fresh & Renewal college fee reimbursement & MTF guide — ₹0 official fee.',
    taglineTe: 'కాలేజీ ఫీజు రీయింబర్స్‌మెంట్ & స్కాలర్‌షిప్ (కొత్త/రెన్యూవల్) — ₹0 ఉచితం.',
    keywords: ['ts epass', 'e-pass', 'rtf', 'bonafide', 'ఈపాస్', 'స్కాలర్‌షిప్'],
    officialFeeLabel: '₹0 (Free)',
    slaDays: 45,
    jurisdiction: 'TS',
    audiences: ['student', 'family'],
    icon: 'graduation-cap',
  },
  {
    slug: 'pan-card',
    category: 'identity',
    titleEn: 'PAN Card (New / Correction / Reprint)',
    titleTe: 'పాన్ కార్డ్ (కొత్తది / సవరణ / రీప్రింట్)',
    taglineEn: 'Instant ₹0 e-PAN or physical PVC PAN via Protean NSDL / UTIITSL.',
    taglineTe: '₹0 తక్షణ e-PAN లేదా Protean NSDL / UTIITSL ద్వారా ఫిజికల్ పాన్ కార్డ్.',
    keywords: ['pan', 'pancard', 'epan', 'income tax', 'form 49a', 'పాన్ కార్డు'],
    officialFeeLabel: '₹0 – ₹107',
    slaDays: 15,
    jurisdiction: 'CENTRAL',
    audiences: ['student', 'senior', 'business'],
    icon: 'credit-card',
  },
  {
    slug: 'aadhaar-card-update',
    category: 'identity',
    titleEn: 'Aadhaar Card Update (Address / Mobile / Biometric)',
    titleTe: 'ఆధార్ కార్డు అప్‌డేట్ (చిరునామా / మొబైల్ / బయోమెట్రిక్)',
    taglineEn: 'UIDAI address update online, mobile link & biometric update at Seva Kendra.',
    taglineTe: 'UIDAI ఆన్‌లైన్ చిరునామా మార్పు, మొబైల్ లింక్ & బయోమెట్రిక్ అప్‌డేట్ గైడ్.',
    keywords: ['aadhar', 'myaadhaar', 'ask', 'ఆధార్ అప్‌డేట్'],
    officialFeeLabel: '₹50 – ₹100',
    slaDays: 30,
    jurisdiction: 'CENTRAL',
    audiences: ['student', 'farmer', 'family', 'senior', 'driver', 'business'],
    icon: 'fingerprint',
  },
  {
    slug: 'voter-id-card',
    category: 'identity',
    titleEn: 'Voter ID Card (New Form 6 / Correction Form 8)',
    titleTe: 'ఓటర్ ఐడి కార్డు (కొత్త ఫారమ్ 6 / సవరణ ఫారమ్ 8)',
    taglineEn: 'Free ECI registration, constituency transfer, correction & e-EPIC download.',
    taglineTe: 'ఉచిత ECI ఓటర్ నమోదు, చిరునామా మార్పు, సవరణ & e-EPIC డౌన్‌లోడ్.',
    keywords: ['voter', 'voterid', 'epic', 'nvsp', 'election card', 'ఓటు కార్డు'],
    officialFeeLabel: '₹0 (Free)',
    slaDays: 30,
    jurisdiction: 'CENTRAL',
    audiences: ['student', 'farmer', 'family', 'senior'],
    icon: 'vote',
  },
  {
    slug: 'telangana-ration-card',
    category: 'ts-welfare',
    titleEn: 'Telangana Food Security / Ration Card (FSC)',
    titleTe: 'తెలంగాణ ఆహార భద్రత / రేషన్ కార్డు (FSC)',
    taglineEn: 'New FSC application, family member addition/deletion & e-KYC at MeeSeva.',
    taglineTe: 'కొత్త రేషన్ కార్డు, కుటుంబ సభ్యుల చేర్పు/తొలగింపు & e-KYC మీసేవ గైడ్.',
    keywords: ['ration card', 'white ration card', 'epds', 'civil supplies', 'రేషన్ కార్డు'],
    officialFeeLabel: '₹45 – ₹80',
    slaDays: 30,
    jurisdiction: 'TS',
    audiences: ['farmer', 'family', 'senior'],
    icon: 'shopping-basket',
  },
  {
    slug: 'telangana-residence-certificate',
    category: 'meeseva',
    titleEn: 'Residence / Domicile Certificate — Telangana MeeSeva',
    titleTe: 'నివాస / లోకల్ సర్టిఫికేట్ — తెలంగాణ మీసేవ',
    taglineEn: 'Local status & domicile proof for TS EAPCET, govt jobs & housing schemes.',
    taglineTe: 'TS EAPCET, ప్రభుత్వ ఉద్యోగాలు & గృహ పథకాల కోసం నివాస ధృవీకరణ పత్రం.',
    keywords: ['residence certificate', 'nativity', 'eamcet', 'రెసిడెన్స్ సర్టిఫికేట్'],
    officialFeeLabel: '₹80',
    slaDays: 10,
    jurisdiction: 'TS',
    audiences: ['student', 'farmer', 'family'],
    icon: 'home',
  },
  {
    slug: 'telangana-birth-death-certificate',
    category: 'meeseva',
    titleEn: 'Birth & Death Certificate — GHMC / CDMA / MeeSeva',
    titleTe: 'జనన & మరణ ధృవీకరణ పత్రం — GHMC / CDMA / మీసేవ',
    taglineEn: 'New registration, child name inclusion & late-registration RDO affidavit guide.',
    taglineTe: 'కొత్త నమోదు, శిశువు పేరు చేర్పు & ఆలస్య నమోదు RDO అఫిడవిట్ మార్గదర్శి.',
    keywords: ['birth certificate', 'death certificate', 'municipal', 'జనన ధృవీకరణ'],
    officialFeeLabel: '₹0 – ₹80',
    slaDays: 15,
    jurisdiction: 'TS',
    audiences: ['family', 'senior'],
    icon: 'baby',
  },
  {
    slug: 'telangana-marriage-registration',
    category: 'meeseva',
    titleEn: 'Marriage Registration Certificate — Telangana IGRS',
    titleTe: 'వివాహ నమోదు ధృవీకరణ పత్రం — తెలంగాణ IGRS',
    taglineEn: 'Hindu & Special Marriage Act slot booking, witness rules & Sub-Registrar fees.',
    taglineTe: 'హిందూ & స్పెషల్ మ్యారేజ్ యాక్ట్ స్లాట్ బుకింగ్, సాక్షుల నియమాలు & SRO ఫీజులు.',
    keywords: ['marriage certificate', 'sro', 'మ్యారేజ్ సర్టిఫికేట్'],
    officialFeeLabel: '₹200 – ₹500',
    slaDays: 7,
    jurisdiction: 'TS',
    audiences: ['family'],
    icon: 'heart-handshake',
  },
  {
    slug: 'telangana-vehicle-rc-transfer',
    category: 'transport',
    titleEn: 'Vehicle Ownership Transfer & RC Services — Telangana RTA',
    titleTe: 'వాహన యాజమాన్య బదిలీ & RC సేవలు — తెలంగాణ RTA',
    taglineEn: 'Form 29/30 RC transfer, bank hypothecation termination (Form 35) & NOC.',
    taglineTe: 'ఫారమ్ 29/30 RC బదిలీ, బ్యాంక్ లోన్ హైపోథికేషన్ తొలగింపు (ఫారమ్ 35) & NOC.',
    keywords: ['rc transfer', 'hypothecation', 'vahan', 'bike transfer', 'ఆర్‌సి ట్రాన్స్‌ఫర్'],
    officialFeeLabel: '₹300 – ₹535',
    slaDays: 15,
    jurisdiction: 'TS',
    audiences: ['driver', 'business'],
    icon: 'truck',
  },
  {
    slug: 'police-clearance-certificate',
    category: 'identity',
    titleEn: 'Police Clearance Certificate (PCC)',
    titleTe: 'పోలీస్ క్లియరెన్స్ సర్టిఫికేట్ (PCC)',
    taglineEn: 'Passport Seva PCC for overseas jobs, immigration & student visas at ₹500.',
    taglineTe: 'విదేశీ ఉద్యోగం, ఇమ్మిగ్రేషన్ & స్టూడెంట్ వీసా కోసం ₹500 పాస్‌పోర్ట్ సేవా PCC.',
    keywords: ['pcc', 'police verification', 'visa pcc', 'పోలీస్ క్లియరెన్స్'],
    officialFeeLabel: '₹500',
    slaDays: 21,
    jurisdiction: 'CENTRAL',
    audiences: ['student', 'business'],
    icon: 'shield',
  },
  {
    slug: 'abha-aarogyasri-health-card',
    category: 'health',
    titleEn: 'Ayushman Bharat (ABHA) & Telangana Aarogyasri Card',
    titleTe: 'ఆయుష్మాన్ భారత్ (ABHA) & తెలంగాణ ఆరోగ్యశ్రీ కార్డు',
    taglineEn: 'Free 14-digit ABHA Health ID & ₹10 Lakh Rajiv Aarogyasri cashless cover.',
    taglineTe: 'ఉచిత 14-అంకెల ABHA ఐడి & ₹10 లక్షల రాజీవ్ ఆరోగ్యశ్రీ నగదు రహిత చికిత్స.',
    keywords: ['aarogyasri', 'health card', 'pmjay', 'nha', 'ఆరోగ్యశ్రీ', 'హెల్త్ కార్డు'],
    officialFeeLabel: '₹0 (Free)',
    slaDays: 7,
    jurisdiction: 'TS',
    audiences: ['farmer', 'family', 'senior'],
    icon: 'heart-pulse',
  },
  {
    slug: 'digilocker-setup',
    category: 'identity',
    titleEn: 'DigiLocker Setup & Official Document Pull',
    titleTe: 'డిజిలాకర్ సెటప్ & అధికారిక పత్రాల డౌన్‌లోడ్',
    taglineEn: 'Free Aadhaar-linked vault to pull legally valid SSC, Inter, DL, RC, PAN & MeeSeva certificates.',
    taglineTe: 'ఆధార్‌తో ఉచితంగా SSC, ఇంటర్, DL, RC, పాన్ & మీసేవ అధికారిక పత్రాలను పొందే మార్గదర్శి.',
    keywords: ['digilocker', 'digi locker', 'meity', 'డిజిటల్ లాకర్'],
    officialFeeLabel: '₹0 (Free)',
    slaDays: 1,
    jurisdiction: 'CENTRAL',
    audiences: ['student', 'family', 'driver', 'senior', 'business'],
    icon: 'shield',
  },
  {
    slug: 'apaar-abc-student-id',
    category: 'identity',
    titleEn: 'APAAR / ABC Student ID (One Nation, One Student ID)',
    titleTe: 'APAAR / ABC విద్యార్థి ఐడి (వన్ నేషన్, వన్ స్టూడెంట్ ఐడి)',
    taglineEn: 'Free 12-digit academic ID via school UDISE+ consent or college DigiLocker ABC portal.',
    taglineTe: 'స్కూల్ UDISE+ సమ్మతి లేదా కాలేజీ డిజిలాకర్ ABC ద్వారా ఉచిత 12-అంకెల విద్యార్థి ఐడి.',
    keywords: ['apaar', 'abc id', 'academic bank of credits', 'pen number', 'అపార్ ఐడి'],
    officialFeeLabel: '₹0 (Free)',
    slaDays: 7,
    jurisdiction: 'CENTRAL',
    audiences: ['student', 'family'],
    icon: 'graduation-cap',
  },
  {
    slug: 'telangana-ews-certificate',
    category: 'meeseva',
    titleEn: 'EWS / EBC Certificate — Telangana MeeSeva',
    titleTe: 'EWS / EBC ధృవీకరణ పత్రం — తెలంగాణ మీసేవ',
    taglineEn: '10% Economically Weaker Section certificate (₹8 lakh income & asset criteria) at ₹45.',
    taglineTe: '₹8 లక్షల ఆదాయం & ఆస్తి పరిమితుల ప్రకారం 10% EWS/EBC పత్రం — అధికారిక ఫీజు ₹45.',
    keywords: ['ews certificate', 'oc ews', '10 percent reservation', 'ఈడబ్ల్యూఎస్'],
    officialFeeLabel: '₹45',
    slaDays: 15,
    jurisdiction: 'TS',
    audiences: ['student', 'farmer', 'family'],
    icon: 'badge-check',
  },
  {
    slug: 'telangana-death-certificate',
    category: 'meeseva',
    titleEn: 'Death Certificate — GHMC / CDMA / MeeSeva',
    titleTe: 'మరణ ధృవీకరణ పత్రం — GHMC / CDMA / మీసేవ',
    taglineEn: 'Free timely registration within 21 days, ₹45 certified copy & late RDO order checklist.',
    taglineTe: '21 రోజుల్లో ఉచిత నమోదు, ₹45 సర్టిఫైడ్ కాపీ & ఆలస్య నమోదు RDO ఆర్డర్ పూర్తి జాబితా.',
    keywords: ['death certificate', 'form 4', 'rdo order', 'డెత్ సర్టిఫికేట్'],
    officialFeeLabel: '₹0 – ₹45',
    slaDays: 15,
    jurisdiction: 'TS',
    audiences: ['family', 'senior'],
    icon: 'file-badge',
  },
  {
    slug: 'telangana-family-member-certificate',
    category: 'meeseva',
    titleEn: 'Family Member Certificate — Telangana MeeSeva',
    titleTe: 'కుటుంబ సభ్యుల ధృవీకరణ పత్రం — తెలంగాణ మీసేవ',
    taglineEn: 'MRO/Tahsildar family member certificate for pension, bank & govt claims at ₹45.',
    taglineTe: 'పెన్షన్, బ్యాంక్ & ప్రభుత్వ క్లెయిమ్స్ కోసం తహసీల్దార్ కుటుంబ సభ్యుల పత్రం — ఫీజు ₹45.',
    keywords: ['family member certificate', 'fmc', 'legal heir', 'కుటుంబ సభ్యుల పత్రం'],
    officialFeeLabel: '₹45',
    slaDays: 15,
    jurisdiction: 'TS',
    audiences: ['family', 'senior', 'farmer'],
    icon: 'home',
  },
  // --- Category 3: ts-welfare (7 new -> 8 total) ---
  {
    slug: 'telangana-gruha-jyothi',
    category: 'ts-welfare',
    titleEn: 'Gruha Jyothi (200 Units Free Electricity)',
    titleTe: 'గృహ జ్యోతి (200 యూనిట్ల ఉచిత విద్యుత్)',
    taglineEn: 'Zero monthly power bill up to 200 units for eligible White Ration Card homes & tenants.',
    taglineTe: 'తెల్ల రేషన్ కార్డు ఉన్న ఇళ్లు & అద్దెదారులకు నెలకు 200 యూనిట్ల వరకు సున్నా కరెంట్ బిల్లు.',
    keywords: ['gruha jyothi', '200 units free', 'zero bill', 'praja palana', 'ఉచిత కరెంట్'],
    officialFeeLabel: '₹0 (Free)',
    slaDays: 30,
    jurisdiction: 'TS',
    audiences: ['family', 'senior', 'farmer'],
    icon: 'home',
  },
  {
    slug: 'telangana-mahalakshmi-scheme',
    category: 'ts-welfare',
    titleEn: 'Mahalakshmi Scheme (₹500 LPG & Free Bus)',
    titleTe: 'మహాలక్ష్మి పథకం (₹500 గ్యాస్ & ఉచిత బస్సు)',
    taglineEn: 'Free TGSRTC bus travel for Telangana women & ₹500 LPG cylinder subsidy via Praja Palana.',
    taglineTe: 'తెలంగాణ మహిళలకు ఉచిత TGSRTC బస్సు ప్రయాణం & అర్హులకు ₹500 గ్యాస్ సిలిండర్ సబ్సిడీ.',
    keywords: ['mahalakshmi', '500 gas', 'tsrtc', 'zero ticket', 'ఉచిత బస్సు'],
    officialFeeLabel: '₹0 (Free)',
    slaDays: 30,
    jurisdiction: 'TS',
    audiences: ['family', 'student', 'senior'],
    icon: 'shopping-basket',
  },
  {
    slug: 'telangana-indiramma-indlu',
    category: 'ts-welfare',
    titleEn: 'Indiramma Indlu Housing Scheme',
    titleTe: 'ఇందిరమ్మ ఇండ్లు గృహ నిర్మాణ పథకం',
    taglineEn: '₹5 lakh staged housing grant across 4 milestones for eligible own-plot (L1) & landless (L2) families.',
    taglineTe: 'అర్హులైన సొంత స్థలం (L1) & భూమి లేని (L2) కుటుంబాలకు 4 దశల్లో ₹5 లక్షల గృహ సాయం.',
    keywords: ['indiramma indlu', '5 lakh house', 'ts housing', 'ఇల్లు పథకం'],
    officialFeeLabel: '₹0 (Free)',
    slaDays: 60,
    jurisdiction: 'TS',
    audiences: ['family', 'farmer', 'senior'],
    icon: 'home',
  },
  {
    slug: 'telangana-kalyana-lakshmi',
    category: 'ts-welfare',
    titleEn: 'Kalyana Lakshmi / Shaadi Mubarak',
    titleTe: 'కల్యాణ లక్ష్మి / షాదీ ముబారక్',
    taglineEn: '₹1,00,116 marriage assistance for Telangana brides (18+, income ≤ ₹2L) via ePASS.',
    taglineTe: '18+ తెలంగాణ వధువులకు (ఆదాయం ≤ ₹2 లక్షలు) ePASS ద్వారా ₹1,00,116 వివాహ ఆర్థిక సాయం.',
    keywords: ['kalyana lakshmi', 'shaadi mubarak', '100116', 'కల్యాణ లక్ష్మి'],
    officialFeeLabel: '₹0 (Free)',
    slaDays: 60,
    jurisdiction: 'TS',
    audiences: ['family', 'farmer'],
    icon: 'heart-handshake',
  },
  {
    slug: 'telangana-cheyutha-pension',
    category: 'ts-welfare',
    titleEn: 'Cheyutha (Aasara) Social Security Pensions',
    titleTe: 'చేయూత (ఆసరా) సామాజిక భద్రతా పింఛన్లు',
    taglineEn: 'Monthly ₹2,016 (elderly/widow/single woman/weaver) & ₹4,016 (Divyangjan) pensions.',
    taglineTe: 'వృద్ధులు, వితంతువులు, ఒంటరి మహిళలకు నెలకు ₹2,016 & దివ్యాంగులకు ₹4,016 పింఛన్.',
    keywords: ['cheyutha', 'aasara', 'old age pension', 'widow pension', 'ఆసరా పింఛన్'],
    officialFeeLabel: '₹0 (Free)',
    slaDays: 30,
    jurisdiction: 'TS',
    audiences: ['senior', 'family', 'farmer'],
    icon: 'heart-pulse',
  },
  {
    slug: 'telangana-rythu-bharosa',
    category: 'ts-welfare',
    titleEn: 'Rythu Bharosa (Farmer Investment Support)',
    titleTe: 'రైతు భరోసా (వ్యవసాయ పెట్టుబడి సాయం)',
    taglineEn: '₹12,000/acre/year automatic DBT (₹6,000 Vanakalam + ₹6,000 Yasangi) for Bhu Bharati farmers.',
    taglineTe: 'భూ భారతి రైతులకు ఎకరాకు ఏటా ₹12,000 (వానాకాలం ₹6,000 + యాసంగి ₹6,000) ఆటో DBT.',
    keywords: ['rythu bharosa', 'rythu bandhu', 'rofr patta', 'aatmeeya bharosa', 'రైతు బంధు'],
    officialFeeLabel: '₹0 (Free)',
    slaDays: 30,
    jurisdiction: 'TS',
    audiences: ['farmer'],
    icon: 'badge-check',
  },
  {
    slug: 'telangana-rajiv-yuva-vikasam',
    category: 'ts-welfare',
    titleEn: 'Rajiv Yuva Vikasam (Self-Employment Loan)',
    titleTe: 'రాజీవ్ యువ వికాసం (స్వయం ఉపాధి రుణం)',
    taglineEn: 'Subsidized self-employment loans up to ₹4 lakh for SC/ST/BC/Minority/EWS youth via OBMMS.',
    taglineTe: 'SC/ST/BC/మైనారిటీ/EWS నిరుద్యోగ యువతకు OBMMS ద్వారా ₹4 లక్షల వరకు రాయితీ రుణం.',
    keywords: ['rajiv yuva vikasam', 'ryv', 'tgobmms', 'స్వయం ఉపాధి రుణం'],
    officialFeeLabel: '₹0 (Free)',
    slaDays: 60,
    jurisdiction: 'TS',
    audiences: ['student', 'business', 'farmer'],
    icon: 'credit-card',
  },
  // --- Category 4: central-welfare (6 new -> 6 total) ---
  {
    slug: 'pm-kisan-samman-nidhi',
    category: 'central-welfare',
    titleEn: 'PM-KISAN Samman Nidhi',
    titleTe: 'పీఎం-కిసాన్ సమ్మాన్ నిధి',
    taglineEn: '₹6,000/year in three ₹2,000 DBT installments—e-KYC, Aadhaar bank & land seeding guide.',
    taglineTe: 'రైతులకు ఏటా ₹6,000 (మూడు ₹2,000 వాయిదాలు) DBT — e-KYC & ల్యాండ్ సీడింగ్ గైడ్.',
    keywords: ['pm kisan', 'pmkisan', 'land seeding', 'పీఎం కిసాన్'],
    officialFeeLabel: '₹0 (Free)',
    slaDays: 30,
    jurisdiction: 'CENTRAL',
    audiences: ['farmer', 'family'],
    icon: 'badge-check',
  },
  {
    slug: 'pm-ujjwala-yojana',
    category: 'central-welfare',
    titleEn: 'PM Ujjwala Yojana (Free LPG Connection)',
    titleTe: 'పీఎం ఉజ్వల యోజన (ఉచిత గ్యాస్ కనెక్షన్)',
    taglineEn: 'Deposit-free LPG gas connection for adult BPL/AAY/SC/ST women via Indane, HP or BharatGas.',
    taglineTe: 'BPL/AAY/SC/ST మహిళలకు ఇండేన్, హెచ్‌పీ లేదా భారత్‌గ్యాస్ ద్వారా డిపాజిట్ లేని ఉచిత LPG కనెక్షన్.',
    keywords: ['pmuy', 'ujjwala', 'lpg connection', 'ఉచిత గ్యాస్'],
    officialFeeLabel: '₹0 (Free)',
    slaDays: 15,
    jurisdiction: 'CENTRAL',
    audiences: ['family', 'farmer', 'senior'],
    icon: 'shopping-basket',
  },
  {
    slug: 'pm-awas-yojana',
    category: 'central-welfare',
    titleEn: 'PM Awas Yojana — Urban 2.0 & Gramin (PMAY)',
    titleTe: 'పీఎం ఆవాస్ యోజన — అర్బన్ 2.0 & గ్రామీణ (PMAY)',
    taglineEn: 'PMAY-U 2.0 (BLC, AHP, ARH, Interest Subsidy) & PMAY-G Gram Sabha pucca house guide.',
    taglineTe: 'పక్కా ఇల్లు లేని కుటుంబాలకు PMAY-U 2.0 (4 విభాగాలు) & PMAY-G గ్రామ సభ గృహ పథకం.',
    keywords: ['pmay', 'pm awas yojana', 'housing subsidy', 'iss'],
    officialFeeLabel: '₹0 (Free)',
    slaDays: 90,
    jurisdiction: 'CENTRAL',
    audiences: ['family', 'farmer', 'senior'],
    icon: 'home',
  },
  {
    slug: 'atal-pension-yojana',
    category: 'central-welfare',
    titleEn: 'Atal Pension Yojana (APY)',
    titleTe: 'అటల్ పెన్షన్ యోజన (APY)',
    taglineEn: 'Guaranteed ₹1,000–₹5,000/month pension after age 60 for non-taxpayers aged 18–40.',
    taglineTe: '18–40 ఏళ్ల ఆదాయపు పన్ను చెల్లించని పౌరులకు 60 ఏళ్ల తర్వాత నెలకు ₹1,000–₹5,000 హామీ పింఛన్.',
    keywords: ['apy', 'atal pension', 'nps', 'pfrda'],
    officialFeeLabel: '₹0 Enrollment',
    slaDays: 7,
    jurisdiction: 'CENTRAL',
    audiences: ['family', 'driver', 'farmer', 'business'],
    icon: 'shield',
  },
  {
    slug: 'sukanya-samriddhi-yojana',
    category: 'central-welfare',
    titleEn: 'Sukanya Samriddhi Yojana (SSY)',
    titleTe: 'సుకన్య సమృద్ధి యోజన (SSY)',
    taglineEn: 'EEE tax-exempt high-interest Post Office / Bank savings account for girl child below age 10.',
    taglineTe: '10 ఏళ్ల లోపు ఆడపిల్లల భవిష్యత్తు కోసం అధిక వడ్డీ & పన్ను మినహాయింపు గల పోస్టాఫీసు/బ్యాంక్ ఖాతా.',
    keywords: ['ssy', 'sukanya samriddhi', 'beti bachao', '80c'],
    officialFeeLabel: '₹0 (Min ₹250 deposit)',
    slaDays: 3,
    jurisdiction: 'CENTRAL',
    audiences: ['family', 'farmer'],
    icon: 'baby',
  },
  {
    slug: 'pm-svanidhi-loan',
    category: 'central-welfare',
    titleEn: 'PM SVANidhi (Street Vendor Working Capital)',
    titleTe: 'పీఎం స్వనిధి (వీధి వ్యాపారుల వర్కింగ్ క్యాపిటల్ రుణం)',
    taglineEn: 'Collateral-free ₹15k/₹25k/₹50k tranches, 7% interest subsidy & ₹30k UPI RuPay card (till 2030).',
    taglineTe: 'వీధి వ్యాపారులకు హామీ లేని ₹15వేలు/₹25వేలు/₹50వేలు రుణాలు, 7% వడ్డీ రాయితీ & UPI రూపే కార్డు.',
    keywords: ['svanidhi', 'cov', 'lor', 'వీధి వ్యాపారుల రుణం'],
    officialFeeLabel: '₹0 (Free)',
    slaDays: 23,
    jurisdiction: 'CENTRAL',
    audiences: ['business', 'family'],
    icon: 'credit-card',
  },
  // --- Category 5: students (5 new -> 6 total) ---
  {
    slug: 'nsp-central-scholarships',
    category: 'students',
    titleEn: 'National Scholarship Portal (NSP — Central Schemes)',
    titleTe: 'నేషనల్ స్కాలర్‌షిప్ పోర్టల్ (NSP — కేంద్ర పథకాలు)',
    taglineEn: 'Free OTR Aadhaar Face Auth, Central Sector/CSSS/Minority/Disability scholarships & DBT.',
    taglineTe: 'ఉచిత OTR ఆధార్ ఫేస్ ఆథ్, సెంట్రల్ సెక్టార్/మైనారిటీ/దివ్యాంగ స్కాలర్‌షిప్‌లు & DBT గైడ్.',
    keywords: ['nsp', 'otr', 'csss', 'కేంద్ర స్కాలర్‌షిప్'],
    officialFeeLabel: '₹0 (Free)',
    slaDays: 45,
    jurisdiction: 'CENTRAL',
    audiences: ['student', 'family'],
    icon: 'graduation-cap',
  },
  {
    slug: 'telangana-bonafide-gap-certificate',
    category: 'students',
    titleEn: 'Study / Bonafide & Gap Certificate (Telangana)',
    titleTe: 'స్టడీ / బోనఫైడ్ & గ్యాప్ సర్టిఫికేట్ (తెలంగాణ)',
    taglineEn: '7-year consecutive Study Certificates for TG EAPCET/TGPSC Local Status & notarized Gap Affidavit.',
    taglineTe: 'TG EAPCET/TGPSC లోకల్ స్టేటస్ కోసం 7 ఏళ్ల స్టడీ పత్రాలు & నోటరీ గ్యాప్ అఫిడవిట్ గైడ్.',
    keywords: ['bonafide', 'gap certificate', 'tgpsc', 'eapcet', 'బోనఫైడ్'],
    officialFeeLabel: '₹0 – ₹45',
    slaDays: 7,
    jurisdiction: 'TS',
    audiences: ['student', 'family'],
    icon: 'file-badge',
  },
  {
    slug: 'telangana-deet-employment-exchange',
    category: 'students',
    titleEn: 'Telangana Employment Exchange (DEET) & NCS',
    titleTe: 'తెలంగాణ ఎంప్లాయ్‌మెంట్ ఎక్స్ఛేంజ్ (DEET) & NCS',
    taglineEn: 'Free digital X-10 Employment Card (valid 3 yrs, 2-month grace) & qualification upgrade.',
    taglineTe: 'ఉచిత డిజిటల్ X-10 ఎంప్లాయ్‌మెంట్ కార్డు (3 ఏళ్ల చెల్లుబాటు) & అర్హత అప్‌గ్రేడ్ విధానం.',
    keywords: ['deet', 'ncs', 'x-10', 'employment card', 'ఉద్యోగ నమోదు'],
    officialFeeLabel: '₹0 (Free)',
    slaDays: 1,
    jurisdiction: 'TS',
    audiences: ['student', 'family'],
    icon: 'badge-check',
  },
  {
    slug: 'pm-vidyalaxmi-education-loan',
    category: 'students',
    titleEn: 'PM-Vidyalaxmi Education Loan & Subvention',
    titleTe: 'పీఎం-విద్యాలక్ష్మి విద్యా రుణం & వడ్డీ రాయితీ',
    taglineEn: 'Collateral-free QHEI merit loans, 3% subvention (≤₹8L) & 100% CSIS (≤₹4.5L) via CBDC.',
    taglineTe: 'QHEI మెరిట్ అడ్మిషన్లకు హామీ లేని విద్యా రుణం, 3% వడ్డీ రాయితీ & CSIS (CBDC e-వౌచర్).',
    keywords: ['vidyalaxmi', 'qhei', 'csis', 'cbdc', 'విద్యా రుణం'],
    officialFeeLabel: '₹0 (Free)',
    slaDays: 30,
    jurisdiction: 'CENTRAL',
    audiences: ['student', 'family'],
    icon: 'credit-card',
  },
  {
    slug: 'telangana-overseas-scholarship',
    category: 'students',
    titleEn: 'Telangana Overseas Scholarship (Ambedkar / MJP / CM)',
    titleTe: 'తెలంగాణ ఓవర్సీస్ స్కాలర్‌షిప్ (అంబేద్కర్ / MJP / CM)',
    taglineEn: 'Up to ₹20 lakh grant + airfare for PG/PhD abroad (income <₹5L, ≥60%, GRE/IELTS).',
    taglineTe: 'విదేశీ PG/PhD కోసం ₹20 లక్షల గ్రాంట్ + విమాన టికెట్ (ఆదాయం <₹5L, 60% మార్కులు).',
    keywords: ['overseas scholarship', 'ambedkar overseas', 'mjp overseas', 'విదేశీ విద్యా నిధి'],
    officialFeeLabel: '₹0 (Free)',
    slaDays: 60,
    jurisdiction: 'TS',
    audiences: ['student', 'family'],
    icon: 'graduation-cap',
  },
  // --- Category 7: health (3 new -> 4 total) ---
  {
    slug: 'ayushman-bharat-vay-vandana',
    category: 'health',
    titleEn: 'Ayushman Bharat (PM-JAY), Vay Vandana (70+) & ABHA',
    titleTe: 'ఆయుష్మాన్ భారత్ (PM-JAY), వయ వందన (70+) & ABHA',
    taglineEn: 'Universal ₹5L Vay Vandana cover for all 70+ seniors, PM-JAY ₹5L family cover & free ABHA ID.',
    taglineTe: '70+ సీనియర్లందరికీ ₹5 లక్షల వయ వందన కార్డు, PM-JAY ₹5 లక్షల కవరేజ్ & ఉచిత ABHA ఐడి.',
    keywords: ['vay vandana', 'vaya vandana', '70 plus', '14555', 'వయ వందన'],
    officialFeeLabel: '₹0 (Free)',
    slaDays: 7,
    jurisdiction: 'CENTRAL',
    audiences: ['senior', 'family', 'farmer'],
    icon: 'heart-pulse',
  },
  {
    slug: 'telangana-sadarem-udid-card',
    category: 'health',
    titleEn: 'SADAREM Disability Certificate & UDID Card',
    titleTe: 'సదరం (SADAREM) దివ్యాంగ పత్రం & UDID కార్డు',
    taglineEn: 'Hospital Medical Board assessment, 40%+ benchmark UDID card for ₹4,016 pension & quotas.',
    taglineTe: 'ప్రభుత్వ ఆసుపత్రి మెడికల్ బోర్డ్ పరీక్ష, ₹4,016 పింఛన్ & రిజర్వేషన్లకు 40%+ UDID కార్డు.',
    keywords: ['sadarem', 'udid', 'swavlamban', 'divyangjan', 'సదరం'],
    officialFeeLabel: '₹0 – ₹45',
    slaDays: 30,
    jurisdiction: 'TS',
    audiences: ['family', 'senior', 'student'],
    icon: 'shield',
  },
  {
    slug: 'telangana-senior-citizen-card',
    category: 'health',
    titleEn: 'Senior Citizen Identity Card (Telangana)',
    titleTe: 'సీనియర్ సిటిజన్ గుర్తింపు కార్డు (తెలంగాణ)',
    taglineEn: '₹45 MeeSeva ID for 60+ Telangana residents — hospital priority, bank & travel benefits.',
    taglineTe: '60+ తెలంగాణ వృద్ధులకు ₹45 మీసేవ కార్డు — ఆసుపత్రి ప్రాధాన్యత, బ్యాంక్ & ప్రయాణ రాయితీలు.',
    keywords: ['senior citizen', '60 plus', 'elderly id', 'వృద్ధుల కార్డు'],
    officialFeeLabel: '₹45',
    slaDays: 15,
    jurisdiction: 'TS',
    audiences: ['senior', 'family'],
    icon: 'passport',
  },
  // --- Category 6: transport (3 new -> 5 total) ---
  {
    slug: 'telangana-learners-licence-llr',
    category: 'transport',
    titleEn: "Learner's Licence (LLR) & Traffic Signs Test — TS RTA",
    titleTe: 'లెర్నర్స్ లైసెన్స్ (LLR) & ట్రాఫిక్ గుర్తుల పరీక్ష — TS RTA',
    taglineEn: 'First-step 6-month LLR slot booking on Sarathi/TG Transport, Form 1/1A & 20-question sign test.',
    taglineTe: 'సారథి/TG ట్రాన్స్‌పోర్ట్‌లో 6 నెలల LLR స్లాట్ బుకింగ్, ఫారమ్ 1/1A & 20 ప్రశ్నల ట్రాఫిక్ టెస్ట్.',
    keywords: ['learner licence', 'traffic signs test', 'rta llr slot', 'లెర్నర్స్ టెస్ట్'],
    officialFeeLabel: '₹200 – ₹350',
    slaDays: 1,
    jurisdiction: 'TS',
    audiences: ['driver', 'student'],
    icon: 'car',
  },
  {
    slug: 'telangana-hypothecation-termination',
    category: 'transport',
    titleEn: 'Vehicle Loan Hypothecation Termination (Form 35)',
    titleTe: 'వాహన లోన్ హైపోథికేషన్ తొలగింపు (ఫారమ్ 35 — TS RTA)',
    taglineEn: 'Remove bank/financier name from RC after loan closure using NOC (90-day validity) & Form 35.',
    taglineTe: 'వాహన లోన్ తీరిన తర్వాత బ్యాంక్ NOC & ఫారమ్ 35 తో RC పై ఫైనాన్స్ పేరు తొలగించే మార్గదర్శి.',
    keywords: ['form 35', 'loan closure rc', 'bank noc rta', 'హైపోథికేషన్ తొలగింపు'],
    officialFeeLabel: '₹100 – ₹300',
    slaDays: 15,
    jurisdiction: 'TS',
    audiences: ['driver', 'business'],
    icon: 'truck',
  },
  {
    slug: 'telangana-hsrp-echallan',
    category: 'transport',
    titleEn: 'HSRP Number Plate & Telangana Police e-Challan Check',
    titleTe: 'HSRP నంబర్ ప్లేట్ & తెలంగాణ పోలీస్ e-చలాన్ తనిఖీ',
    taglineEn: 'Authorized OEM HSRP booking (pre-Apr 2019), official e-Challan payment & fake APK scam alert.',
    taglineTe: 'అధికారిక HSRP నంబర్ ప్లేట్ బుకింగ్, e-చలాన్ చెల్లింపు & నకిలీ చలాన్ APK మోసాల హెచ్చరిక.',
    keywords: ['hsrp', 'echallan', 'e-challan', 'traffic fine', 'నంబర్ ప్లేట్'],
    officialFeeLabel: '₹0 Check / ₹531 – ₹879 HSRP',
    slaDays: 7,
    jurisdiction: 'TS',
    audiences: ['driver', 'family', 'business'],
    icon: 'car',
  },
  // --- Category 8: utilities-msme (6 new -> 6 total) ---
  {
    slug: 'telangana-encumbrance-certificate-ec',
    category: 'utilities-msme',
    titleEn: 'Land Encumbrance Certificate (EC — Telangana IGRS)',
    titleTe: 'భూమి ఎన్‌కంబరెన్స్ సర్టిఫికేట్ (EC — తెలంగాణ IGRS)',
    taglineEn: 'Free online EC view since 1983, certified Form 15/16 EC (₹500/₹1,000) & Section 22-A check.',
    taglineTe: '1983 నుండి ఉచిత ఆన్‌లైన్ EC వీక్షణ, సర్టిఫైడ్ ఫారమ్ 15/16 EC (₹500) & సెక్షన్ 22-A తనిఖీ.',
    keywords: ['igrs ec', 'encumbrance', 'form 15', 'form 16', '22-a', 'ఈసీ సర్టిఫికేట్'],
    officialFeeLabel: '₹0 View / ₹500 – ₹1,000',
    slaDays: 1,
    jurisdiction: 'TS',
    audiences: ['farmer', 'family', 'business'],
    icon: 'file-badge',
  },
  {
    slug: 'telangana-bhu-bharati-land-records',
    category: 'utilities-msme',
    titleEn: 'Bhu Bharati Land Records, Mutation & Pattadar Passbook',
    titleTe: 'భూ భారతి భూ రికార్డులు, మ్యూటేషన్ & పట్టాదార్ పాస్‌బుక్',
    taglineEn: 'Replaced Dharani (Apr 2025): free ROR search, ₹10 extract, ₹300 passbook & 60-day RDO appeal.',
    taglineTe: 'ధరణి స్థానంలో భూ భారతి (2025): ఉచిత ROR శోధన, ₹300 పాస్‌బుక్, మ్యూటేషన్ & RDO అప్పీల్.',
    keywords: ['bhu bharati', 'dharani', 'pattadar passbook', 'ror', 'భూ భారతి', 'ధరణి'],
    officialFeeLabel: '₹0 – ₹2,500',
    slaDays: 30,
    jurisdiction: 'TS',
    audiences: ['farmer', 'family'],
    icon: 'home',
  },
  {
    slug: 'tgspdcl-electricity-connection',
    category: 'utilities-msme',
    titleEn: 'TGSPDCL New Electricity Connection & Name Transfer',
    titleTe: 'TGSPDCL కొత్త విద్యుత్ కనెక్షన్ & పేరు మార్పిడి',
    taglineEn: 'Online LT connection & ₹29.50 title/name transfer via TGSPDCL CSC portal (24×7 helpline 1912).',
    taglineTe: 'TGSPDCL పోర్టల్‌లో కొత్త కరెంట్ కనెక్షన్ & ₹29.50 పేరు మార్పిడి (24×7 హెల్ప్‌లైన్ 1912).',
    keywords: ['tgspdcl', 'tsspdcl', 'electricity meter', 'name transfer', 'కరెంట్ కనెక్షన్'],
    officialFeeLabel: '₹29.50+ (Load Based)',
    slaDays: 15,
    jurisdiction: 'TS',
    audiences: ['family', 'business'],
    icon: 'home',
  },
  {
    slug: 'hmwssb-water-sewerage-connection',
    category: 'utilities-msme',
    titleEn: 'HMWSSB New Water Tap & Sewerage Connection (Hyderabad)',
    titleTe: 'HMWSSB కొత్త మంచినీటి నల్లా & డ్రైనేజీ కనెక్షన్ (హైదరాబాద్)',
    taglineEn: 'Single Window Cell 15mm/20mm tap + sewerage combo, rainwater pit rule & helpline 155313.',
    taglineTe: 'సింగిల్ విండో సెల్ 15mm/20mm నల్లా & డ్రైనేజీ కనెక్షన్, ఇంకుడు గుంత నియమం & హెల్ప్‌లైన్ 155313.',
    keywords: ['hmwssb', 'water tap', 'sewerage', '155313', 'మంచినీటి నల్లా'],
    officialFeeLabel: '₹3,500+ (15mm Base)',
    slaDays: 30,
    jurisdiction: 'TS',
    audiences: ['family', 'business'],
    icon: 'home',
  },
  {
    slug: 'udyam-msme-registration',
    category: 'utilities-msme',
    titleEn: 'Udyam MSME Registration (Free Paperless Certificate)',
    titleTe: 'ఉద్యమ్ MSME రిజిస్ట్రేషన్ (ఉచిత పేపర్‌లెస్ సర్టిఫికేట్)',
    taglineEn: '100% free Aadhaar OTP + PAN/GST lifetime MSME certificate with updated ₹2.5/25/125 cr slabs.',
    taglineTe: 'ఆధార్ OTP & పాన్‌తో 100% ఉచిత జీవితకాల MSME సర్టిఫికేట్ & తాజా పెట్టుబడి/టర్నోవర్ పరిమితులు.',
    keywords: ['udyam', 'msme', 'ssi', 'udyog aadhaar', 'ఉద్యమ్'],
    officialFeeLabel: '₹0 (Free Forever)',
    slaDays: 3,
    jurisdiction: 'CENTRAL',
    audiences: ['business', 'family'],
    icon: 'badge-check',
  },
  {
    slug: 'fssai-basic-food-registration',
    category: 'utilities-msme',
    titleEn: 'FSSAI Basic Food Registration (FoSCoS)',
    titleTe: 'FSSAI బేసిక్ ఫుడ్ రిజిస్ట్రేషన్ (FoSCoS)',
    taglineEn: '₹100/yr 14-digit FSSAI Form A for home/cloud kitchens, tiffin centers & food vendors ≤ ₹12L.',
    taglineTe: 'హోమ్ కిచెన్, క్లౌడ్ కిచెన్, టిఫిన్ సెంటర్లకు (≤₹12L టర్నోవర్) ₹100/ఏడాది 14-అంకెల FSSAI నమోదు.',
    keywords: ['fssai', 'foscos', 'food license', 'cloud kitchen', 'ఫుడ్ లైసెన్స్'],
    officialFeeLabel: '₹100 / year',
    slaDays: 15,
    jurisdiction: 'CENTRAL',
    audiences: ['business', 'family'],
    icon: 'shopping-basket',
  },
];

export const CATALOG_BY_SLUG: ReadonlyMap<string, CatalogServiceSummary> = new Map(
  CATALOG_INDEX.map((item) => [item.slug, item]),
);

export function getCatalogCategoryCounts(): Record<CatalogCategoryId, number> {
  const counts: Record<CatalogCategoryId, number> = {
    identity: 0,
    meeseva: 0,
    'ts-welfare': 0,
    'central-welfare': 0,
    students: 0,
    transport: 0,
    health: 0,
    'utilities-msme': 0,
  };
  for (const item of CATALOG_INDEX) {
    counts[item.category] += 1;
  }
  return counts;
}

export function getNonEmptyCategories(): CatalogCategoryId[] {
  const counts = getCatalogCategoryCounts();
  return CATALOG_CATEGORIES.filter((cat) => counts[cat] > 0);
}

const blueprintCache = new Map<string, ServiceBlueprint>();

async function loadCategoryChunk(
  category: CatalogCategoryId,
): Promise<readonly ServiceBlueprint[]> {
  switch (category) {
    case 'identity':
      return (await import('./chunks/identity')).CHUNK_SERVICES;
    case 'meeseva':
      return (await import('./chunks/meeseva')).CHUNK_SERVICES;
    case 'ts-welfare':
      return (await import('./chunks/ts-welfare')).CHUNK_SERVICES;
    case 'central-welfare':
      return (await import('./chunks/central-welfare')).CHUNK_SERVICES;
    case 'students':
      return (await import('./chunks/students')).CHUNK_SERVICES;
    case 'transport':
      return (await import('./chunks/transport')).CHUNK_SERVICES;
    case 'health':
      return (await import('./chunks/health')).CHUNK_SERVICES;
    case 'utilities-msme':
      return (await import('./chunks/utilities-msme')).CHUNK_SERVICES;
  }
}

export async function loadServiceBySlug(slug: string): Promise<ServiceBlueprint | null> {
  const cached = blueprintCache.get(slug);
  if (cached) return cached;

  const summary = CATALOG_BY_SLUG.get(slug);
  if (!summary) return null;

  const chunkServices = await loadCategoryChunk(summary.category);
  for (const svc of chunkServices) {
    blueprintCache.set(svc.slug, svc);
  }
  return blueprintCache.get(slug) ?? null;
}

export const CATALOG_CACHE_NAME = 'civicease-catalog-chunks';
export const CATALOG_MANIFEST_META_NAME = 'civicease-catalog-manifest';
export const TOTAL_CATALOG_CATEGORIES = CATALOG_CATEGORIES.length;

interface OfflinePackResult {
  persisted: boolean;
  cachedCount: number;
  total: number;
  reason?: 'offline' | 'cache-unavailable' | 'incomplete';
}

function normalizeCacheUrl(rawUrl: string): string | null {
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;
  try {
    const origin =
      typeof window !== 'undefined' && window.location?.origin
        ? window.location.origin
        : 'https://localhost';
    const url = new URL(trimmed, origin);
    url.hash = '';
    return url.href;
  } catch {
    return null;
  }
}

function matchCatalogCategoryFromUrl(normalizedUrl: string): CatalogCategoryId | null {
  try {
    const { pathname } = new URL(normalizedUrl);
    for (const category of CATALOG_CATEGORIES) {
      const pattern = new RegExp(`/catalog-${category}(?:-[A-Za-z0-9_-]+)?\\.js$`, 'i');
      if (pattern.test(pathname)) {
        return category;
      }
    }
  } catch {
    return null;
  }
  return null;
}

function isCatalogChunkUrl(normalizedUrl: string): boolean {
  try {
    return /\/catalog-[^/]+\.js$/i.test(new URL(normalizedUrl).pathname);
  } catch {
    return false;
  }
}

function parseValidCatalogManifestUrls(rawUrls: readonly string[]): string[] | null {
  const byCategory = new Map<CatalogCategoryId, string>();
  for (const raw of rawUrls) {
    const normalized = normalizeCacheUrl(raw);
    if (!normalized) continue;
    const category = matchCatalogCategoryFromUrl(normalized);
    if (category && !byCategory.has(category)) {
      byCategory.set(category, normalized);
    }
  }
  if (byCategory.size !== TOTAL_CATALOG_CATEGORIES) {
    return null;
  }
  return CATALOG_CATEGORIES.map((category) => byCategory.get(category)!);
}

function getCurrentBuildCatalogUrls(): string[] | null {
  if (typeof document === 'undefined') return null;
  const meta = document.querySelector(`meta[name="${CATALOG_MANIFEST_META_NAME}"]`);
  const content = meta?.getAttribute('content')?.trim();
  if (!content) return null;
  const rawUrls = content
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);
  return parseValidCatalogManifestUrls(rawUrls);
}

async function waitBrieflyForServiceWorkerReady(timeoutMs = 400): Promise<void> {
  if (typeof navigator === 'undefined' || !('serviceWorker' in navigator)) return;
  const ready = navigator.serviceWorker?.ready;
  if (!ready) return;
  try {
    await Promise.race([
      ready,
      new Promise<void>((resolve) => {
        globalThis.setTimeout(resolve, timeoutMs);
      }),
    ]);
  } catch {
    // Ignore SW readiness errors; we still verify CacheStorage directly below
  }
}

function getSafeCacheStorage(): CacheStorage | null {
  try {
    if (typeof window === 'undefined' || !('caches' in window)) {
      return null;
    }
    const storage = window.caches;
    if (!storage || typeof storage.open !== 'function' || typeof storage.has !== 'function') {
      return null;
    }
    return storage;
  } catch {
    return null;
  }
}

function isStorageAccessOrQuotaError(err: unknown): boolean {
  if (!err || typeof err !== 'object') return false;
  const name = 'name' in err && typeof err.name === 'string' ? err.name : '';
  return (
    name === 'QuotaExceededError' ||
    name === 'SecurityError' ||
    name === 'InvalidStateError' ||
    name === 'NS_ERROR_DOM_QUOTA_REACHED'
  );
}

export async function isCatalogPackPersisted(
  expectedUrls?: readonly string[],
): Promise<boolean> {
  const manifest = expectedUrls
    ? parseValidCatalogManifestUrls(expectedUrls)
    : getCurrentBuildCatalogUrls();
  if (!manifest) return false;

  const storage = getSafeCacheStorage();
  if (!storage) {
    return false;
  }
  try {
    const exists = await storage.has(CATALOG_CACHE_NAME);
    if (!exists) return false;
    const cache = await storage.open(CATALOG_CACHE_NAME);
    const keys = await cache.keys();
    const cachedUrls = new Set(
      keys.map((req) => normalizeCacheUrl(req.url)).filter((u): u is string => Boolean(u)),
    );
    return manifest.every((expectedUrl) => cachedUrls.has(expectedUrl));
  } catch {
    return false;
  }
}

export async function prefetchAllCatalogChunks(
  onProgress?: (loaded: number, total: number) => void,
  expectedUrls?: readonly string[],
): Promise<OfflinePackResult> {
  const total = TOTAL_CATALOG_CATEGORIES;

  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    const alreadyPersisted = await isCatalogPackPersisted(expectedUrls);
    if (alreadyPersisted) {
      onProgress?.(total, total);
      return { persisted: true, cachedCount: total, total };
    }
    return { persisted: false, cachedCount: 0, total, reason: 'offline' };
  }

  await waitBrieflyForServiceWorkerReady();

  let loaded = 0;
  for (const category of CATALOG_CATEGORIES) {
    const chunkServices = await loadCategoryChunk(category);
    for (const svc of chunkServices) {
      blueprintCache.set(svc.slug, svc);
    }
    loaded += 1;
    onProgress?.(loaded, total);
  }

  const storage = getSafeCacheStorage();
  if (!storage) {
    return { persisted: false, cachedCount: 0, total, reason: 'cache-unavailable' };
  }

  const manifest = expectedUrls
    ? parseValidCatalogManifestUrls(expectedUrls)
    : getCurrentBuildCatalogUrls();
  if (!manifest) {
    return { persisted: false, cachedCount: 0, total, reason: 'incomplete' };
  }

  try {
    const cache = await storage.open(CATALOG_CACHE_NAME);
    const existingKeys = await cache.keys();
    const existingUrls = new Set(
      existingKeys.map((req) => normalizeCacheUrl(req.url)).filter((u): u is string => Boolean(u)),
    );
    const expectedSet = new Set(manifest);
    let storageErrorEncountered = false;

    for (const expectedUrl of manifest) {
      if (!existingUrls.has(expectedUrl)) {
        try {
          await cache.add(expectedUrl);
        } catch (err) {
          if (isStorageAccessOrQuotaError(err)) {
            storageErrorEncountered = true;
          }
          // Do not mark as persisted unless verified in cache.keys() below
        }
      }
    }

    // Prune obsolete build-hashed or stale query-string catalog-*.js entries
    for (const req of existingKeys) {
      const normalized = normalizeCacheUrl(req.url);
      if (normalized && isCatalogChunkUrl(normalized) && !expectedSet.has(normalized)) {
        try {
          await cache.delete(req);
        } catch {
          // Ignore individual prune failure; exact manifest verification runs next
        }
      }
    }

    const verifiedKeys = await cache.keys();
    const verifiedUrls = new Set(
      verifiedKeys.map((req) => normalizeCacheUrl(req.url)).filter((u): u is string => Boolean(u)),
    );
    const cachedCount = manifest.filter((expectedUrl) => verifiedUrls.has(expectedUrl)).length;

    if (cachedCount === total) {
      if (typeof window !== 'undefined') {
        window.dispatchEvent(new Event('civicease-catalog-cache-updated'));
      }
      return { persisted: true, cachedCount, total };
    }
    return {
      persisted: false,
      cachedCount,
      total,
      reason: storageErrorEncountered ? 'cache-unavailable' : 'incomplete',
    };
  } catch {
    return { persisted: false, cachedCount: 0, total, reason: 'cache-unavailable' };
  }
}

export function getCategoriesForSlugs(slugs: readonly string[]): CatalogCategoryId[] {
  const seen = new Set<CatalogCategoryId>();
  for (const slug of slugs) {
    const summary = CATALOG_BY_SLUG.get(slug);
    if (summary) {
      seen.add(summary.category);
    }
  }
  return CATALOG_CATEGORIES.filter((cat) => seen.has(cat));
}

function getCurrentBuildCatalogUrlMap(
  expectedUrls?: readonly string[],
): Map<CatalogCategoryId, string> | null {
  const manifest = expectedUrls
    ? parseValidCatalogManifestUrls(expectedUrls)
    : getCurrentBuildCatalogUrls();
  if (!manifest) return null;
  const map = new Map<CatalogCategoryId, string>();
  CATALOG_CATEGORIES.forEach((cat, idx) => {
    map.set(cat, manifest[idx]);
  });
  return map;
}

export interface CategorySubsetCacheStatus {
  persisted: boolean;
  cachedCategories: CatalogCategoryId[];
  missingCategories: CatalogCategoryId[];
  reason?: 'empty' | 'cache-unavailable' | 'manifest-missing';
}

export async function areCatalogCategoriesPersisted(
  categories: readonly CatalogCategoryId[],
  expectedUrls?: readonly string[],
): Promise<CategorySubsetCacheStatus> {
  const unique = CATALOG_CATEGORIES.filter((cat) => categories.includes(cat));
  if (unique.length === 0) {
    return { persisted: false, cachedCategories: [], missingCategories: [], reason: 'empty' };
  }

  const urlMap = getCurrentBuildCatalogUrlMap(expectedUrls);
  if (!urlMap) {
    return {
      persisted: false,
      cachedCategories: [],
      missingCategories: unique,
      reason: 'manifest-missing',
    };
  }

  const storage = getSafeCacheStorage();
  if (!storage) {
    return {
      persisted: false,
      cachedCategories: [],
      missingCategories: unique,
      reason: 'cache-unavailable',
    };
  }

  try {
    const exists = await storage.has(CATALOG_CACHE_NAME);
    if (!exists) {
      return { persisted: false, cachedCategories: [], missingCategories: unique };
    }
    const cache = await storage.open(CATALOG_CACHE_NAME);
    const keys = await cache.keys();
    const cachedUrls = new Set(
      keys.map((req) => normalizeCacheUrl(req.url)).filter((u): u is string => Boolean(u)),
    );

    const cachedCategories: CatalogCategoryId[] = [];
    const missingCategories: CatalogCategoryId[] = [];
    for (const cat of unique) {
      const expectedUrl = urlMap.get(cat);
      if (expectedUrl && cachedUrls.has(expectedUrl)) {
        cachedCategories.push(cat);
      } else {
        missingCategories.push(cat);
      }
    }

    return {
      persisted: missingCategories.length === 0,
      cachedCategories,
      missingCategories,
    };
  } catch {
    return {
      persisted: false,
      cachedCategories: [],
      missingCategories: unique,
      reason: 'cache-unavailable',
    };
  }
}

export async function prefetchCatalogCategories(
  categories: readonly CatalogCategoryId[],
  onProgress?: (loaded: number, total: number) => void,
  expectedUrls?: readonly string[],
): Promise<OfflinePackResult> {
  const unique = CATALOG_CATEGORIES.filter((cat) => categories.includes(cat));
  const total = unique.length;
  if (total === 0) {
    return { persisted: false, cachedCount: 0, total: 0, reason: 'incomplete' };
  }

  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    const check = await areCatalogCategoriesPersisted(unique, expectedUrls);
    if (check.persisted) {
      onProgress?.(total, total);
      return { persisted: true, cachedCount: total, total };
    }
    return {
      persisted: false,
      cachedCount: check.cachedCategories.length,
      total,
      reason: check.reason === 'cache-unavailable' ? 'cache-unavailable' : 'offline',
    };
  }

  await waitBrieflyForServiceWorkerReady();

  let loaded = 0;
  for (const category of unique) {
    const chunkServices = await loadCategoryChunk(category);
    for (const svc of chunkServices) {
      blueprintCache.set(svc.slug, svc);
    }
    loaded += 1;
    onProgress?.(loaded, total);
  }

  const storage = getSafeCacheStorage();
  if (!storage) {
    return { persisted: false, cachedCount: 0, total, reason: 'cache-unavailable' };
  }

  const urlMap = getCurrentBuildCatalogUrlMap(expectedUrls);
  if (!urlMap) {
    return { persisted: false, cachedCount: 0, total, reason: 'incomplete' };
  }

  try {
    const cache = await storage.open(CATALOG_CACHE_NAME);
    const existingKeys = await cache.keys();
    const existingUrls = new Set(
      existingKeys.map((req) => normalizeCacheUrl(req.url)).filter((u): u is string => Boolean(u)),
    );
    let storageErrorEncountered = false;

    // Add ONLY missing current-build category URLs for this subset; NEVER delete other cached categories
    for (const cat of unique) {
      const targetUrl = urlMap.get(cat);
      if (targetUrl && !existingUrls.has(targetUrl)) {
        try {
          await cache.add(targetUrl);
        } catch (err) {
          if (isStorageAccessOrQuotaError(err)) {
            storageErrorEncountered = true;
          }
          // Verify actual presence below before reporting persisted
        }
      }
    }

    const verifiedKeys = await cache.keys();
    const verifiedUrls = new Set(
      verifiedKeys.map((req) => normalizeCacheUrl(req.url)).filter((u): u is string => Boolean(u)),
    );
    const cachedCount = unique.filter((cat) => {
      const targetUrl = urlMap.get(cat);
      return Boolean(targetUrl && verifiedUrls.has(targetUrl));
    }).length;

    if (cachedCount === total) {
      return { persisted: true, cachedCount, total };
    }
    return {
      persisted: false,
      cachedCount,
      total,
      reason: storageErrorEncountered ? 'cache-unavailable' : 'incomplete',
    };
  } catch {
    return { persisted: false, cachedCount: 0, total, reason: 'cache-unavailable' };
  }
}
