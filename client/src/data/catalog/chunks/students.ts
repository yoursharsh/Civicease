import type { ServiceBlueprint } from '../../../types/service';

export const CHUNK_SERVICES: readonly ServiceBlueprint[] = [
  {
    "id": "offline-5",
    "slug": "telangana-epass-scholarship",
    "category": "students",
    "titleEn": "Telangana ePASS Post-Matric Scholarship",
    "titleTe": "తెలంగాణ ePASS పోస్ట్-మెట్రిక్ స్కాలర్‌షిప్",
    "summaryEn": "Zero-rejection checklist for Telangana Post-Matric Tuition Fee Reimbursement (RTF) & Maintenance (MTF) Fresh and Renewal applications.",
    "summaryTe": "తెలంగాణ పోస్ట్-మెట్రిక్ ఫీజు రీయింబర్స్‌మెంట్ (RTF) మరియు మెయింటెనెన్స్ (MTF) ఫ్రెష్ & రెన్యూవల్ దరఖాస్తుల కోసం పూర్తి మార్గదర్శి.",
    "officialPortalUrl": "https://telanganaepass.cgg.gov.in",
    "estimatedTimeEn": "Annual portal window • College verification + District sanction",
    "estimatedTimeTe": "వార్షిక పోర్టల్ గడువు • కాలేజీ పరిశీలన + జిల్లా అధికారి ఆమోదం",
    "searchAliases": [
      "epass",
      "ts epass",
      "telangana epass",
      "scholarship",
      "post matric",
      "rtf",
      "mtf",
      "fee reimbursement",
      "college scholarship",
      "student scholarship",
      "స్కాలర్‌షిప్",
      "ఈపాస్",
      "ఫీజు రీయింబర్స్‌మెంట్"
    ],
    "lastVerifiedAt": "2026-12-01T00:00:00.000Z",
    "decisionTreeJson": [
      {
        "id": "appType",
        "questionEn": "Is this a Fresh or Renewal ePASS application?",
        "questionTe": "ఇది కొత్త (ఫ్రెష్) దరఖాస్తా లేదా రెన్యూవల్ దరఖాస్తా?",
        "options": [
          {
            "value": "fresh",
            "labelEn": "Fresh (1st Year / New Course)",
            "labelTe": "ఫ్రెష్ (మొదటి సంవత్సరం / కొత్త కోర్సు)",
            "hintEn": "Applying for the first time in your current course",
            "hintTe": "ప్రస్తుత కోర్సులో మొదటిసారి దరఖాస్తు చేస్తుంటే"
          },
          {
            "value": "renewal",
            "labelEn": "Renewal (2nd Year or Higher)",
            "labelTe": "రెన్యూవల్ (2వ సంవత్సరం లేదా ఆపైన)",
            "hintEn": "Already received ePASS in the previous academic year",
            "hintTe": "గత సంవత్సరం ePASS పొంది తదుపరి సంవత్సరానికి వెళ్తుంటే"
          }
        ]
      },
      {
        "id": "admissionMode",
        "questionEn": "How were you admitted to your college?",
        "questionTe": "మీరు కాలేజీలో ఏ పద్ధతిలో అడ్మిషన్ పొందారు?",
        "options": [
          {
            "value": "cet",
            "labelEn": "CET / Convener Quota (EAPCET, ECET, ICET, PGECET, DOST)",
            "labelTe": "CET / కన్వీనర్ కోటా (EAPCET, ECET, ICET, DOST)",
            "hintEn": "Requires CET Hall Ticket & Allotment Order",
            "hintTe": "CET హాల్ టికెట్ & అలాట్‌మెంట్ ఆర్డర్ అవసరం"
          },
          {
            "value": "nonCet",
            "labelEn": "Non-CET (Intermediate / ITI / General)",
            "labelTe": "నాన్-CET (ఇంటర్మీడియట్ / ITI / జనరల్)",
            "hintEn": "Board/College online admission ID",
            "hintTe": "బోర్డ్ / కాలేజీ ఆన్‌లైన్ అడ్మిషన్ నంబర్"
          }
        ]
      },
      {
        "id": "category",
        "questionEn": "Select your scholarship category",
        "questionTe": "మీ స్కాలర్‌షిప్ కేటగిరీని ఎంచుకోండి",
        "options": [
          {
            "value": "scst",
            "labelEn": "SC / ST",
            "labelTe": "ఎస్సీ / ఎస్టీ (SC / ST)",
            "hintEn": "Family annual income limit up to ₹2 Lakh",
            "hintTe": "కుటుంబ వార్షిక ఆదాయ పరిమితి ₹2 లక్షల వరకు"
          },
          {
            "value": "bcMinority",
            "labelEn": "BC / EBC / Minority / Disabled",
            "labelTe": "BC / EBC / మైనారిటీ / దివ్యాంగులు",
            "hintEn": "Rural ₹1.5 Lakh / Urban ₹2 Lakh annual income limit",
            "hintTe": "గ్రామీణ ₹1.5 లక్షలు / పట్టణ ₹2 లక్షల ఆదాయ పరిమితి"
          }
        ]
      }
    ],
    "feesJson": [
      {
        "id": "epass-free",
        "labelEn": "Telangana ePASS Online Application Fee",
        "labelTe": "తెలంగాణ ePASS ఆన్‌లైన్ దరఖాస్తు ఫీజు",
        "amountInr": 0,
        "breakdownEn": "₹0 — 100% Free official Telangana Government scholarship portal",
        "breakdownTe": "₹0 — తెలంగాణ ప్రభుత్వ అధికారిక పోర్టల్‌లో పూర్తిగా ఉచితం",
        "noteEn": "Do not pay middlemen for online registration. Only standard printing/MeeSeva biometric charges (if required) apply.",
        "noteTe": "ఆన్‌లైన్ రిజిస్ట్రేషన్ కోసం దళారులకు డబ్బు ఇవ్వకండి. కేవలం ప్రింట్/మీసేవ బయోమెట్రిక్ చార్జీలు మాత్రమే ఉండవచ్చు."
      }
    ],
    "documentsJson": [
      {
        "id": "ep-aadhaar-mobile",
        "nameEn": "Student Aadhaar Card & Aadhaar-Linked Mobile Number",
        "nameTe": "విద్యార్థి ఆధార్ కార్డ్ & ఆధార్‌కు లింక్ అయిన మొబైల్ నంబర్",
        "required": true,
        "originalsNeeded": true,
        "attestationEn": "Required for OTP e-KYC + 1 photocopy for college submission",
        "attestationTe": "OTP e-KYC కోసం అవసరం + కాలేజీలో ఇవ్వడానికి 1 జిరాక్స్ కాపీ",
        "alternativesEn": [
          "No alternative — Aadhaar e-KYC is mandatory for ePASS DBT"
        ],
        "alternativesTe": [
          "ప్రత్యామ్నాయం లేదు — ePASS కోసం ఆధార్ e-KYC తప్పనిసరి"
        ],
        "tipEn": "Your name on Aadhaar must match your SSC Hall Ticket / Marks Memo exactly.",
        "tipTe": "ఆధార్‌లో ఉన్న పేరు మీ SSC హాల్ టికెట్ / మార్కుల మెమోతో అక్షరాలా సరిపోవాలి."
      },
      {
        "id": "ep-bank-npci",
        "nameEn": "Student’s Aadhaar-Seeded (NPCI-Mapped) Bank Passbook",
        "nameTe": "ఆధార్/NPCI సీడింగ్ ఉన్న విద్యార్థి బ్యాంక్ పాస్‌బుక్",
        "required": true,
        "originalsNeeded": true,
        "attestationEn": "Clear scan of first page showing Account Number, IFSC & Student Photo",
        "attestationTe": "ఖాతా నంబర్, IFSC & విద్యార్థి ఫోటో ఉన్న పాస్‌బుక్ మొదటి పేజీ స్పష్టమైన స్కాన్",
        "alternativesEn": [
          "India Post Payments Bank (IPPB) Aadhaar-seeded account"
        ],
        "alternativesTe": [
          "ఇండియా పోస్ట్ పేమెంట్స్ బ్యాంక్ (IPPB) ఆధార్-సీడెడ్ ఖాతా"
        ],
        "tipEn": "Must be the student’s OWN active savings account (not joint/dormant) with NPCI DBT enabled.",
        "tipTe": "ఇది విద్యార్థి సొంత యాక్టివ్ సేవింగ్స్ ఖాతా అయి ఉండాలి మరియు NPCI DBT ఎనేబుల్ అయి ఉండాలి."
      },
      {
        "id": "ep-ssc-details",
        "nameEn": "10th Class (SSC) Hall Ticket Number, Pass Year & Memo",
        "nameTe": "10వ తరగతి (SSC) హాల్ టికెట్ నంబర్, పాస్ సంవత్సరం & మెమో",
        "required": true,
        "originalsNeeded": false,
        "attestationEn": "Photocopy of SSC Marks Memo (portal auto-fetches Telangana SSC board data)",
        "attestationTe": "SSC మార్కుల మెమో జిరాక్స్ (తెలంగాణ SSC వివరాలు పోర్టల్ ఆటోమేటిక్‌గా తీసుకుంటుంది)",
        "alternativesEn": [
          "CBSE / ICSE / Other State 10th Certificate scan upload"
        ],
        "alternativesTe": [
          "CBSE / ICSE / ఇతర రాష్ట్ర 10వ తరగతి సర్టిఫికేట్ స్కాన్"
        ],
        "tipEn": "Keep exact SSC Pass Type (Regular / Supplementary) handy while filling the form.",
        "tipTe": "ఫారమ్ నింపేటప్పుడు SSC పాస్ రకం (రెగ్యులర్ / సప్లిమెంటరీ) సరిగ్గా ఎంచుకోండి."
      },
      {
        "id": "ep-meeseva-income",
        "nameEn": "Valid MeeSeva Income Certificate (IC Number)",
        "nameTe": "చెల్లుబాటు అయ్యే మీసేవ ఆదాయ పత్రం (IC నంబర్)",
        "required": true,
        "originalsNeeded": true,
        "attestationEn": "MeeSeva Income Certificate issued for the current financial year (after April 1)",
        "attestationTe": "ప్రస్తుత ఆర్థిక సంవత్సరంలో (ఏప్రిల్ 1 తర్వాత) జారీ అయిన మీసేవ ఆదాయ పత్రం",
        "alternativesEn": [
          "Food Security Card + Income Affidavit only if explicitly allowed in current year GO"
        ],
        "alternativesTe": [
          "ఆ సంవత్సరం ప్రభుత్వ GO లో అనుమతిస్తే మాత్రమే ఆదాయ అఫిడవిట్"
        ],
        "tipEn": "Enter the MeeSeva IC number without spaces—ePASS verifies it directly with MeeSeva servers.",
        "tipTe": "మీసేవ IC నంబర్‌ను ఖాళీలు లేకుండా నమోదు చేయండి; ePASS నేరుగా మీసేవ సర్వర్‌తో తనిఖీ చేస్తుంది.",
        "when": {
          "appType": [
            "fresh"
          ]
        }
      },
      {
        "id": "ep-meeseva-caste",
        "nameEn": "MeeSeva Caste / Community Certificate (CND Number)",
        "nameTe": "మీసేవ కుల / కమ్యూనిటీ సర్టిఫికేట్ (CND నంబర్)",
        "required": true,
        "originalsNeeded": true,
        "attestationEn": "Digital MeeSeva Caste Certificate photocopy + CND number",
        "attestationTe": "డిజిటల్ మీసేవ కుల పత్రం జిరాక్స్ + CND నంబర్",
        "alternativesEn": [
          "EBC students do not need a Caste Certificate (Income Certificate suffices)"
        ],
        "alternativesTe": [
          "EBC విద్యార్థులకు కుల పత్రం అవసరం లేదు (ఆదాయ పత్రం సరిపోతుంది)"
        ],
        "tipEn": "Verify the CND number fetches your exact sub-caste before locking submission.",
        "tipTe": "సబ్మిట్ లాక్ చేసే ముందే CND నంబర్ ద్వారా మీ ఉప-కులం సరిగ్గా వచ్చిందో చూసుకోండి.",
        "when": {
          "appType": [
            "fresh"
          ]
        }
      },
      {
        "id": "ep-bonafide-7yr",
        "nameEn": "Previous 7 Consecutive Years Study / Bonafide Certificates",
        "nameTe": "గత 7 సంవత్సరాల వరుస స్టడీ / బోనఫైడ్ సర్టిఫికేట్లు",
        "required": true,
        "originalsNeeded": true,
        "attestationEn": "Merged single PDF scan of 7-year Study Certificates + current college Bonafide",
        "attestationTe": "7 ఏళ్ల స్టడీ సర్టిఫికేట్ల సింగిల్ PDF స్కాన్ + ప్రస్తుత కాలేజీ బోనఫైడ్",
        "alternativesEn": [
          "Telangana Residence Certificate from MRO (for private study / gap years)"
        ],
        "alternativesTe": [
          "ప్రైవేట్ చదువు / గ్యాప్ ఇయర్స్ ఉంటే MRO నివాస ధృవీకరణ పత్రం"
        ],
        "tipEn": "Scan all 7 study certificates in chronological order into one legible PDF under 100–200 KB.",
        "tipTe": "7 ఏళ్ల స్టడీ సర్టిఫికేట్లను వరుస క్రమంలో ఒకే స్పష్టమైన PDF గా స్కాన్ చేయండి.",
        "when": {
          "appType": [
            "fresh"
          ]
        }
      },
      {
        "id": "ep-cet-allotment",
        "nameEn": "CET Hall Ticket & Convener Allotment Order",
        "nameTe": "CET హాల్ టికెట్ & కన్వీనర్ అలాట్‌మెంట్ ఆర్డర్",
        "required": true,
        "originalsNeeded": false,
        "attestationEn": "Scanned copy of official CET Seat Allotment Order + Joining Report",
        "attestationTe": "అధికారిక CET సీట్ అలాట్‌మెంట్ ఆర్డర్ & జాయినింగ్ రిపోర్ట్ స్కాన్",
        "alternativesEn": [
          "DOST Seat Allotment Letter for Degree students"
        ],
        "alternativesTe": [
          "డిగ్రీ విద్యార్థులకు DOST సీట్ అలాట్‌మెంట్ లెటర్"
        ],
        "tipEn": "Management quota students are NOT eligible for Telangana ePASS fee reimbursement.",
        "tipTe": "మేనేజ్‌మెంట్ కోటా విద్యార్థులు తెలంగాణ ePASS ఫీజు రీయింబర్స్‌మెంట్‌కు అర్హులు కారు.",
        "when": {
          "appType": [
            "fresh"
          ],
          "admissionMode": [
            "cet"
          ]
        }
      },
      {
        "id": "ep-renewal-prev",
        "nameEn": "Previous Year ePASS ID, Promoted Marks Memo & 75% Attendance Proof",
        "nameTe": "గత ఏడాది ePASS ఐడి, పాస్/ప్రమోట్ మార్కుల మెమో & 75% హాజరు రుజువు",
        "required": true,
        "originalsNeeded": false,
        "attestationEn": "Scanned copy of previous year marks memo + current year college bonafide/attendance verification",
        "attestationTe": "గత సంవత్సరం మార్కుల మెమో స్కాన్ + ప్రస్తుత సంవత్సరం కాలేజీ బోనఫైడ్ / హాజరు ధృవీకరణ",
        "alternativesEn": [
          "University portal digital marks memo attested by College Principal"
        ],
        "alternativesTe": [
          "ప్రిన్సిపాల్ సంతకం చేసిన యూనివర్సిటీ డిజిటల్ మార్కుల మెమో"
        ],
        "tipEn": "Ensure your college records at least 75% biometric attendance before forwarding renewal.",
        "tipTe": "రెన్యూవల్ ఆమోదం కోసం మీ కాలేజీ బయోమెట్రిక్ హాజరు కనీసం 75% ఉండేలా చూసుకోండి.",
        "when": {
          "appType": [
            "renewal"
          ]
        }
      },
      {
        "id": "ep-ekyc-meeseva",
        "nameEn": "Biometric Aadhaar e-KYC Authentication (MeeSeva / College)",
        "nameTe": "బయోమెట్రిక్ ఆధార్ e-KYC ధృవీకరణ (మీసేవ / కాలేజీ)",
        "required": true,
        "originalsNeeded": true,
        "attestationEn": "Complete student biometric authentication as notified for your category",
        "attestationTe": "మీ కేటగిరీ నిబంధనల ప్రకారం విద్యార్థి బయోమెట్రిక్ e-KYC పూర్తి చేయండి",
        "alternativesEn": [
          "College Principal biometric verification desk where enabled"
        ],
        "alternativesTe": [
          "కాలేజీ ప్రిన్సిపాల్ బయోమెట్రిక్ డెస్క్ వద్ద ధృవీకరణ"
        ],
        "tipEn": "Save the e-KYC acknowledgement slip and attach it with your college hard-copy bundle.",
        "tipTe": "e-KYC రసీదును జాగ్రత్తగా ఉంచి, కాలేజీలో ఇచ్చే హార్డ్ కాపీ ఫైల్‌కు జతచేయండి.",
        "when": {
          "category": [
            "scst"
          ]
        }
      }
    ],
    "stepsJson": [
      {
        "order": 1,
        "titleEn": "Verify NPCI Bank Seeding & MeeSeva Certificate Numbers",
        "titleTe": "బ్యాంక్ NPCI సీడింగ్ & మీసేవ నంబర్లు ముందుగా సరిచూసుకోండి",
        "detailEn": "Check UIDAI Bank Seeding Status online and confirm your MeeSeva Income (IC) and Caste (CND) numbers are active.",
        "detailTe": "UIDAI పోర్టల్‌లో బ్యాంక్ సీడింగ్ స్టేటస్ చూసి, మీసేవ ఆదాయ (IC) & కుల (CND) నంబర్లు యాక్టివ్‌గా ఉన్నాయో నిర్ధారించుకోండి."
      },
      {
        "order": 2,
        "titleEn": "Register on telanganaepass.cgg.gov.in",
        "titleTe": "telanganaepass.cgg.gov.in లో ఆన్‌లైన్ రిజిస్ట్రేషన్ చేయండి",
        "detailEn": "Open Post-Matric Scholarship Services → choose Fresh Registration or Renewal Registration and enter SSC Hall Ticket & Aadhaar details.",
        "detailTe": "పోస్ట్-మెట్రిక్ స్కాలర్‌షిప్ సేవలు → ఫ్రెష్ లేదా రెన్యూవల్ ఎంచుకుని SSC హాల్ టికెట్ & ఆధార్ వివరాలు నమోదు చేయండి."
      },
      {
        "order": 3,
        "titleEn": "Upload Scanned PDFs & Verify College / Course Code",
        "titleTe": "స్కాన్ చేసిన పత్రాలు అప్‌లోడ్ చేసి కాలేజీ / కోర్సు కోడ్ సరిచూడండి",
        "detailEn": "Upload clear scans of passbook, certificates, photo, and allotment order. Preview every detail before final submit.",
        "detailTe": "పాస్‌బుక్, సర్టిఫికేట్లు, ఫోటో మరియు అలాట్‌మెంట్ ఆర్డర్ స్కాన్ అప్‌లోడ్ చేసి, ఫైనల్ సబ్మిట్ ముందు అన్నీ సరిచూసుకోండి."
      },
      {
        "order": 4,
        "titleEn": "Submit Printed Hard Copy Bundle to Your College Nodal Officer",
        "titleTe": "ప్రింట్ చేసిన హార్డ్ కాపీలను కాలేజీ స్కాలర్‌షిప్ సెక్షన్‌లో ఇవ్వండి",
        "detailEn": "Print the submitted ePASS Acknowledgement Form, attach photocopies of all uploaded proofs, and hand it to your College Scholarship Desk before the deadline.",
        "detailTe": "సబ్మిట్ చేసిన ePASS ఫారమ్ ప్రింట్ తీసి, అన్ని పత్రాల జిరాక్స్ జతచేసి గడువులోగా మీ కాలేజీ స్కాలర్‌షిప్ అధికారికి సమర్పించండి."
      },
      {
        "order": 5,
        "titleEn": "Complete Biometric Verification & Track Application Status",
        "titleTe": "బయోమెట్రిక్ పూర్తి చేసి అప్లికేషన్ స్టేటస్ ట్రాక్ చేయండి",
        "detailEn": "Complete required biometric e-KYC and track College Forwarding → District Verification → Sanction on the ePASS portal.",
        "detailTe": "అవసరమైన బయోమెట్రిక్ e-KYC పూర్తి చేసి, కాలేజీ ఫార్వార్డ్ → జిల్లా పరిశీలన → మంజూరు స్టేటస్ పోర్టల్‌లో ట్రాక్ చేయండి."
      }
    ],
    "rejectionTrapsJson": [
      {
        "id": "ep-trap-npci",
        "titleEn": "Bank Account Not Seeded with NPCI / Aadhaar DBT",
        "titleTe": "బ్యాంక్ ఖాతాకు NPCI / ఆధార్ DBT సీడింగ్ లేకపోవడం",
        "whyEn": "Even if your scholarship is sanctioned, DBT funds bounce back if Aadhaar is only \"linked\" for KYC and not \"NPCI mapped\".",
        "whyTe": "స్కాలర్‌షిప్ మంజూరైనా, బ్యాంక్ ఖాతా NPCI DBT కి మ్యాప్ కాకపోతే డబ్బులు జమ కాకుండా వెనక్కి వెళ్లిపోతాయి.",
        "fixEn": "Visit your bank branch with Aadhaar and submit an \"NPCI Aadhaar Seeding Mandate Form\" (takes 2–3 days).",
        "fixTe": "మీ బ్యాంక్ బ్రాంచ్‌కు వెళ్లి \"NPCI ఆధార్ సీడింగ్ ఫారమ్\" ఇచ్చి యాక్టివేట్ చేయించుకోండి.",
        "severity": "high"
      },
      {
        "id": "ep-trap-hardcopy",
        "titleEn": "Submitting Online Only & Forgetting College Hard Copy",
        "titleTe": "ఆన్‌లైన్‌లో సబ్మిట్ చేసి కాలేజీలో హార్డ్ కాపీ ఇవ్వడం మర్చిపోవడం",
        "whyEn": "Your application remains stuck at \"Pending at College\" and auto-rejects if the Principal does not verify your physical file.",
        "whyTe": "కాలేజీలో హార్డ్ కాపీ ఫైల్ ఇవ్వకపోతే ప్రిన్సిపాల్ ఫార్వార్డ్ చేయరు, దాంతో దరఖాస్తు ఆటోమేటిక్‌గా రద్దవుతుంది.",
        "fixEn": "Submit the signed printout + photocopies to your college scholarship office within 3 days of online registration and get a stamped receipt.",
        "fixTe": "ఆన్‌లైన్ దరఖాస్తు చేసిన 3 రోజుల్లోగా ప్రింట్ కాపీ & జిరాక్స్ కాలేజీ ఆఫీస్‌లో ఇచ్చి రసీదు తీసుకోండి.",
        "severity": "high"
      },
      {
        "id": "ep-trap-attendance",
        "titleEn": "Biometric Attendance Below 75%",
        "titleTe": "బయోమెట్రిక్ హాజరు 75% కంటే తక్కువగా ఉండటం",
        "whyEn": "Telangana ePASS strictly enforces minimum 75% college attendance for scholarship renewal and disbursement.",
        "whyTe": "తెలంగాణ ePASS రెన్యూవల్ మరియు నిధుల విడుదలకు కనీసం 75% కాలేజీ హాజరు తప్పనిసరి.",
        "fixEn": "Track your college biometric attendance monthly and submit medical condonation certificates promptly if ever hospitalized.",
        "fixTe": "ప్రతి నెలా మీ బయోమెట్రిక్ హాజరు చూసుకుంటూ, అనారోగ్యం వస్తే వెంటనే మెడికల్ సర్టిఫికేట్ సమర్పించండి.",
        "severity": "high",
        "when": {
          "appType": [
            "renewal"
          ]
        }
      }
    ],
    "isActive": true
  },
  {
    "id": "offline-34",
    "slug": "nsp-central-scholarships",
    "category": "students",
    "titleEn": "National Scholarship Portal (NSP — Central Schemes)",
    "titleTe": "నేషనల్ స్కాలర్‌షిప్ పోర్టల్ (NSP — కేంద్ర పథకాలు)",
    "summaryEn": "Step-by-step checklist for Central Sector (CSSS), Minority, Disability (DEPwD), and Top Class scholarships on scholarships.gov.in with mandatory Aadhaar Face Auth One-Time Registration (OTR).",
    "summaryTe": "scholarships.gov.in లో తప్పనిసరి ఆధార్ ఫేస్ ఆథ్ (OTR) ద్వారా సెంట్రల్ సెక్టార్ (CSSS), మైనారిటీ, దివ్యాంగుల (DEPwD) & టాప్ క్లాస్ కేంద్ర స్కాలర్‌షిప్‌ల పూర్తి మార్గదర్శి.",
    "officialPortalUrl": "https://scholarships.gov.in",
    "estimatedTimeEn": "30–60 days (Institute + District Nodal Officer verification & DBT release)",
    "estimatedTimeTe": "30–60 రోజులు (విద్యా సంస్థ + జిల్లా నోడల్ అధికారి పరిశీలన & DBT విడుదల)",
    "searchAliases": [
      "nsp",
      "national scholarship portal",
      "otr",
      "csss",
      "central sector scholarship",
      "minority scholarship",
      "disability scholarship",
      "నేషనల్ స్కాలర్‌షిప్",
      "కేంద్ర స్కాలర్‌షిప్"
    ],
    "lastVerifiedAt": "2026-12-19T00:00:00.000Z",
    "decisionTreeJson": [
      {
        "id": "track",
        "questionEn": "Are you applying Fresh or Renewing on NSP?",
        "questionTe": "మీరు NSP లో కొత్తగా (ఫ్రెష్) దరఖాస్తు చేస్తున్నారా లేదా రెన్యూవల్ చేస్తున్నారా?",
        "options": [
          {
            "value": "fresh",
            "labelEn": "Fresh Application (Generate New OTR)",
            "labelTe": "కొత్త దరఖాస్తు (కొత్త OTR సృష్టించండి)",
            "hintEn": "First-time applicant using 14-digit OTR via Aadhaar FaceRD app",
            "hintTe": "మొదటిసారి ఆధార్ ఫేస్ ఆథ్ యాప్ ద్వారా 14-అంకెల OTR పొందాలి"
          },
          {
            "value": "renewal",
            "labelEn": "Renewal Application (Existing OTR / Prev Year NSP ID)",
            "labelTe": "రెన్యూవల్ దరఖాస్తు (పాత OTR / NSP ఐడి)",
            "hintEn": "Received NSP scholarship in the previous academic year",
            "hintTe": "గత విద్యా సంవత్సరంలో NSP స్కాలర్‌షిప్ పొందిన విద్యార్థులు"
          }
        ]
      },
      {
        "id": "schemeGroup",
        "questionEn": "Which Central scholarship category fits you?",
        "questionTe": "మీరు ఏ కేంద్ర స్కాలర్‌షిప్ విభాగానికి అర్హులు?",
        "options": [
          {
            "value": "centralSector",
            "labelEn": "Central Sector Scheme (CSSS — Top 20 Percentile Inter)",
            "labelTe": "సెంట్రల్ సెక్టార్ స్కీమ్ (CSSS — ఇంటర్ టాప్ 20 పర్సంటైల్)",
            "hintEn": "Family income ≤ ₹4.5 lakh/year for regular degree/professional courses",
            "hintTe": "కుటుంబ ఆదాయం ≤ ₹4.5 లక్షలు, రెగ్యులర్ డిగ్రీ/ప్రొఫెషనల్ కోర్సులు"
          },
          {
            "value": "minorityScSt",
            "labelEn": "Minority / Top Class SC-ST / Post-Matric Central",
            "labelTe": "మైనారిటీ / టాప్ క్లాస్ SC-ST / కేంద్ర పోస్ట్-మెట్రిక్",
            "hintEn": "Requires valid Community / Minority Self-Declaration & Income Certificate",
            "hintTe": "చెల్లుబాటు అయ్యే కుల/మైనారిటీ పత్రం & ఆదాయ ధృవీకరణ పత్రం అవసరం"
          },
          {
            "value": "disability",
            "labelEn": "Divyangjan (DEPwD) Pre/Post-Matric & Top Class",
            "labelTe": "దివ్యాంగుల (DEPwD) స్కాలర్‌షిప్ పథకాలు",
            "hintEn": "Requires 40%+ Benchmark Disability UDID / SADAREM Certificate",
            "hintTe": "40%+ దివ్యాంగత్వం ఉన్న UDID / సదరం సర్టిఫికేట్ తప్పనిసరి"
          }
        ]
      }
    ],
    "feesJson": [
      {
        "id": "nsp-free",
        "labelEn": "NSP OTR & Scholarship Application Fee",
        "labelTe": "NSP OTR & స్కాలర్‌షిప్ దరఖాస్తు ఫీజు",
        "amountInr": 0,
        "breakdownEn": "₹0 — 100% Free official Government of India portal (scholarships.gov.in)",
        "breakdownTe": "₹0 — భారత ప్రభుత్వ అధికారిక పోర్టల్‌లో పూర్తిగా ఉచితం",
        "noteEn": "Never pay agents or cyber-cafes 'approval fees'—Institute and District Nodal verification are completely free.",
        "noteTe": "ఆమోదం కోసం దళారులకు లేదా సైబర్ కేఫ్‌లకు అదనపు రుసుములు చెల్లించకండి."
      }
    ],
    "documentsJson": [
      {
        "id": "nsp-otr-aadhaar",
        "nameEn": "Aadhaar Card & 14-Digit OTR (via AadhaarFaceRD + NSP OTR App)",
        "nameTe": "ఆధార్ కార్డు & 14-అంకెల OTR (ఆధార్ ఫేస్ ఆథ్ యాప్ ద్వారా)",
        "required": true,
        "originalsNeeded": true,
        "attestationEn": "Complete live Aadhaar Face Authentication on NSP OTR mobile app to unlock your permanent 14-digit OTR number",
        "attestationTe": "NSP OTR మొబైల్ యాప్‌లో లైవ్ ఆధార్ ఫేస్ ఆథెంటికేషన్ పూర్తి చేసి 14-అంకెల OTR నంబర్ పొందండి",
        "alternativesEn": ["Parent Aadhaar Face Auth only for minors without Aadhaar (EID fallback)"],
        "alternativesTe": ["మైనర్లకు ఆధార్ లేని ప్రత్యేక సందర్భాల్లో తల్లిదండ్రుల ఆధార్ ఫేస్ ఆథ్"],
        "tipEn": "OTR is valid for your entire academic life—save the 14-digit OTR ID and password safely.",
        "tipTe": "OTR నంబర్ మీ పూర్తి విద్యా జీవితానికి చెల్లుబాటు అవుతుంది—దానిని భద్రంగా రాసి ఉంచుకోండి."
      },
      {
        "id": "nsp-bank-npci",
        "nameEn": "Student's Aadhaar-Seeded (NPCI DBT) Bank Account",
        "nameTe": "విద్యార్థి ఆధార్-సీడెడ్ (NPCI DBT) బ్యాంక్ ఖాతా",
        "required": true,
        "originalsNeeded": false,
        "attestationEn": "NSP credits funds strictly via Aadhaar Payment Bridge (APB)—no manual account entry overrides NPCI",
        "attestationTe": "NSP నిధులు నేరుగా ఆధార్ పేమెంట్ బ్రిడ్జ్ (NPCI APB) ద్వారా మాత్రమే జమ అవుతాయి",
        "alternativesEn": ["India Post Payments Bank (IPPB) Aadhaar-seeded account"],
        "alternativesTe": ["ఇండియా పోస్ట్ పేమెంట్స్ బ్యాంక్ (IPPB) ఆధార్-సీడెడ్ ఖాతా"],
        "tipEn": "Verify active bank seeding on myaadhaar.uidai.gov.in before the closing date.",
        "tipTe": "చివరి తేదీ ముందే myaadhaar.uidai.gov.in లో బ్యాంక్ సీడింగ్ స్టేటస్ నిర్ధారించుకోండి."
      },
      {
        "id": "nsp-income-cert",
        "nameEn": "Competent Authority Annual Family Income Certificate",
        "nameTe": "తహసీల్దార్ / మీసేవ వార్షిక కుటుంబ ఆదాయ ధృవీకరణ పత్రం",
        "required": true,
        "originalsNeeded": true,
        "attestationEn": "Valid MeeSeva/Revenue Income Certificate for the current financial year (scanned PDF < 200 KB)",
        "attestationTe": "ప్రస్తుత ఆర్థిక సంవత్సరం మీసేవ ఆదాయ పత్రం (200 KB లోపు PDF స్కాన్)",
        "alternativesEn": ["ITR / Form 16 only if explicitly listed by specific central ministry scheme"],
        "alternativesTe": ["సంబంధిత కేంద్ర మంత్రిత్వ శాఖ అనుమతిస్తే మాత్రమే ITR / ఫారమ్ 16"],
        "tipEn": "Check the exact income ceiling (₹4.5L for CSSS; ₹2.5L–₹8L depending on ministry scheme).",
        "tipTe": "మీ పథకం ఆదాయ పరిమితిని (CSSS కి ₹4.5 లక్షలు) దరఖాస్తుకు ముందే సరిచూసుకోండి."
      },
      {
        "id": "nsp-bonafide-marks",
        "nameEn": "NSP Portal Bonafide Form & Previous Qualifying Marks Memo",
        "nameTe": "NSP బోనఫైడ్ ఫారమ్ & గత పరీక్ష మార్కుల మెమో",
        "required": true,
        "originalsNeeded": true,
        "attestationEn": "Download NSP Bonafide Student format, get Principal seal/signature with AISHE/UDISE code, and upload with marks memo",
        "attestationTe": "NSP ఫార్మాట్ బోనఫైడ్‌పై AISHE/UDISE కోడ్ & ప్రిన్సిపాల్ స్టాంప్ తీసుకుని, మార్కుల మెమోతో అప్‌లోడ్ చేయండి",
        "alternativesEn": ["DigiLocker-verified CBSE/TSBIE marksheet"],
        "alternativesTe": ["డిజిలాకర్ ధృవీకరించిన మార్కుల మెమో"],
        "tipEn": "Confirm your college AISHE code is active on NSP before applying.",
        "tipTe": "దరఖాస్తుకు ముందే మీ కాలేజీ AISHE కోడ్ NSP లో యాక్టివ్‌గా ఉందో కనుక్కోండి."
      },
      {
        "id": "nsp-caste-minority",
        "nameEn": "Caste / Minority Community Self-Declaration Certificate",
        "nameTe": "కుల / మైనారిటీ కమ్యూనిటీ ధృవీకరణ పత్రం",
        "required": true,
        "originalsNeeded": true,
        "attestationEn": "MeeSeva Caste Certificate (for SC/ST/OBC) or signed Minority Self-Declaration",
        "attestationTe": "మీసేవ కుల పత్రం (SC/ST/OBC) లేదా సంతకం చేసిన మైనారిటీ స్వీయ-ధృవీకరణ",
        "alternativesEn": ["Transfer Certificate showing community only if accepted at pre-matric level"],
        "alternativesTe": ["ప్రీ-మెట్రిక్ స్థాయిలో అనుమతిస్తే కులం ఉన్న TC"],
        "tipEn": "Keep the scan crisp and under 200 KB using CivicEase Prep Studio.",
        "tipTe": "CivicEase ప్రెప్ స్టూడియో ద్వారా 200 KB లోపు స్పష్టమైన PDF గా మార్చి అప్‌లోడ్ చేయండి.",
        "when": {
          "schemeGroup": ["minorityScSt"]
        }
      },
      {
        "id": "nsp-udid-cert",
        "nameEn": "UDID Card / 40%+ Benchmark Disability Certificate",
        "nameTe": "UDID కార్డు / 40%+ దివ్యాంగత్వ ధృవీకరణ పత్రం",
        "required": true,
        "originalsNeeded": true,
        "attestationEn": "18-digit UDID number & scanned certificate verified by Medical Board",
        "attestationTe": "మెడికల్ బోర్డ్ జారీ చేసిన 18-అంకెల UDID నంబర్ & స్కాన్ కాపీ",
        "alternativesEn": ["Valid SADAREM certificate while UDID card is under dispatch"],
        "alternativesTe": ["UDID కార్డు వచ్చే వరకు చెల్లుబాటు అయ్యే సదరం పత్రం"],
        "tipEn": "Enter your exact 18-digit UDID number so NSP auto-validates with Swavlamban portal.",
        "tipTe": "18-అంకెల UDID నంబర్‌ను సరిగ్గా నమోదు చేస్తే NSP నేరుగా ధృవీకరిస్తుంది.",
        "when": {
          "schemeGroup": ["disability"]
        }
      }
    ],
    "stepsJson": [
      {
        "order": 1,
        "titleEn": "Generate 14-Digit OTR via NSP OTR & AadhaarFaceRD Apps",
        "titleTe": "NSP OTR & AadhaarFaceRD యాప్‌లతో 14-అంకెల OTR పొందండి",
        "detailEn": "Install both official NIC/UIDAI apps, complete OTP + live Face Authentication, and note your permanent 14-digit OTR ID.",
        "detailTe": "రెండు అధికారిక యాప్‌లు ఇన్‌స్టాల్ చేసి, OTP & ఫేస్ ఆథెంటికేషన్ పూర్తి చేసి మీ 14-అంకెల OTR ఐడిని భద్రపరుచుకోండి."
      },
      {
        "order": 2,
        "titleEn": "Log In on scholarships.gov.in & Select Eligible Central Scheme",
        "titleTe": "scholarships.gov.in లో లాగిన్ అయి అర్హత గల పథకాన్ని ఎంచుకోండి",
        "detailEn": "Sign in with your OTR, fill academic/income/AISHE details, and upload required documents under 200 KB each.",
        "detailTe": "OTR తో లాగిన్ అయి విద్యా, ఆదాయ & AISHE వివరాలు నింపి 200 KB లోపు పత్రాలు అప్‌లోడ్ చేయండి."
      },
      {
        "order": 3,
        "titleEn": "Submit Signed Hard Copy to Your Institute Nodal Officer (INO)",
        "titleTe": "ప్రింట్ కాపీని మీ కాలేజీ నోడల్ అధికారికి (INO) సమర్పించండి",
        "detailEn": "Hand over your printed application and photocopies to your college INO well before the Institute Verification deadline.",
        "detailTe": "ఇన్‌స్టిట్యూట్ వెరిఫికేషన్ గడువుకు ముందే ప్రింట్ కాపీ & జిరాక్స్‌లను మీ కాలేజీ INO కు ఇవ్వండి."
      },
      {
        "order": 4,
        "titleEn": "Track District Nodal Verification & PFMS DBT Credit",
        "titleTe": "జిల్లా నోడల్ పరిశీలన & PFMS DBT జమను ట్రాక్ చేయండి",
        "detailEn": "Check NSP dashboard for INO → DNO/SNO verification → Sent to PFMS for Aadhaar-seeded bank disbursement.",
        "detailTe": "NSP పోర్టల్‌లో INO → DNO పరిశీలన → PFMS ద్వారా ఆధార్-సీడెడ్ బ్యాంక్ ఖాతాలో జమ స్టేటస్ చూడండి."
      }
    ],
    "rejectionTrapsJson": [
      {
        "id": "nsp-trap-no-otr",
        "titleEn": "Waiting Until Closing Day to Complete Aadhaar Face Auth OTR",
        "titleTe": "చివరి రోజు వరకు ఆధార్ ఫేస్ ఆథ్ OTR చేయకుండా ఆలస్యం చేయడం",
        "whyEn": "Without Face Auth OTR, your NSP application remains a draft and cannot be verified by your college.",
        "whyTe": "ఫేస్ ఆథ్ OTR పూర్తి కాకపోతే దరఖాస్తు డ్రాఫ్ట్‌గానే ఉండి కాలేజీ పరిశీలనకు వెళ్లదు.",
        "fixEn": "Generate your OTR at least 2 weeks before the scheme deadline and verify name spelling matches Aadhaar.",
        "fixTe": "గడువుకు కనీసం 2 వారాల ముందే OTR పూర్తి చేసి, పేరు ఆధార్‌తో సరిపోలుతుందో చూసుకోండి.",
        "severity": "high"
      },
      {
        "id": "nsp-trap-dual-benefit",
        "titleEn": "Claiming Both Telangana ePASS & NSP Central Scholarship Simultaneously",
        "titleTe": "తెలంగాణ ePASS & కేంద్ర NSP స్కాలర్‌షిప్ రెండూ ఒకేసారి క్లెయిమ్ చేయడం",
        "whyEn": "Most Central and State post-matric scholarships prohibit dual benefits for the same academic year and flag Aadhaar de-duplication.",
        "whyTe": "ఒకే సంవత్సరానికి రెండు ప్రభుత్వ స్కాలర్‌షిప్‌లు తీసుకుంటే ఆధార్ డూప్లికేట్ చెక్‌లో రెండూ తిరస్కరణకు గురవుతాయి.",
        "fixEn": "Compare total benefit (ePASS RTF vs. NSP amount) and apply to only ONE scholarship per year unless explicitly permitted.",
        "fixTe": "ఏ పథకంలో ఎక్కువ ప్రయోజనం ఉందో పోల్చుకుని, ఏడాదికి ఒక్క స్కాలర్‌షిప్‌కు మాత్రమే దరఖాస్తు చేయండి.",
        "severity": "high"
      }
    ],
    "isActive": true
  },
  {
    "id": "offline-35",
    "slug": "telangana-bonafide-gap-certificate",
    "category": "students",
    "titleEn": "Study / Bonafide & Gap Certificate (Telangana)",
    "titleTe": "స్టడీ / బోనఫైడ్ & గ్యాప్ సర్టిఫికేట్ (తెలంగాణ)",
    "summaryEn": "Complete guide for 7-year consecutive Study / Bonafide certificates required for TG EAPCET, DOST, ePASS, and TGPSC Local Status, plus ₹20–₹50 notarized Gap Certificate Affidavit and MeeSeva Residence fallback.",
    "summaryTe": "TG EAPCET, DOST, ePASS & TGPSC లోకల్ స్టేటస్ కోసం 7 ఏళ్ల వరుస స్టడీ/బోనఫైడ్ పత్రాలు, ₹20–₹50 నోటరీ గ్యాప్ అఫిడవిట్ & మీసేవ నివాస పత్ర ప్రత్యామ్నాయ గైడ్.",
    "officialPortalUrl": "https://ts.meeseva.telangana.gov.in",
    "estimatedTimeEn": "School/College Bonafide: 1–3 days • Gap Affidavit: Same day • MeeSeva Residence: 7 days",
    "estimatedTimeTe": "స్కూల్/కాలేజీ బోనఫైడ్: 1–3 రోజులు • గ్యాప్ అఫిడవిట్: అదే రోజు • మీసేవ నివాస పత్రం: 7 రోజులు",
    "searchAliases": [
      "bonafide",
      "study certificate",
      "7 years study certificate",
      "gap certificate",
      "gap affidavit",
      "local status",
      "tg eapcet",
      "tgpsc",
      "బోనఫైడ్",
      "స్టడీ సర్టిఫికేట్",
      "గ్యాప్ సర్టిఫికేట్"
    ],
    "lastVerifiedAt": "2026-12-19T00:00:00.000Z",
    "decisionTreeJson": [
      {
        "id": "certNeed",
        "questionEn": "Which student record do you need right now?",
        "questionTe": "మీకు ప్రస్తుతం ఏ విద్యార్థి ధృవీకరణ పత్రం కావాలి?",
        "options": [
          {
            "value": "bonafide7yr",
            "labelEn": "7-Year Study / Bonafide Certificates (Class 4–10 / Inter)",
            "labelTe": "7 ఏళ్ల స్టడీ / బోనఫైడ్ పత్రాలు (4–10 తరగతులు / ఇంటర్)",
            "hintEn": "Issued free by each school/college attended for Telangana Local Status",
            "hintTe": "తెలంగాణ లోకల్ స్టేటస్ కోసం మీరు చదివిన పాఠశాల/కాలేజీ ఉచితంగా ఇస్తుంది"
          },
          {
            "value": "gapAffidavit",
            "labelEn": "Gap Certificate Affidavit (Drop Year / Break in Study)",
            "labelTe": "గ్యాప్ సర్టిఫికేట్ అఫిడవిట్ (చదువులో విరామం ఉంటే)",
            "hintEn": "Notarized ₹20–₹50 Non-Judicial Stamp Paper affidavit explaining gap years",
            "hintTe": "చదువులో గ్యాప్ ఉన్న సంవత్సరాలకు ₹20–₹50 స్టాంప్ పేపర్ నోటరీ అఫిడవిట్"
          },
          {
            "value": "residenceAlt",
            "labelEn": "Missing School Records / Private Study → MeeSeva Residence",
            "labelTe": "స్కూల్ రికార్డులు లేవు / ప్రైవేట్ చదువు → మీసేవ నివాస పత్రం",
            "hintEn": "Apply for MRO Residence Certificate via MeeSeva (₹45) to prove 7-year stay",
            "hintTe": "7 ఏళ్ల నివాస రుజువు కోసం ₹45 తో మీసేవ నివాస ధృవీకరణ పత్రం"
          }
        ]
      }
    ],
    "feesJson": [
      {
        "id": "bonafide-free",
        "labelEn": "School / College Study & Bonafide Certificate",
        "labelTe": "స్కూల్ / కాలేజీ స్టడీ & బోనఫైడ్ పత్రం",
        "amountInr": 0,
        "breakdownEn": "₹0 — Issued free by government/recognized schools & colleges on official letterhead",
        "breakdownTe": "₹0 — ప్రభుత్వ/గుర్తింపు పొందిన స్కూల్ & కాలేజీలలో ఉచితంగా జారీ చేస్తారు",
        "noteEn": "Ensure the Headmaster/Principal stamp, Admission No., and UDISE/College code are printed clearly.",
        "noteTe": "హెడ్‌మాస్టర్/ప్రిన్సిపాల్ స్టాంప్, అడ్మిషన్ నంబర్ మరియు UDISE/కాలేజీ కోడ్ తప్పనిసరిగా ఉండాలి.",
        "when": {
          "certNeed": ["bonafide7yr"]
        }
      },
      {
        "id": "gap-stamp-fee",
        "labelEn": "Non-Judicial Stamp Paper + Notary (Gap Affidavit)",
        "labelTe": "నాన్-జుడీషియల్ స్టాంప్ పేపర్ + నోటరీ (గ్యాప్ అఫిడవిట్)",
        "amountInr": 50,
        "breakdownEn": "₹20–₹50 Non-Judicial Stamp Paper + nominal Notary attestation fee (~₹50–₹100)",
        "breakdownTe": "₹20–₹50 స్టాంప్ పేపర్ + నామమాత్రపు నోటరీ ఫీజు (~₹50–₹100)",
        "noteEn": "Do not pay ₹500+ to brokers—any licensed Notary near MeeSeva/Court notarizes a 1-page Gap Affidavit in 10 minutes.",
        "noteTe": "దళారులకు ₹500+ ఇవ్వకండి—కోర్టు లేదా మీసేవ దగ్గర నోటరీ వద్ద 10 నిమిషాల్లో పూర్తి అవుతుంది.",
        "when": {
          "certNeed": ["gapAffidavit"]
        }
      },
      {
        "id": "meeseva-res-alt",
        "labelEn": "MeeSeva Residence Certificate (7-Year Fallback)",
        "labelTe": "మీసేవ నివాస ధృవీకరణ పత్రం (7 ఏళ్ల ప్రత్యామ్నాయం)",
        "amountInr": 45,
        "breakdownEn": "₹45 MeeSeva statutory charge for MRO/Tahsildar Residence Certificate",
        "breakdownTe": "MRO/తహసీల్దార్ నివాస పత్రానికి ₹45 అధికారిక మీసేవ ఫీజు",
        "noteEn": "Use this when you studied privately (Open School / TOSS) or a closed school cannot issue Study Certificates.",
        "noteTe": "ఓపెన్ స్కూల్ (TOSS) లేదా మూసివేసిన పాఠశాలల కారణంగా స్టడీ పత్రాలు లేనప్పుడు ఇది ఉపయోగపడుతుంది.",
        "when": {
          "certNeed": ["residenceAlt"]
        }
      }
    ],
    "documentsJson": [
      {
        "id": "bg-ssc-tc",
        "nameEn": "SSC Marks Memo & Transfer Certificate (TC) / Admission No.",
        "nameTe": "SSC మార్కుల మెమో & ట్రాన్స్‌ఫర్ సర్టిఫికేట్ (TC) / అడ్మిషన్ నంబర్",
        "required": true,
        "originalsNeeded": true,
        "attestationEn": "Shows exact academic years studied, date of birth, and school admission register reference",
        "attestationTe": "చదివిన సంవత్సరాలు, పుట్టిన తేదీ మరియు అడ్మిషన్ రిజిస్టర్ నంబర్ నిర్ధారణ కోసం",
        "alternativesEn": ["Previous school ID card or progress report card"],
        "alternativesTe": ["పాత స్కూల్ ఐడి కార్డు లేదా ప్రోగ్రెస్ రిపోర్ట్"],
        "tipEn": "Check that every year from Class 1 to 10 (or the last 7 consecutive years before qualifying exam) is covered without missing months.",
        "tipTe": "అర్హత పరీక్షకు ముందు 7 వరుస విద్యా సంవత్సరాలలో ఒక్క ఏడాది కూడా మిస్ కాకుండా సరిచూసుకోండి."
      },
      {
        "id": "bg-aadhaar",
        "nameEn": "Student Aadhaar Card & Passport-Size Photo",
        "nameTe": "విద్యార్థి ఆధార్ కార్డు & పాస్‌పోర్ట్ సైజ్ ఫోటో",
        "required": true,
        "originalsNeeded": false,
        "attestationEn": "Photocopy of Aadhaar matching name & father's name on SSC Memo",
        "attestationTe": "SSC మెమో ప్రకారం పేరు & తండ్రి పేరు సరిపోలే ఆధార్ జిరాక్స్",
        "alternativesEn": ["College/School Student ID Card"],
        "alternativesTe": ["కాలేజీ / స్కూల్ స్టూడెంట్ ఐడి కార్డు"],
        "tipEn": "Keep 2 passport photos ready if applying for a Gap Affidavit or MeeSeva Residence.",
        "tipTe": "గ్యాప్ అఫిడవిట్ లేదా మీసేవ నివాస పత్రానికి 2 పాస్‌పోర్ట్ ఫోటోలు సిద్ధంగా ఉంచుకోండి."
      },
      {
        "id": "bg-gap-draft",
        "nameEn": "Notarized Gap Affidavit on ₹20–₹50 Non-Judicial Stamp Paper",
        "nameTe": "₹20–₹50 స్టాంప్ పేపర్‌పై నోటరీ గ్యాప్ అఫిడవిట్",
        "required": true,
        "originalsNeeded": true,
        "attestationEn": "Declares exact gap dates, reason (e.g., NEET/JEE/EAPCET coaching or health), and that the student did not join another college or hold any criminal record",
        "attestationTe": "గ్యాప్ సంవత్సరాలు, కారణం (కోచింగ్/ఆరోగ్యం) మరియు ఆ కాలంలో మరే కాలేజీలో చేరలేదని పేర్కొంటూ నోటరీ సంతకం",
        "alternativesEn": ["Gazetted Officer / Tahsildar attested Gap Certificate if requested by university"],
        "alternativesTe": ["యూనివర్సిటీ అడిగితే గెజిటెడ్ అధికారి / తహసీల్దార్ సంతకం చేసిన గ్యాప్ పత్రం"],
        "tipEn": "Include your SSC Hall Ticket number and exact gap period (e.g., May 2025 to June 2026) clearly.",
        "tipTe": "అఫిడవిట్‌లో SSC హాల్ టికెట్ నంబర్ మరియు ఖచ్చితమైన గ్యాప్ తేదీలను తప్పనిసరిగా రాయించండి.",
        "when": {
          "certNeed": ["gapAffidavit"]
        }
      },
      {
        "id": "bg-res-proofs",
        "nameEn": "7-Year Local Residence Proof (Utility Bills / Ration Card / House Tax)",
        "nameTe": "7 ఏళ్ల స్థానిక నివాస రుజువులు (కరెంట్ బిల్లు / రేషన్ కార్డు / ఇంటి పన్ను)",
        "required": true,
        "originalsNeeded": true,
        "attestationEn": "Attach parent's Telangana electricity bills, Ration Card, or property/rental proofs for MRO inquiry",
        "attestationTe": "MRO విచారణ కోసం తల్లిదండ్రుల తెలంగాణ కరెంట్ బిల్లులు, రేషన్ కార్డు లేదా ఇంటి పన్ను రసీదులు",
        "alternativesEn": ["Parent's Telangana Government Service / Transfer Certificate"],
        "alternativesTe": ["తల్లిదండ్రుల తెలంగాణ ప్రభుత్వ ఉద్యోగ / బదిలీ ధృవీకరణ పత్రం"],
        "tipEn": "Apply for the MeeSeva Residence Certificate at least 15 days before EAPCET/TGPSC certificate verification.",
        "tipTe": "EAPCET/TGPSC సర్టిఫికేట్ వెరిఫికేషన్‌కు కనీసం 15 రోజుల ముందే మీసేవ నివాస పత్రానికి దరఖాస్తు చేయండి.",
        "when": {
          "certNeed": ["residenceAlt"]
        }
      }
    ],
    "stepsJson": [
      {
        "order": 1,
        "titleEn": "List Every School / College Attended for the Last 7 Consecutive Years",
        "titleTe": "గత 7 వరుస సంవత్సరాలు చదివిన అన్ని పాఠశాలలు/కాలేజీల జాబితా తయారు చేయండి",
        "detailEn": "For TG EAPCET / TGPSC Local Status (Presidential Order), confirm you have Study Certificates covering 4 consecutive years (or 7 years for non-continuous/overall proof).",
        "detailTe": "TG EAPCET / TGPSC లోకల్ స్టేటస్ కోసం చివరి 4 వరుస సంవత్సరాలు (మొత్తం 7 ఏళ్ల రికార్డు) ఏ గ్యాప్ లేకుండా ఉన్నాయో సరిచూసుకోండి."
      },
      {
        "order": 2,
        "titleEn": "Collect Stamped Bonafide from Each School / College Office",
        "titleTe": "ప్రతి పాఠశాల/కాలేజీ ఆఫీస్ నుండి స్టాంప్ చేసిన బోనఫైడ్ తీసుకోండి",
        "detailEn": "Submit a written request with your SSC Memo/TC photocopy. Verify the Headmaster/Principal seal, signature, UDISE code, and exact academic years.",
        "detailTe": "SSC మెమో/TC జిరాక్స్‌తో దరఖాస్తు ఇచ్చి, హెడ్‌మాస్టర్ స్టాంప్, సంతకం, UDISE కోడ్ & సంవత్సరాలు సరిగా ఉన్నాయో చూసుకోండి.",
        "when": {
          "certNeed": ["bonafide7yr"]
        }
      },
      {
        "order": 2,
        "titleEn": "Print Gap Declaration on ₹20–₹50 Stamp Paper & Notarize",
        "titleTe": "₹20–₹50 స్టాంప్ పేపర్‌పై గ్యాప్ డిక్లరేషన్ ప్రింట్ చేసి నోటరీ చేయించండి",
        "detailEn": "Buy a ₹20 or ₹50 Non-Judicial Stamp Paper in the student's name, sign before a licensed Notary Public with Aadhaar, and get the official Notary seal.",
        "detailTe": "విద్యార్థి పేరుతో ₹20 లేదా ₹50 స్టాంప్ పేపర్ తీసుకుని, ఆధార్‌తో నోటరీ పబ్లిక్ ముందు సంతకం చేసి స్టాంప్ వేయించండి.",
        "when": {
          "certNeed": ["gapAffidavit"]
        }
      },
      {
        "order": 2,
        "titleEn": "Apply for MRO Residence Certificate at MeeSeva (₹45)",
        "titleTe": "మీసేవలో ₹45 ఫీజుతో MRO నివాస పత్రానికి దరఖాస్తు చేయండి",
        "detailEn": "Submit residence proofs & self-declaration at MeeSeva so the Mandal Revenue Inspector verifies your 7-year stay in Telangana.",
        "detailTe": "మీసేవలో నివాస రుజువులు సమర్పించి, మండల RI విచారణ తర్వాత డిజిటల్ నివాస పత్రం పొందండి.",
        "when": {
          "certNeed": ["residenceAlt"]
        }
      },
      {
        "order": 3,
        "titleEn": "Merge All Certificates Chronologically into One PDF",
        "titleTe": "అన్ని పత్రాలను వరుస క్రమంలో ఒకే PDF గా బండిల్ చేయండి",
        "detailEn": "Use CivicEase Prep Studio to scan and merge Class 4–10/Inter Bonafides + Gap Affidavit into a single portal-ready PDF under 200 KB for ePASS/DOST uploads.",
        "detailTe": "ePASS/DOST అప్‌లోడ్ కోసం అన్ని బోనఫైడ్ & గ్యాప్ పత్రాలను CivicEase ప్రెప్ స్టూడియోలో ఒకే 200 KB PDF గా సిద్ధం చేసుకోండి."
      }
    ],
    "rejectionTrapsJson": [
      {
        "id": "bg-trap-missing-year",
        "titleEn": "Missing Even 1 Academic Year in the 7-Year Bonafide Chain",
        "titleTe": "7 ఏళ్ల బోనఫైడ్ వరుసలో ఒక్క సంవత్సరం మిస్ అవ్వడం",
        "whyEn": "TG EAPCET, DOST, and TGPSC certificate verification officers treat an unexplained missing year as Non-Local unless backed by a Residence Certificate.",
        "whyTe": "ఒక్క సంవత్సరం స్టడీ పత్రం లేకపోయినా నివాస పత్రం చూపకపోతే అభ్యర్థిని నాన్-లోకల్‌గా పరిగణించే ప్రమాదం ఉంది.",
        "fixEn": "If a school closed down or you took a drop year, obtain a MeeSeva Residence Certificate (for that period) or notarized Gap Affidavit beforehand.",
        "fixTe": "పాఠశాల మూసివేసినా లేదా గ్యాప్ ఉన్నా ముందుగానే మీసేవ నివాస పత్రం లేదా నోటరీ గ్యాప్ అఫిడవిట్ సిద్ధం చేసుకోండి.",
        "severity": "high"
      },
      {
        "id": "bg-trap-no-seal",
        "titleEn": "Bonafide Without Official School Round Seal & Date of Issue",
        "titleTe": "పాఠశాల రౌండ్ స్టాంప్ & జారీ తేదీ లేని బోనఫైడ్",
        "whyEn": "Computer-printed bonafides lacking Principal signature, round seal, and admission number are rejected at counseling help-line centers.",
        "whyTe": "ప్రిన్సిపాల్ సంతకం, రౌండ్ సీల్ మరియు అడ్మిషన్ నంబర్ లేని బోనఫైడ్‌లను కౌన్సెలింగ్‌లో అంగీకరించరు.",
        "fixEn": "Verify round seal, Principal designation stamp, and exact study years before leaving the school office.",
        "fixTe": "స్కూల్ ఆఫీస్ నుండి బయటకు వచ్చే ముందే రౌండ్ సీల్, ప్రిన్సిపాల్ స్టాంప్ మరియు సంవత్సరాలు సరిచూసుకోండి.",
        "severity": "medium"
      }
    ],
    "isActive": true
  },
  {
    "id": "offline-36",
    "slug": "telangana-deet-employment-exchange",
    "category": "students",
    "titleEn": "Telangana Employment Exchange (DEET) & NCS",
    "titleTe": "తెలంగాణ ఎంప్లాయ్‌మెంట్ ఎక్స్ఛేంజ్ (DEET) & NCS",
    "summaryEn": "Free online registration for Telangana Digital Employment Exchange (DEET) digital X-10 card and National Career Service (NCS) jobseeker ID, including 3-year renewal grace window and qualification upgrade without losing seniority.",
    "summaryTe": "తెలంగాణ డిజిటల్ ఎంప్లాయ్‌మెంట్ ఎక్స్ఛేంజ్ (DEET) డిజిటల్ X-10 కార్డు & నేషనల్ కెరీర్ సర్వీస్ (NCS) ఉచిత నమోదు, 3 ఏళ్ల రెన్యూవల్ గడువు & సీనియారిటీ కోల్పోకుండా అర్హత అప్‌గ్రేడ్ మార్గదర్శి.",
    "officialPortalUrl": "https://deet.telangana.gov.in",
    "estimatedTimeEn": "Instant – 1 day (Instant digital X-10 / NCS ID card download)",
    "estimatedTimeTe": "తక్షణం – 1 రోజు (వెంటనే డిజిటల్ X-10 / NCS ఐడి కార్డు డౌన్‌లోడ్)",
    "searchAliases": [
      "deet",
      "employment exchange",
      "x-10 card",
      "x10",
      "ncs",
      "national career service",
      "jobseeker card",
      "ఎంప్లాయ్‌మెంట్ ఎక్స్ఛేంజ్",
      "ఉద్యోగ నమోదు"
    ],
    "lastVerifiedAt": "2026-12-19T00:00:00.000Z",
    "decisionTreeJson": [
      {
        "id": "actionType",
        "questionEn": "What do you need to do today?",
        "questionTe": "మీరు ప్రస్తుతం ఏ సేవ కోసం దరఖాస్తు చేస్తున్నారు?",
        "options": [
          {
            "value": "newReg",
            "labelEn": "New Registration (Generate Digital X-10 / NCS Card)",
            "labelTe": "కొత్త నమోదు (డిజిటల్ X-10 / NCS కార్డు పొందండి)",
            "hintEn": "First-time jobseeker registration for Telangana & Central job alerts",
            "hintTe": "తెలంగాణ & కేంద్ర ఉద్యోగ నోటిఫికేషన్ల కోసం మొదటిసారి నమోదు"
          },
          {
            "value": "renewalUpgrade",
            "labelEn": "Renew X-10 Card or Add Higher Qualification",
            "labelTe": "X-10 కార్డు రెన్యూవల్ లేదా కొత్త డిగ్రీ/అర్హత చేర్చడం",
            "hintEn": "Keep original seniority intact while renewing every 3 years or upgrading degree",
            "hintTe": "ప్రతి 3 ఏళ్లకు రెన్యూవల్ లేదా కొత్త అర్హత చేర్చి మీ సీనియారిటీని కాపాడుకోండి"
          }
        ]
      },
      {
        "id": "portalScope",
        "questionEn": "Which employment portal(s) do you want to register on?",
        "questionTe": "మీరు ఏ ఎంప్లాయ్‌మెంట్ పోర్టల్‌లో నమోదు చేయాలనుకుంటున్నారు?",
        "options": [
          {
            "value": "deetTs",
            "labelEn": "Telangana DEET (State District Employment Exchange)",
            "labelTe": "తెలంగాణ DEET (రాష్ట్ర జిల్లా ఎంప్లాయ్‌మెంట్ ఎక్స్ఛేంజ్)",
            "hintEn": "Issues official Telangana Digital X-10 Employment Card",
            "hintTe": "అధికారిక తెలంగాణ డిజిటల్ X-10 ఎంప్లాయ్‌మెంట్ కార్డు జారీ అవుతుంది"
          },
          {
            "value": "ncsNational",
            "labelEn": "National Career Service (NCS — Govt of India)",
            "labelTe": "నేషనల్ కెరీర్ సర్వీస్ (NCS — భారత ప్రభుత్వం)",
            "hintEn": "All-India NCS Jobseeker ID + free career counseling & job fairs",
            "hintTe": "ఆల్-ఇండియా NCS జాబ్‌సీకర్ ఐడి + ఉచిత కెరీర్ కౌన్సెలింగ్ & జాబ్ మేళాలు"
          }
        ]
      }
    ],
    "feesJson": [
      {
        "id": "deet-ncs-free",
        "labelEn": "DEET Telangana & NCS Official Registration Fee",
        "labelTe": "తెలంగాణ DEET & NCS అధికారిక నమోదు ఫీజు",
        "amountInr": 0,
        "breakdownEn": "₹0 — 100% Free on deet.telangana.gov.in and ncs.gov.in (including renewals & upgrades)",
        "breakdownTe": "₹0 — deet.telangana.gov.in & ncs.gov.in లో నమోదు, రెన్యూవల్ మరియు అప్‌గ్రేడ్ పూర్తిగా ఉచితం",
        "noteEn": "SCAM WARNING: Never pay placement agencies or fake 'govt job registration' websites—official DEET & NCS registration costs ₹0.",
        "noteTe": "మోసం హెచ్చరిక: ప్రభుత్వ ఉద్యోగ నమోదు పేరుతో డబ్బు అడిగే నకిలీ వెబ్‌సైట్లు లేదా ఏజెంట్లను నమ్మకండి—అధికారిక సేవ 100% ఉచితం."
      }
    ],
    "documentsJson": [
      {
        "id": "deet-aadhaar-mobile",
        "nameEn": "Aadhaar Card & Active Mobile Number / Email",
        "nameTe": "ఆధార్ కార్డు & యాక్టివ్ మొబైల్ నంబర్ / ఇమెయిల్",
        "required": true,
        "originalsNeeded": false,
        "attestationEn": "Used for OTP verification and e-KYC on DEET / NCS",
        "attestationTe": "DEET / NCS లో OTP ధృవీకరణ & e-KYC కోసం",
        "alternativesEn": ["PAN / Voter ID (accepted as secondary ID on NCS)"],
        "alternativesTe": ["NCS లో అదనపు గుర్తింపు కోసం పాన్ / ఓటర్ ఐడి"],
        "tipEn": "Use a personal mobile number you will keep for 3+ years so you receive X-10 renewal SMS alerts.",
        "tipTe": "X-10 రెన్యూవల్ SMS అలర్ట్‌లు అందడానికి మీ శాశ్వత మొబైల్ నంబర్‌నే ఇవ్వండి."
      },
      {
        "id": "deet-edu-memos",
        "nameEn": "Educational Marks Memos (SSC, Inter, ITI/Diploma, Degree/PG)",
        "nameTe": "విద్యార్హత మార్కుల మెమోలు (SSC, ఇంటర్, ITI/డిప్లొమా, డిగ్రీ/PG)",
        "required": true,
        "originalsNeeded": false,
        "attestationEn": "Clear PDF/JPG scans of hall ticket numbers, pass year, percentage, and provisional/degree certificates",
        "attestationTe": "హాల్ టికెట్ నంబర్, పాస్ సంవత్సరం, శాతం & ప్రొవిజనల్/డిగ్రీ పత్రాల స్పష్టమైన స్కాన్లు",
        "alternativesEn": ["DigiLocker-fetched SSC/Inter/Degree certificates"],
        "alternativesTe": ["డిజిలాకర్ నుండి పొందిన SSC/ఇంటర్/డిగ్రీ పత్రాలు"],
        "tipEn": "Upload highest and all technical qualifications (ITI/Polytechnic/Nursing/B.Ed) to match specialized district vacancies.",
        "tipTe": "ప్రత్యేక ప్రభుత్వ ఖాళీల కోసం మీ ITI/డిప్లొమా/B.Ed వంటి అన్ని సాంకేతిక అర్హతలను జతచేయండి."
      },
      {
        "id": "deet-caste-local",
        "nameEn": "MeeSeva Caste / EWS & Local Residence Certificate (If Claiming Quota)",
        "nameTe": "మీసేవ కుల / EWS & స్థానిక నివాస పత్రం (రిజర్వేషన్ కోసం)",
        "required": false,
        "originalsNeeded": false,
        "attestationEn": "Upload digital MeeSeva Caste / Disability (SADAREM) / Ex-Serviceman certificate for priority roster",
        "attestationTe": "ప్రాధాన్యత రోస్టర్ కోసం మీసేవ కుల / సదరం దివ్యాంగ / మాజీ సైనిక పత్రం అప్‌లోడ్ చేయండి",
        "alternativesEn": ["Skip if registering under General / Unreserved category"],
        "alternativesTe": ["జనరల్ / అన్‌రిజర్వ్‌డ్ అభ్యర్థులకు కుల పత్రం అవసరం లేదు"],
        "tipEn": "District preference follows your Telangana local district—verify your district selection carefully.",
        "tipTe": "మీ స్థానిక తెలంగాణ జిల్లాను సరిగ్గా ఎంచుకోండి."
      },
      {
        "id": "deet-old-x10",
        "nameEn": "Existing X-10 Employment Registration Number / Old Card",
        "nameTe": "పాత X-10 ఎంప్లాయ్‌మెంట్ రిజిస్ట్రేషన్ నంబర్ / కార్డు",
        "required": true,
        "originalsNeeded": false,
        "attestationEn": "Required to renew within the 2-month grace period or add new qualifications without losing seniority date",
        "attestationTe": "సీనియారిటీ తేదీ కోల్పోకుండా రెన్యూవల్ లేదా కొత్త అర్హత జోడించడానికి పాత X-10 నంబర్ అవసరం",
        "alternativesEn": ["Retrieve lost X-10 number at District Employment Office using Aadhaar & SSC DOB"],
        "alternativesTe": ["X-10 నంబర్ మర్చిపోతే ఆధార్ & SSC తేదీతో జిల్లా ఎంప్లాయ్‌మెంట్ ఆఫీస్‌లో తెలుసుకోవచ్చు"],
        "tipEn": "Always use 'Update / Add Qualification' on your existing profile—NEVER create a duplicate new registration.",
        "tipTe": "కొత్త అర్హత చేర్చడానికి ఎప్పుడూ పాత ప్రొఫైల్‌నే అప్‌డేట్ చేయండి—కొత్త అకౌంట్ తెరిస్తే సీనియారిటీ పోతుంది.",
        "when": {
          "actionType": ["renewalUpgrade"]
        }
      }
    ],
    "stepsJson": [
      {
        "order": 1,
        "titleEn": "Register Free on deet.telangana.gov.in (or DEET Mobile App)",
        "titleTe": "deet.telangana.gov.in (లేదా DEET యాప్) లో ఉచితంగా నమోదు చేయండి",
        "detailEn": "Create your jobseeker profile with Aadhaar & mobile OTP, select your Telangana district, and fill education & skill details.",
        "detailTe": "ఆధార్ & మొబైల్ OTP తో ప్రొఫైల్ సృష్టించి, మీ తెలంగాణ జిల్లా మరియు విద్యార్హతల వివరాలు నింపండి.",
        "when": {
          "portalScope": ["deetTs"]
        }
      },
      {
        "order": 1,
        "titleEn": "Register Free as Jobseeker on ncs.gov.in",
        "titleTe": "ncs.gov.in లో జాబ్‌సీకర్‌గా ఉచితంగా నమోదు చేయండి",
        "detailEn": "Click 'New User? Sign Up' → Jobseeker → verify via Aadhaar/PAN + mobile OTP to generate your unique 19-character NCS ID.",
        "detailTe": "'New User? Sign Up' → Jobseeker ఎంచుకుని ఆధార్/పాన్ + OTP తో మీ 19-అక్షరాల NCS ఐడి పొందండి.",
        "when": {
          "portalScope": ["ncsNational"]
        }
      },
      {
        "order": 2,
        "titleEn": "Upload Qualification Memos & Category Proofs",
        "titleTe": "విద్యార్హత మెమోలు & కేటగిరీ పత్రాలు అప్‌లోడ్ చేయండి",
        "detailEn": "Attach clear scans of SSC, highest degree/diploma, and optional Caste/UDID certificates, then submit for District Employment verification.",
        "detailTe": "SSC, ఉన్నత డిగ్రీ/డిప్లొమా మరియు కుల/UDID పత్రాల స్పష్టమైన స్కాన్లు అప్‌లోడ్ చేసి సబ్మిట్ చేయండి."
      },
      {
        "order": 3,
        "titleEn": "Download Digital X-10 / NCS Card & Set a 3-Year Renewal Reminder",
        "titleTe": "డిజిటల్ X-10 / NCS కార్డు డౌన్‌లోడ్ చేసి 3 ఏళ్ల రెన్యూవల్ రిమైండర్ పెట్టుకోండి",
        "detailEn": "Save the PDF card safely and renew within 2 months of the 3-year expiry date to protect your employment seniority.",
        "detailTe": "డిజిటల్ కార్డు PDF ను భద్రపరుచుకుని, 3 ఏళ్ల గడువు ముగిసిన 2 నెలల లోపే రెన్యూవల్ చేసి సీనియారిటీ కాపాడుకోండి."
      }
    ],
    "rejectionTrapsJson": [
      {
        "id": "deet-trap-lapse",
        "titleEn": "Missing the 3-Year Renewal + 2-Month Grace Window",
        "titleTe": "3 ఏళ్ల రెన్యూవల్ & 2 నెలల గ్రేస్ గడువును మర్చిపోవడం",
        "whyEn": "If an X-10 Employment Card is not renewed within the 2-month grace period after expiry, the registration lapses and your original seniority date is permanently lost.",
        "whyTe": "గడువు ముగిసిన 2 నెలల గ్రేస్ పీరియడ్‌లోగా రెన్యూవల్ చేయకపోతే కార్డు రద్దయి పాత సీనియారిటీ శాశ్వతంగా పోతుంది.",
        "fixEn": "Check the 'Next Renewal Date' printed on your X-10 card and renew online 30 days before expiry.",
        "fixTe": "మీ X-10 కార్డుపై ఉన్న తదుపరి రెన్యూవల్ తేదీకి 30 రోజుల ముందే ఆన్‌లైన్‌లో రెన్యూవల్ చేయండి.",
        "severity": "high"
      },
      {
        "id": "deet-trap-fake-fee",
        "titleEn": "Paying Unofficial Job-Registration Agents or Fake NCS Portals",
        "titleTe": "నకిలీ ఉద్యోగ నమోదు వెబ్‌సైట్లు లేదా ఏజెంట్లకు డబ్బు చెల్లించడం",
        "whyEn": "Scam websites mimic 'NCS / Telangana Employment' and charge ₹500–₹2,000 for guaranteed interviews that do not exist.",
        "whyTe": "నకిలీ సైట్లు ప్రభుత్వ ఎంప్లాయ్‌మెంట్ పేరుతో ₹500–₹2,000 వసూలు చేసి మోసం చేస్తున్నాయి.",
        "fixEn": "Use ONLY official .gov.in portals (deet.telangana.gov.in and ncs.gov.in)—both are 100% ₹0 free.",
        "fixTe": "కేవలం deet.telangana.gov.in మరియు ncs.gov.in అధికారిక పోర్టళ్లను మాత్రమే వాడండి—రెండూ పూర్తిగా ఉచితం.",
        "severity": "high"
      }
    ],
    "isActive": true
  },
  {
    "id": "offline-37",
    "slug": "pm-vidyalaxmi-education-loan",
    "category": "students",
    "titleEn": "PM-Vidyalaxmi Education Loan & Subvention",
    "titleTe": "పీఎం-విద్యాలక్ష్మి విద్యా రుణం & వడ్డీ రాయితీ",
    "summaryEn": "Collateral-free, guarantor-free education loans for merit admission into 860+ designated Quality Higher Education Institutions (QHEIs), with 3% interest subvention (income ≤ ₹8 lakh) or 100% CSIS subvention (income ≤ ₹4.5 lakh) via Digital Rupee CBDC e-vouchers.",
    "summaryTe": "దేశంలోని 860+ QHEI ఉన్నత విద్యా సంస్థలలో మెరిట్ అడ్మిషన్ పొందిన విద్యార్థులకు హామీ లేని విద్యా రుణం, ₹8 లక్షల లోపు ఆదాయానికి 3% వడ్డీ రాయితీ & ₹4.5 లక్షల లోపు 100% CSIS వడ్డీ మినహాయింపు (డిజిటల్ రూపాయి CBDC ద్వారా).",
    "officialPortalUrl": "https://pmvidyalaxmi.co.in",
    "estimatedTimeEn": "15–30 days (Bank sanction on unified PM-Vidyalaxmi portal)",
    "estimatedTimeTe": "15–30 రోజులు (PM-విద్యాలక్ష్మి పోర్టల్ ద్వారా బ్యాంక్ మంజూరు)",
    "searchAliases": [
      "pm vidyalaxmi",
      "vidyalaxmi",
      "education loan",
      "qhei",
      "csis",
      "interest subvention",
      "cbdc e-voucher",
      "విద్యాలక్ష్మి",
      "విద్యా రుణం"
    ],
    "lastVerifiedAt": "2026-12-19T00:00:00.000Z",
    "decisionTreeJson": [
      {
        "id": "incomeSlab",
        "questionEn": "What is your annual family income slab?",
        "questionTe": "మీ వార్షిక కుటుంబ ఆదాయం ఎంత?",
        "options": [
          {
            "value": "upto4_5l",
            "labelEn": "Up to ₹4.5 Lakh (100% Interest Subvention — CSIS)",
            "labelTe": "₹4.5 లక్షల లోపు (100% వడ్డీ రాయితీ — CSIS)",
            "hintEn": "Full interest waiver during course + moratorium on loans up to ₹10 lakh",
            "hintTe": "చదువు & మారటోరియం కాలంలో ₹10 లక్షల వరకు పూర్తి వడ్డీ ప్రభుత్వమే చెల్లిస్తుంది"
          },
          {
            "value": "upto8l",
            "labelEn": "₹4.5 Lakh to ₹8 Lakh (3% PM-Vidyalaxmi Subvention)",
            "labelTe": "₹4.5 లక్షల నుండి ₹8 లక్షలు (3% వడ్డీ రాయితీ)",
            "hintEn": "3% interest subvention on loans up to ₹10 lakh via CBDC e-voucher",
            "hintTe": "₹10 లక్షల లోపు రుణంపై CBDC e-వౌచర్ ద్వారా 3% వడ్డీ రాయితీ"
          },
          {
            "value": "above8l",
            "labelEn": "Above ₹8 Lakh (Collateral-Free QHEI Loan Only)",
            "labelTe": "₹8 లక్షల పైన (హామీ లేని QHEI విద్యా రుణం మాత్రమే)",
            "hintEn": "No collateral/guarantor needed for QHEI admission; no govt interest subvention",
            "hintTe": "QHEI మెరిట్ సీటుకు తాకట్టు/గ్యారంటర్ అవసరం లేదు; వడ్డీ రాయితీ వర్తించదు"
          }
        ]
      },
      {
        "id": "loanSize",
        "questionEn": "What is your required loan amount?",
        "questionTe": "మీకు కావాల్సిన విద్యా రుణ మొత్తం ఎంత?",
        "options": [
          {
            "value": "upto7_5l",
            "labelEn": "Up to ₹7.5 Lakh (75% Govt Credit Guarantee)",
            "labelTe": "₹7.5 లక్షల వరకు (75% ప్రభుత్వ క్రెడిట్ గ్యారంటీ)",
            "hintEn": "Backed by 75% Government of India credit guarantee for faster bank approval",
            "hintTe": "75% కేంద్ర ప్రభుత్వ క్రెడిట్ గ్యారంటీతో వేగవంతమైన బ్యాంక్ ఆమోదం"
          },
          {
            "value": "above7_5l",
            "labelEn": "Above ₹7.5 Lakh (Full Tuition + Hostel Coverage)",
            "labelTe": "₹7.5 లక్షల పైన (పూర్తి ట్యూషన్ + హాస్టల్ ఫీజులు)",
            "hintEn": "Collateral-free at designated QHEIs; interest subvention capped at ₹10L principal",
            "hintTe": "QHEI సంస్థలకు హామీ లేదు; వడ్డీ రాయితీ గరిష్టంగా ₹10 లక్షల అసలుపైనే వర్తిస్తుంది"
          }
        ]
      }
    ],
    "feesJson": [
      {
        "id": "vidyalaxmi-free",
        "labelEn": "PM-Vidyalaxmi Portal Registration Fee",
        "labelTe": "PM-విద్యాలక్ష్మి పోర్టల్ రిజిస్ట్రేషన్ ఫీజు",
        "amountInr": 0,
        "breakdownEn": "₹0 — Official unified loan application portal (pmvidyalaxmi.co.in) charges ZERO portal fee",
        "breakdownTe": "₹0 — అధికారిక PM-విద్యాలక్ష్మి పోర్టల్‌లో దరఖాస్తుకు ఎలాంటి ఫీజు లేదు",
        "noteEn": "SCAM ALERT: Never pay upfront 'processing fees' to callers or scan any UPI QR code to receive CBDC interest subvention.",
        "noteTe": "మోసం హెచ్చరిక: రుణం లేదా CBDC వడ్డీ రాయితీ కోసం ఎవరికీ ప్రాసెసింగ్ ఫీజు చెల్లించకండి మరియు ఎలాంటి QR కోడ్ స్కాన్ చేయకండి."
      }
    ],
    "documentsJson": [
      {
        "id": "vl-qhei-offer",
        "nameEn": "QHEI Merit Admission Letter & Official Course Fee Structure",
        "nameTe": "QHEI మెరిట్ అడ్మిషన్ లెటర్ & అధికారిక కోర్సు ఫీజు వివరాలు",
        "required": true,
        "originalsNeeded": true,
        "attestationEn": "Verify your college appears in the official NIRF/QHEI list on pmvidyalaxmi.co.in (e.g., IITs, NITs, IIITs, OU, UoH, top-100/200 NIRF)",
        "attestationTe": "మీ విద్యా సంస్థ pmvidyalaxmi.co.in లోని అధికారిక QHEI జాబితాలో ఉందో నిర్ధారించుకోండి",
        "alternativesEn": ["Seat Allotment Order (JoSAA / CSAB / EAPCET / CAT / GATE) + Institute Fee Demand Letter"],
        "alternativesTe": ["JoSAA / EAPCET / CAT / GATE అలాట్‌మెంట్ ఆర్డర్ + కాలేజీ ఫీజు డిమాండ్ లెటర్"],
        "tipEn": "Admission must be on merit—management quota admissions are not eligible for PM-Vidyalaxmi subvention.",
        "tipTe": "అడ్మిషన్ ఖచ్చితంగా మెరిట్ ఆధారంగా ఉండాలి—మేనేజ్‌మెంట్ కోటా సీట్లకు రాయితీ వర్తించదు."
      },
      {
        "id": "vl-kyc",
        "nameEn": "Student & Co-Applicant (Parent) Aadhaar Card + PAN Card",
        "nameTe": "విద్యార్థి & తల్లిదండ్రుల ఆధార్ కార్డు + పాన్ కార్డు",
        "required": true,
        "originalsNeeded": true,
        "attestationEn": "Self-attested KYC copies + 2 passport photos each for bank loan documentation",
        "attestationTe": "బ్యాంక్ రుణ పత్రాల కోసం స్వీయ-ధృవీకరించిన KYC కాపీలు & 2 పాస్‌పోర్ట్ ఫోటోలు",
        "alternativesEn": ["Passport / Voter ID as supplementary address proof"],
        "alternativesTe": ["అదనపు చిరునామా రుజువుగా పాస్‌పోర్ట్ / ఓటర్ ఐడి"],
        "tipEn": "Ensure student's name matches across Aadhaar, PAN, and the college admission letter.",
        "tipTe": "ఆధార్, పాన్ మరియు కాలేజీ అడ్మిషన్ లెటర్‌లో విద్యార్థి పేరు ఒకేలా ఉండేలా చూసుకోండి."
      },
      {
        "id": "vl-academics",
        "nameEn": "10th, 12th & Entrance Exam Marks Memos / Rank Card",
        "nameTe": "10వ, 12వ తరగతి & ప్రవేశ పరీక్ష మార్కుల మెమోలు / ర్యాంక్ కార్డు",
        "required": true,
        "originalsNeeded": true,
        "attestationEn": "Clear PDF scans for unified PM-Vidyalaxmi application + originals for bank verification",
        "attestationTe": "పోర్టల్ అప్‌లోడ్ కోసం స్పష్టమైన PDF స్కాన్లు & బ్యాంక్ తనిఖీకి అసలు పత్రాలు",
        "alternativesEn": ["DigiLocker-verified CBSE/TSBIE marksheets"],
        "alternativesTe": ["డిజిలాకర్ ధృవీకరించిన మార్కుల మెమోలు"],
        "tipEn": "Bundle marks memos cleanly under 200–500 KB using CivicEase Prep Studio.",
        "tipTe": "CivicEase ప్రెప్ స్టూడియోలో మార్కుల మెమోలను స్పష్టమైన PDF గా సిద్ధం చేయండి."
      },
      {
        "id": "vl-income-cert",
        "nameEn": "Designated Authority Annual Family Income Certificate (MeeSeva / Tahsildar)",
        "nameTe": "అధికారిక వార్షిక కుటుంబ ఆదాయ ధృవీకరణ పత్రం (మీసేవ / తహసీల్దార్)",
        "required": true,
        "originalsNeeded": true,
        "attestationEn": "Mandatory for claiming 100% CSIS (≤₹4.5L) or 3% PM-Vidyalaxmi interest subvention (≤₹8L)",
        "attestationTe": "100% CSIS (≤₹4.5L) లేదా 3% PM-విద్యాలక్ష్మి వడ్డీ రాయితీ (≤₹8L) పొందడానికి తప్పనిసరి",
        "alternativesEn": ["No alternative—bank salary slips/ITR alone do NOT substitute for statutory Income Certificate"],
        "alternativesTe": ["ప్రత్యామ్నాయం లేదు—రాయితీకి తహసీల్దార్ ఆదాయ ధృవీకరణ పత్రం తప్పనిసరి"],
        "tipEn": "You must NOT be receiving any other central/state scholarship or fee reimbursement simultaneously to claim interest subvention.",
        "tipTe": "వడ్డీ రాయితీ పొందాలంటే అదే కోర్సుకు ఇతర ప్రభుత్వ స్కాలర్‌షిప్/ఫీజు రీయింబర్స్‌మెంట్ పొందకూడదు.",
        "when": {
          "incomeSlab": ["upto4_5l", "upto8l"]
        }
      },
      {
        "id": "vl-cbdc-wallet",
        "nameEn": "PM-Vidyalaxmi Digital Rupee (CBDC) App Registration (After Sanction)",
        "nameTe": "PM-విద్యాలక్ష్మి డిజిటల్ రూపాయి (CBDC) యాప్ నమోదు (రుణ మంజూరు తర్వాత)",
        "required": true,
        "originalsNeeded": false,
        "attestationEn": "Annual interest subvention is released as programmable Digital Rupee (e₹) e-vouchers directly to the loan account",
        "attestationTe": "వార్షిక వడ్డీ రాయితీ డిజిటల్ రూపాయి (e₹) e-వౌచర్ రూపంలో నేరుగా మీ రుణ ఖాతాకు జమ అవుతుంది",
        "alternativesEn": ["Bank-assisted CBDC activation at your sanctioning branch"],
        "alternativesTe": ["మీ రుణం మంజూరు చేసిన బ్యాంక్ బ్రాంచ్ సహాయంతో CBDC యాక్టివేషన్"],
        "tipEn": "Install only your lending bank's official RBI-approved Digital Rupee app—never share OTP or PIN.",
        "tipTe": "మీ బ్యాంక్ అధికారిక డిజిటల్ రూపాయి యాప్ మాత్రమే వాడండి—OTP లేదా పిన్ ఎవరికీ చెప్పకండి.",
        "when": {
          "incomeSlab": ["upto4_5l", "upto8l"]
        }
      }
    ],
    "stepsJson": [
      {
        "order": 1,
        "titleEn": "Confirm Your College on the QHEI List at pmvidyalaxmi.co.in",
        "titleTe": "pmvidyalaxmi.co.in లో మీ కాలేజీ QHEI జాబితాలో ఉందో తనిఖీ చేయండి",
        "detailEn": "Use the portal's institution lookup to verify that your institute & degree program qualify for collateral-free PM-Vidyalaxmi loans.",
        "detailTe": "మీ కాలేజీ మరియు కోర్సు PM-విద్యాలక్ష్మి హామీ రహిత రుణానికి అర్హమైన QHEI జాబితాలో ఉన్నాయో సరిచూసుకోండి."
      },
      {
        "order": 2,
        "titleEn": "Submit One Unified Application Across Multiple Banks",
        "titleTe": "ఒకే దరఖాస్తుతో పలు బ్యాంకులకు ఆన్‌లైన్‌లో అప్లై చేయండి",
        "detailEn": "Register free with Aadhaar/PAN, upload admission letter, fee structure, and MeeSeva Income Certificate, and apply to preferred PSU/private banks.",
        "detailTe": "ఆధార్/పాన్‌తో ఉచితంగా నమోదు అయి అడ్మిషన్ లెటర్, ఫీజు వివరాలు & ఆదాయ పత్రం అప్‌లోడ్ చేసి నచ్చిన బ్యాంకులను ఎంచుకోండి."
      },
      {
        "order": 3,
        "titleEn": "Complete Branch Verification & Receive Direct Institute Fee Disbursement",
        "titleTe": "బ్యాంక్ బ్రాంచ్ పరిశీలన పూర్తి చేసి కాలేజీ ఫీజు విడుదల పొందండి",
        "detailEn": "Sign the loan agreement at your selected bank branch (zero collateral/third-party guarantor for QHEIs) and track annual CBDC subvention e-vouchers.",
        "detailTe": "ఎంచుకున్న బ్యాంక్ బ్రాంచ్‌లో ఒప్పందంపై సంతకం చేసి (QHEI కి తాకట్టు లేదు), వార్షిక CBDC వడ్డీ రాయితీని ట్రాక్ చేయండి."
      }
    ],
    "rejectionTrapsJson": [
      {
        "id": "vl-trap-qr-scam",
        "titleEn": "Scanning UPI QR Codes or Paying 'File Release Fees' to Fake Loan Agents",
        "titleTe": "నకిలీ లోన్ ఏజెంట్లకు ప్రాసెసింగ్ ఫీజు ఇవ్వడం లేదా QR కోడ్ స్కాన్ చేయడం",
        "whyEn": "Scammers call education-loan applicants claiming 'PM-Vidyalaxmi CBDC e-voucher activation' requires scanning a QR code or paying ₹2,000–₹5,000.",
        "whyTe": "CBDC వౌచర్ యాక్టివేషన్ పేరుతో మోసగాళ్లు QR కోడ్ స్కాన్ చేయమని లేదా డబ్బు పంపమని ఫోన్ చేస్తున్నారు.",
        "fixEn": "Scanning a UPI QR code ALWAYS debits money—never pays you. Deal strictly inside pmvidyalaxmi.co.in and your physical bank branch.",
        "fixTe": "QR కోడ్ స్కాన్ చేస్తే డబ్బులు కట్ అవుతాయి తప్ప రావు—కేవలం pmvidyalaxmi.co.in మరియు మీ బ్యాంక్ బ్రాంచ్ ద్వారానే వ్యవహరించండి.",
        "severity": "high"
      },
      {
        "id": "vl-trap-non-qhei",
        "titleEn": "Applying Under PM-Vidyalaxmi for a Non-QHEI or Management-Quota Seat",
        "titleTe": "QHEI జాబితాలో లేని కాలేజీ లేదా మేనేజ్‌మెంట్ సీటుకు దరఖాస్తు చేయడం",
        "whyEn": "Automatic collateral-free QHEI benefits and 3% PM-Vidyalaxmi interest subvention apply ONLY to merit admissions in notified QHEI institutions.",
        "whyTe": "హామీ లేని రుణం & 3% వడ్డీ రాయితీ కేవలం QHEI జాబితాలోని మెరిట్ సీట్లకు మాత్రమే వర్తిస్తాయి.",
        "fixEn": "Check the QHEI institution directory first; for non-QHEI colleges, apply under standard IBA Education Loan + CSIS (if income ≤ ₹4.5L).",
        "fixTe": "ముందుగా QHEI జాబితా తనిఖీ చేయండి; లేని పక్షంలో సాధారణ IBA విద్యా రుణం + CSIS కోసం దరఖాస్తు చేయండి.",
        "severity": "high"
      }
    ],
    "isActive": true
  },
  {
    "id": "offline-38",
    "slug": "telangana-overseas-scholarship",
    "category": "students",
    "titleEn": "Telangana Overseas Scholarship (Ambedkar / MJP / CM)",
    "titleTe": "తెలంగాణ ఓవర్సీస్ స్కాలర్‌షిప్ (అంబేద్కర్ / MJP / CM)",
    "summaryEn": "Complete Telangana ePASS checklist for Ambedkar Overseas Vidya Nidhi (SC/ST), Mahatma Jyothiba Phule (BC), Chief Minister's Overseas Scholarship (Minority), and EBC Overseas grant: up to ₹20 lakh + one-way economy airfare for PG/PhD abroad.",
    "summaryTe": "విదేశాలలో PG/PhD చదివే SC/ST (అంబేద్కర్), BC (MJP), మైనారిటీ (CM) & EBC విద్యార్థులకు ₹20 లక్షల గ్రాంట్ + వన్-వే విమాన టికెట్ కోసం తెలంగాణ ePASS పూర్తి దరఖాస్తు మార్గదర్శి.",
    "officialPortalUrl": "https://telanganaepass.cgg.gov.in",
    "estimatedTimeEn": "30–60 days (State Level Screening Committee interview & two ₹10L installments)",
    "estimatedTimeTe": "30–60 రోజులు (రాష్ట్ర స్థాయి కమిటీ ఇంటర్వ్యూ & రెండు ₹10 లక్షల వాయిదాలలో విడుదల)",
    "searchAliases": [
      "overseas scholarship",
      "ambedkar overseas vidya nidhi",
      "mjp overseas",
      "cm overseas scholarship",
      "ts overseas",
      "foreign scholarship telangana",
      "అంబేద్కర్ ఓవర్సీస్",
      "విదేశీ విద్యా నిధి"
    ],
    "lastVerifiedAt": "2026-12-19T00:00:00.000Z",
    "decisionTreeJson": [
      {
        "id": "community",
        "questionEn": "Which Telangana Overseas Scholarship wing applies to you?",
        "questionTe": "మీరు ఏ తెలంగాణ ఓవర్సీస్ స్కాలర్‌షిప్ విభాగానికి అర్హులు?",
        "options": [
          {
            "value": "scSt",
            "labelEn": "SC / ST (Ambedkar Overseas Vidya Nidhi)",
            "labelTe": "SC / ST (అంబేద్కర్ ఓవర్సీస్ విద్యా నిధి)",
            "hintEn": "Family income < ₹5 lakh/year, ≥60% in graduation/PG",
            "hintTe": "కుటుంబ ఆదాయం < ₹5 లక్షలు, డిగ్రీ/PG లో కనీసం 60% మార్కులు"
          },
          {
            "value": "bcEbc",
            "labelEn": "BC (Mahatma Jyothiba Phule) / EBC Overseas",
            "labelTe": "BC (మహాత్మా జ్యోతిబా ఫూలే) / EBC ఓవర్సీస్",
            "hintEn": "Family income < ₹5 lakh/year, ≥60% marks, Telangana native",
            "hintTe": "కుటుంబ ఆదాయం < ₹5 లక్షలు, 60% మార్కులు, తెలంగాణ స్థానికులు"
          },
          {
            "value": "minority",
            "labelEn": "Minority (Chief Minister's Overseas Scholarship)",
            "labelTe": "మైనారిటీ (ముఖ్యమంత్రి ఓవర్సీస్ స్కాలర్‌షిప్)",
            "hintEn": "For Muslim, Christian, Sikh, Buddhist, Parsi & Jain Telangana students",
            "hintTe": "ముస్లిం, క్రైస్తవ, సిక్కు, బౌద్ధ, పార్సీ & జైన విద్యార్థులకు"
          }
        ]
      },
      {
        "id": "degreeLevel",
        "questionEn": "Which degree level are you admitted to abroad?",
        "questionTe": "మీరు విదేశాలలో ఏ కోర్సులో అడ్మిషన్ పొందారు?",
        "options": [
          {
            "value": "pgMasters",
            "labelEn": "Post-Graduation (MS / MSc / MBA / Master's)",
            "labelTe": "పోస్ట్-గ్రాడ్యుయేషన్ (MS / MSc / MBA / మాస్టర్స్)",
            "hintEn": "Requires ≥60% in Bachelor's degree + GRE/GMAT & IELTS/TOEFL/PTE",
            "hintTe": "డిగ్రీలో 60%+ మార్కులు + GRE/GMAT & IELTS/TOEFL/PTE స్కోరు అవసరం"
          },
          {
            "value": "phd",
            "labelEn": "Doctoral Degree (PhD)",
            "labelTe": "డాక్టోరల్ డిగ్రీ (PhD)",
            "hintEn": "Requires ≥60% in PG degree + unconditional PhD admission offer",
            "hintTe": "PG లో 60%+ మార్కులు + అన్‌కండిషనల్ PhD అడ్మిషన్ లెటర్ అవసరం"
          }
        ]
      }
    ],
    "feesJson": [
      {
        "id": "overseas-free",
        "labelEn": "Telangana ePASS Overseas Application Fee",
        "labelTe": "తెలంగాణ ePASS ఓవర్సీస్ దరఖాస్తు ఫీజు",
        "amountInr": 0,
        "breakdownEn": "₹0 — Free official Telangana Government application (up to ₹20 lakh grant + one-way airfare)",
        "breakdownTe": "₹0 — తెలంగాణ ప్రభుత్వ అధికారిక దరఖాస్తు పూర్తిగా ఉచితం (₹20 లక్షల గ్రాంట్ + విమాన టికెట్)",
        "noteEn": "Do NOT pay overseas consultancies or middlemen claiming 'guaranteed selection'—selection is strictly by State Level Screening Committee.",
        "noteTe": "సెలక్షన్ గ్యారంటీ ఇస్తామని డబ్బు అడిగే కన్సల్టెన్సీలు లేదా దళారులను నమ్మకండి—ఎంపిక రాష్ట్ర కమిటీ ద్వారానే జరుగుతుంది."
      }
    ],
    "documentsJson": [
      {
        "id": "ov-admission-visa",
        "nameEn": "Unconditional Foreign University Offer Letter (I-20 / CAS / CoE) + Valid Passport & Visa",
        "nameTe": "విదేశీ యూనివర్సిటీ అన్‌కండిషనల్ అడ్మిషన్ లెటర్ (I-20 / CAS / CoE) + పాస్‌పోర్ట్ & వీసా",
        "required": true,
        "originalsNeeded": true,
        "attestationEn": "Must be from one of the 10 approved countries (USA, UK, Australia, Canada, Singapore, Germany, New Zealand, Japan, France, South Korea)",
        "attestationTe": "గుర్తింపు పొందిన 10 దేశాల (USA, UK, ఆస్ట్రేలియా, కెనడా, సింగపూర్, జర్మనీ మొ.) యూనివర్సిటీ అన్‌కండిషనల్ ఆఫర్ అయి ఉండాలి",
        "alternativesEn": ["Apply with I-20/Offer Letter and upload Visa copy before first ₹10L installment release"],
        "alternativesTe": ["అడ్మిషన్ లెటర్‌తో దరఖాస్తు చేసి, మొదటి ₹10 లక్షల వాయిదాకు ముందే వీసా కాపీ అప్‌లోడ్ చేయవచ్చు"],
        "tipEn": "Diploma, Post-Graduate Certificate, and online/hybrid courses are NOT eligible.",
        "tipTe": "డిప్లొమా, సర్టిఫికేట్ లేదా ఆన్‌లైన్ కోర్సులకు ఈ స్కాలర్‌షిప్ వర్తించదు."
      },
      {
        "id": "ov-test-scores",
        "nameEn": "Valid GRE / GMAT & IELTS / TOEFL / PTE Official Scorecards",
        "nameTe": "చెల్లుబాటు అయ్యే GRE / GMAT & IELTS / TOEFL / PTE స్కోర్‌కార్డులు",
        "required": true,
        "originalsNeeded": true,
        "attestationEn": "Meet minimum cut-off notified in the latest GO (e.g., GRE 260 / GMAT 500; IELTS 6.0 / TOEFL 60 / PTE 50)",
        "attestationTe": "తాజా ప్రభుత్వ GO ప్రకారం కనీస కటాఫ్ స్కోర్లు (GRE 260/GMAT 500; IELTS 6.0/TOEFL 60/PTE 50)",
        "alternativesEn": ["Check latest GO for country-specific GRE waivers (e.g., UK/Australia)"],
        "alternativesTe": ["UK/ఆస్ట్రేలియా వంటి దేశాలకు GRE మినహాయింపు కోసం తాజా GO సరిచూసుకోండి"],
        "tipEn": "Scan scorecards as crisp 50–150 KB JPG files using CivicEase Prep Studio before starting the ePASS form.",
        "tipTe": "ePASS అప్‌లోడ్ కోసం స్కోర్‌కార్డులను CivicEase ప్రెప్ స్టూడియోలో 50–150 KB JPG లుగా సిద్ధం చేసుకోండి."
      },
      {
        "id": "ov-academics",
        "nameEn": "SSC, Intermediate & Graduation/PG Marks Memos (≥60% Required)",
        "nameTe": "SSC, ఇంటర్ & డిగ్రీ/PG మార్కుల మెమోలు (కనీసం 60% తప్పనిసరి)",
        "required": true,
        "originalsNeeded": true,
        "attestationEn": "Minimum 60% aggregate (or equivalent CGPA with university conversion formula) in qualifying degree",
        "attestationTe": "అర్హత డిగ్రీలో కనీసం 60% మార్కులు (CGPA అయితే యూనివర్సిటీ కన్వర్షన్ పత్రం జతచేయండి)",
        "alternativesEn": ["Provisional Degree Certificate + Consolidated Marks Memo (CMM)"],
        "alternativesTe": ["ప్రొవిజనల్ డిగ్రీ సర్టిఫికేట్ + కన్సాలిడేటెడ్ మార్కుల మెమో (CMM)"],
        "tipEn": "Keep the official university CGPA-to-Percentage letter ready to prevent screening queries.",
        "tipTe": "CGPA ఉంటే యూనివర్సిటీ అధికారిక శాతం మార్పిడి పత్రాన్ని తప్పక జతచేయండి."
      },
      {
        "id": "ov-meeseva-income",
        "nameEn": "MeeSeva Annual Family Income Certificate (< ₹5 Lakh) + Parent ITR / Affidavit",
        "nameTe": "మీసేవ వార్షిక కుటుంబ ఆదాయ పత్రం (< ₹5 లక్షలు) + తల్లిదండ్రుల ITR / అఫిడవిట్",
        "required": true,
        "originalsNeeded": true,
        "attestationEn": "Fresh financial-year MeeSeva Income Certificate showing total family income from all sources strictly below ₹5,00,000",
        "attestationTe": "అన్ని వనరుల నుండి మొత్తం కుటుంబ వార్షిక ఆదాయం ₹5,00,000 లోపు ఉన్న తాజా మీసేవ ఆదాయ పత్రం",
        "alternativesEn": ["No alternative—MeeSeva IC number is verified electronically on ePASS"],
        "alternativesTe": ["ప్రత్యామ్నాయం లేదు—మీసేవ IC నంబర్ ఆన్‌లైన్‌లో ధృవీకరించబడుతుంది"],
        "tipEn": "Only ONE child per family can avail Telangana Overseas Scholarship.",
        "tipTe": "ఒక కుటుంబం నుండి ఒక్క విద్యార్థికి మాత్రమే తెలంగాణ ఓవర్సీస్ స్కాలర్‌షిప్ లభిస్తుంది."
      },
      {
        "id": "ov-caste-nativity",
        "nameEn": "MeeSeva Caste / Minority / EBC Certificate & 7-Year Telangana Nativity Proof",
        "nameTe": "మీసేవ కుల / మైనారిటీ / EBC పత్రం & 7 ఏళ్ల తెలంగాణ స్థానికత రుజువు",
        "required": true,
        "originalsNeeded": true,
        "attestationEn": "Digital MeeSeva Caste/Community Certificate + 7-year Study/Residence Certificates + Student Aadhaar & Bank Passbook (50–150 KB JPG)",
        "attestationTe": "డిజిటల్ మీసేవ కుల/మైనారిటీ పత్రం + 7 ఏళ్ల స్టడీ/నివాస పత్రాలు + ఆధార్ & బ్యాంక్ పాస్‌బుక్ (50–150 KB JPG)",
        "alternativesEn": ["EBC applicants submit MeeSeva EBC/EWS + Income Certificate"],
        "alternativesTe": ["EBC విద్యార్థులు మీసేవ EBC/EWS & ఆదాయ పత్రం సమర్పించాలి"],
        "tipEn": "Bank account must be a nationalized/scheduled Indian bank account linked to the student's Aadhaar.",
        "tipTe": "బ్యాంక్ ఖాతా విద్యార్థి ఆధార్‌కు లింక్ అయిన భారతీయ జాతీయ బ్యాంక్ ఖాతా అయి ఉండాలి."
      }
    ],
    "stepsJson": [
      {
        "order": 1,
        "titleEn": "Prepare All Scans in 50–150 KB JPG Format",
        "titleTe": "అన్ని పత్రాలను 50–150 KB JPG ఫార్మాట్‌లో సిద్ధం చేసుకోండి",
        "detailEn": "ePASS Overseas strictly rejects oversized PDFs/photos. Compress Passport, I-20/Offer, GRE/IELTS, MeeSeva IC/CND, and CMM to 50–150 KB JPGs in CivicEase Prep Studio.",
        "detailTe": "ePASS పోర్టల్ పెద్ద ఫైళ్లను అంగీకరించదు. CivicEase ప్రెప్ స్టూడియోలో అన్ని పత్రాలను 50–150 KB JPG లుగా మార్చుకోండి."
      },
      {
        "order": 2,
        "titleEn": "Apply Online on telanganaepass.cgg.gov.in During the Bi-Annual Window",
        "titleTe": "telanganaepass.cgg.gov.in లో విదేశీ స్కాలర్‌షిప్ విండోలో దరఖాస్తు చేయండి",
        "detailEn": "Open Overseas Scholarship Services (Fall / Spring notification), enter MeeSeva IC/CND numbers, upload JPGs, and print your acknowledgement.",
        "detailTe": "ఓవర్సీస్ స్కాలర్‌షిప్ సెక్షన్‌లో మీసేవ IC/CND నంబర్లు నింపి, JPG ఫైళ్లు అప్‌లోడ్ చేసి రసీదు ప్రింట్ తీసుకోండి."
      },
      {
        "order": 3,
        "titleEn": "Attend State Level Screening Committee Verification & Claim Installments",
        "titleTe": "రాష్ట్ర స్థాయి కమిటీ పరిశీలనకు హాజరై రెండు వాయిదాలుగా గ్రాంట్ పొందండి",
        "detailEn": "Present originals during screening; upon selection, ₹10 lakh releases upon landing/enrollment proof and the second ₹10 lakh upon 1st-semester pass marks.",
        "detailTe": "అసలు పత్రాలతో కమిటీ పరిశీలన పూర్తి చేయండి; ఎంపిక తర్వాత యూనివర్సిటీ చేరినప్పుడు ₹10 లక్షలు, మొదటి సెమిస్టర్ పాస్ తర్వాత రెండో ₹10 లక్షలు విడుదల అవుతాయి."
      }
    ],
    "rejectionTrapsJson": [
      {
        "id": "ov-trap-file-size",
        "titleEn": "Portal Upload Failure Due to Oversized Scans (>150 KB) or Wrong Format",
        "titleTe": "150 KB కంటే పెద్ద ఫైళ్లు లేదా తప్పు ఫార్మాట్ వల్ల అప్‌లోడ్ ఫెయిల్ అవ్వడం",
        "whyEn": "Telangana ePASS Overseas enforces tight 50–150 KB JPG upload caps and rejects multi-MB phone photos silently or with timeout errors.",
        "whyTe": "ePASS ఓవర్సీస్ పోర్టల్ 50–150 KB JPG ఫైళ్లను మాత్రమే తీసుకుంటుంది—పెద్ద ఫోన్ ఫోటోలు అప్‌లోడ్ కావు.",
        "fixEn": "Use CivicEase Prep Studio (Single Compressed JPG, custom 100 KB target) for every document before filling the form.",
        "fixTe": "ఫారమ్ నింపే ముందే CivicEase ప్రెప్ స్టూడియోలో ప్రతి పత్రాన్ని 100 KB JPG గా కంప్రెస్ చేసి ఉంచుకోండి.",
        "severity": "high"
      },
      {
        "id": "ov-trap-second-child",
        "titleEn": "Second Child from the Same Family or Conditional Offer Submission",
        "titleTe": "ఒకే కుటుంబంలో రెండవ సంతానం లేదా కండిషనల్ ఆఫర్ లెటర్‌తో దరఖాస్తు చేయడం",
        "whyEn": "Government rules strictly restrict the ₹20 lakh grant to ONE child per family and require an Unconditional Admission Letter.",
        "whyTe": "ఒక కుటుంబంలో ఒక్కరికి మాత్రమే ఈ గ్రాంట్ వర్తిస్తుంది మరియు అన్‌కండిషనల్ అడ్మిషన్ లెటర్ తప్పనిసరి.",
        "fixEn": "Confirm no sibling previously received the scheme and obtain your final unconditional I-20 / CAS / CoE before applying.",
        "fixTe": "తోబుట్టువులు గతంలో ఈ పథకం పొందలేదని నిర్ధారించుకుని, ఫైనల్ అన్‌కండిషనల్ ఆఫర్ లెటర్‌తోనే దరఖాస్తు చేయండి.",
        "severity": "high"
      }
    ],
    "isActive": true
  }
];
