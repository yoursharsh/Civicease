import type { ServiceBlueprint } from '../../../types/service';

export const CHUNK_SERVICES: readonly ServiceBlueprint[] = [
  {
    "id": "offline-28",
    "slug": "pm-kisan-samman-nidhi",
    "category": "central-welfare",
    "titleEn": "PM-KISAN Samman Nidhi",
    "titleTe": "పీఎం-కిసాన్ సమ్మాన్ నిధి",
    "summaryEn": "Receive ₹6,000/year in three ₹2,000 DBT installments for eligible landholding farmer families—complete guide to registration, mandatory OTP/biometric e-KYC, Aadhaar bank seeding, and land seeding checks.",
    "summaryTe": "అర్హులైన భూమి గల రైతు కుటుంబాలకు ఏటా ₹6,000 (మూడు ₹2,000 DBT వాయిదాలు) పొందడానికి నమోదు, తప్పనిసరి e-KYC, ఆధార్ బ్యాంక్ & ల్యాండ్ సీడింగ్ పూర్తి మార్గదర్శి.",
    "officialPortalUrl": "https://pmkisan.gov.in",
    "estimatedTimeEn": "15–30 days (State Nodal & Land Seeding verification)",
    "estimatedTimeTe": "15–30 రోజులు (రాష్ట్ర నోడల్ & ల్యాండ్ సీడింగ్ పరిశీలన)",
    "searchAliases": ["pm kisan", "pmkisan", "6000 farmer", "land seeding", "పీఎం కిసాన్"],
    "lastVerifiedAt": "2026-12-01T00:00:00.000Z",
    "decisionTreeJson": [
      {
        "id": "stage",
        "questionEn": "What do you need to do for PM-KISAN?",
        "questionTe": "పీఎం-కిసాన్ కోసం మీకు ఏ సహాయం కావాలి?",
        "options": [
          { "value": "newReg", "labelEn": "New Farmer Registration", "labelTe": "కొత్త రైతు నమోదు" },
          { "value": "fixStop", "labelEn": "Installment Stopped (Fix e-KYC / Land / Bank Seeding)", "labelTe": "వాయిదా ఆగిపోయింది (e-KYC / ల్యాండ్ / బ్యాంక్ సీడింగ్ సవరణ)" }
        ]
      }
    ],
    "feesJson": [
      {
        "id": "pmk-free",
        "labelEn": "Official PM-KISAN Registration & e-KYC Fee",
        "labelTe": "పీఎం-కిసాన్ అధికారిక నమోదు & e-KYC ఫీజు",
        "amountInr": 0,
        "breakdownEn": "₹0 — Self-registration and OTP/Face-Auth e-KYC on pmkisan.gov.in or PM-KISAN Mobile App are 100% free.",
        "breakdownTe": "₹0 — pmkisan.gov.in లేదా PM-KISAN యాప్‌లో స్వయంగా నమోదు మరియు e-KYC పూర్తిగా ఉచితం.",
        "noteEn": "CSC biometric e-KYC charges only a nominal statutory CSC fee (~₹15); never pay ₹300–₹500 to agents.",
        "noteTe": "CSC బయోమెట్రిక్ e-KYC కి నామమాత్రపు ఫీజు (~₹15) మాత్రమే; ఏజెంట్లకు ₹300–₹500 ఇవ్వకండి."
      }
    ],
    "documentsJson": [
      {
        "id": "pmk-aadhaar",
        "nameEn": "Farmer's Aadhaar Card (with Active Linked Mobile for OTP e-KYC)",
        "nameTe": "రైతు ఆధార్ కార్డు (OTP e-KYC కోసం యాక్టివ్ మొబైల్ లింక్)",
        "required": true,
        "originalsNeeded": false,
        "attestationEn": "Mandatory for all PM-KISAN beneficiaries",
        "attestationTe": "పీఎం-కిసాన్ లబ్ధిదారులందరికీ తప్పనిసరి",
        "alternativesEn": ["Biometric e-KYC at CSC or Face-Auth e-KYC in PM-KISAN app if mobile not linked"],
        "alternativesTe": ["మొబైల్ లింక్ లేకపోతే CSC బయోమెట్రిక్ లేదా PM-KISAN యాప్ ఫేస్ e-KYC"],
        "tipEn": "Without e-KYC = YES on pmkisan.gov.in, ₹2,000 installments will NOT be released.",
        "tipTe": "pmkisan.gov.in లో e-KYC = YES అని లేకపోతే ₹2,000 వాయిదాలు విడుదల కావు."
      },
      {
        "id": "pmk-land-record",
        "nameEn": "Cultivable Land Ownership Document (Bhu Bharati Passbook / ROR 1B / Khata)",
        "nameTe": "సాగు భూమి పట్టాదారు పాస్‌బుక్ (భూ భారతి / ROR 1B / ఖాతా)",
        "required": true,
        "originalsNeeded": false,
        "attestationEn": "Upload clear PDF ≤ 200 KB showing survey number & area",
        "attestationTe": "సర్వే నంబర్ & విస్తీర్ణం కనిపించే స్పష్టమైన PDF ≤ 200 KB",
        "alternativesEn": ["Certified Pahani / Adangal copy signed by Mandal Revenue Officer"],
        "alternativesTe": ["మండల రెవెన్యూ అధికారి సంతకం చేసిన పహాణీ / అడంగల్ కాపీ"],
        "tipEn": "Ensure 'Land Seeding' shows YES under 'Know Your Status' on pmkisan.gov.in; if NO, submit passbook copy to your Mandal Agriculture Officer / Patwari.",
        "tipTe": "pmkisan.gov.in లో 'Land Seeding: YES' అని ఉండాలి; NO అని ఉంటే మీ మండల వ్యవసాయ అధికారి (MAO) కు పాస్‌బుక్ కాపీ ఇవ్వండి."
      },
      {
        "id": "pmk-bank-dbt",
        "nameEn": "Aadhaar-Seeded (NPCI DBT) Bank Account",
        "nameTe": "ఆధార్-సీడెడ్ (NPCI DBT) బ్యాంక్ ఖాతా",
        "required": true,
        "originalsNeeded": false,
        "attestationEn": "Payments route ONLY via Aadhaar Payment Bridge (APB), not old account/IFSC",
        "attestationTe": "చెల్లింపులు కేవలం ఆధార్ NPCI లింక్ అయిన ఖాతాకే వెళ్తాయి",
        "alternativesEn": ["Open a quick zero-balance India Post Payments Bank (IPPB) account for instant DBT seeding"],
        "alternativesTe": ["త్వరిత DBT సీడింగ్ కోసం ఇండియా పోస్ట్ పేమెంట్స్ బ్యాంక్ (IPPB) ఖాతా తెరవండి"],
        "tipEn": "Check 'Aadhaar Bank Account Seeding Status: YES' under Know Your Status on pmkisan.gov.in.",
        "tipTe": "pmkisan.gov.in లో 'Aadhaar Bank Account Seeding Status: YES' అని ఉందో నిర్ధారించుకోండి."
      }
    ],
    "stepsJson": [
      {
        "order": 1,
        "titleEn": "Check All 3 Green Ticks on pmkisan.gov.in → Know Your Status",
        "titleTe": "pmkisan.gov.in → Know Your Status లో 3 గ్రీన్ టిక్‌లు చూడండి",
        "detailEn": "Verify all three mandatory flags: (1) Land Seeding = YES, (2) e-KYC Status = YES, and (3) Aadhaar Bank Account Seeding = YES.",
        "detailTe": "మూడు తప్పనిసరి స్టేటస్‌లు YES అని ఉన్నాయో చూడండి: (1) Land Seeding, (2) e-KYC Status, (3) Aadhaar Bank Seeding."
      },
      {
        "order": 2,
        "titleEn": "Register Newly (or Complete Free e-KYC) on pmkisan.gov.in",
        "titleTe": "pmkisan.gov.in లో కొత్త నమోదు లేదా ఉచిత e-KYC పూర్తి చేయండి",
        "detailEn": "For new farmers, click 'New Farmer Registration', enter Aadhaar, state/district/village, land Khata/Survey details, and upload passbook PDF. For existing farmers, click 'e-KYC' and verify via OTP.",
        "detailTe": "కొత్త రైతులు 'New Farmer Registration' లో ఆధార్, గ్రామ & భూమి వివరాలు ఇచ్చి పాస్‌బుక్ అప్‌లోడ్ చేయండి. పాత రైతులు 'e-KYC' లో OTP ధృవీకరించండి."
      },
      {
        "order": 3,
        "titleEn": "Fix 'Land Seeding: NO' at Local Agriculture Office (AEO / MAO)",
        "titleTe": "'Land Seeding: NO' అని ఉంటే స్థానిక వ్యవసాయ ఆఫీస్ (AEO / MAO) లో అప్‌డేట్ చేయండి",
        "detailEn": "Submit your Aadhaar + Passbook copy + PM-KISAN Registration No. to your Mandal Agriculture Officer so the State Nodal Officer flips Land Seeding to YES.",
        "detailTe": "ఆధార్, పాస్‌బుక్ & పిఎం-కిసాన్ రిజిస్ట్రేషన్ నంబర్‌ను మండల వ్యవసాయ అధికారికి ఇచ్చి Land Seeding ను YES గా మార్పించుకోండి."
      }
    ],
    "rejectionTrapsJson": [
      {
        "id": "pmk-trap-taxpayer",
        "titleEn": "Institutional Land, Income Tax Payers & Multiple Family Claims Excluded",
        "titleTe": "ఆదాయపు పన్ను చెల్లింపుదారులు & ఒకే కుటుంబంలో ఇద్దరు దరఖాస్తు చేయడం",
        "whyEn": "Only 1 member per husband-wife-minor-children family unit is eligible; income-tax payers and regular govt employees (except Group D/MTS) are disqualified and face recovery notices.",
        "whyTe": "భార్య-భర్త-మైనర్ పిల్లలు కలిపి ఒక కుటుంబానికి ఒక్కరికే అర్హత; ఆదాయపు పన్ను చెల్లించేవారు & ప్రభుత్వ ఉద్యోగులు అనర్హులు.",
        "fixEn": "Confirm no spouse/minor in your household already receives PM-KISAN and no member filed income tax in the previous assessment year.",
        "fixTe": "మీ కుటుంబంలో వేరే ఎవరూ పిఎం-కిసాన్ తీసుకోవడం లేదని మరియు గత ఏడాది ఆదాయపు పన్ను చెల్లించలేదని నిర్ధారించుకోండి.",
        "severity": "high"
      }
    ],
    "isActive": true
  },
  {
    "id": "offline-29",
    "slug": "pm-ujjwala-yojana",
    "category": "central-welfare",
    "titleEn": "PM Ujjwala Yojana (Free LPG Connection)",
    "titleTe": "పీఎం ఉజ్వల యోజన (ఉచిత గ్యాస్ కనెక్షన్)",
    "summaryEn": "Get a deposit-free domestic LPG gas connection (plus first refill & stove support under Ujjwala 2.0) for adult women from eligible BPL, AAY, SC/ST, or SECC households with no existing LPG connection.",
    "summaryTe": "ఇప్పటికే గ్యాస్ కనెక్షన్ లేని BPL, AAY, SC/ST లేదా SECC కుటుంబాల మహిళలకు ఇండేన్, హెచ్‌పీ లేదా భారత్‌గ్యాస్ ద్వారా డిపాజిట్ లేని ఉచిత LPG కనెక్షన్ మార్గదర్శి.",
    "officialPortalUrl": "https://www.pmuy.gov.in",
    "estimatedTimeEn": "7–15 days (distributor e-KYC & deduplication check)",
    "estimatedTimeTe": "7–15 రోజులు (గ్యాస్ ఏజెన్సీ e-KYC & డీడూప్లికేషన్ పరిశీలన)",
    "searchAliases": ["pmuy", "ujjwala", "free gas connection", "indane", "hp gas", "bharatgas", "ఉజ్వల"],
    "lastVerifiedAt": "2026-12-01T00:00:00.000Z",
    "decisionTreeJson": [
      {
        "id": "applicantSituation",
        "questionEn": "Are you applying at your permanent address or as a migrant family?",
        "questionTe": "మీరు సొంత చిరునామాలో దరఖాస్తు చేస్తున్నారా లేక వలస కుటుంబమా?",
        "options": [
          { "value": "resident", "labelEn": "Local Resident (Have Ration Card)", "labelTe": "స్థానిక నివాసి (రేషన్ కార్డు ఉంది)" },
          { "value": "migrant", "labelEn": "Migrant Family (No Local Address Proof — Ujjwala 2.0)", "labelTe": "వలస కుటుంబం (స్థానిక చిరునామా రుజువు లేదు — ఉజ్వల 2.0)" }
        ]
      }
    ],
    "feesJson": [
      {
        "id": "pmuy-free",
        "labelEn": "Official PMUY Security Deposit & Connection Fee",
        "labelTe": "పీఎం ఉజ్వల అధికారిక డిపాజిట్ & కనెక్షన్ ఫీజు",
        "amountInr": 0,
        "breakdownEn": "₹0 — Cylinder security deposit, pressure regulator, Suraksha hose, and DGCC book are 100% deposit-free under PMUY.",
        "breakdownTe": "₹0 — సిలిండర్ డిపాజిట్, రెగ్యులేటర్, సురక్ష పైపు మరియు గ్యాస్ పాస్‌బుక్ పూర్తిగా డిపాజిట్ లేకుండా ఉచితంగా ఇస్తారు.",
        "noteEn": "Never pay ₹1,500–₹3,000 'registration fees' to agents or unauthorized shops.",
        "noteTe": "ఏజెంట్లకు లేదా ప్రైవేట్ షాపులకు ₹1,500–₹3,000 కనెక్షన్ ఫీజులు చెల్లించకండి."
      }
    ],
    "documentsJson": [
      {
        "id": "pmuy-aadhaar",
        "nameEn": "Adult Woman Applicant's Aadhaar Card (Age 18+) & Adult Family Members' Aadhaars",
        "nameTe": "18+ మహిళా దరఖాస్తుదారు & కుటుంబ పెద్దల ఆధార్ కార్డులు",
        "required": true,
        "originalsNeeded": true,
        "attestationEn": "Required for OMC deduplication check (confirms no existing LPG in household)",
        "attestationTe": "ఇంట్లో ఇప్పటికే గ్యాస్ కనెక్షన్ లేదని నిర్ధారించడానికి ఆధార్ తనిఖీ తప్పనిసరి",
        "alternativesEn": ["Biometric Aadhaar e-KYC done directly at Indane / HP / BharatGas counter"],
        "alternativesTe": ["ఇండేన్ / హెచ్‌పీ / భారత్‌గ్యాస్ ఏజెన్సీలో నేరుగా బయోమెట్రిక్ e-KYC"],
        "tipEn": "Connection is strictly issued ONLY in the name of an adult woman (18+ years).",
        "tipTe": "ఈ గ్యాస్ కనెక్షన్ కేవలం 18 ఏళ్లు నిండిన మహిళ పేరుమీద మాత్రమే జారీ అవుతుంది."
      },
      {
        "id": "pmuy-ration-elig",
        "nameEn": "Ration Card (BPL / AAY / White FSC) or SC/ST/PMAY/Antyodaya Eligibility Proof",
        "nameTe": "తెల్ల రేషన్ కార్డు (BPL / AAY / FSC) లేదా SC/ST/PMAY అర్హత పత్రం",
        "required": true,
        "originalsNeeded": true,
        "attestationEn": "Copy showing family composition",
        "attestationTe": "కుటుంబ సభ్యుల వివరాలు ఉన్న కాపీ",
        "alternativesEn": ["Caste Certificate (SC/ST), PMAY-G Beneficiary Letter, or Forest Dweller Patta"],
        "alternativesTe": ["SC/ST కుల పత్రం, PMAY-G మంజూరు పత్రం లేదా పోడు పట్టా"],
        "tipEn": "Ensure the household does not already hold an active domestic LPG connection from ANY oil company.",
        "tipTe": "కుటుంబంలో ఎవరి పేరుమీదా ఏ కంపెనీ గ్యాస్ కనెక్షన్ లేదని నిర్ధారించుకోండి.",
        "when": { "applicantSituation": ["resident"] }
      },
      {
        "id": "pmuy-migrant-decl",
        "nameEn": "Ujjwala 2.0 Migrant Self-Declaration (Annexure I — Family Composition & Address)",
        "nameTe": "ఉజ్వల 2.0 వలస కుటుంబ స్వీయ ధృవీకరణ (అనెక్చర్ I)",
        "required": true,
        "originalsNeeded": true,
        "attestationEn": "Signed self-declaration replaces Ration Card & local address proof for migrants",
        "attestationTe": "వలస కుటుంబాలకు రేషన్ కార్డు & స్థానిక చిరునామా బదులు ఈ స్వీయ ధృవీకరణ సరిపోతుంది",
        "alternativesEn": ["Form available free at pmuy.gov.in and every LPG distributorship"],
        "alternativesTe": ["pmuy.gov.in లో మరియు ప్రతి గ్యాస్ ఏజెన్సీలో ఉచితంగా లభిస్తుంది"],
        "tipEn": "Migrant families do NOT need a local Ration Card under Ujjwala 2.0.",
        "tipTe": "ఉజ్వల 2.0 కింద వలస కుటుంబాలకు స్థానిక రేషన్ కార్డు అవసరం లేదు.",
        "when": { "applicantSituation": ["migrant"] }
      },
      {
        "id": "pmuy-bank",
        "nameEn": "Applicant's Bank Passbook (IFSC & Account No.) + 2 Passport Photos",
        "nameTe": "దరఖాస్తుదారుని బ్యాంక్ పాస్‌బుక్ + 2 పాస్‌పోర్ట్ ఫోటోలు",
        "required": true,
        "originalsNeeded": false,
        "attestationEn": "Aadhaar-seeded savings account for LPG subsidy DBT",
        "attestationTe": "గ్యాస్ సబ్సిడీ DBT కోసం ఆధార్-సీడెడ్ బ్యాంక్ ఖాతా",
        "alternativesEn": ["Jan Dhan / Post Office Savings Account passbook"],
        "alternativesTe": ["జన్ ధన్ / పోస్టాఫీసు ఖాతా పాస్‌బుక్"],
        "tipEn": "Keep mobile active to receive installation SMS and subsidy alerts.",
        "tipTe": "కనెక్షన్ SMS మరియు సబ్సిడీ అలర్ట్‌ల కోసం మొబైల్ నంబర్ యాక్టివ్‌లో ఉంచుకోండి."
      }
    ],
    "stepsJson": [
      {
        "order": 1,
        "titleEn": "Apply Online at pmuy.gov.in or Visit Nearest Indane / HP / BharatGas Distributor",
        "titleTe": "pmuy.gov.in లో ఆన్‌లైన్‌లో లేదా సమీప ఇండేన్/హెచ్‌పీ/భారత్‌గ్యాస్ ఏజెన్సీలో దరఖాస్తు చేయండి",
        "detailEn": "Click 'Apply for New Ujjwala 2.0 Connection' on pmuy.gov.in, choose your preferred oil company (Indane / BharatGas / HP Gas), select your nearest distributor, and complete KYC.",
        "detailTe": "pmuy.gov.in లో 'Apply for New Ujjwala 2.0 Connection' ఎంచుకొని ఇండేన్/భారత్‌గ్యాస్/హెచ్‌పీ ఏజెన్సీని ఎంపిక చేసి KYC పూర్తి చేయండి."
      },
      {
        "order": 2,
        "titleEn": "Complete Biometric e-KYC & OMC Deduplication Verification",
        "titleTe": "బయోమెట్రిక్ e-KYC & డీడూప్లికేషన్ పరిశీలన పూర్తి చేయండి",
        "detailEn": "The distributor verifies Aadhaar biometrics and checks across all 3 OMCs that no existing LPG connection exists in the family.",
        "detailTe": "ఏజెన్సీ మీ ఆధార్ బయోమెట్రిక్ మరియు కుటుంబంలో పాత గ్యాస్ కనెక్షన్ లేదని 3 కంపెనీల్లో తనిఖీ చేస్తుంది."
      },
      {
        "order": 3,
        "titleEn": "Receive Deposit-Free Cylinder, Regulator & Safety Check",
        "titleTe": "డిపాజిట్ లేని సిలిండర్, రెగ్యులేటర్ & సేఫ్టీ తనిఖీ పొందండి",
        "detailEn": "Collect your DGCC gas booklet and schedule home installation with the distributor's delivery mechanic.",
        "detailTe": "గ్యాస్ పాస్‌బుక్ తీసుకొని ఏజెన్సీ మెకానిక్ ద్వారా ఇంట్లో సురక్షితంగా కనెక్షన్ అమర్చుకోండి."
      }
    ],
    "rejectionTrapsJson": [
      {
        "id": "pmuy-trap-existing-lpg",
        "titleEn": "Hidden Old LPG Connection Under Another Family Member's Aadhaar",
        "titleTe": "కుటుంబంలోని మరొకరి ఆధార్‌పై ఇప్పటికే పాత గ్యాస్ కనెక్షన్ ఉండటం",
        "whyEn": "Central OMC deduplication checks every adult family member's Aadhaar across Indane, HP, and BharatGas—any active connection triggers automatic rejection.",
        "whyTe": "కుటుంబంలో ఎవరి పేరుమీదైనా ఇండేన్, హెచ్‌పీ లేదా భారత్‌గ్యాస్ కనెక్షన్ ఉంటే దరఖాస్తు ఆటోమేటిక్‌గా తిరస్కరించబడుతుంది.",
        "fixEn": "Confirm no family member holds an active domestic LPG connection before applying.",
        "fixTe": "దరఖాస్తు చేసే ముందే కుటుంబంలో ఎవరికీ యాక్టివ్ గ్యాస్ కనెక్షన్ లేదని నిర్ధారించుకోండి.",
        "severity": "high"
      }
    ],
    "isActive": true
  },
  {
    "id": "offline-30",
    "slug": "pm-awas-yojana",
    "category": "central-welfare",
    "titleEn": "PM Awas Yojana — Urban 2.0 & Gramin (PMAY)",
    "titleTe": "పీఎం ఆవాస్ యోజన — అర్బన్ 2.0 & గ్రామీణ (PMAY)",
    "summaryEn": "Complete guide for families without a pucca house across India: PMAY-Urban 2.0 four verticals (BLC, AHP, ARH, Interest Subsidy Scheme) and PMAY-Gramin rural Gram Sabha verification.",
    "summaryTe": "పక్కా ఇల్లు లేని కుటుంబాల కోసం PMAY-అర్బన్ 2.0 (BLC, AHP, ARH, వడ్డీ రాయితీ) మరియు PMAY-గ్రామీణ (గ్రామ సభ ధృవీకరణ) పూర్తి మార్గదర్శి.",
    "officialPortalUrl": "https://pmay-urban.gov.in",
    "estimatedTimeEn": "30–90 days (ULB / Gram Sabha & bank sanction)",
    "estimatedTimeTe": "30–90 రోజులు (మున్సిపాలిటీ / గ్రామ సభ & బ్యాంక్ మంజూరు)",
    "searchAliases": ["pmay", "pm awas yojana", "pmay urban 2.0", "pmay gramin", "పీఎం ఆవాస్ యోజన"],
    "lastVerifiedAt": "2026-12-01T00:00:00.000Z",
    "decisionTreeJson": [
      {
        "id": "areaType",
        "questionEn": "Are you applying in an Urban (City/Town) or Rural (Village) area?",
        "questionTe": "మీరు పట్టణ (నగరం/మున్సిపాలిటీ) లేక గ్రామీణ ప్రాంతంలో దరఖాస్తు చేస్తున్నారా?",
        "options": [
          { "value": "urban", "labelEn": "Urban — PMAY-U 2.0 (Cities / Municipalities)", "labelTe": "పట్టణ ప్రాంతం — PMAY-U 2.0 (నగరాలు / మున్సిపాలిటీలు)" },
          { "value": "rural", "labelEn": "Rural — PMAY-Gramin (Villages / Gram Panchayat)", "labelTe": "గ్రామీణ ప్రాంతం — PMAY-గ్రామీణ (గ్రామ పంచాయతీ)" }
        ]
      },
      {
        "id": "urbanVertical",
        "questionEn": "For Urban PMAY-U 2.0, which vertical fits your need?",
        "questionTe": "పట్టణ PMAY-U 2.0 లో మీకు ఏ విభాగం సరిపోతుంది?",
        "options": [
          { "value": "blc", "labelEn": "BLC — Build on Own Land (EWS ≤ ₹3L)", "labelTe": "BLC — సొంత స్థలంలో నిర్మాణం (EWS ≤ ₹3L)" },
          { "value": "iss", "labelEn": "ISS — Home Loan Interest Subsidy (EWS/LIG/MIG ≤ ₹9L)", "labelTe": "ISS — గృహ రుణ వడ్డీ రాయితీ (ఆదాయం ≤ ₹9L)" },
          { "value": "ahpArh", "labelEn": "AHP / ARH — Affordable Housing / Rental", "labelTe": "AHP / ARH — అఫర్డబుల్ ఇళ్లు / అద్దె గృహాలు" }
        ]
      }
    ],
    "feesJson": [
      {
        "id": "pmay-free",
        "labelEn": "Official PMAY-U 2.0 / PMAY-G Application Fee",
        "labelTe": "అధికారిక PMAY-U 2.0 / PMAY-G దరఖాస్తు ఫీజు",
        "amountInr": 0,
        "breakdownEn": "₹0 — Online demand survey at pmaymis.gov.in / pmay-urban.gov.in and PMAY-G AwaasPlus Gram Sabha verification are free.",
        "breakdownTe": "₹0 — pmaymis.gov.in / pmay-urban.gov.in లో ఆన్‌లైన్ దరఖాస్తు మరియు గ్రామ సభ పరిశీలన పూర్తిగా ఉచితం.",
        "noteEn": "Never pay brokers promising guaranteed PMAY allotment.",
        "noteTe": "PMAY ఇల్లు ఇప్పిస్తామని డబ్బులు అడిగే ఏజెంట్లను నమ్మకండి."
      }
    ],
    "documentsJson": [
      {
        "id": "pmay-aadhaar-family",
        "nameEn": "Aadhaar Cards of Applicant & All Family Members",
        "nameTe": "దరఖాస్తుదారు & కుటుంబ సభ్యులందరి ఆధార్ కార్డులు",
        "required": true,
        "originalsNeeded": true,
        "attestationEn": "Aadhaar-linked mobile mandatory for PMAY-U 2.0 OTP verification",
        "attestationTe": "PMAY-U 2.0 OTP ధృవీకరణకు ఆధార్-లింక్ మొబైల్ తప్పనిసరి",
        "alternativesEn": ["Active bank account linked with Aadhaar for DBT transfers"],
        "alternativesTe": ["DBT జమ కోసం ఆధార్ లింక్ అయిన బ్యాంక్ ఖాతా"],
        "tipEn": "No member of the beneficiary family should own a pucca house anywhere in India.",
        "tipTe": "కుటుంబంలో ఎవరి పేరుమీదా భారతదేశంలో ఎక్కడా పక్కా ఇల్లు ఉండకూడదు."
      },
      {
        "id": "pmay-income-cat",
        "nameEn": "Income Certificate (EWS ≤ ₹3L / LIG ≤ ₹6L / MIG ≤ ₹9L) & Caste Proof (if SC/ST/OBC)",
        "nameTe": "ఆదాయ ధృవీకరణ పత్రం (EWS ≤ ₹3L / LIG ≤ ₹6L / MIG ≤ ₹9L) & కుల పత్రం",
        "required": true,
        "originalsNeeded": true,
        "attestationEn": "MeeSeva Income Certificate + Self-declaration of no pucca house",
        "attestationTe": "మీసేవ ఆదాయ పత్రం + పక్కా ఇల్లు లేదని స్వీయ ధృవీకరణ",
        "alternativesEn": ["ITR / Form 16 / Salary Slips for ISS home loan interest subsidy"],
        "alternativesTe": ["ISS వడ్డీ రాయితీ కోసం ITR / ఫారమ్ 16 / శాలరీ స్లిప్స్"],
        "tipEn": "Under PMAY-U 2.0 ISS, interest subsidy up to ₹1.80 lakh is available on home loans up to ₹25 lakh (house value ≤ ₹35 lakh).",
        "tipTe": "PMAY-U 2.0 ISS కింద ₹25 లక్షల లోపు గృహ రుణంపై ₹1.80 లక్షల వరకు వడ్డీ రాయితీ లభిస్తుంది.",
        "when": { "areaType": ["urban"] }
      },
      {
        "id": "pmay-urban-land",
        "nameEn": "Clear Land Ownership Title / Registered Patta (for BLC Vertical)",
        "nameTe": "సొంత స్థలం పట్టా / రిజిస్ట్రేషన్ పత్రం (BLC విభాగం కోసం)",
        "required": true,
        "originalsNeeded": true,
        "attestationEn": "Verified by Urban Local Body (GHMC / Municipality)",
        "attestationTe": "మున్సిపాలిటీ / GHMC అధికారులు పరిశీలిస్తారు",
        "alternativesEn": ["Municipal Property Assessment / Registered Sale Deed"],
        "alternativesTe": ["మున్సిపల్ అసెస్‌మెంట్ / రిజిస్టర్డ్ సేల్ డీడ్"],
        "tipEn": "All-weather pucca house construction under BLC requires geo-tagged stage photos.",
        "tipTe": "BLC నిర్మాణ దశలలో జియో-ట్యాగ్ ఫోటోలు అప్‌లోడ్ చేయడం తప్పనిసరి.",
        "when": { "areaType": ["urban"], "urbanVertical": ["blc"] }
      },
      {
        "id": "pmay-rural-proof",
        "nameEn": "MGNREGS Job Card, Bank Passbook & AwaasPlus / Gram Sabha Verification",
        "nameTe": "ఉపాధి హామీ జాబ్ కార్డు, బ్యాంక్ పాస్‌బుక్ & గ్రామ సభ ఆవాస్‌ప్లస్ పరిశీలన",
        "required": true,
        "originalsNeeded": false,
        "attestationEn": "Beneficiary priority list finalized strictly in open Gram Sabha (pmayg.nic.in)",
        "attestationTe": "లబ్ధిదారుల జాబితా గ్రామ సభలోనే ఖరారు అవుతుంది (pmayg.nic.in)",
        "alternativesEn": ["White Ration Card + Aadhaar + existing kutcha house photo"],
        "alternativesTe": ["తెల్ల రేషన్ కార్డు + ఆధార్ + ప్రస్తుత కచ్చా ఇంటి ఫోటో"],
        "tipEn": "PMAY-G beneficiaries also receive 90–95 days of MGNREGS unskilled wage support and Swachh Bharat toilet grant.",
        "tipTe": "PMAY-G లబ్ధిదారులకు ఉపాధి హామీ కూలీ & స్వచ్ఛ భారత్ మరుగుదొడ్డి సాయం అదనంగా లభిస్తుంది.",
        "when": { "areaType": ["rural"] }
      }
    ],
    "stepsJson": [
      {
        "order": 1,
        "titleEn": "Apply Online on pmay-urban.gov.in / pmaymis.gov.in (Urban) or Gram Sabha (Rural)",
        "titleTe": "pmay-urban.gov.in (పట్టణ) లేదా గ్రామ సభ (గ్రామీణ) లో దరఖాస్తు చేయండి",
        "detailEn": "Urban applicants click 'Apply for PMAY-U 2.0' on pmay-urban.gov.in, verify Aadhaar OTP, select BLC/AHP/ARH/ISS, and submit. Rural households register via AwaasPlus / Gram Panchayat Gram Sabha.",
        "detailTe": "పట్టణ అభ్యర్థులు pmay-urban.gov.in లో ఆధార్ OTP తో BLC/AHP/ARH/ISS ఎంచుకొని దరఖాస్తు చేయండి. గ్రామీణ కుటుంబాలు గ్రామ సభ / ఆవాస్‌ప్లస్ ద్వారా నమోదు చేసుకోండి."
      },
      {
        "order": 2,
        "titleEn": "Complete ULB / Bank / Gram Sabha Field Verification",
        "titleTe": "మున్సిపాలిటీ / బ్యాంక్ / గ్రామ సభ పరిశీలన పూర్తి చేయండి",
        "detailEn": "Urban Local Bodies (or Primary Lending Institutions for ISS loans) verify income and non-ownership of pucca houses; rural lists are verified at Gram Sabha.",
        "detailTe": "మున్సిపల్ అధికారులు (లేదా ISS లోన్ బ్యాంకులు) ఆదాయం & ఇల్లు లేదని ధృవీకరిస్తారు; గ్రామాల్లో గ్రామ సభ ఆమోదిస్తుంది."
      },
      {
        "order": 3,
        "titleEn": "Track Sanction & Geo-Tagged Installment Releases",
        "titleTe": "మంజూరు & జియో-ట్యాగ్ వాయిదాల విడుదల ట్రాక్ చేయండి",
        "detailEn": "Track status on pmaymis.gov.in (Urban) or pmayg.nic.in (Rural); subsidy installments credit directly to your Aadhaar-seeded bank account.",
        "detailTe": "pmaymis.gov.in (పట్టణ) లేదా pmayg.nic.in (గ్రామీణ) లో స్టేటస్ చూసుకోండి; సబ్సిడీ నేరుగా బ్యాంక్ ఖాతాలో జమ అవుతుంది."
      }
    ],
    "rejectionTrapsJson": [
      {
        "id": "pmay-trap-prior-benefit",
        "titleEn": "Prior Housing Scheme Benefit or Existing Pucca House in Family",
        "titleTe": "గతంలో ప్రభుత్వ గృహ పథకం పొంది ఉండటం లేదా పక్కా ఇల్లు ఉండటం",
        "whyEn": "Aadhaar-based national deduplication immediately rejects families who already availed PMAY/state housing subsidy in the last 20 years.",
        "whyTe": "గత 20 ఏళ్లలో ఏదైనా ప్రభుత్వ గృహ పథకం పొందిన కుటుంబాలను ఆధార్ తనిఖీ వెంటనే తిరస్కరిస్తుంది.",
        "fixEn": "Confirm no adult family member has previously claimed central or state housing assistance.",
        "fixTe": "కుటుంబంలో ఎవరూ గతంలో కేంద్ర/రాష్ట్ర గృహ సబ్సిడీ తీసుకోలేదని నిర్ధారించుకోండి.",
        "severity": "high"
      }
    ],
    "isActive": true
  },
  {
    "id": "offline-31",
    "slug": "atal-pension-yojana",
    "category": "central-welfare",
    "titleEn": "Atal Pension Yojana (APY)",
    "titleTe": "అటల్ పెన్షన్ యోజన (APY)",
    "summaryEn": "Enroll via your savings bank or Post Office for a government-guaranteed ₹1,000 to ₹5,000 monthly pension after age 60—open to Indian citizens aged 18–40 who are not income-tax payers.",
    "summaryTe": "18–40 ఏళ్ల ఆదాయపు పన్ను చెల్లించని భారతీయ పౌరులకు 60 ఏళ్ల తర్వాత నెలకు ₹1,000 నుండి ₹5,000 వరకు ప్రభుత్వ హామీ పింఛన్ పొందే అటల్ పెన్షన్ యోజన మార్గదర్శి.",
    "officialPortalUrl": "https://www.npscra.nsdl.co.in",
    "estimatedTimeEn": "1–7 days (instant PRAN via netbanking/branch)",
    "estimatedTimeTe": "1–7 రోజులు (నెట్‌బ్యాంకింగ్/బ్రాంచ్‌లో తక్షణ PRAN)",
    "searchAliases": ["apy", "atal pension", "guaranteed pension", "nps", "అటల్ పెన్షన్ యోజన"],
    "lastVerifiedAt": "2026-12-01T00:00:00.000Z",
    "decisionTreeJson": [
      {
        "id": "pensionSlab",
        "questionEn": "Which guaranteed monthly pension after age 60 do you want?",
        "questionTe": "60 ఏళ్ల తర్వాత నెలకు ఎంత హామీ పింఛన్ ఎంచుకోవాలి?",
        "options": [
          { "value": "p1000", "labelEn": "₹1,000 / month (₹1.7L nominee corpus)", "labelTe": "₹1,000 / నెల (నామినీకి ₹1.7 లక్షలు)" },
          { "value": "p3000", "labelEn": "₹3,000 / month (₹5.1L nominee corpus)", "labelTe": "₹3,000 / నెల (నామినీకి ₹5.1 లక్షలు)" },
          { "value": "p5000", "labelEn": "₹5,000 / month (₹8.5L nominee corpus)", "labelTe": "₹5,000 / నెల (నామినీకి ₹8.5 లక్షలు)" }
        ]
      }
    ],
    "feesJson": [
      {
        "id": "apy-free",
        "labelEn": "Official APY Enrollment Fee",
        "labelTe": "అటల్ పెన్షన్ అధికారిక నమోదు ఫీజు",
        "amountInr": 0,
        "breakdownEn": "₹0 enrollment fee — You only fund your own monthly/quarterly/half-yearly auto-debit pension contribution (starts as low as ₹42/month at age 18 for ₹1,000 pension).",
        "breakdownTe": "₹0 నమోదు ఫీజు — మీ వయస్సు & ఎంచుకున్న పింఛన్ ప్రకారం నెలవారీ/త్రైమాసిక పొదుపు మాత్రమే బ్యాంక్ నుండి ఆటో-డెబిట్ అవుతుంది."
      }
    ],
    "documentsJson": [
      {
        "id": "apy-bank",
        "nameEn": "Active Savings Bank Account or Post Office Savings Account",
        "nameTe": "యాక్టివ్ సేవింగ్స్ బ్యాంక్ ఖాతా లేదా పోస్టాఫీసు సేవింగ్స్ ఖాతా",
        "required": true,
        "originalsNeeded": false,
        "attestationEn": "Required for monthly/quarterly/half-yearly auto-debit mandate",
        "attestationTe": "ఆటో-డెబిట్ కోసం యాక్టివ్ ఖాతా తప్పనిసరి",
        "alternativesEn": ["Enroll directly inside SBI YONO, HDFC, ICICI, or Post Office mobile/net banking"],
        "alternativesTe": ["SBI YONO, ఇతర బ్యాంక్ యాప్‌లు లేదా పోస్టాఫీసులో నేరుగా చేరవచ్చు"],
        "tipEn": "Maintain sufficient balance on the auto-debit date to avoid small ₹1–₹10 late penalties.",
        "tipTe": "ఆటో-డెబిట్ తేదీన ఖాతాలో సరిపడా బ్యాలెన్స్ ఉంచుకుంటే ఆలస్య జరిమానాలు పడవు."
      },
      {
        "id": "apy-aadhaar-nominee",
        "nameEn": "Applicant's Aadhaar Card, Mobile Number & Spouse / Nominee Details",
        "nameTe": "దరఖాస్తుదారు ఆధార్ కార్డు, మొబైల్ నంబర్ & జీవిత భాగస్వామి / నామినీ వివరాలు",
        "required": true,
        "originalsNeeded": false,
        "attestationEn": "Age must be strictly 18 to 40 years at enrollment",
        "attestationTe": "నమోదు సమయానికి వయస్సు 18 నుండి 40 ఏళ్ల మధ్య ఉండాలి",
        "alternativesEn": ["e-KYC via bank netbanking / Protean e-APY portal"],
        "alternativesTe": ["బ్యాంక్ నెట్‌బ్యాంకింగ్ ద్వారా e-KYC"],
        "tipEn": "After subscriber's death, the spouse receives the same lifelong pension, and after both, the full corpus (up to ₹8.5L) goes to the nominee.",
        "tipTe": "లబ్ధిదారు తర్వాత జీవిత భాగస్వామికి అదే పింఛన్, ఆ తర్వాత పూర్తి కార్పస్ (₹8.5 లక్షల వరకు) నామినీకి అందుతుంది."
      }
    ],
    "stepsJson": [
      {
        "order": 1,
        "titleEn": "Confirm Non-Taxpayer & Age 18–40 Eligibility",
        "titleTe": "18–40 ఏళ్ల వయస్సు & ఆదాయపు పన్ను చెల్లింపుదారు కాదని నిర్ధారించుకోండి",
        "detailEn": "Since Oct 1, 2022, any citizen who is or has been an income-tax payer is ineligible to open a new APY account.",
        "detailTe": "అక్టోబర్ 1, 2022 నుండి ఆదాయపు పన్ను చెల్లింపుదారులు కొత్త APY ఖాతా తెరవడానికి అనర్హులు."
      },
      {
        "order": 2,
        "titleEn": "Enroll via Bank Branch, Post Office, or NetBanking",
        "titleTe": "బ్యాంక్ బ్రాంచ్, పోస్టాఫీసు లేదా నెట్‌బ్యాంకింగ్ ద్వారా చేరండి",
        "detailEn": "Select your desired pension slab (₹1,000–₹5,000/month), debit frequency (monthly/quarterly/half-yearly), and enter spouse & nominee details.",
        "detailTe": "మీకు కావలసిన పింఛన్ శ్లాబ్ (₹1,000–₹5,000), ఆటో-డెబిట్ విధానం మరియు నామినీ వివరాలు నమోదు చేయండి."
      },
      {
        "order": 3,
        "titleEn": "Download Your APY PRAN Card & Statement",
        "titleTe": "మీ APY PRAN కార్డు & స్టేట్‌మెంట్ డౌన్‌లోడ్ చేసుకోండి",
        "detailEn": "Receive your 12-digit PRAN via SMS and view e-PRAN / transaction statements anytime on npscra.nsdl.co.in.",
        "detailTe": "SMS ద్వారా 12-అంకెల PRAN పొంది npscra.nsdl.co.in లో ఎప్పుడైనా స్టేట్‌మెంట్ చూడండి."
      }
    ],
    "rejectionTrapsJson": [
      {
        "id": "apy-trap-taxpayer",
        "titleEn": "Income-Tax Payer Opening an APY Account",
        "titleTe": "ఆదాయపు పన్ను చెల్లించేవారు APY ఖాతా తెరవడం",
        "whyEn": "If an income-tax payer joins APY, the account is mandatorily closed and accumulated contributions returned without pension benefits.",
        "whyTe": "ఆదాయపు పన్ను చెల్లించేవారు చేరితే ఖాతాను తప్పనిసరిగా మూసివేస్తారు.",
        "fixEn": "Income-tax payers should enroll in NPS Tier-I instead of APY.",
        "fixTe": "ఆదాయపు పన్ను చెల్లించేవారు APY బదులు NPS Tier-I లో చేరండి.",
        "severity": "high"
      }
    ],
    "isActive": true
  },
  {
    "id": "offline-32",
    "slug": "sukanya-samriddhi-yojana",
    "category": "central-welfare",
    "titleEn": "Sukanya Samriddhi Yojana (SSY)",
    "titleTe": "సుకన్య సమృద్ధి యోజన (SSY)",
    "summaryEn": "Open a government-backed EEE tax-exempt high-interest savings account for a girl child below age 10 at any India Post Office or authorized public/private bank—minimum ₹250/year up to ₹1.5 lakh/year.",
    "summaryTe": "10 ఏళ్ల లోపు ఆడపిల్లల చదువు & వివాహం కోసం ఏ పోస్టాఫీసు లేదా బ్యాంక్‌లోనైనా ₹250 నుండి ₹1.5 లక్షల వరకు జమ చేసుకునే అధిక వడ్డీ & పన్ను మినహాయింపు (EEE) సుకన్య సమృద్ధి ఖాతా మార్గదర్శి.",
    "officialPortalUrl": "https://www.indiapost.gov.in",
    "estimatedTimeEn": "1–3 days (same-day passbook at Post Office / Bank)",
    "estimatedTimeTe": "1–3 రోజులు (పోస్టాఫీసు / బ్యాంక్‌లో అదే రోజు పాస్‌బుక్)",
    "searchAliases": ["ssy", "sukanya samriddhi", "girl child scheme", "post office", "సుకన్య సమృద్ధి"],
    "lastVerifiedAt": "2026-12-01T00:00:00.000Z",
    "decisionTreeJson": [
      {
        "id": "channel",
        "questionEn": "Where do you prefer to open the SSY account?",
        "questionTe": "మీరు SSY ఖాతాను ఎక్కడ తెరవాలనుకుంటున్నారు?",
        "options": [
          { "value": "postOffice", "labelEn": "India Post Office (with IPPB Online Deposit)", "labelTe": "ఇండియా పోస్టాఫీసు (IPPB ఆన్‌లైన్ డిపాజిట్‌తో)" },
          { "value": "bank", "labelEn": "Authorized Bank (SBI / PNB / HDFC / ICICI etc.)", "labelTe": "అధికారిక బ్యాంక్ (SBI / PNB / HDFC / ICICI మొ.)" }
        ]
      }
    ],
    "feesJson": [
      {
        "id": "ssy-opening",
        "labelEn": "Official Account Opening Fee (₹0 Fee + Min ₹250 Deposit)",
        "labelTe": "అధికారిక ఖాతా ఓపెనింగ్ ఫీజు (₹0 ఫీజు + కనీస జమ ₹250)",
        "amountInr": 0,
        "breakdownEn": "₹0 opening fee — Minimum initial deposit is ₹250 (annual deposit ₹250 to ₹1,50,000; Section 80C tax deduction & tax-free maturity).",
        "breakdownTe": "₹0 ఖాతా ఫీజు — కనీస జమ ₹250 (ఏటా ₹250 నుండి ₹1,50,000 వరకు జమ; సెక్షన్ 80C పన్ను మినహాయింపు & వడ్డీపై పన్ను లేదు)."
      }
    ],
    "documentsJson": [
      {
        "id": "ssy-birth-cert",
        "nameEn": "Girl Child's Official Birth Certificate (Age Strictly Below 10 Years)",
        "nameTe": "ఆడపిల్ల అధికారిక జనన ధృవీకరణ పత్రం (10 ఏళ్ల లోపు వయస్సు)",
        "required": true,
        "originalsNeeded": true,
        "attestationEn": "Issued by GHMC / Municipality / Gram Panchayat + self-attested copy",
        "attestationTe": "GHMC / మున్సిపాలిటీ / గ్రామ పంచాయతీ జారీ చేసిన జనన పత్రం",
        "alternativesEn": ["Hospital Birth Record is NOT sufficient—official Municipal/Panchayat Birth Certificate required"],
        "alternativesTe": ["ఆసుపత్రి స్లిప్ సరిపోదు—అధికారిక మున్సిపల్/పంచాయతీ జనన పత్రమే అవసరం"],
        "tipEn": "Account must be opened BEFORE the girl child turns 10; maximum 2 accounts per family (3rd allowed only for twins/triplets).",
        "tipTe": "పాపకు 10 ఏళ్లు నిండకముందే ఖాతా తెరవాలి; ఒక కుటుంబానికి గరిష్టంగా ఇద్దరు ఆడపిల్లలకు మాత్రమే అనుమతి."
      },
      {
        "id": "ssy-parent-kyc",
        "nameEn": "Parent / Legal Guardian's Aadhaar Card, PAN Card & 2 Passport Photos",
        "nameTe": "తల్లిదండ్రుల / సంరక్షకుని ఆధార్ కార్డు, పాన్ కార్డు & 2 పాస్‌పోర్ట్ ఫోటోలు",
        "required": true,
        "originalsNeeded": true,
        "attestationEn": "Standard KYC originals shown at Post Office / Bank counter",
        "attestationTe": "పోస్టాఫీసు / బ్యాంక్ కౌంటర్‌లో ఒరిజినల్ KYC చూపాలి",
        "alternativesEn": ["Voter ID / Passport / Driving Licence if Aadhaar address differs"],
        "alternativesTe": ["చిరునామా తేడా ఉంటే ఓటర్ ఐడి / పాస్‌పోర్ట్ / DL"],
        "tipEn": "Also carry a ₹250+ cheque/cash/UPI for the initial deposit.",
        "tipTe": "ప్రారంభ జమ కోసం కనీసం ₹250 నగదు/చెక్కు/UPI సిద్ధంగా ఉంచుకోండి."
      },
      {
        "id": "ssy-form",
        "nameEn": "SSY Account Opening Form (Form-1)",
        "nameTe": "SSY ఖాతా ఓపెనింగ్ ఫారమ్ (ఫారమ్-1)",
        "required": true,
        "originalsNeeded": true,
        "attestationEn": "Available free at indiapost.gov.in / nsiindia.gov.in or at branch",
        "attestationTe": "indiapost.gov.in / nsiindia.gov.in లేదా బ్రాంచ్‌లో ఉచితంగా లభిస్తుంది",
        "alternativesEn": ["Online SSY opening via SBI YONO / major bank portals for existing bank customers"],
        "alternativesTe": ["ఇప్పటికే బ్యాంక్ ఖాతా ఉన్నవారు SBI YONO / బ్యాంక్ పోర్టల్‌లో ఆన్‌లైన్‌లో తెరవవచ్చు"],
        "tipEn": "Deposits are required for 15 years; account matures at 21 years (up to 50% partial withdrawal allowed after age 18 for higher education).",
        "tipTe": "15 ఏళ్లు జమ చేయాలి; 21 ఏళ్లకు మెచ్యూర్ అవుతుంది (18 ఏళ్ల తర్వాత ఉన్నత చదువు కోసం 50% విత్‌డ్రా చేసుకోవచ్చు)."
      }
    ],
    "stepsJson": [
      {
        "order": 1,
        "titleEn": "Visit Nearest Post Office or Authorized Bank with Birth Certificate & Parent KYC",
        "titleTe": "జనన పత్రం & తల్లిదండ్రుల KYC తో పోస్టాఫీసు లేదా బ్యాంక్‌కు వెళ్లండి",
        "detailEn": "Fill SSY Form-1, submit the girl child's Birth Certificate, parent's Aadhaar & PAN, and make the initial deposit (≥ ₹250).",
        "detailTe": "ఫారమ్-1 నింపి పాప జనన పత్రం, తల్లిదండ్రుల ఆధార్ & పాన్ ఇచ్చి కనీసం ₹250 జమ చేయండి."
      },
      {
        "order": 2,
        "titleEn": "Collect SSY Passbook & Enable Online Deposits",
        "titleTe": "SSY పాస్‌బుక్ తీసుకొని ఆన్‌లైన్ జమ సదుపాయం యాక్టివేట్ చేయండి",
        "detailEn": "For Post Office accounts, link with IPPB (DakPay) app so you can deposit online from home without standing in queues. Verify quarterly rates at nsiindia.gov.in.",
        "detailTe": "పోస్టాఫీసు ఖాతాను IPPB యాప్‌తో లింక్ చేసుకుంటే ఇంటి నుండే ఆన్‌లైన్‌లో జమ చేయవచ్చు."
      }
    ],
    "rejectionTrapsJson": [
      {
        "id": "ssy-trap-default",
        "titleEn": "Missing the ₹250 Minimum Deposit in Any Financial Year",
        "titleTe": "ఏదైనా ఆర్థిక సంవత్సరంలో కనీసం ₹250 జమ చేయకపోవడం",
        "whyEn": "If zero amount is deposited between April 1 and March 31, the account becomes 'Account Under Default' and requires ₹50/year penalty + arrears to revive.",
        "whyTe": "ఏప్రిల్ 1 – మార్చి 31 మధ్య కనీసం ₹250 జమ చేయకపోతే ఖాతా డిఫాల్ట్ అవుతుంది; పునరుద్ధరణకు ఏటా ₹50 జరిమానా కట్టాలి.",
        "fixEn": "Set a standing instruction or annual reminder every April to deposit at least ₹250.",
        "fixTe": "ప్రతి ఏటా ఏప్రిల్‌లో కనీసం ₹250 ఆటో-డిపాజిట్ లేదా రిమైండర్ సెట్ చేసుకోండి.",
        "severity": "medium"
      }
    ],
    "isActive": true
  },
  {
    "id": "offline-33",
    "slug": "pm-svanidhi-loan",
    "category": "central-welfare",
    "titleEn": "PM SVANidhi (Street Vendor Working Capital)",
    "titleTe": "పీఎం స్వనిధి (వీధి వ్యాపారుల వర్కింగ్ క్యాపిటల్ రుణం)",
    "summaryEn": "Restructured PM SVANidhi (extended till March 2030) offers collateral-free working capital loans of ₹15,000 / ₹25,000 / ₹50,000, 7% interest subsidy, UPI-linked RuPay Credit Card up to ₹30,000, and digital cashback up to ₹1,600.",
    "summaryTe": "మార్చి 2030 వరకు పొడిగించిన పీఎం స్వనిధి ద్వారా వీధి వ్యాపారులకు హామీ లేని ₹15,000 / ₹25,000 / ₹50,000 రుణాలు, 7% వడ్డీ రాయితీ, ₹30,000 UPI రూపే క్రెడిట్ కార్డు & ₹1,600 డిజిటల్ క్యాష్‌బ్యాక్ మార్గదర్శి.",
    "officialPortalUrl": "https://pmsvanidhi.mohua.gov.in",
    "estimatedTimeEn": "15–23 days (ULB LoR & bank/NBFC disbursement)",
    "estimatedTimeTe": "15–23 రోజులు (మున్సిపల్ LoR & బ్యాంక్ మంజూరు)",
    "searchAliases": ["pm svanidhi", "svanidhi", "street vendor loan", "cov", "lor", "పీఎం స్వనిధి"],
    "lastVerifiedAt": "2026-12-01T00:00:00.000Z",
    "decisionTreeJson": [
      {
        "id": "tranche",
        "questionEn": "Which PM SVANidhi loan tranche are you applying for?",
        "questionTe": "మీరు ఏ పీఎం స్వనిధి రుణ విడతకు దరఖాస్తు చేస్తున్నారు?",
        "options": [
          { "value": "t1", "labelEn": "1st Tranche — ₹15,000 (Enhanced Limit)", "labelTe": "1వ విడత — ₹15,000 (పెంచిన పరిమితి)" },
          { "value": "t2", "labelEn": "2nd Tranche — ₹25,000 (After Repaying 1st)", "labelTe": "2వ విడత — ₹25,000 (1వ రుణం తీర్చాక)" },
          { "value": "t3", "labelEn": "3rd Tranche — ₹50,000 + ₹30k UPI RuPay Card", "labelTe": "3వ విడత — ₹50,000 + ₹30వేల UPI రూపే కార్డు" }
        ]
      },
      {
        "id": "vendorCard",
        "questionEn": "Do you have a Municipal Certificate of Vending (CoV) / Vendor ID?",
        "questionTe": "మీ దగ్గర మున్సిపల్ సర్టిఫికేట్ ఆఫ్ వెండింగ్ (CoV) / వెండర్ ఐడి ఉందా?",
        "options": [
          { "value": "hasCov", "labelEn": "Yes — Have CoV / Survey ID", "labelTe": "అవును — CoV / సర్వే ఐడి ఉంది" },
          { "value": "needsLor", "labelEn": "No — Need Letter of Recommendation (LoR) from ULB", "labelTe": "లేదు — మున్సిపాలిటీ నుండి LoR కావాలి" }
        ]
      }
    ],
    "feesJson": [
      {
        "id": "sva-free",
        "labelEn": "Official PM SVANidhi Portal Application Fee",
        "labelTe": "పీఎం స్వనిధి అధికారిక పోర్టల్ దరఖాస్తు ఫీజు",
        "amountInr": 0,
        "breakdownEn": "₹0 application fee & 0% collateral required — Plus 7% p.a. interest subsidy on timely repayment and up to ₹1,600 digital UPI cashback.",
        "breakdownTe": "₹0 దరఖాస్తు ఫీజు & ఎటువంటి హామీ (కొలేటరల్) అవసరం లేదు — సకాలంలో చెల్లిస్తే 7% వడ్డీ రాయితీ & ₹1,600 వరకు UPI క్యాష్‌బ్యాక్.",
        "noteEn": "Never pay commission agents to submit your PM SVANidhi form—apply directly at pmsvanidhi.mohua.gov.in or a free ULB helpdesk.",
        "noteTe": "స్వనిధి ఫారమ్ కోసం ఏజెంట్లకు కమిషన్ ఇవ్వకండి—pmsvanidhi.mohua.gov.in లో లేదా మున్సిపల్ హెల్ప్‌డెస్క్‌లో ఉచితంగా దరఖాస్తు చేయండి."
      }
    ],
    "documentsJson": [
      {
        "id": "sva-cov",
        "nameEn": "Certificate of Vending (CoV) / Municipal Street Vendor Identity Card",
        "nameTe": "సర్టిఫికేట్ ఆఫ్ వెండింగ్ (CoV) / మున్సిపల్ వీధి వ్యాపారి ఐడి కార్డు",
        "required": true,
        "originalsNeeded": false,
        "attestationEn": "Issued by GHMC / Urban Local Body (MEPMA) Town Vending Committee",
        "attestationTe": "GHMC / మున్సిపాలిటీ (MEPMA) టౌన్ వెండింగ్ కమిటీ జారీ చేసిన కార్డు",
        "alternativesEn": ["Provisional Vending Certificate from ULB survey"],
        "alternativesTe": ["మున్సిపల్ సర్వే ప్రొవిజనల్ వెండింగ్ సర్టిఫికేట్"],
        "tipEn": "Enter your CoV / SRN number directly on pmsvanidhi.mohua.gov.in for fastest approval.",
        "tipTe": "త్వరిత ఆమోదం కోసం pmsvanidhi.mohua.gov.in లో మీ CoV / SRN నంబర్ నేరుగా నమోదు చేయండి.",
        "when": { "vendorCard": ["hasCov"] }
      },
      {
        "id": "sva-lor",
        "nameEn": "Letter of Recommendation (LoR) Request + Vending Activity Proof",
        "nameTe": "సిఫార్సు లేఖ (LoR) అభ్యర్థన + వ్యాపార రుజువు",
        "required": true,
        "originalsNeeded": false,
        "attestationEn": "Apply online on PM SVANidhi portal for free ULB/TVC LoR issuance (typically 15 days)",
        "attestationTe": "PM SVANidhi పోర్టల్‌లో ఉచిత మున్సిపల్ LoR కోసం ఆన్‌లైన్‌లో దరఖాస్తు చేయండి",
        "alternativesEn": ["Membership slip of Street Vendor Association or local market photo/receipt"],
        "alternativesTe": ["వీధి వ్యాపారుల సంఘం సభ్యత్వ పత్రం లేదా మార్కెట్ రసీదు"],
        "tipEn": "Vendors left out of the ULB survey can still get loans via an online LoR from GHMC / MEPMA.",
        "tipTe": "సర్వేలో పేరు లేని వీధి వ్యాపారులు కూడా GHMC / MEPMA నుండి ఆన్‌లైన్ LoR ద్వారా రుణం పొందవచ్చు.",
        "when": { "vendorCard": ["needsLor"] }
      },
      {
        "id": "sva-aadhaar-bank",
        "nameEn": "Aadhaar Card (Linked to Mobile), Voter ID & Active Bank Account with UPI QR",
        "nameTe": "మొబైల్ లింక్ అయిన ఆధార్, ఓటర్ ఐడి & UPI QR ఉన్న యాక్టివ్ బ్యాంక్ ఖాతా",
        "required": true,
        "originalsNeeded": true,
        "attestationEn": "Required for e-KYC, DBT loan credit & UPI digital cashback tracking",
        "attestationTe": "e-KYC, రుణం జమ & UPI క్యాష్‌బ్యాక్ ట్రాకింగ్ కోసం తప్పనిసరి",
        "alternativesEn": ["Any Scheduled Commercial Bank, Regional Rural Bank, or Small Finance Bank account"],
        "alternativesTe": ["ఏదైనా కమర్షియల్ బ్యాంక్, గ్రామీణ బ్యాంక్ లేదా స్మాల్ ఫైనాన్స్ బ్యాంక్ ఖాతా"],
        "tipEn": "Accept customer payments via UPI QR to unlock up to ₹1,600 digital cashback and faster tranche upgrades.",
        "tipTe": "UPI QR ద్వారా చెల్లింపులు స్వీకరిస్తే ₹1,600 వరకు క్యాష్‌బ్యాక్ మరియు తదుపరి విడత వేగంగా వస్తుంది."
      },
      {
        "id": "sva-prev-noc",
        "nameEn": "Previous PM SVANidhi Loan Closure / Repayment Confirmation",
        "nameTe": "గత పీఎం స్వనిధి రుణం పూర్తిగా చెల్లించిన ధృవీకరణ",
        "required": true,
        "originalsNeeded": false,
        "attestationEn": "Auto-verified on portal once previous lender marks loan closed",
        "attestationTe": "మునుపటి బ్యాంక్ రుణం క్లోజ్ చేసినట్లు అప్‌డేట్ చేయగానే పోర్టల్‌లో ఆటో-వెరిఫై అవుతుంది",
        "alternativesEn": ["Loan closure receipt from previous bank/MFI"],
        "alternativesTe": ["మునుపటి బ్యాంక్ రుణం ముగింపు రసీదు"],
        "tipEn": "After timely repayment of the 2nd tranche, vendors also qualify for a UPI-linked RuPay Credit Card with limit up to ₹30,000.",
        "tipTe": "2వ విడత సకాలంలో తీర్చిన వ్యాపారులకు ₹30,000 వరకు పరిమితి గల UPI-లింక్డ్ రూపే క్రెడిట్ కార్డు అర్హత లభిస్తుంది.",
        "when": { "tranche": ["t2", "t3"] }
      }
    ],
    "stepsJson": [
      {
        "order": 1,
        "titleEn": "Apply Online at pmsvanidhi.mohua.gov.in (or Free ULB / CSC Helpdesk)",
        "titleTe": "pmsvanidhi.mohua.gov.in లో ఆన్‌లైన్‌లో (లేదా మున్సిపల్ హెల్ప్‌డెస్క్‌లో) దరఖాస్తు చేయండి",
        "detailEn": "Select your tranche (₹15,000 / ₹25,000 / ₹50,000), enter your mobile number, verify Aadhaar OTP, and link your CoV or submit an online LoR request.",
        "detailTe": "మీ విడత (₹15,000 / ₹25,000 / ₹50,000) ఎంచుకొని ఆధార్ OTP తో CoV నంబర్ లేదా ఆన్‌లైన్ LoR అభ్యర్థన నమోదు చేయండి."
      },
      {
        "order": 2,
        "titleEn": "Select Preferred Bank / Lender & Complete Digital Consent",
        "titleTe": "మీ బ్యాంక్‌ను ఎంచుకొని డిజిటల్ సమ్మతి పూర్తి చేయండి",
        "detailEn": "Pick your existing bank branch (or 'Marketplace' for quickest nearby lender pickup) and submit without any guarantor or collateral.",
        "detailTe": "మీ బ్యాంక్ బ్రాంచ్ ఎంచుకొని ఎటువంటి హామీ లేకుండా దరఖాస్తు సమర్పించండి."
      },
      {
        "order": 3,
        "titleEn": "Receive Loan Credit & Repay Timely for 7% Subsidy + UPI Cashback",
        "titleTe": "రుణం పొంది సకాలంలో చెల్లిస్తూ 7% రాయితీ + UPI క్యాష్‌బ్యాక్ పొందండి",
        "detailEn": "Use your UPI QR for daily sales and pay EMIs on time to get 7% interest subsidy quarterly, up to ₹1,600 cashback, and automatic eligibility for the next tranche & ₹30,000 RuPay Credit Card.",
        "detailTe": "రోజువారీ అమ్మకాలకు UPI QR వాడి EMI లు సకాలంలో కడితే 7% వడ్డీ రాయితీ, ₹1,600 క్యాష్‌బ్యాక్ & తదుపరి విడత అర్హత లభిస్తాయి."
      }
    ],
    "rejectionTrapsJson": [
      {
        "id": "sva-trap-collateral",
        "titleEn": "Bank Asking for Collateral or Guarantor (Prohibited Under PM SVANidhi)",
        "titleTe": "బ్యాంక్ హామీ (కొలేటరల్) లేదా గ్యారంటర్ అడగడం",
        "whyEn": "PM SVANidhi loans are 100% collateral-free and covered under CGTMSE credit guarantee; demanding security or fixed deposits violates RBI/MoHUA guidelines.",
        "whyTe": "పీఎం స్వనిధి రుణాలు 100% హామీ లేనివి; బ్యాంకులు సెక్యూరిటీ లేదా FD అడగడం నిబంధనలకు విరుద్ధం.",
        "fixEn": "Escalate immediately via the PM SVANidhi portal grievance desk or CPGRAMS (pgportal.gov.in) quoting your Application ID.",
        "fixTe": "మీ అప్లికేషన్ ఐడితో PM SVANidhi గ్రీవెన్స్ డెస్క్ లేదా CPGRAMS (pgportal.gov.in) లో వెంటనే ఫిర్యాదు చేయండి.",
        "severity": "high"
      }
    ],
    "isActive": true
  }
];
