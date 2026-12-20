import type { ServiceBlueprint } from '../../../types/service';

export const CHUNK_SERVICES: readonly ServiceBlueprint[] = [
  {
    "id": "offline-45",
    "slug": "telangana-encumbrance-certificate-ec",
    "category": "utilities-msme",
    "titleEn": "Land Encumbrance Certificate (EC — Telangana IGRS)",
    "titleTe": "భూమి ఎన్‌కంబరెన్స్ సర్టిఫికేట్ (EC — తెలంగాణ IGRS)",
    "summaryEn": "View property Encumbrance Statements online for free (records from 1 Jan 1983 onward) or obtain a certified Form 15 / Form 16 (Nil EC) via Telangana IGRS / MeeSeva (₹500 up to 30 yrs; ₹1,000 over 30 yrs), plus essential Section 22-A & Bhu Bharati title checks.",
    "summaryTe": "1983 జనవరి 1 నుండి ఆస్తి లావాదేవీల వివరాలను IGRS లో ఉచితంగా చూడండి లేదా మీసేవ ద్వారా సర్టిఫైడ్ ఫారమ్ 15 / ఫారమ్ 16 (Nil EC — 30 ఏళ్ల వరకు ₹500; ఆపైన ₹1,000) పొందండి. సెక్షన్ 22-A & భూ భారతి తనిఖీ మార్గదర్శి.",
    "officialPortalUrl": "https://registration.telangana.gov.in",
    "estimatedTimeEn": "Online View: Instant • Computerized Certified EC: ~1 hour • Manual Pre-1983 EC: 24 hours",
    "estimatedTimeTe": "ఆన్‌లైన్ వీక్షణ: తక్షణం • కంప్యూటరైజ్డ్ సర్టిఫైడ్ EC: ~1 గంట • 1983 ముందు మాన్యువల్ EC: 24 గంటలు",
    "searchAliases": [
      "ec",
      "encumbrance certificate",
      "igrs ec",
      "form 15",
      "form 16",
      "nil ec",
      "section 22a",
      "property ec telangana",
      "ఎన్‌కంబరెన్స్ సర్టిఫికేట్",
      "ఈసీ సర్టిఫికేట్"
    ],
    "lastVerifiedAt": "2026-12-19T00:00:00.000Z",
    "decisionTreeJson": [
      {
        "id": "ecMode",
        "questionEn": "Do you need a free online EC statement or a legally certified EC?",
        "questionTe": "మీకు ఉచిత ఆన్‌లైన్ EC స్టేట్‌మెంట్ కావాలా లేదా అధికారిక సర్టిఫైడ్ EC కావాలా?",
        "options": [
          {
            "value": "freeView",
            "labelEn": "Free Online Encumbrance Statement (Self-Check since 1983)",
            "labelTe": "ఉచిత ఆన్‌లైన్ EC స్టేట్‌మెంట్ (1983 నుండి స్వయంగా తనిఖీ)",
            "hintEn": "₹0 instant lookup on registration.telangana.gov.in using Document No. or Plot/Survey No.",
            "hintTe": "registration.telangana.gov.in లో డాక్యుమెంట్ నంబర్ లేదా సర్వే నంబర్‌తో ఉచిత తనిఖీ"
          },
          {
            "value": "certified30",
            "labelEn": "Certified EC (Up to 30 Years — Bank Loan / Sale / Court)",
            "labelTe": "సర్టిఫైడ్ EC (30 ఏళ్ల వరకు — బ్యాంక్ లోన్ / క్రయవిక్రయాలకు)",
            "hintEn": "Official fee ₹500 via MeeSeva / Sub-Registrar Office (Form 15 or Form 16 Nil EC)",
            "hintTe": "మీసేవ / సబ్-రిజిస్ట్రార్ ఆఫీస్‌లో ₹500 ఫీజు (ఫారమ్ 15 లేదా ఫారమ్ 16 Nil EC)"
          },
          {
            "value": "certifiedOver30",
            "labelEn": "Certified EC (Over 30 Years Search Period)",
            "labelTe": "సర్టిఫైడ్ EC (30 ఏళ్ల కంటే ఎక్కువ కాలం శోధన)",
            "hintEn": "Official fee ₹1,000 for extended historical search (>30 years)",
            "hintTe": "30 ఏళ్లకు మించిన దీర్ఘకాలిక ఆస్తి శోధనకు అధికారిక ఫీజు ₹1,000"
          }
        ]
      }
    ],
    "feesJson": [
      {
        "id": "ec-free",
        "labelEn": "IGRS Telangana Online EC Search & Print",
        "labelTe": "IGRS తెలంగాణ ఆన్‌లైన్ EC శోధన & ప్రింట్",
        "amountInr": 0,
        "breakdownEn": "₹0 — 100% Free public Encumbrance Search on registration.telangana.gov.in (records since 1 Jan 1983)",
        "breakdownTe": "₹0 — registration.telangana.gov.in లో 1983 నుండి రికార్డులు ఉచితంగా చూడవచ్చు",
        "noteEn": "Use this free statement first to check mortgages/sales before paying for a certified copy.",
        "noteTe": "సర్టిఫైడ్ కాపీకి ఫీజు కట్టే ముందే ఈ ఉచిత స్టేట్‌మెంట్‌లో తనఖాలు/అమ్మకాలు సరిచూసుకోండి.",
        "when": {
          "ecMode": ["freeView"]
        }
      },
      {
        "id": "ec-cert-30",
        "labelEn": "Certified EC — Up to 30 Years (IGRS / MeeSeva)",
        "labelTe": "సర్టిఫైడ్ EC — 30 ఏళ్ల వరకు (IGRS / మీసేవ)",
        "amountInr": 500,
        "breakdownEn": "₹500 statutory Telangana IGRS fee (plus nominal MeeSeva service charge if filed via MeeSeva)",
        "breakdownTe": "₹500 అధికారిక తెలంగాణ IGRS ఫీజు (+ మీసేవ ద్వారా అయితే నామమాత్రపు సేవా చార్జీ)",
        "noteEn": "Issues Form 15 (if registered sales/mortgages exist) or Form 16 (Nil EC if no registered transactions found).",
        "noteTe": "లావాదేవీలు ఉంటే ఫారమ్ 15, ఎలాంటి రిజిస్టర్డ్ లావాదేవీలు లేకపోతే ఫారమ్ 16 (Nil EC) జారీ అవుతుంది.",
        "when": {
          "ecMode": ["certified30"]
        }
      },
      {
        "id": "ec-cert-over30",
        "labelEn": "Certified EC — Over 30 Years (IGRS / MeeSeva)",
        "labelTe": "సర్టిఫైడ్ EC — 30 ఏళ్ల కంటే ఎక్కువ (IGRS / మీసేవ)",
        "amountInr": 1000,
        "breakdownEn": "₹1,000 statutory Telangana IGRS fee for search periods exceeding 30 years",
        "breakdownTe": "30 ఏళ్లకు మించిన శోధన కాలానికి ₹1,000 అధికారిక తెలంగాణ IGRS ఫీజు",
        "noteEn": "Pre-1983 manual SRO index searches take ~24 hours; computerized post-1983 ECs issue within ~1 hour.",
        "noteTe": "1983 ముందు మాన్యువల్ శోధనకు ~24 గంటలు, 1983 తర్వాత కంప్యూటరైజ్డ్ EC కు ~1 గంట పడుతుంది.",
        "when": {
          "ecMode": ["certifiedOver30"]
        }
      }
    ],
    "documentsJson": [
      {
        "id": "ec-doc-details",
        "nameEn": "Registered Document Number + Year + Sub-Registrar Office (SRO) Name",
        "nameTe": "రిజిస్టర్డ్ డాక్యుమెంట్ నంబర్ + సంవత్సరం + సబ్-రిజిస్ట్రార్ ఆఫీస్ (SRO) పేరు",
        "required": true,
        "originalsNeeded": false,
        "attestationEn": "Fastest and most accurate lookup key on registration.telangana.gov.in",
        "attestationTe": "registration.telangana.gov.in లో అత్యంత ఖచ్చితమైన శోధన కోసం",
        "alternativesEn": ["Property-based search: District, Mandal, Village, Survey No. / Plot No. / House No. & Boundaries"],
        "alternativesTe": ["ఆస్తి వివరాలు: జిల్లా, మండలం, గ్రామం, సర్వే నంబర్ / ప్లాట్ నంబర్ / ఇంటి నంబర్"],
        "tipEn": "Always run BOTH Document No. search AND Plot/Survey No. search to catch parallel double registrations.",
        "tipTe": "ఒకే ఆస్తిపై డబుల్ రిజిస్ట్రేషన్లను గుర్తించడానికి డాక్యుమెంట్ నంబర్ & సర్వే/ప్లాట్ నంబర్ రెండింటితో తనిఖీ చేయండి."
      },
      {
        "id": "ec-applicant-id",
        "nameEn": "Applicant Aadhaar Card & Active Mobile Number (For Certified EC)",
        "nameTe": "దరఖాస్తుదారు ఆధార్ కార్డు & మొబైల్ నంబర్ (సర్టిఫైడ్ EC కోసం)",
        "required": true,
        "originalsNeeded": false,
        "attestationEn": "Needed for MeeSeva / IGRS citizen login & SMS status alerts",
        "attestationTe": "మీసేవ / IGRS లాగిన్ & SMS అప్‌డేట్ల కోసం",
        "alternativesEn": ["Not required for free public EC view on IGRS portal"],
        "alternativesTe": ["ఉచిత ఆన్‌లైన్ EC వీక్షణకు గుర్తింపు కార్డు అవసరం లేదు"],
        "tipEn": "Specify your exact Search Period (e.g., 01-01-1983 to today) on the certified EC form.",
        "tipTe": "సర్టిఫైడ్ EC ఫారమ్‌లో ఖచ్చితమైన శోధన తేదీలను (ఉదా: 01-01-1983 నుండి నేటి వరకు) రాయండి.",
        "when": {
          "ecMode": ["certified30", "certifiedOver30"]
        }
      }
    ],
    "stepsJson": [
      {
        "order": 1,
        "titleEn": "Run Free Online EC Search on registration.telangana.gov.in",
        "titleTe": "registration.telangana.gov.in లో ఉచిత ఆన్‌లైన్ EC శోధన చేయండి",
        "detailEn": "Open 'Encumbrance Search' → search by Document No. or Plot/Survey No. (from 01-01-1983) to verify chain of title, sale deeds, and active bank mortgages.",
        "detailTe": "'Encumbrance Search' లో డాక్యుమెంట్ నంబర్ లేదా సర్వే నంబర్ ద్వారా 1983 నుండి జరిగిన అమ్మకాలు & తనఖా వివరాలు చూడండి."
      },
      {
        "order": 2,
        "titleEn": "Cross-Check Section 22-A Prohibited Properties & Bhu Bharati",
        "titleTe": "సెక్షన్ 22-A నిషేధిత ఆస్తుల జాబితా & భూ భారతి సరిచూడండి",
        "detailEn": "On the same IGRS portal, check 'Prohibited Properties (Section 22-A)' and verify agricultural land on bhubharati.telangana.gov.in before buying.",
        "detailTe": "అదే IGRS పోర్టల్‌లో సెక్షన్ 22-A నిషేధిత ఆస్తులు మరియు వ్యవసాయ భూమికి భూ భారతి రికార్డు తప్పక తనిఖీ చేయండి."
      },
      {
        "order": 3,
        "titleEn": "Apply for Certified Form 15 / Form 16 EC via MeeSeva / SRO (If Needed)",
        "titleTe": "అవసరమైతే మీసేవ / SRO ద్వారా సర్టిఫైడ్ ఫారమ్ 15 / 16 EC పొందండి",
        "detailEn": "Pay ₹500 (≤30 yrs) or ₹1,000 (>30 yrs) to receive a digitally signed Certified EC for bank home loans or court filings.",
        "detailTe": "బ్యాంక్ లోన్ లేదా కోర్టు అవసరాలకు ₹500 (≤30 ఏళ్లు) లేదా ₹1,000 (>30 ఏళ్లు) చెల్లించి డిజిటల్ సర్టిఫైడ్ EC పొందండి.",
        "when": {
          "ecMode": ["certified30", "certifiedOver30"]
        }
      }
    ],
    "rejectionTrapsJson": [
      {
        "id": "ec-trap-nil-title",
        "titleEn": "Assuming a 'Nil EC' (Form 16) Proves Clear Ownership Title",
        "titleTe": "'Nil EC' (ఫారమ్ 16) వస్తే ఆస్తి టైటిల్ 100% క్లియర్ అనుకోవడం",
        "whyEn": "An EC ONLY lists registered deeds at that SRO—unregistered family disputes, court stay orders, Assigned/Waqf/FTL land (Section 22-A), or typographical survey mismatches may NOT show on a Nil EC.",
        "whyTe": "EC లో కేవలం రిజిస్టర్డ్ దస్తావేజులే కనిపిస్తాయి—కోర్టు స్టేలు, సెక్షన్ 22-A నిషేధిత భూములు లేదా తప్పు సర్వే నంబర్ శోధన Nil EC లో కనిపించవు.",
        "fixEn": "Always verify original Link Documents (30 years), Section 22-A Prohibited List, and Bhu Bharati ROR before paying a token advance.",
        "fixTe": "అడ్వాన్స్ ఇచ్చే ముందే 30 ఏళ్ల లింక్ డాక్యుమెంట్లు, సెక్షన్ 22-A జాబితా & భూ భారతి ROR తప్పనిసరిగా తనిఖీ చేయండి.",
        "severity": "high"
      },
      {
        "id": "ec-trap-wrong-sro",
        "titleEn": "Searching Only the Current SRO After Jurisdiction Splits",
        "titleTe": "పాత SRO విడిపోయిన తర్వాత కేవలం ప్రస్తుత SRO లోనే వెతకడం",
        "whyEn": "Older deeds from the 1980s–2000s may remain indexed under the parent SRO before a new Sub-Registrar Office was carved out.",
        "whyTe": "పాత రిజిస్ట్రేషన్లు కొత్త SRO ఏర్పడక ముందు పాత పేరెంట్ SRO రికార్డుల్లో ఉండవచ్చు.",
        "fixEn": "Check the SRO name printed on your earliest link document and search both old and new SROs.",
        "fixTe": "పాత లింక్ డాక్యుమెంట్‌పై ఉన్న SRO పేరు చూసి పాత & కొత్త రెండు SRO లలో శోధించండి.",
        "severity": "medium"
      }
    ],
    "isActive": true
  },
  {
    "id": "offline-46",
    "slug": "telangana-bhu-bharati-land-records",
    "category": "utilities-msme",
    "titleEn": "Bhu Bharati Land Records, Mutation & Pattadar Passbook",
    "titleTe": "భూ భారతి భూ రికార్డులు, మ్యూటేషన్ & పట్టాదార్ పాస్‌బుక్",
    "summaryEn": "Complete guide to Telangana's Bhu Bharati portal (bhubharati.telangana.gov.in — replaced Dharani in April 2025 under the Telangana Bhu Bharati Act 2025): free Land Details Search, ₹10 ROR extract, ₹300 Pattadar Passbook, ₹2,500/acre mutation, ₹1,000 ROR correction/60-day RDO appeal, and helpline 040-29313999.",
    "summaryTe": "ధరణి స్థానంలో ఏప్రిల్ 2025 నుండి అమల్లోకి వచ్చిన తెలంగాణ భూ భారతి (bhubharati.telangana.gov.in) పూర్తి మార్గదర్శి: ఉచిత భూ వివరాల శోధన, ₹10 ROR కాపీ, ₹300 పట్టాదార్ పాస్‌బుక్, ఎకరాకు ₹2,500 మ్యూటేషన్, ₹1,000 ROR సవరణ/60 రోజుల RDO అప్పీల్ & హెల్ప్‌లైన్ 040-29313999.",
    "officialPortalUrl": "https://bhubharati.telangana.gov.in",
    "estimatedTimeEn": "Public Search: Instant • Certified ROR: Same day • Mutation / Passbook / Appeal: 15–30 days",
    "estimatedTimeTe": "పబ్లిక్ శోధన: తక్షణం • సర్టిఫైడ్ ROR: అదే రోజు • మ్యూటేషన్ / పాస్‌బుక్ / అప్పీల్: 15–30 రోజులు",
    "searchAliases": [
      "bhu bharati",
      "bhubharati",
      "dharani",
      "pattadar passbook",
      "land mutation telangana",
      "ror 1b",
      "pahani",
      "040-29313999",
      "భూ భారతి",
      "ధరణి",
      "పట్టాదార్ పాస్‌బుక్"
    ],
    "lastVerifiedAt": "2026-12-19T00:00:00.000Z",
    "decisionTreeJson": [
      {
        "id": "landService",
        "questionEn": "Which Bhu Bharati land service do you need?",
        "questionTe": "మీకు ఏ భూ భారతి భూ రికార్డు సేవ కావాలి?",
        "options": [
          {
            "value": "publicSearch",
            "labelEn": "Free Land Details Search / Certified ROR Extract (₹0 / ₹10)",
            "labelTe": "ఉచిత భూ వివరాల శోధన / సర్టిఫైడ్ ROR కాపీ (₹0 / ₹10)",
            "hintEn": "Check pattadar name, extent, survey number & prohibited status (Dharani records remain valid)",
            "hintTe": "పట్టాదార్ పేరు, విస్తీర్ణం & సర్వే నంబర్ తనిఖీ (పాత ధరణి రికార్డులు చెల్లుబాటు అవుతాయి)"
          },
          {
            "value": "passbook",
            "labelEn": "New / Duplicate Pattadar Passbook (₹300)",
            "labelTe": "కొత్త / డూప్లికేట్ పట్టాదార్ పాస్‌బుక్ (₹300)",
            "hintEn": "Statutory passbook issuance fee ₹300 after mutation approval",
            "hintTe": "మ్యూటేషన్ ఆమోదం తర్వాత ₹300 అధికారిక ఫీజుతో పట్టాదార్ పాస్‌బుక్"
          },
          {
            "value": "rorCorrectionAppeal",
            "labelEn": "ROR Correction / Missing Survey / 60-Day RDO Appeal (₹1,000)",
            "labelTe": "ROR సవరణ / మిస్సింగ్ సర్వే / 60 రోజుల RDO అప్పీల్ (₹1,000)",
            "hintEn": "Two-tier statutory remedy to RDO / District Collector under Bhu Bharati Act 2025",
            "hintTe": "భూ భారతి చట్టం 2025 కింద RDO / కలెక్టర్‌కు 60 రోజులలోపు అధికారిక అప్పీల్"
          },
          {
            "value": "mutation",
            "labelEn": "Agricultural Land Mutation / Succession (₹2,500 / acre)",
            "labelTe": "వ్యవసాయ భూమి మ్యూటేషన్ / వారసత్వ బదిలీ (ఎకరాకు ₹2,500)",
            "hintEn": "Statutory mutation fee ₹2,500 per acre (prorated per gunta) for title transfer",
            "hintTe": "భూమి హక్కు బదిలీకి ఎకరాకు ₹2,500 అధికారిక మ్యూటేషన్ ఫీజు"
          }
        ]
      }
    ],
    "feesJson": [
      {
        "id": "bb-search-ror",
        "labelEn": "Bhu Bharati Public Search & Certified ROR Extract",
        "labelTe": "భూ భారతి పబ్లిక్ శోధన & సర్టిఫైడ్ ROR కాపీ",
        "amountInr": 10,
        "breakdownEn": "₹0 for public online Land Details Search • ₹10 for Certified ROR Extract",
        "breakdownTe": "ఆన్‌లైన్ భూ వివరాల శోధన ₹0 ఉచితం • సర్టిఫైడ్ ROR కాపీ ₹10",
        "noteEn": "All valid Dharani-era Pattadar Passbooks and ROR entries were migrated intact into Bhu Bharati—no re-registration needed.",
        "noteTe": "ధరణి కాలంలో జారీ అయిన సరైన పట్టాదార్ పాస్‌బుక్‌లు అన్నీ భూ భారతిలో చెల్లుబాటు అవుతాయి.",
        "when": {
          "landService": ["publicSearch"]
        }
      },
      {
        "id": "bb-passbook",
        "labelEn": "Telangana Bhu Bharati Pattadar Passbook Fee",
        "labelTe": "తెలంగాణ భూ భారతి పట్టాదార్ పాస్‌బుక్ ఫీజు",
        "amountInr": 300,
        "breakdownEn": "₹300 statutory fee for e-Pattadar Passbook issuance / reprint",
        "breakdownTe": "పట్టాదార్ పాస్‌బుక్ జారీ / రీప్రింట్ కోసం ₹300 అధికారిక ఫీజు",
        "noteEn": "Includes digital Bhu Bharati passbook download + physical book dispatch.",
        "noteTe": "డిజిటల్ పాస్‌బుక్ డౌన్‌లోడ్ & ఫిజికల్ పాస్‌బుక్ పంపిణీ ఇందులో భాగం.",
        "when": {
          "landService": ["passbook"]
        }
      },
      {
        "id": "bb-correction",
        "labelEn": "ROR Correction / RDO Appeal Application Fee",
        "labelTe": "ROR సవరణ / RDO అప్పీల్ దరఖాస్తు ఫీజు",
        "amountInr": 1000,
        "breakdownEn": "₹1,000 statutory fee under Telangana Bhu Bharati Act 2025 for ROR rectification or first appeal to RDO/Collector",
        "breakdownTe": "భూ భారతి చట్టం 2025 ప్రకారం ROR సవరణ లేదా RDO/కలెక్టర్ మొదటి అప్పీల్ ఫీజు ₹1,000",
        "noteEn": "First appeal against a Tahsildar/RDO order MUST be filed within 60 days. Helpline: 040-29313999.",
        "noteTe": "తహసీల్దార్/RDO ఉత్తర్వులపై 60 రోజులలోపు మొదటి అప్పీల్ దాఖలు చేయాలి. హెల్ప్‌లైన్: 040-29313999.",
        "when": {
          "landService": ["rorCorrectionAppeal"]
        }
      },
      {
        "id": "bb-mutation",
        "labelEn": "Agricultural Land Mutation Fee (Per Acre)",
        "labelTe": "వ్యవసాయ భూమి మ్యూటేషన్ ఫీజు (ఎకరాకు)",
        "amountInr": 2500,
        "breakdownEn": "₹2,500 per acre statutory mutation fee (proportionate for guntas) + ₹300 Passbook if new pattadar",
        "breakdownTe": "ఎకరాకు ₹2,500 అధికారిక మ్యూటేషన్ ఫీజు (గుంటల ప్రకారం) + కొత్త పట్టాదారుకు ₹300 పాస్‌బుక్",
        "noteEn": "Pay strictly via official Bhu Bharati challan—never pay cash 'speed money' to touts outside the Tahsildar office.",
        "noteTe": "అధికారిక భూ భారతి చలాన్ ద్వారానే ఫీజు చెల్లించండి—దళారులకు నగదు ఇవ్వకండి.",
        "when": {
          "landService": ["mutation"]
        }
      }
    ],
    "documentsJson": [
      {
        "id": "bb-survey-passbook",
        "nameEn": "District, Mandal, Village, Survey / Sub-Division No. & Existing Passbook No.",
        "nameTe": "జిల్లా, మండలం, గ్రామం, సర్వే / సబ్-డివిజన్ నంబర్ & పాస్‌బుక్ నంబర్",
        "required": true,
        "originalsNeeded": true,
        "attestationEn": "Required to search ROR or link your land parcel on bhubharati.telangana.gov.in",
        "attestationTe": "bhubharati.telangana.gov.in లో ROR శోధన & భూ వివరాలు లింక్ చేయడానికి",
        "alternativesEn": ["Old Pahani / Adangal / Dharani Passbook Number (still valid)"],
        "alternativesTe": ["పాత పహాణి / అడంగల్ / ధరణి పాస్‌బుక్ నంబర్"],
        "tipEn": "Check that the extent (acres/guntas) and land classification (Patta vs. Assigned) match your deed.",
        "tipTe": "విస్తీర్ణం (ఎకరాలు/గుంటలు) మరియు భూమి రకం (పట్టా / అసైన్డ్) మీ దస్తావేజుతో సరిపోలుతున్నాయో చూడండి."
      },
      {
        "id": "bb-aadhaar-mobile",
        "nameEn": "Landholder Aadhaar Card & Active Mobile Number",
        "nameTe": "భూ యజమాని ఆధార్ కార్డు & యాక్టివ్ మొబైల్ నంబర్",
        "required": true,
        "originalsNeeded": true,
        "attestationEn": "For Bhu Bharati citizen login OTP and biometric Tahsildar verification",
        "attestationTe": "భూ భారతి సిటిజన్ లాగిన్ OTP & తహసీల్దార్ బయోమెట్రిక్ ధృవీకరణ కోసం",
        "alternativesEn": ["Legal heirs' Aadhaar + Death Certificate + Family Member Certificate (for succession)"],
        "alternativesTe": ["వారసత్వ బదిలీకి వారసుల ఆధార్ + మరణ పత్రం + కుటుంబ సభ్యుల పత్రం"],
        "tipEn": "Keep your mobile linked to your Pattadar record to receive automatic Rythu Bharosa & notice alerts.",
        "tipTe": "రైతు భరోసా & నోటీసు అలర్ట్‌ల కోసం మీ మొబైల్ నంబర్ పట్టాదార్ రికార్డుకు లింక్ చేసి ఉంచుకోండి."
      },
      {
        "id": "bb-title-proofs",
        "nameEn": "Registered Sale/Gift/Partition Deed, Old Pahani & Land Survey Map",
        "nameTe": "రిజిస్టర్డ్ సేల్/గిఫ్ట్/పార్టిషన్ డీడ్, పాత పహాణి & భూమి సర్వే మ్యాప్",
        "required": true,
        "originalsNeeded": true,
        "attestationEn": "Clear PDF scans for ROR correction, mutation, or RDO appeal submission",
        "attestationTe": "ROR సవరణ, మ్యూటేషన్ లేదా RDO అప్పీల్ కోసం స్పష్టమైన PDF స్కాన్లు",
        "alternativesEn": ["Civil Court Decree / Sada Bainama (if regularized under GO) / ROFR Patta"],
        "alternativesTe": ["సివిల్ కోర్టు డిక్రీ / ROFR పట్టా"],
        "tipEn": "Under Bhu Bharati 2025, attach survey/boundary sketches wherever extent mismatches exist.",
        "tipTe": "విస్తీర్ణంలో తేడాలు ఉంటే సర్వే/హద్దుల మ్యాప్‌ను తప్పనిసరిగా జతచేయండి.",
        "when": {
          "landService": ["mutation", "rorCorrectionAppeal"]
        }
      }
    ],
    "stepsJson": [
      {
        "order": 1,
        "titleEn": "Verify Your Land Record Free on bhubharati.telangana.gov.in",
        "titleTe": "bhubharati.telangana.gov.in లో మీ భూ రికార్డును ఉచితంగా తనిఖీ చేయండి",
        "detailEn": "Open 'Land Details Search' with District/Mandal/Village/Survey No. or Passbook No. to verify current ROR, survey extent, and any court/prohibited flags.",
        "detailTe": "'Land Details Search' లో జిల్లా, మండలం, గ్రామం & సర్వే/పాస్‌బుక్ నంబర్ ద్వారా ప్రస్తుత ROR వివరాలు సరిచూసుకోండి."
      },
      {
        "order": 2,
        "titleEn": "Submit Mutation / Passbook / ROR Correction Application via Portal or MeeSeva",
        "titleTe": "పోర్టల్ లేదా మీసేవ ద్వారా మ్యూటేషన్ / పాస్‌బుక్ / ROR సవరణ దరఖాస్తు చేయండి",
        "detailEn": "Log in with mobile OTP, upload registered deed/heirs/evidence PDFs, pay statutory challan (₹10 / ₹300 / ₹1,000 / ₹2,500 per acre), and save your Application ID.",
        "detailTe": "మొబైల్ OTP తో లాగిన్ అయి దస్తావేజుల PDF అప్‌లోడ్ చేసి అధికారిక చలాన్ చెల్లించి అప్లికేషన్ ఐడి భద్రపరుచుకోండి."
      },
      {
        "order": 3,
        "titleEn": "Attend Tahsildar / RDO Field Enquiry & Track Order (60-Day Appeal Right)",
        "titleTe": "తహసీల్దార్ / RDO విచారణకు హాజరై స్టేటస్ ట్రాక్ చేయండి (60 రోజుల అప్పీల్ హక్కు)",
        "detailEn": "Present originals during field inquiry. If aggrieved by an order, file a statutory first appeal to the RDO/Collector within 60 days (Helpline: 040-29313999).",
        "detailTe": "విచారణలో అసలు పత్రాలు చూపించండి. ఉత్తర్వులపై అభ్యంతరం ఉంటే 60 రోజులలోపు RDO/కలెక్టర్‌కు అప్పీల్ చేయండి (హెల్ప్‌లైన్: 040-29313999)."
      }
    ],
    "rejectionTrapsJson": [
      {
        "id": "bb-trap-old-dharani-url",
        "titleEn": "Using Fake 'Dharani' Lookalike Sites or Paying Brokers to 'Convert' Dharani Records",
        "titleTe": "నకిలీ ధరణి వెబ్‌సైట్లు వాడటం లేదా ధరణి రికార్డు మార్పు పేరుతో దళారులకు డబ్బు ఇవ్వడం",
        "whyEn": "Telangana officially replaced Dharani with bhubharati.telangana.gov.in in April 2025; existing valid Dharani passbooks automatically carry over without paying anyone for 'migration'.",
        "whyTe": "ఏప్రిల్ 2025 నుండి భూ భారతి అమల్లోకి వచ్చింది; పాత ధరణి పాస్‌బుక్‌లు ఆటోమేటిక్‌గా చెల్లుతాయి—మార్పిడి పేరుతో ఎవరికీ డబ్బు ఇవ్వకండి.",
        "fixEn": "Use ONLY bhubharati.telangana.gov.in and verify doubts via official helpline 040-29313999.",
        "fixTe": "కేవలం bhubharati.telangana.gov.in మాత్రమే వాడండి; సందేహాలకు 040-29313999 కు కాల్ చేయండి.",
        "severity": "high"
      },
      {
        "id": "bb-trap-60day-appeal",
        "titleEn": "Missing the 60-Day Statutory Window to Appeal an Adverse ROR Order",
        "titleTe": "ROR ఉత్తర్వుపై 60 రోజుల అప్పీల్ గడువు దాటిపోవడం",
        "whyEn": "Unlike Dharani (which forced citizens straight to High Court), Bhu Bharati 2025 provides an RDO/Collector appeal—but filing after 60 days requires condonation.",
        "whyTe": "భూ భారతి 2025 చట్టం ప్రకారం RDO/కలెక్టర్ అప్పీల్ 60 రోజులలోపు దాఖలు చేయాలి—ఆలస్యమైతే ప్రక్రియ క్లిష్టమవుతుంది.",
        "fixEn": "Download your speaking order immediately upon SMS update and file your RDO appeal within 60 days if rejected unfairly.",
        "fixTe": "SMS రాగానే ఉత్తర్వు కాపీ డౌన్‌లోడ్ చేసి, అన్యాయంగా తిరస్కరిస్తే 60 రోజులలోపే RDO అప్పీల్ దాఖలు చేయండి.",
        "severity": "high"
      }
    ],
    "isActive": true
  },
  {
    "id": "offline-47",
    "slug": "tgspdcl-electricity-connection",
    "category": "utilities-msme",
    "titleEn": "TGSPDCL New Electricity Connection & Name Transfer",
    "titleTe": "TGSPDCL కొత్త విద్యుత్ కనెక్షన్ & పేరు మార్పిడి",
    "summaryEn": "Apply online for a new TGSPDCL LT domestic/commercial electricity meter or ₹29.50 Name/Title Transfer via tgsouthernpower.org CSC portal (OTP login up to 4 applications per mobile; 24×7 toll-free helpline 1912).",
    "summaryTe": "tgsouthernpower.org ఆన్‌లైన్ CSC పోర్టల్ ద్వారా కొత్త TGSPDCL విద్యుత్ కనెక్షన్ లేదా ₹29.50 పేరు/టైటిల్ మార్పిడి (మొబైల్ OTP తో 4 దరఖాస్తుల వరకు; 24×7 టోల్-ఫ్రీ హెల్ప్‌లైన్ 1912) పూర్తి మార్గదర్శి.",
    "officialPortalUrl": "https://tgsouthernpower.org",
    "estimatedTimeEn": "7–15 days (Site feasibility inspection + meter installation or name update)",
    "estimatedTimeTe": "7–15 రోజులు (సైట్ పరిశీలన + మీటర్ బిగింపు లేదా పేరు మార్పు)",
    "searchAliases": [
      "tgspdcl",
      "tsspdcl",
      "new electricity connection",
      "power meter",
      "electricity name transfer",
      "title transfer electricity",
      "1912",
      "కరెంట్ కనెక్షన్",
      "విద్యుత్ మీటర్ పేరు మార్పు"
    ],
    "lastVerifiedAt": "2026-12-19T00:00:00.000Z",
    "decisionTreeJson": [
      {
        "id": "powerService",
        "questionEn": "Which TGSPDCL electricity service do you need?",
        "questionTe": "మీకు ఏ TGSPDCL విద్యుత్ సేవ కావాలి?",
        "options": [
          {
            "value": "nameTransfer",
            "labelEn": "Name / Title Transfer on Existing Meter (₹29.50)",
            "labelTe": "ఉన్న మీటర్‌పై పేరు / టైటిల్ మార్పిడి (₹29.50)",
            "hintEn": "Transfer USC bill to new property owner after sale, gift, or legal succession",
            "hintTe": "ఇల్లు కొనుగోలు లేదా వారసత్వం తర్వాత కొత్త యజమాని పేరుపైకి కరెంట్ బిల్లు మార్పిడి"
          },
          {
            "value": "newDomestic",
            "labelEn": "New LT Domestic Electricity Connection (Single / 3-Phase)",
            "labelTe": "కొత్త LT గృహ విద్యుత్ కనెక్షన్ (సింగిల్ / 3-ఫేజ్)",
            "hintEn": "Application fee + provisional load-based development & security deposit",
            "hintTe": "దరఖాస్తు ఫీజు + లోడ్ ఆధారంగా డెవలప్‌మెంట్ & సెక్యూరిటీ డిపాజిట్"
          }
        ]
      }
    ],
    "feesJson": [
      {
        "id": "tgspdcl-title-transfer",
        "labelEn": "TGSPDCL Name / Title Transfer Application Fee",
        "labelTe": "TGSPDCL పేరు / టైటిల్ మార్పిడి దరఖాస్తు ఫీజు",
        "amountInr": 30,
        "breakdownEn": "₹29.50 official application fee (₹25 + 18% GST) online on webportal.tgsouthernpower.org/onlinecsc/",
        "breakdownTe": "₹29.50 అధికారిక దరఖాస్తు ఫీజు (₹25 + 18% GST) ఆన్‌లైన్ CSC పోర్టల్‌లో",
        "noteEn": "All previous electricity bill arrears on the USC number must be ₹0 before title transfer is approved.",
        "noteTe": "పేరు మార్పిడి ఆమోదానికి ముందు పాత కరెంట్ బిల్లు బకాయిలు ₹0 గా పూర్తిగా చెల్లించి ఉండాలి.",
        "when": {
          "powerService": ["nameTransfer"]
        }
      },
      {
        "id": "tgspdcl-new-lt",
        "labelEn": "New LT Domestic Connection (Base 1 kW Provisional Estimate)",
        "labelTe": "కొత్త LT గృహ కనెక్షన్ (బేస్ 1 kW అంచనా ఫీజు)",
        "amountInr": 1650,
        "breakdownEn": "Approx. ₹1,650+ for 1 kW Single Phase (₹29.50 app fee + ₹1,200 development + ₹200–₹400 security deposit; scales with contracted kW load & 3-phase)",
        "breakdownTe": "1 kW సింగిల్ ఫేజ్‌కు సుమారు ₹1,650+ (అప్లికేషన్ + డెవలప్‌మెంట్ + డిపాజిట్; kW లోడ్ & 3-ఫేజ్ బట్టి మారుతుంది)",
        "noteEn": "Pay strictly via official TGSPDCL online receipt—linemen/agents cannot demand extra 'pole/meter' cash bribes (Report on 1912).",
        "noteTe": "అధికారిక TGSPDCL రసీదు ద్వారానే చెల్లించండి—లైన్‌మ్యాన్లు లేదా ఏజెంట్లు అదనపు నగదు అడిగితే 1912 కు ఫిర్యాదు చేయండి.",
        "when": {
          "powerService": ["newDomestic"]
        }
      }
    ],
    "documentsJson": [
      {
        "id": "tg-ownership",
        "nameEn": "Registered Sale Deed / Gift Deed / Property Tax Receipt (Ownership Proof)",
        "nameTe": "రిజిస్టర్డ్ సేల్ డీడ్ / గిఫ్ట్ డీడ్ / ఇంటి పన్ను రసీదు (యాజమాన్య రుజువు)",
        "required": true,
        "originalsNeeded": false,
        "attestationEn": "Clear PDF scan showing applicant's name & house/flat address (or Legal Heir/Death Certificate for inheritance)",
        "attestationTe": "దరఖాస్తుదారు పేరు & ఇంటి చిరునామా ఉన్న స్పష్టమైన PDF స్కాన్ (వారసత్వానికి డెత్ + ఫ్యామిలీ మెంబర్ పత్రం)",
        "alternativesEn": ["GHMC / Municipal House Tax Assessment + Indemnity Bond on ₹100 stamp paper"],
        "alternativesTe": ["GHMC / మున్సిపల్ ఇంటి పన్ను రసీదు + ₹100 స్టాంప్ పేపర్ ఇండెమ్నిటీ బాండ్"],
        "tipEn": "Compress multi-page sale deed front/schedule pages into 1 clean PDF under 500 KB using CivicEase Prep Studio.",
        "tipTe": "సేల్ డీడ్ ముఖ్య పేజీలను CivicEase ప్రెప్ స్టూడియోలో 500 KB లోపు ఒకే PDF గా మార్చి అప్‌లోడ్ చేయండి."
      },
      {
        "id": "tg-id-photo",
        "nameEn": "Applicant Aadhaar Card & Passport-Size Photograph",
        "nameTe": "దరఖాస్తుదారు ఆధార్ కార్డు & పాస్‌పోర్ట్ సైజ్ ఫోటో",
        "required": true,
        "originalsNeeded": false,
        "attestationEn": "JPG/PDF scan + mobile number for OTP registration (up to 4 applications allowed per mobile)",
        "attestationTe": "JPG/PDF స్కాన్ + OTP నమోదుకు మొబైల్ నంబర్ (ఒక మొబైల్‌తో 4 దరఖాస్తుల వరకు)",
        "alternativesEn": ["PAN Card / Passport / Driving Licence"],
        "alternativesTe": ["పాన్ కార్డు / పాస్‌పోర్ట్ / డ్రైవింగ్ లైసెన్స్"],
        "tipEn": "Ensure applicant name spelling matches the registered sale deed exactly.",
        "tipTe": "దరఖాస్తుదారు పేరు సేల్ డీడ్‌లోని పేరుతో అక్షరాలా సరిపోలేలా చూసుకోండి."
      },
      {
        "id": "tg-latest-bill",
        "nameEn": "Latest Paid Electricity Bill (USC Number) & Seller Consent / Indemnity Bond",
        "nameTe": "తాజా చెల్లించిన కరెంట్ బిల్లు (USC నంబర్) & విక్రేత సమ్మతి / ఇండెమ్నిటీ బాండ్",
        "required": true,
        "originalsNeeded": false,
        "attestationEn": "Shows zero arrears on the Unique Service Number (USC) + Indemnity Bond if seller is unavailable",
        "attestationTe": "USC నంబర్‌పై బకాయిలు లేవని చూపే తాజా బిల్లు + విక్రేత అందుబాటులో లేకపోతే ఇండెమ్నిటీ బాండ్",
        "alternativesEn": ["Registered Sale Deed alone suffices with standard Indemnity Bond—previous owner signature is not mandatory after valid sale"],
        "alternativesTe": ["రిజిస్టర్డ్ సేల్ డీడ్ + ఇండెమ్నిటీ బాండ్ ఉంటే పాత యజమాని సంతకం తప్పనిసరి కాదు"],
        "tipEn": "Clear the current month's bill 24 hours before submitting Title Transfer.",
        "tipTe": "పేరు మార్పిడి దరఖాస్తుకు 24 గంటల ముందే ప్రస్తుత నెల బిల్లు పూర్తిగా చెల్లించండి.",
        "when": {
          "powerService": ["nameTransfer"]
        }
      },
      {
        "id": "tg-wiring-test",
        "nameEn": "Licensed Electrical Contractor Wiring Completion Report + Nearby Pole/USC No.",
        "nameTe": "లైసెన్స్‌డ్ ఎలక్ట్రీషియన్ వైరింగ్ రిపోర్ట్ + సమీప పోల్/USC నంబర్",
        "required": true,
        "originalsNeeded": false,
        "attestationEn": "Required for new LT connection safety check & earthing verification before meter release",
        "attestationTe": "కొత్త LT కనెక్షన్ సేఫ్టీ & ఎర్తింగ్ తనిఖీ కోసం అవసరం",
        "alternativesEn": ["Building Permit / Occupancy Plan copy for multi-meter apartment blocks"],
        "alternativesTe": ["అపార్ట్‌మెంట్లకు బిల్డింగ్ పర్మిట్ / ఆక్యుపెన్సీ ప్లాన్ కాపీ"],
        "tipEn": "Note your neighbor's USC number so TGSPDCL accurately identifies the nearest transformer & pole.",
        "tipTe": "సమీప ట్రాన్స్‌ఫార్మర్/పోల్ సులభంగా గుర్తించడానికి పక్కింటి USC నంబర్ నమోదు చేయండి.",
        "when": {
          "powerService": ["newDomestic"]
        }
      }
    ],
    "stepsJson": [
      {
        "order": 1,
        "titleEn": "Register via Mobile OTP on webportal.tgsouthernpower.org/onlinecsc/",
        "titleTe": "webportal.tgsouthernpower.org/onlinecsc/ లో మొబైల్ OTP తో నమోదు చేయండి",
        "detailEn": "Open TGSPDCL Online CSC → choose 'New Connection' or 'Title Transfer' (up to 4 applications per mobile number).",
        "detailTe": "TGSPDCL ఆన్‌లైన్ CSC లో 'New Connection' లేదా 'Title Transfer' ఎంచుకుని మొబైల్ OTP తో లాగిన్ కండి."
      },
      {
        "order": 2,
        "titleEn": "Upload Ownership Proof, ID & Pay Official Fee Online",
        "titleTe": "యాజమాన్య పత్రం & ఐడి అప్‌లోడ్ చేసి అధికారిక ఫీజు చెల్లించండి",
        "detailEn": "Upload clean scans of Sale Deed, Aadhaar, latest paid bill (or wiring report), pay ₹29.50 (or provisional LT deposit), and note your Registration Number.",
        "detailTe": "సేల్ డీడ్, ఆధార్ & తాజా బిల్లు అప్‌లోడ్ చేసి ₹29.50 (లేదా కొత్త కనెక్షన్ ఫీజు) ఆన్‌లైన్‌లో చెల్లించి రిజిస్ట్రేషన్ నంబర్ రాసుకోండి."
      },
      {
        "order": 3,
        "titleEn": "Track AE Inspection & Meter Release (or Next-Cycle Bill Name Update)",
        "titleTe": "AE తనిఖీ & మీటర్ విడుదల (లేదా తదుపరి బిల్లులో పేరు మార్పు) ట్రాక్ చేయండి",
        "detailEn": "Track status on tgsouthernpower.org; if delayed past 7–15 days or if anyone demands unofficial cash, call 24×7 toll-free helpline 1912.",
        "detailTe": "tgsouthernpower.org లో స్టేటస్ చూడండి; 7–15 రోజులు దాటినా ఆలస్యమైనా లేదా లంచం అడిగినా 1912 కు ఫిర్యాదు చేయండి."
      }
    ],
    "rejectionTrapsJson": [
      {
        "id": "tg-trap-arrears",
        "titleEn": "Applying for Title Transfer with Unpaid Bill Arrears or Unclear Sale Deed",
        "titleTe": "బిల్లు బకాయిలు ఉండగానే లేదా అస్పష్టమైన సేల్ డీడ్‌తో పేరు మార్పిడి అప్లై చేయడం",
        "whyEn": "TGSPDCL auto-rejects title transfers if even ₹10 is pending on the USC number or if the property schedule page is missing from the uploaded PDF.",
        "whyTe": "USC నంబర్‌పై చిన్న బకాయి ఉన్నా లేదా సేల్ డీడ్ షెడ్యూల్ పేజీ లేకపోయినా దరఖాస్తు తిరస్కరణకు గురవుతుంది.",
        "fixEn": "Pay bills to ₹0 first and include the Buyer Name page + Property Schedule page + Registration Stamp page in your PDF.",
        "fixTe": "ముందుగా బిల్లు పూర్తిగా చెల్లించి, కొనుగోలుదారు పేరు & ఆస్తి షెడ్యూల్ పేజీలు స్పష్టంగా ఉన్న PDF అప్‌లోడ్ చేయండి.",
        "severity": "high"
      },
      {
        "id": "tg-trap-unofficial-cash",
        "titleEn": "Paying Unofficial 'Meter Installation' Cash to Middlemen or Electricians",
        "titleTe": "'మీటర్ బిగింపు' పేరుతో మధ్యవర్తులకు అనధికారిక నగదు చెల్లించడం",
        "whyEn": "Every rupee for TGSPDCL meters, deposits, and name transfers is paid strictly online via official receipt—unofficial cash gives zero legal protection.",
        "whyTe": "TGSPDCL ఫీజులన్నీ అధికారిక ఆన్‌లైన్ రసీదు ద్వారానే చెల్లించాలి—చేతికిచ్చే డబ్బుకు ఎలాంటి రసీదు ఉండదు.",
        "fixEn": "Demand an official TGSPDCL receipt for any extra load estimation and escalate harassment immediately on 1912.",
        "fixTe": "ఏ అదనపు అంచనా ఫీజుకైనా అధికారిక TGSPDCL డిమాండ్ నోటీసు/రసీదు అడగండి; వేధింపులపై 1912 కు కాల్ చేయండి.",
        "severity": "high"
      }
    ],
    "isActive": true
  },
  {
    "id": "offline-48",
    "slug": "hmwssb-water-sewerage-connection",
    "category": "utilities-msme",
    "titleEn": "HMWSSB New Water Tap & Sewerage Connection (Hyderabad)",
    "titleTe": "HMWSSB కొత్త మంచినీటి నల్లా & డ్రైనేజీ కనెక్షన్ (హైదరాబాద్)",
    "summaryEn": "Apply online through the HMWSSB Single Window Cell (hyderabadwater.gov.in) for a new Hyderabad domestic water tap & sewerage connection: ₹1,000 processing + ₹2,500 base 15 mm (plots ≤ 200 sq m) or ₹2,000 + ₹15,000 (20 mm), mandatory rainwater harvesting pit (> 100 sq m), and helpline 155313.",
    "summaryTe": "హైదరాబాద్‌లో కొత్త మంచినీటి నల్లా & డ్రైనేజీ కనెక్షన్ కోసం HMWSSB సింగిల్ విండో సెల్ (hyderabadwater.gov.in) మార్గదర్శి: ₹1,000 ప్రాసెసింగ్ + ₹2,500 బేస్ 15mm (≤200 చ.మీ ప్లాట్లకు) లేదా ₹2,000 + ₹15,000 (20mm), ఇంకుడు గుంత నియమం (>100 చ.మీ) & హెల్ప్‌లైన్ 155313.",
    "officialPortalUrl": "https://www.hyderabadwater.gov.in",
    "estimatedTimeEn": "15–30 days (Single Window Cell technical feasibility + road-cutting & tap release)",
    "estimatedTimeTe": "15–30 రోజులు (సింగిల్ విండో సెల్ సాంకేతిక తనిఖీ + నల్లా & డ్రైనేజీ కనెక్షన్)",
    "searchAliases": [
      "hmwssb",
      "hyderabad water board",
      "new water tap",
      "manjeera connection",
      "sewerage connection hyderabad",
      "single window cell hmwssb",
      "155313",
      "మంచినీటి నల్లా",
      "వాటర్ బోర్డ్ కనెక్షన్"
    ],
    "lastVerifiedAt": "2026-12-19T00:00:00.000Z",
    "decisionTreeJson": [
      {
        "id": "pipeSize",
        "questionEn": "Select your plot area / required domestic pipe diameter",
        "questionTe": "మీ ప్లాట్ విస్తీర్ణం / కావాల్సిన పైపు పరిమాణాన్ని ఎంచుకోండి",
        "options": [
          {
            "value": "15mm",
            "labelEn": "15 mm Domestic Connection (Plots ≤ 200 sq. m.)",
            "labelTe": "15 mm గృహ కనెక్షన్ (≤ 200 చ.మీ. లోపు ప్లాట్లు)",
            "hintEn": "₹1,000 processing + ₹2,500 base connection fee (+ road-cutting/deposit as applicable)",
            "hintTe": "₹1,000 ప్రాసెసింగ్ + ₹2,500 బేస్ కనెక్షన్ ఫీజు (+ రోడ్ కటింగ్/డిపాజిట్ అదనం)"
          },
          {
            "value": "20mm",
            "labelEn": "20 mm Domestic Connection (Larger Independent House / Multi-Floor)",
            "labelTe": "20 mm గృహ కనెక్షన్ (పెద్ద ఇల్లు / బహుళ అంతస్తులు)",
            "hintEn": "₹2,000 processing + ₹15,000 base connection fee (+ road-cutting/pro-rata)",
            "hintTe": "₹2,000 ప్రాసెసింగ్ + ₹15,000 బేస్ కనెక్షన్ ఫీజు (+ రోడ్ కటింగ్ అదనం)"
          }
        ]
      },
      {
        "id": "plotOver100",
        "questionEn": "Is your residential plot area larger than 100 sq. meters (~120 sq. yards)?",
        "questionTe": "మీ ఇంటి స్థలం 100 చదరపు మీటర్లు (~120 గజాలు) కంటే పెద్దదా?",
        "options": [
          {
            "value": "yes",
            "labelEn": "Yes — Over 100 sq. m. (Rainwater Harvesting Pit Mandatory)",
            "labelTe": "అవును — 100 చ.మీ. పైన (ఇంకుడు గుంత తప్పనిసరి)",
            "hintEn": "Must upload photo/proof of Rainwater Harvesting Pit (RWHP)",
            "hintTe": "వర్షపు నీటి ఇంకుడు గుంత (RWHP) ఫోటో/రుజువు తప్పనిసరిగా అప్‌లోడ్ చేయాలి"
          },
          {
            "value": "no",
            "labelEn": "No — Up to 100 sq. m.",
            "labelTe": "కాదు — 100 చ.మీ. లోపు",
            "hintEn": "Standard Single Window Cell checklist applies",
            "hintTe": "సాధారణ సింగిల్ విండో సెల్ పత్రాలు సరిపోతాయి"
          }
        ]
      }
    ],
    "feesJson": [
      {
        "id": "hmwssb-15mm",
        "labelEn": "HMWSSB 15 mm Domestic Base Fee (≤ 200 sq. m.)",
        "labelTe": "HMWSSB 15 mm గృహ కనెక్షన్ బేస్ ఫీజు (≤ 200 చ.మీ.)",
        "amountInr": 3500,
        "breakdownEn": "₹1,000 processing fee + ₹2,500 base 15 mm domestic connection fee (road-cutting, meter & sewerage charges estimated after site inspection)",
        "breakdownTe": "₹1,000 ప్రాసెసింగ్ ఫీజు + ₹2,500 బేస్ 15 mm కనెక్షన్ ఫీజు (సైట్ పరిశీలన తర్వాత రోడ్ కటింగ్ & డ్రైనేజీ అంచనా అదనం)",
        "noteEn": "Apply for Water + Sewerage TOGETHER in one Single Window Cell filing to avoid paying road-cutting charges twice.",
        "noteTe": "రోడ్ కటింగ్ చార్జీలు రెండుసార్లు కట్టకుండా ఉండటానికి మంచినీటి నల్లా & డ్రైనేజీ రెండూ ఒకేసారి దరఖాస్తు చేయండి.",
        "when": {
          "pipeSize": ["15mm"]
        }
      },
      {
        "id": "hmwssb-20mm",
        "labelEn": "HMWSSB 20 mm Domestic Base Fee",
        "labelTe": "HMWSSB 20 mm గృహ కనెక్షన్ బేస్ ఫీజు",
        "amountInr": 17000,
        "breakdownEn": "₹2,000 processing fee + ₹15,000 base 20 mm connection fee (+ GHMC road-cutting & pro-rata as estimated)",
        "breakdownTe": "₹2,000 ప్రాసెసింగ్ + ₹15,000 బేస్ 20 mm కనెక్షన్ ఫీజు (+ రోడ్ కటింగ్ & ప్రో-రాటా అదనం)",
        "noteEn": "All HMWSSB payments are made strictly online against the official Single Window Cell Intimation Letter.",
        "noteTe": "అన్ని HMWSSB చెల్లింపులు అధికారిక సింగిల్ విండో సెల్ ఇంటిమేషన్ లెటర్ ప్రకారం ఆన్‌లైన్‌లోనే చేయాలి.",
        "when": {
          "pipeSize": ["20mm"]
        }
      }
    ],
    "documentsJson": [
      {
        "id": "hm-deed-tax",
        "nameEn": "Registered Sale Deed + Latest GHMC / Municipal Property Tax Receipt",
        "nameTe": "రిజిస్టర్డ్ సేల్ డీడ్ + తాజా GHMC / మున్సిపల్ ఇంటి పన్ను రసీదు",
        "required": true,
        "originalsNeeded": false,
        "attestationEn": "Proves property ownership, PTIN assessment number, and exact plot area in sq. meters",
        "attestationTe": "యాజమాన్యం, PTIN నంబర్ మరియు చదరపు మీటర్లలో ప్లాట్ విస్తీర్ణం నిర్ధారణ కోసం",
        "alternativesEn": ["Registered Gift / Partition Deed + GHMC PTIN receipt"],
        "alternativesTe": ["రిజిస్టర్డ్ గిఫ్ట్ / పార్టిషన్ డీడ్ + GHMC PTIN రసీదు"],
        "tipEn": "Confirm your GHMC property tax is paid up to date before uploading.",
        "tipTe": "అప్‌లోడ్ చేసే ముందే GHMC ఇంటి పన్ను బకాయిలు లేకుండా చెల్లించండి."
      },
      {
        "id": "hm-plan-id",
        "nameEn": "Building Sanction Plan / Occupancy Certificate + Owner Aadhaar & Site Location Sketch",
        "nameTe": "బిల్డింగ్ ప్లాన్ / ఆక్యుపెన్సీ సర్టిఫికేట్ + ఆధార్ & సైట్ లొకేషన్ స్కెచ్",
        "required": true,
        "originalsNeeded": false,
        "attestationEn": "Clear PDF scans showing approved floors, road width, and nearest neighbor CAN number",
        "attestationTe": "ఆమోదించిన అంతస్తులు, రోడ్డు వెడల్పు మరియు పక్కింటి CAN నంబర్ చూపే PDF స్కాన్లు",
        "alternativesEn": ["BRS/LRS regularization order + existing building assessment (for older properties)"],
        "alternativesTe": ["పాత ఇళ్లకు BRS/LRS క్రమబద్ధీకరణ ఆర్డర్ & అసెస్‌మెంట్ కాపీ"],
        "tipEn": "Keep a neighbor's HMWSSB CAN number handy so the engineer maps your street pipeline accurately.",
        "tipTe": "వీధి పైప్‌లైన్ సులభంగా గుర్తించడానికి పక్కింటి HMWSSB CAN నంబర్ రాసి ఉంచుకోండి."
      },
      {
        "id": "hm-rwh-pit",
        "nameEn": "Rainwater Harvesting Pit (RWHP) Geo-Tagged Photo / Self-Declaration (Plots > 100 sq. m.)",
        "nameTe": "వర్షపు నీటి ఇంకుడు గుంత (RWHP) ఫోటో / ధృవీకరణ (100 చ.మీ. పైబడిన ప్లాట్లు)",
        "required": true,
        "originalsNeeded": false,
        "attestationEn": "Mandatory HMWSSB rule for all plots above 100 sq. meters before releasing new water connection",
        "attestationTe": "100 చదరపు మీటర్లకు మించిన అన్ని ప్లాట్లలో కొత్త కనెక్షన్ విడుదలకు ఇంకుడు గుంత తప్పనిసరి",
        "alternativesEn": ["Install a compact recharge pit prior to Single Window Cell site inspection"],
        "alternativesTe": ["సింగిల్ విండో సెల్ సైట్ పరిశీలనకు ముందే ఇంకుడు గుంత నిర్మించుకోండి"],
        "tipEn": "Missing an RWH pit on plots > 100 sq. m. is the #1 reason HMWSSB holds back water release.",
        "tipTe": "100 చ.మీ. పైబడిన ప్లాట్లలో ఇంకుడు గుంత లేకపోవడమే కనెక్షన్ ఆగిపోవడానికి ప్రధాన కారణం.",
        "when": {
          "plotOver100": ["yes"]
        }
      }
    ],
    "stepsJson": [
      {
        "order": 1,
        "titleEn": "Apply Online at hyderabadwater.gov.in → Single Window Cell (Water + Sewerage Together)",
        "titleTe": "hyderabadwater.gov.in → సింగిల్ విండో సెల్‌లో (నల్లా + డ్రైనేజీ కలిపి) దరఖాస్తు చేయండి",
        "detailEn": "Register with mobile OTP, select Water & Sewerage Combo, upload Deed, PTIN tax receipt, Plan & RWH photo, and pay ₹1,000 / ₹2,000 processing fee.",
        "detailTe": "మొబైల్ OTP తో లాగిన్ అయి వాటర్ + డ్రైనేజీ కాంబో ఎంచుకుని, పత్రాలు అప్‌లోడ్ చేసి ₹1,000 / ₹2,000 ప్రాసెసింగ్ ఫీజు చెల్లించండి."
      },
      {
        "order": 2,
        "titleEn": "Complete Site Feasibility Inspection & Pay Official Intimation Demand Online",
        "titleTe": "సైట్ పరిశీలన పూర్తి చేసి అధికారిక ఇంటిమేషన్ ఫీజు ఆన్‌లైన్‌లో చెల్లించండి",
        "detailEn": "An HMWSSB engineer inspects pipeline proximity & RWH pit and issues an online Demand Notice (base fee + GHMC road-cutting). Pay online only.",
        "detailTe": "HMWSSB ఇంజనీర్ పైప్‌లైన్ & ఇంకుడు గుంత తనిఖీ చేసిన తర్వాత ఆన్‌లైన్ డిమాండ్ నోటీసు జారీ అవుతుంది—ఆన్‌లైన్‌లోనే చెల్లించండి."
      },
      {
        "order": 3,
        "titleEn": "Track Tap Release & Receive Your 9-Digit CAN Number",
        "titleTe": "నల్లా కనెక్షన్ విడుదల ట్రాక్ చేసి మీ 9-అంకెల CAN నంబర్ పొందండి",
        "detailEn": "Upon work completion, your 9-digit Customer Account Number (CAN) activates for monthly billing (eligible Hyderabad homes get 20,000L free water after Aadhaar-CAN linking). Helpline: 155313.",
        "detailTe": "పని పూర్తయిన తర్వాత 9-అంకెల CAN నంబర్ జారీ అవుతుంది (ఆధార్ లింక్ చేస్తే అర్హులైన ఇళ్లకు నెలకు 20,000 లీటర్ల ఉచిత నీరు). హెల్ప్‌లైన్: 155313."
      }
    ],
    "rejectionTrapsJson": [
      {
        "id": "hm-trap-double-roadcut",
        "titleEn": "Applying for Water First and Sewerage Months Later (Paying Double Road-Cutting)",
        "titleTe": "ముందు నల్లా, తర్వాత డ్రైనేజీ విడివిడిగా అప్లై చేసి రెండుసార్లు రోడ్ కటింగ్ కట్టడం",
        "whyEn": "GHMC road-cutting restoration charges can cost ₹8,000–₹25,000+ per trench; applying separately doubles your excavation cost and approval wait.",
        "whyTe": "విడివిడిగా దరఖాస్తు చేస్తే రెండుసార్లు రోడ్డు తవ్వకం చార్జీలు (₹8,000–₹25,000+) & అనుమతుల ఆలస్యం ఎదురవుతుంది.",
        "fixEn": "Always tick BOTH Water Supply and Sewerage together in the Single Window Cell application.",
        "fixTe": "సింగిల్ విండో సెల్‌లో ఎప్పుడూ మంచినీరు & డ్రైనేజీ రెండింటికీ కలిపి ఒకేసారి దరఖాస్తు చేయండి.",
        "severity": "high"
      },
      {
        "id": "hm-trap-no-rwhp",
        "titleEn": "Skipping the Mandatory Rainwater Harvesting Pit on Plots > 100 sq. m.",
        "titleTe": "100 చ.మీ. పైబడిన ప్లాట్లలో ఇంకుడు గుంత నిర్మించకపోవడం",
        "whyEn": "HMWSSB Single Window Cell refuses feasibility clearance for plots exceeding 100 sq. m. without a functional RWH pit.",
        "whyTe": "100 చ.మీ. పైన ఉన్న ప్లాట్లలో ఇంకుడు గుంత లేకపోతే HMWSSB ఫీజిబిలిటీ అనుమతి నిలిపివేస్తుంది.",
        "fixEn": "Build the recharge pit during construction and keep clear photos ready for upload and inspection.",
        "fixTe": "ఇంటి నిర్మాణ సమయంలోనే ఇంకుడు గుంత కట్టి, స్పష్టమైన ఫోటోలు అప్‌లోడ్ చేయండి.",
        "severity": "high"
      }
    ],
    "isActive": true
  },
  {
    "id": "offline-49",
    "slug": "udyam-msme-registration",
    "category": "utilities-msme",
    "titleEn": "Udyam MSME Registration (Free Paperless Certificate)",
    "titleTe": "ఉద్యమ్ MSME రిజిస్ట్రేషన్ (ఉచిత పేపర్‌లెస్ సర్టిఫికేట్)",
    "summaryEn": "100% free, paperless Government of India MSME Udyam Registration on udyamregistration.gov.in using Aadhaar OTP + PAN/GST auto-fetch—zero document uploads, lifetime validity (no renewal), updated 2025 slabs (Micro ≤ ₹2.5 cr / ₹10 cr, Small ≤ ₹25 cr / ₹100 cr, Medium ≤ ₹125 cr / ₹500 cr), and anti-scam protection.",
    "summaryTe": "udyamregistration.gov.in లో ఆధార్ OTP & పాన్/GST ఆటో-వెరిఫికేషన్ ద్వారా 100% ఉచిత, పేపర్‌లెస్ జీవితకాల MSME ఉద్యమ్ సర్టిఫికేట్ (పత్రాల అప్‌లోడ్ లేదు, రెన్యూవల్ లేదు; తాజా 2025 పరిమితులు: మైక్రో ≤₹2.5 కోట్లు/₹10 కోట్లు, స్మాల్ ≤₹25 కోట్లు/₹100 కోట్లు, మీడియం ≤₹125 కోట్లు/₹500 కోట్లు).",
    "officialPortalUrl": "https://udyamregistration.gov.in",
    "estimatedTimeEn": "Instant – 3 days (100% online self-declaration; e-Certificate emailed with QR code)",
    "estimatedTimeTe": "తక్షణం – 3 రోజులు (100% ఆన్‌లైన్ స్వీయ-ధృవీకరణ; QR కోడ్ ఉన్న e-సర్టిఫికేట్ ఇమెయిల్ ద్వారా)",
    "searchAliases": [
      "udyam",
      "udyam registration",
      "msme certificate",
      "msme registration",
      "udyog aadhaar",
      "ssi certificate",
      "micro small medium enterprise",
      "ఉద్యమ్",
      "ఎంఎస్ఎంఈ రిజిస్ట్రేషన్"
    ],
    "lastVerifiedAt": "2026-12-19T00:00:00.000Z",
    "decisionTreeJson": [
      {
        "id": "enterpriseScale",
        "questionEn": "Which updated 2025 MSME slab matches your business investment & annual turnover?",
        "questionTe": "తాజా 2025 MSME పరిమితుల ప్రకారం మీ వ్యాపార పెట్టుబడి & వార్షిక టర్నోవర్ ఏ విభాగంలోకి వస్తాయి?",
        "options": [
          {
            "value": "micro",
            "labelEn": "Micro (Investment ≤ ₹2.5 Cr & Turnover ≤ ₹10 Cr)",
            "labelTe": "మైక్రో (పెట్టుబడి ≤ ₹2.5 కోట్లు & టర్నోవర్ ≤ ₹10 కోట్లు)",
            "hintEn": "Covers kirana shops, freelancers, home businesses, workshops & micro units",
            "hintTe": "కిరాణా, ఫ్రీలాన్సర్లు, చిన్న దుకాణాలు & గృహ వ్యాపారాలన్నీ ఇందులోకి వస్తాయి"
          },
          {
            "value": "small",
            "labelEn": "Small (Investment ≤ ₹25 Cr & Turnover ≤ ₹100 Cr)",
            "labelTe": "స్మాల్ (పెట్టుబడి ≤ ₹25 కోట్లు & టర్నోవర్ ≤ ₹100 కోట్లు)",
            "hintEn": "Eligible for priority-sector lending, CGTMSE & MSME Samadhaan delayed-payment protection",
            "hintTe": "ప్రాధాన్యత బ్యాంక్ రుణాలు, CGTMSE & ఆలస్య చెల్లింపు రక్షణకు అర్హత"
          },
          {
            "value": "medium",
            "labelEn": "Medium (Investment ≤ ₹125 Cr & Turnover ≤ ₹500 Cr)",
            "labelTe": "మీడియం (పెట్టుబడి ≤ ₹125 కోట్లు & టర్నోవర్ ≤ ₹500 కోట్లు)",
            "hintEn": "Auto-verified via Income Tax ITR & GSTIN databases",
            "hintTe": "ఆదాయపు పన్ను ITR & GSTIN డేటాబేస్ నుండి ఆటోమేటిక్‌గా ధృవీకరించబడుతుంది"
          }
        ]
      }
    ],
    "feesJson": [
      {
        "id": "udyam-free-forever",
        "labelEn": "Official Government Udyam MSME Registration Fee",
        "labelTe": "అధికారిక ప్రభుత్వ ఉద్యమ్ MSME రిజిస్ట్రేషన్ ఫీజు",
        "amountInr": 0,
        "breakdownEn": "₹0 FOREVER — Zero registration fee, zero renewal fee, zero certificate download fee on udyamregistration.gov.in",
        "breakdownTe": "₹0 శాశ్వతంగా ఉచితం — udyamregistration.gov.in లో నమోదు, డౌన్‌లోడ్ & అప్‌డేట్ అన్నీ పూర్తిగా ఉచితం",
        "noteEn": "SCAM ALERT: Google Ads show private lookalike sites (.org / .in / .co.in) charging ₹1,500–₹3,500 for free Udyam registration! Always verify the exact .gov.in domain.",
        "noteTe": "మోసం హెచ్చరిక: గూగుల్ యాడ్స్‌లో కనిపించే ప్రైవేట్ వెబ్‌సైట్లు ఉచిత ఉద్యమ్ నమోదుకు ₹1,500–₹3,500 వసూలు చేస్తున్నాయి! కేవలం udyamregistration.gov.in మాత్రమే వాడండి."
      }
    ],
    "documentsJson": [
      {
        "id": "ud-aadhaar",
        "nameEn": "Proprietor / Managing Partner / Director Aadhaar Number + Mobile OTP",
        "nameTe": "యజమాని / భాగస్వామి / డైరెక్టర్ ఆధార్ నంబర్ + మొబైల్ OTP",
        "required": true,
        "originalsNeeded": false,
        "attestationEn": "100% paperless—ZERO files or scans need to be uploaded",
        "attestationTe": "100% పేపర్‌లెస్—ఏ పత్రాన్ని స్కాన్ చేసి అప్‌లోడ్ చేయాల్సిన అవసరం లేదు",
        "alternativesEn": ["Informal Micro Enterprises without PAN/GST can register via Udyam Assist Platform (UAP) through banks"],
        "alternativesTe": ["పాన్/GST లేని అతి చిన్న వ్యాపారులు బ్యాంక్ ద్వారా ఉద్యమ్ అసిస్ట్ ప్లాట్‌ఫారమ్ (UAP) లో నమోదు కావచ్చు"],
        "tipEn": "Keep your Aadhaar-linked mobile handy for instant OTP verification.",
        "tipTe": "తక్షణ OTP కోసం ఆధార్‌కు లింక్ అయిన మొబైల్ నంబర్ దగ్గర ఉంచుకోండి."
      },
      {
        "id": "ud-pan-gst",
        "nameEn": "Business / Proprietor PAN Number & GSTIN (If GST-Registered)",
        "nameTe": "వ్యాపార / యజమాని పాన్ నంబర్ & GSTIN (GST ఉన్నట్లయితే)",
        "required": true,
        "originalsNeeded": false,
        "attestationEn": "Portal auto-fetches verified investment & turnover directly from Income Tax (ITR) and GSTN servers",
        "attestationTe": "పోర్టల్ నేరుగా ఆదాయపు పన్ను (ITR) & GSTN సర్వర్ల నుండి పెట్టుబడి/టర్నోవర్ వివరాలను తీసుకుంటుంది",
        "alternativesEn": ["GSTIN is optional if your turnover is below the GST exemption threshold"],
        "alternativesTe": ["GST పరిమితి లోపు ఉన్న చిన్న వ్యాపారాలకు GSTIN తప్పనిసరి కాదు"],
        "tipEn": "Enter your exact Bank Account Number, IFSC, and 5-digit NIC Business Activity Code accurately.",
        "tipTe": "బ్యాంక్ ఖాతా, IFSC & 5-అంకెల NIC వ్యాపార కోడ్ సరిగ్గా ఎంచుకోండి."
      }
    ],
    "stepsJson": [
      {
        "order": 1,
        "titleEn": "Open ONLY udyamregistration.gov.in (Skip Paid Ad Links)",
        "titleTe": "కేవలం udyamregistration.gov.in మాత్రమే తెరవండి (పెయిడ్ యాడ్స్ వద్దు)",
        "detailEn": "Click 'For New Entrepreneurs who are not Registered yet as MSME' → enter Aadhaar Number & Name → verify OTP.",
        "detailTe": "'For New Entrepreneurs' ఎంచుకుని ఆధార్ నంబర్ & పేరు నమోదు చేసి OTP తో ధృవీకరించండి."
      },
      {
        "order": 2,
        "titleEn": "Validate PAN, Select NIC Activity Code & Submit Self-Declaration",
        "titleTe": "పాన్ ధృవీకరించి, NIC వ్యాపార కోడ్ ఎంచుకుని సబ్మిట్ చేయండి",
        "detailEn": "Choose Organization Type (Proprietorship/Partnership/Pvt Ltd), validate PAN, enter plant/shop address, bank IFSC & NIC code, and submit with final OTP.",
        "detailTe": "వ్యాపార రకం, పాన్, షాప్ చిరునామా, బ్యాంక్ IFSC & NIC కోడ్ నింపి ఫైనల్ OTP తో సబ్మిట్ చేయండి."
      },
      {
        "order": 3,
        "titleEn": "Print Your Lifetime QR-Coded Udyam Certificate (No Renewal Needed)",
        "titleTe": "QR కోడ్ ఉన్న జీవితకాల ఉద్యమ్ సర్టిఫికేట్ ప్రింట్ తీసుకోండి (రెన్యూవల్ అవసరం లేదు)",
        "detailEn": "Note your UDYAM-TS-XX-XXXXXXX number and download the official certificate via 'Print / Verify → Print Udyam Certificate' once PAN/ITR sync completes (instant to 3 days).",
        "detailTe": "మీ UDYAM-TS నంబర్ రాసుకుని, 1–3 రోజుల్లో 'Print Udyam Certificate' నుండి ఉచితంగా డౌన్‌లోడ్ చేసుకోండి."
      }
    ],
    "rejectionTrapsJson": [
      {
        "id": "ud-trap-fake-sites",
        "titleEn": "Paying ₹1,500–₹3,500 on Private Lookalike 'Udyam' Websites",
        "titleTe": "ప్రైవేట్ నకిలీ 'ఉద్యమ్' వెబ్‌సైట్లలో ₹1,500–₹3,500 చెల్లించడం",
        "whyEn": "Private consultancies run ads on sites like udyam-registration.org/.in that mimic government colors and charge thousands for a 5-minute ₹0 form.",
        "whyTe": "ప్రైవేట్ వెబ్‌సైట్లు ప్రభుత్వ రంగులతో నకిలీ పేజీలు పెట్టి 5 నిమిషాల ఉచిత ఫారమ్‌కు వేల రూపాయలు వసూలు చేస్తున్నాయి.",
        "fixEn": "Check the address bar for the exact official domain: https://udyamregistration.gov.in—never enter card/UPI details for Udyam.",
        "fixTe": "బ్రౌజర్‌లో ఖచ్చితంగా https://udyamregistration.gov.in ఉందో చూసుకోండి—ఉద్యమ్‌కు ఒక్క రూపాయి కూడా చెల్లించవద్దు.",
        "severity": "high"
      },
      {
        "id": "ud-trap-duplicate-pan",
        "titleEn": "Trying to Register Two Separate Udyam Numbers on One PAN",
        "titleTe": "ఒకే పాన్ కార్డుపై రెండు వేర్వేరు ఉద్యమ్ నంబర్లు తీసుకోవడానికి ప్రయత్నించడం",
        "whyEn": "MSME rules allow strictly ONE Udyam Registration per PAN (you can add multiple shop branches and multiple NIC activities inside the same Udyam certificate).",
        "whyTe": "ఒకే పాన్ నంబర్‌పై ఒకే ఉద్యమ్ సర్టిఫికేట్ అనుమతి ఉంటుంది (అదే సర్టిఫికేట్‌లో ఎన్ని బ్రాంచులు/వ్యాపారాలైనా చేర్చవచ్చు).",
        "fixEn": "Use 'Update / Cancel Udyam Registration' to add additional branches or services instead of filing a duplicate.",
        "fixTe": "కొత్త వ్యాపారాలు లేదా బ్రాంచులు చేర్చడానికి పాత ఉద్యమ్‌నే 'Update' చేయండి.",
        "severity": "medium"
      }
    ],
    "isActive": true
  },
  {
    "id": "offline-50",
    "slug": "fssai-basic-food-registration",
    "category": "utilities-msme",
    "titleEn": "FSSAI Basic Food Registration (FoSCoS)",
    "titleTe": "FSSAI బేసిక్ ఫుడ్ రిజిస్ట్రేషన్ (FoSCoS)",
    "summaryEn": "Official ₹100/year FoSCoS (foscos.fssai.gov.in) checklist to obtain the mandatory 14-digit FSSAI Basic Registration (Form A) for home kitchens, cloud kitchens, tiffin centers, bakeries, and petty food vendors with annual turnover ≤ ₹12 lakh (State License applies above ₹12 lakh).",
    "summaryTe": "వార్షిక టర్నోవర్ ₹12 లక్షల లోపు ఉన్న హోమ్ కిచెన్లు, క్లౌడ్ కిచెన్లు, టిఫిన్ సెంటర్లు, బేకరీలు & చిన్న ఆహార వ్యాపారులకు foscos.fssai.gov.in లో ఏడాదికి ₹100 ఫీజుతో 14-అంకెల FSSAI బేసిక్ రిజిస్ట్రేషన్ (ఫారమ్ A) పూర్తి మార్గదర్శి.",
    "officialPortalUrl": "https://foscos.fssai.gov.in",
    "estimatedTimeEn": "7–15 days (Digital 14-digit FSSAI Registration Certificate on FoSCoS)",
    "estimatedTimeTe": "7–15 రోజులు (FoSCoS లో డిజిటల్ 14-అంకెల FSSAI సర్టిఫికేట్)",
    "searchAliases": [
      "fssai",
      "foscos",
      "food license",
      "food registration",
      "form a fssai",
      "cloud kitchen license",
      "home kitchen fssai",
      "swiggy zomato fssai",
      "ఫుడ్ లైసెన్స్",
      "ఆహార నమోదు"
    ],
    "lastVerifiedAt": "2026-12-19T00:00:00.000Z",
    "decisionTreeJson": [
      {
        "id": "turnover",
        "questionEn": "What is your food business's expected annual turnover?",
        "questionTe": "మీ ఆహార వ్యాపార అంచనా వార్షిక టర్నోవర్ ఎంత?",
        "options": [
          {
            "value": "upto12l",
            "labelEn": "Up to ₹12 Lakh / Year (Basic Registration — Form A)",
            "labelTe": "ఏడాదికి ₹12 లక్షల లోపు (బేసిక్ రిజిస్ట్రేషన్ — ఫారమ్ A)",
            "hintEn": "Home kitchens, cloud kitchens, tiffin centers, kirana & petty vendors — ₹100/year",
            "hintTe": "హోమ్/క్లౌడ్ కిచెన్లు, టిఫిన్ సెంటర్లు & చిన్న దుకాణాలకు — ఏడాదికి ₹100"
          },
          {
            "value": "above12l",
            "labelEn": "₹12 Lakh to ₹20 Crore / Year (State License — Form B)",
            "labelTe": "₹12 లక్షల నుండి ₹20 కోట్లు (స్టేట్ లైసెన్స్ — ఫారమ్ B)",
            "hintEn": "Larger restaurants/manufacturers require State License (₹2,000–₹5,000/yr)",
            "hintTe": "పెద్ద రెస్టారెంట్లు/తయారీదారులకు స్టేట్ లైసెన్స్ (ఏడాదికి ₹2,000–₹5,000) అవసరం"
          }
        ]
      },
      {
        "id": "validityYears",
        "questionEn": "For how many years do you want to register?",
        "questionTe": "మీరు ఎన్ని సంవత్సరాలకు రిజిస్ట్రేషన్ తీసుకోవాలనుకుంటున్నారు?",
        "options": [
          {
            "value": "1yr",
            "labelEn": "1 Year (₹100 Basic)",
            "labelTe": "1 సంవత్సరం (₹100 బేసిక్)",
            "hintEn": "Lowest upfront cost for new kitchens/vendors",
            "hintTe": "కొత్తగా ప్రారంభించే వ్యాపారులకు తక్కువ ఫీజు"
          },
          {
            "value": "5yr",
            "labelEn": "5 Years (₹500 Basic — Best Value, Zero Annual Hassle)",
            "labelTe": "5 సంవత్సరాలు (₹500 బేసిక్ — ప్రతి ఏడాది రెన్యూవల్ శ్రమ ఉండదు)",
            "hintEn": "Lock in 5-year validity for ₹500 total and avoid late-renewal penalties",
            "hintTe": "₹500 తో 5 ఏళ్ల చెల్లుబాటు పొంది ఆలస్య జరిమానాలు తప్పించుకోండి"
          }
        ]
      }
    ],
    "feesJson": [
      {
        "id": "fssai-basic-1yr",
        "labelEn": "FSSAI Basic Registration (Form A) — 1 Year",
        "labelTe": "FSSAI బేసిక్ రిజిస్ట్రేషన్ (ఫారమ్ A) — 1 సంవత్సరం",
        "amountInr": 100,
        "breakdownEn": "₹100 statutory Government fee on foscos.fssai.gov.in (₹100 × 1 year)",
        "breakdownTe": "foscos.fssai.gov.in లో ₹100 అధికారిక ప్రభుత్వ ఫీజు",
        "noteEn": "Agents charge ₹2,000–₹4,000 for this exact ₹100 Form A registration—apply directly on foscos.fssai.gov.in in 15 minutes.",
        "noteTe": "ఈ ₹100 ఫారమ్ A నమోదుకు ఏజెంట్లు ₹2,000–₹4,000 వసూలు చేస్తారు—foscos.fssai.gov.in లో 15 నిమిషాల్లో మీరే చేసుకోవచ్చు.",
        "when": {
          "turnover": ["upto12l"],
          "validityYears": ["1yr"]
        }
      },
      {
        "id": "fssai-basic-5yr",
        "labelEn": "FSSAI Basic Registration (Form A) — 5 Years",
        "labelTe": "FSSAI బేసిక్ రిజిస్ట్రేషన్ (ఫారమ్ A) — 5 సంవత్సరాలు",
        "amountInr": 500,
        "breakdownEn": "₹500 statutory Government fee on foscos.fssai.gov.in (₹100 × 5 years)",
        "breakdownTe": "foscos.fssai.gov.in లో ₹500 అధికారిక ప్రభుత్వ ఫీజు (₹100 × 5 ఏళ్లు)",
        "noteEn": "Choosing 5 years prevents forgetting annual renewal (which triggers ₹100/day penalty or full cancellation).",
        "noteTe": "5 ఏళ్లు ఎంచుకుంటే ప్రతి ఏడాది రెన్యూవల్ మర్చిపోయి రోజుకు ₹100 జరిమానా కట్టే ప్రమాదం ఉండదు.",
        "when": {
          "turnover": ["upto12l"],
          "validityYears": ["5yr"]
        }
      },
      {
        "id": "fssai-state-base",
        "labelEn": "FSSAI State License (Form B) — Starting Statutory Fee",
        "labelTe": "FSSAI స్టేట్ లైసెన్స్ (ఫారమ్ B) — ప్రారంభ అధికారిక ఫీజు",
        "amountInr": 2000,
        "breakdownEn": "₹2,000/year for restaurants/traders/cloud kitchens > ₹12 lakh turnover (₹3,000–₹5,000/yr for manufacturers/hotels)",
        "breakdownTe": "₹12 లక్షల పైబడిన టర్నోవర్ గల రెస్టారెంట్లు/వ్యాపారులకు ఏడాదికి ₹2,000 (తయారీదారులకు ₹3,000–₹5,000)",
        "noteEn": "State License requires additional water testing report, kitchen layout plan & Food Safety Management System (FSMS) plan.",
        "noteTe": "స్టేట్ లైసెన్స్‌కు వాటర్ టెస్ట్ రిపోర్ట్, కిచెన్ లేఅవుట్ & FSMS ప్లాన్ అదనంగా అవసరం.",
        "when": {
          "turnover": ["above12l"]
        }
      }
    ],
    "documentsJson": [
      {
        "id": "fs-id-photo",
        "nameEn": "Applicant Aadhaar / PAN Card & Passport-Size Photo",
        "nameTe": "దరఖాస్తుదారు ఆధార్ / పాన్ కార్డు & పాస్‌పోర్ట్ సైజ్ ఫోటో",
        "required": true,
        "originalsNeeded": false,
        "attestationEn": "Clear JPG/PDF scan of Food Business Operator (FBO) identity & photo",
        "attestationTe": "ఫుడ్ బిజినెస్ ఆపరేటర్ (FBO) గుర్తింపు పత్రం & ఫోటో స్పష్టమైన స్కాన్",
        "alternativesEn": ["Voter ID / Passport / Driving Licence"],
        "alternativesTe": ["ఓటర్ ఐడి / పాస్‌పోర్ట్ / డ్రైవింగ్ లైసెన్స్"],
        "tipEn": "Swiggy/Zomato onboarding requires your FSSAI name & address to match your kitchen address exactly.",
        "tipTe": "స్విగ్గీ/జొమాటో ఆన్‌బోర్డింగ్ కోసం FSSAI లోని పేరు & కిచెన్ చిరునామా ఖచ్చితంగా సరిపోలాలి."
      },
      {
        "id": "fs-premises",
        "nameEn": "Business Premises Proof (Electricity Bill / Rental Agreement + Owner NOC)",
        "nameTe": "వ్యాపార స్థల రుజువు (కరెంట్ బిల్లు / అద్దె ఒప్పందం + యజమాని NOC)",
        "required": true,
        "originalsNeeded": false,
        "attestationEn": "Home kitchens can use own house electricity bill or rental agreement + landlord NOC",
        "attestationTe": "హోమ్ కిచెన్లకు ఇంటి కరెంట్ బిల్లు లేదా అద్దె అగ్రిమెంట్ + ఇంటి యజమాని NOC",
        "alternativesEn": ["Sale Deed / Municipal Property Tax Receipt"],
        "alternativesTe": ["సేల్ డీడ్ / మున్సిపల్ ఇంటి పన్ను రసీదు"],
        "tipEn": "Keep PDF scans crisp and under 2 MB on FoSCoS.",
        "tipTe": "FoSCoS లో అప్‌లోడ్ చేసే PDF లు స్పష్టంగా మరియు 2 MB లోపు ఉండేలా చూసుకోండి."
      },
      {
        "id": "fs-state-extra",
        "nameEn": "Water Lab Test Report, Kitchen Layout & FSMS Plan (State License Only)",
        "nameTe": "వాటర్ ల్యాబ్ టెస్ట్ రిపోర్ట్, కిచెన్ లేఅవుట్ & FSMS ప్లాన్ (స్టేట్ లైసెన్స్ మాత్రమే)",
        "required": true,
        "originalsNeeded": false,
        "attestationEn": "Mandatory for Form B State License (> ₹12 lakh annual turnover)",
        "attestationTe": "₹12 లక్షల పైబడిన టర్నోవర్ గల ఫారమ్ B స్టేట్ లైసెన్స్‌కు తప్పనిసరి",
        "alternativesEn": ["Not required for ₹100 Basic Registration (Form A)"],
        "alternativesTe": ["₹100 బేసిక్ రిజిస్ట్రేషన్ (ఫారమ్ A) కు ఇవి అవసరం లేదు"],
        "tipEn": "Use an NABL-accredited lab for the potable water analysis report.",
        "tipTe": "తాగునీటి పరీక్ష రిపోర్ట్ NABL గుర్తింపు పొందిన ల్యాబ్ నుండి తీసుకోండి.",
        "when": {
          "turnover": ["above12l"]
        }
      }
    ],
    "stepsJson": [
      {
        "order": 1,
        "titleEn": "Open foscos.fssai.gov.in → Apply for Registration (Form A)",
        "titleTe": "foscos.fssai.gov.in లో Apply for Registration (ఫారమ్ A) ఎంచుకోండి",
        "detailEn": "Select State 'Telangana' → Kind of Business (Food Services / Petty Retailer / Home Kitchen) → Turnover up to ₹12 Lakh → Proceed to Form A.",
        "detailTe": "'Telangana' ఎంచుకుని వ్యాపార రకం (హోమ్ కిచెన్/టిఫిన్/రిటైలర్) & ₹12 లక్షల లోపు టర్నోవర్ ఎంచుకుని ఫారమ్ A నింపండి."
      },
      {
        "order": 2,
        "titleEn": "Upload Photo, Aadhaar & Premises Proof and Pay ₹100/Year Online",
        "titleTe": "ఫోటో, ఆధార్ & స్థల రుజువు అప్‌లోడ్ చేసి ఏడాదికి ₹100 ఆన్‌లైన్‌లో చెల్లించండి",
        "detailEn": "Choose 1 to 5 years validity, pay ₹100–₹500 via official Razorpay/BharatKosh gateway on FoSCoS, and save your 17-digit Reference Number.",
        "detailTe": "1 నుండి 5 ఏళ్ల చెల్లుబాటు ఎంచుకుని, అధికారిక గేట్‌వే ద్వారా ₹100–₹500 చెల్లించి 17-అంకెల రిఫరెన్స్ నంబర్ భద్రపరుచుకోండి."
      },
      {
        "order": 3,
        "titleEn": "Download 14-Digit FSSAI Registration Certificate & Display at Kitchen",
        "titleTe": "14-అంకెల FSSAI సర్టిఫికేట్ డౌన్‌లోడ్ చేసి వ్యాపార స్థలంలో ప్రదర్శించండి",
        "detailEn": "Track approval on FoSCoS (7–15 days); once issued, print the QR-coded certificate with your 14-digit number and display it prominently.",
        "detailTe": "7–15 రోజుల్లో ఆమోదం రాగానే QR కోడ్ & 14-అంకెల నంబర్ ఉన్న సర్టిఫికేట్ ప్రింట్ చేసి షాప్/కిచెన్‌లో ఉంచండి."
      }
    ],
    "rejectionTrapsJson": [
      {
        "id": "fs-trap-paid-agents",
        "titleEn": "Paying ₹2,500–₹4,000 to Private 'FSSAI Registration' Lookalike Sites",
        "titleTe": "నకిలీ ప్రైవేట్ వెబ్‌సైట్లలో ₹100 FSSAI నమోదుకు ₹2,500–₹4,000 చెల్లించడం",
        "whyEn": "Lookalike private websites rank on search ads and charge 25× the ₹100 official statutory fee for filling a 10-minute Form A.",
        "whyTe": "సెర్చ్ యాడ్స్‌లో కనిపించే ప్రైవేట్ సైట్లు ₹100 ప్రభుత్వ ఫారమ్‌కు 25 రెట్లు ఎక్కువ ఫీజు వసూలు చేస్తున్నాయి.",
        "fixEn": "Apply strictly on https://foscos.fssai.gov.in where Basic Registration costs exactly ₹100 per year.",
        "fixTe": "కేవలం https://foscos.fssai.gov.in లోనే దరఖాస్తు చేయండి—బేసిక్ రిజిస్ట్రేషన్ ఏడాదికి ₹100 మాత్రమే.",
        "severity": "high"
      },
      {
        "id": "fs-trap-missed-query",
        "titleEn": "Not Replying to a FoSCoS Officer Clarification Query Within 30 Days",
        "titleTe": "FoSCoS అధికారి అడిగిన క్లారిఫికేషన్‌కు 30 రోజుల్లో స్పందించకపోవడం",
        "whyEn": "If the Food Safety Officer raises a query (e.g., unclear kitchen address proof), failing to reply on FoSCoS within 30 days auto-rejects the application with no fee refund.",
        "whyTe": "ఫుడ్ సేఫ్టీ అధికారి అడిగిన వివరణకు 30 రోజులలోపు పోర్టల్‌లో జవాబు ఇవ్వకపోతే దరఖాస్తు ఆటోమేటిక్‌గా రద్దవుతుంది.",
        "fixEn": "Log in to foscos.fssai.gov.in every 4–5 days until approved and upload requested clarifications immediately.",
        "fixTe": "ఆమోదం వచ్చే వరకు ప్రతి 4–5 రోజులకు ఒకసారి foscos.fssai.gov.in లో స్టేటస్ చెక్ చేసుకోండి.",
        "severity": "medium"
      }
    ],
    "isActive": true
  }
];
