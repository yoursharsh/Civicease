/**
 * Reconciled backend seed catalog entries (35 guides) matching the reviewed
 * frontend 50-guide offline catalog so standalone and connected API modes serve
 * identical service slugs, bilingual metadata, decision trees, fees, and steps.
 *
 * Explicit frontend-to-backend category mapping (preserves Prisma ServiceCategory enum):
 *   identity        -> IDENTITY
 *   transport       -> TRANSPORT
 *   meeseva         -> CERTIFICATES
 *   utilities-msme  -> CERTIFICATES
 *   students        -> SCHOLARSHIPS
 *   ts-welfare      -> WELFARE
 *   central-welfare -> WELFARE
 *   health          -> HEALTHCARE
 */
import type { SeedServiceBlueprint } from './seedData.js';

type RawSeedService = Omit<SeedServiceBlueprint, 'lastVerifiedAt'> & { lastVerifiedAt: string };

const RAW_EXPANDED_SERVICES_C: readonly RawSeedService[] = [
  {
    "slug": "digilocker-setup",
    "category": "IDENTITY",
    "titleEn": "DigiLocker Setup & Official Document Pull",
    "titleTe": "డిజిలాకర్ సెటప్ & అధికారిక పత్రాల డౌన్‌లోడ్",
    "summaryEn": "Create your free Aadhaar-linked DigiLocker account and pull legally valid digital originals (SSC/Inter Memos, Driving Licence, RC, PAN, and Telangana MeeSeva certificates) directly from official issuers.",
    "summaryTe": "ఆధార్‌తో మీ ఉచిత డిజిలాకర్ ఖాతాను సృష్టించి, SSC/ఇంటర్ మెమోలు, డ్రైవింగ్ లైసెన్స్, RC, పాన్ మరియు తెలంగాణ మీసేవ సర్టిఫికేట్లను నేరుగా అధికారిక పోర్టల్ నుండి చట్టబద్ధ డిజిటల్ ఒరిజినల్స్‌గా పొందండి.",
    "officialPortalUrl": "https://www.digilocker.gov.in",
    "estimatedTimeEn": "Instant – 1 day (real-time issuer pull)",
    "estimatedTimeTe": "తక్షణం – 1 రోజు (నేరుగా సర్వర్ నుండి డౌన్‌లోడ్)",
    "searchAliases": [
      "digilocker",
      "digi locker",
      "issued documents",
      "digital dl",
      "ssc memo digilocker",
      "డిజిలాకర్",
      "meity",
      "డిజిటల్ లాకర్"
    ],
    "lastVerifiedAt": "2026-12-01T00:00:00.000Z",
    "decisionTreeJson": [
      {
        "id": "accountStage",
        "questionEn": "Do you already have a DigiLocker account?",
        "questionTe": "మీకు ఇప్పటికే డిజిలాకర్ ఖాతా ఉందా?",
        "options": [
          {
            "value": "new",
            "labelEn": "New Account Setup",
            "labelTe": "కొత్త ఖాతా సృష్టించాలి",
            "hintEn": "First-time signup using Aadhaar OTP",
            "hintTe": "ఆధార్ OTP తో మొదటిసారి నమోదు"
          },
          {
            "value": "pullDocs",
            "labelEn": "Already Have Account (Pull Docs)",
            "labelTe": "ఖాతా ఉంది (పత్రాలు డౌన్‌లోడ్ చేయాలి)",
            "hintEn": "Fetch official certificates into Issued Documents",
            "hintTe": "ఇష్యూడ్ డాక్యుమెంట్స్‌లోకి అధికారిక పత్రాలు తెచ్చుకోండి"
          }
        ]
      },
      {
        "id": "docNeed",
        "questionEn": "Which official documents do you want to pull?",
        "questionTe": "మీరు ఏ అధికారిక పత్రాలను పొందాలనుకుంటున్నారు?",
        "options": [
          {
            "value": "education",
            "labelEn": "10th / Inter / Degree Memos",
            "labelTe": "10వ తరగతి / ఇంటర్ / డిగ్రీ మెమోలు"
          },
          {
            "value": "transportId",
            "labelEn": "Driving Licence / RC / PAN",
            "labelTe": "డ్రైవింగ్ లైసెన్స్ / RC / పాన్"
          },
          {
            "value": "meeseva",
            "labelEn": "Telangana MeeSeva Certificates",
            "labelTe": "తెలంగాణ మీసేవ సర్టిఫికేట్లు"
          }
        ]
      }
    ],
    "feesJson": [
      {
        "id": "dl-free",
        "labelEn": "Official DigiLocker Account & Document Pull Fee",
        "labelTe": "అధికారిక డిజిలాకర్ ఖాతా & పత్రాల డౌన్‌లోడ్ ఫీజు",
        "amountInr": 0,
        "breakdownEn": "₹0 — DigiLocker signup, Aadhaar verification, and unlimited official document pulls are 100% free under MeitY.",
        "breakdownTe": "₹0 — డిజిలాకర్ ఖాతా తెరవడం, ఆధార్ ధృవీకరణ మరియు అధికారిక పత్రాలు డౌన్‌లోడ్ చేయడం 100% ఉచితం.",
        "noteEn": "Never pay ₹100–₹200 at cyber cafes for creating a DigiLocker account.",
        "noteTe": "డిజిలాకర్ ఖాతా కోసం సైబర్ కేఫేలలో ₹100–₹200 చెల్లించకండి."
      }
    ],
    "documentsJson": [
      {
        "id": "dl-aadhaar-mobile",
        "nameEn": "Aadhaar Number Linked to Active Mobile Number",
        "nameTe": "యాక్టివ్ మొబైల్ నంబర్‌కు లింక్ అయిన ఆధార్ నంబర్",
        "required": true,
        "originalsNeeded": false,
        "attestationEn": "OTP verification via UIDAI registered mobile",
        "attestationTe": "UIDAI రిజిస్టర్డ్ మొబైల్ ద్వారా OTP ధృవీకరణ",
        "alternativesEn": [
          "If mobile is not linked, update mobile at nearest Aadhaar Seva Kendra first (₹50)"
        ],
        "alternativesTe": [
          "మొబైల్ లింక్ కాకపోతే ముందుగా సమీప ఆధార్ సేవా కేంద్రంలో మొబైల్ అప్‌డేట్ చేయించండి (₹50)"
        ],
        "tipEn": "Your DigiLocker Name and Date of Birth automatically lock to your Aadhaar details.",
        "tipTe": "మీ డిజిలాకర్ పేరు మరియు పుట్టిన తేదీ ఆటోమేటిక్‌గా ఆధార్ ప్రకారమే సేవ్ అవుతాయి."
      },
      {
        "id": "dl-edu-roll",
        "nameEn": "SSC / Inter Hall Ticket Number & Passing Year",
        "nameTe": "10వ తరగతి / ఇంటర్ హాల్ టికెట్ నంబర్ & పాస్ అయిన సంవత్సరం",
        "required": true,
        "originalsNeeded": false,
        "attestationEn": "Digital fetch from TS BSE / TS BIE / CBSE / University NAD",
        "attestationTe": "TS BSE / TS BIE / CBSE / యూనివర్సిటీ NAD నుండి డిజిటల్ ఫెచ్",
        "alternativesEn": [
          "University Registration Number for Degree/Provisional certificates"
        ],
        "alternativesTe": [
          "డిగ్రీ/ప్రొవిజనల్ కోసం యూనివర్సిటీ రిజిస్ట్రేషన్ నంబర్"
        ],
        "tipEn": "Select 'Board of Secondary Education, Telangana' or 'TSBIE' under Search Documents.",
        "tipTe": "Search Documents లో 'Board of Secondary Education, Telangana' లేదా 'TSBIE' ఎంచుకోండి.",
        "when": {
          "docNeed": [
            "education"
          ]
        }
      },
      {
        "id": "dl-transport-details",
        "nameEn": "Driving Licence Number / Vehicle Reg No. / PAN Number",
        "nameTe": "డ్రైవింగ్ లైసెన్స్ నంబర్ / వాహన నంబర్ / పాన్ నంబర్",
        "required": true,
        "originalsNeeded": false,
        "attestationEn": "Pull from Ministry of Road Transport (MoRTH) or Income Tax Dept",
        "attestationTe": "MoRTH లేదా ఆదాయపు పన్ను శాఖ నుండి నేరుగా పొందండి",
        "alternativesEn": [
          "Chassis number (last 5 digits) for Vehicle RC pull"
        ],
        "alternativesTe": [
          "వాహన RC కోసం ఛాసిస్ నంబర్ చివరి 5 అంకెలు"
        ],
        "tipEn": "Traffic police across India legally accept DigiLocker Issued DL & RC under MV Act rules.",
        "tipTe": "డిజిలాకర్ Issued Documents లో ఉన్న DL & RC లను ట్రాఫిక్ పోలీసులు చట్టబద్ధంగా ఆమోదించాలి.",
        "when": {
          "docNeed": [
            "transportId"
          ]
        }
      },
      {
        "id": "dl-meeseva-appno",
        "nameEn": "Telangana MeeSeva Application / Certificate Number",
        "nameTe": "తెలంగాణ మీసేవ అప్లికేషన్ / సర్టిఫికేట్ నంబర్",
        "required": true,
        "originalsNeeded": false,
        "attestationEn": "Select 'Telangana' → 'Meeseva Department' in DigiLocker",
        "attestationTe": "డిజిలాకర్‌లో 'Telangana' → 'Meeseva Department' ఎంచుకోండి",
        "alternativesEn": [
          "Transaction ID printed on your MeeSeva acknowledgement receipt"
        ],
        "alternativesTe": [
          "మీసేవ రసీదుపై ఉన్న ట్రాన్సాక్షన్ ఐడి"
        ],
        "tipEn": "Works for approved Income, Caste, Residence, and Birth/Death certificates.",
        "tipTe": "ఆమోదించబడిన ఆదాయ, కుల, నివాస మరియు జనన/మరణ పత్రాలకు పనిచేస్తుంది.",
        "when": {
          "docNeed": [
            "meeseva"
          ]
        }
      }
    ],
    "stepsJson": [
      {
        "order": 1,
        "titleEn": "Register on digilocker.gov.in (or Official App)",
        "titleTe": "digilocker.gov.in లో లేదా అధికారిక యాప్‌లో నమోదు చేయండి",
        "detailEn": "Click 'Sign Up', enter your exact name, DOB, gender, mobile number, and set a 6-digit security PIN.",
        "detailTe": "'Sign Up' నొక్కి ఆధార్‌లో ఉన్నట్లే పేరు, పుట్టిన తేదీ, మొబైల్ నంబర్ ఇచ్చి 6-అంకెల పిన్ సెట్ చేయండి.",
        "when": {
          "accountStage": [
            "new"
          ]
        }
      },
      {
        "order": 2,
        "titleEn": "Verify Aadhaar via UIDAI OTP",
        "titleTe": "UIDAI OTP తో ఆధార్ ధృవీకరించండి",
        "detailEn": "Enter your 12-digit Aadhaar number and verify with the SMS OTP so your Aadhaar card appears in Issued Documents.",
        "detailTe": "12-అంకెల ఆధార్ నంబర్ ఇచ్చి SMS OTP తో ధృవీకరించండి; మీ ఆధార్ Issued Documents లోకి వస్తుంది.",
        "when": {
          "accountStage": [
            "new"
          ]
        }
      },
      {
        "order": 3,
        "titleEn": "Search Official Issuer & Pull Document",
        "titleTe": "అధికారిక శాఖను వెతికి పత్రాన్ని పొందండి",
        "detailEn": "Open 'Search Documents', choose the relevant issuer (TS SSC / TSBIE / MoRTH / Income Tax / Telangana MeeSeva), enter your document ID, give consent, and click 'Get Document'.",
        "detailTe": "'Search Documents' లో సంబంధిత శాఖను ఎంచుకొని మీ నంబర్ ఇచ్చి 'Get Document' నొక్కండి."
      },
      {
        "order": 4,
        "titleEn": "Download Digitally Signed PDF from 'Issued Documents'",
        "titleTe": "'Issued Documents' నుండి డిజిటల్ సంతకం గల PDF డౌన్‌లోడ్ చేయండి",
        "detailEn": "Always share or show certificates from 'Issued Documents' (marked with the blue verified tick)—legally valid as originals under Rule 9A of IT Rules 2016.",
        "detailTe": "బ్లూ వెరిఫైడ్ టిక్ ఉన్న 'Issued Documents' లోని పత్రాలే ఒరిజినల్స్‌తో సమానంగా చట్టబద్ధంగా చెల్లుతాయి."
      }
    ],
    "rejectionTrapsJson": [
      {
        "id": "dl-trap-drive-vs-issued",
        "titleEn": "Uploading Photo Scans to 'DigiLocker Drive' Instead of Pulling Issued Docs",
        "titleTe": "'Issued Documents' బదులు 'Drive' లో ఫోటోలు అప్‌లోడ్ చేయడం",
        "whyEn": "Self-uploaded scans in Drive do NOT carry the issuer's cryptographic digital signature and are rejected by traffic police and exam verification officers.",
        "whyTe": "Drive లో మీరే అప్‌లోడ్ చేసిన ఫోటోలకు అధికారిక డిజిటల్ సంతకం ఉండదు కాబట్టి అధికారులు తిరస్కరిస్తారు.",
        "fixEn": "Always fetch documents via 'Search Documents' so they land in the 'Issued Documents' tab.",
        "fixTe": "ఎల్లప్పుడూ 'Search Documents' ద్వారానే పత్రాలను 'Issued Documents' లోకి పొందండి.",
        "severity": "high"
      },
      {
        "id": "dl-trap-name-mismatch",
        "titleEn": "Name or DOB Mismatch Between Aadhaar and Board/RTA Record",
        "titleTe": "ఆధార్ మరియు బోర్డ్/RTA రికార్డుల మధ్య పేరు లేదా పుట్టిన తేదీ తేడా",
        "whyEn": "DigiLocker matches your Aadhaar name and DOB against the issuer database; even a surname initial order mismatch can return 'No Record Found'.",
        "whyTe": "ఆధార్ మరియు మార్క్స్ మెమో/లైసెన్స్ పేరులో చిన్న తేడా ఉన్నా 'No Record Found' అని వస్తుంది.",
        "fixEn": "Check exact spelling on your Aadhaar first; if different, update Aadhaar demographic details at myaadhaar.uidai.gov.in.",
        "fixTe": "ముందుగా ఆధార్ పేరు సరిగ్గా ఉందో చూసుకొని అవసరమైతే myaadhaar.uidai.gov.in లో సవరించండి.",
        "severity": "medium"
      }
    ]
  },
  {
    "slug": "apaar-abc-student-id",
    "category": "IDENTITY",
    "titleEn": "APAAR / ABC Student ID (One Nation, One Student ID)",
    "titleTe": "APAAR / ABC విద్యార్థి ఐడి (వన్ నేషన్, వన్ స్టూడెంట్ ఐడి)",
    "summaryEn": "Generate your free 12-digit APAAR / Academic Bank of Credits (ABC) Student ID—covering both the school UDISE+ parental-consent flow and the college DigiLocker/ABC instant path.",
    "summaryTe": "స్కూల్ విద్యార్థుల కోసం UDISE+ తల్లిదండ్రుల సమ్మతి విధానం మరియు కాలేజీ విద్యార్థుల కోసం డిజిలాకర్/ABC పోర్టల్ ద్వారా ఉచిత 12-అంకెల APAAR / ABC స్టూడెంట్ ఐడిని పొందండి.",
    "officialPortalUrl": "https://apaar.education.gov.in",
    "estimatedTimeEn": "College (DigiLocker/ABC): Instant • School (UDISE+): 1–7 days",
    "estimatedTimeTe": "కాలేజీ (డిజిలాకర్/ABC): తక్షణం • స్కూల్ (UDISE+): 1–7 రోజులు",
    "searchAliases": [
      "apaar",
      "apaar id",
      "abc id",
      "academic bank of credits",
      "one nation one student id",
      "udise",
      "అపార్ ఐడి",
      "pen number"
    ],
    "lastVerifiedAt": "2026-12-01T00:00:00.000Z",
    "decisionTreeJson": [
      {
        "id": "studentLevel",
        "questionEn": "Which education level is the student in?",
        "questionTe": "విద్యార్థి ఏ స్థాయిలో చదువుతున్నారు?",
        "options": [
          {
            "value": "school",
            "labelEn": "School (Class 1–12 via UDISE+)",
            "labelTe": "స్కూల్ (1–12 తరగతులు — UDISE+)",
            "hintEn": "Generated by school after signed parent consent",
            "hintTe": "తల్లిదండ్రుల సమ్మతి ఫారమ్ తర్వాత స్కూల్ జారీ చేస్తుంది"
          },
          {
            "value": "college",
            "labelEn": "College / University (DigiLocker / ABC)",
            "labelTe": "కాలేజీ / యూనివర్సిటీ (డిజిలాకర్ / ABC)",
            "hintEn": "Self-generated online at abc.gov.in / DigiLocker",
            "hintTe": "abc.gov.in లేదా డిజిలాకర్‌లో స్వయంగా పొందవచ్చు"
          }
        ]
      },
      {
        "id": "aadhaarMatch",
        "questionEn": "Does the student's Aadhaar Name & DOB exactly match school/college records?",
        "questionTe": "విద్యార్థి ఆధార్ పేరు & పుట్టిన తేదీ స్కూల్/కాలేజీ రికార్డులతో సరిపోలుతున్నాయా?",
        "options": [
          {
            "value": "matched",
            "labelEn": "Yes — Exact Match",
            "labelTe": "అవును — సరిగ్గా సరిపోలుతున్నాయి"
          },
          {
            "value": "mismatch",
            "labelEn": "No — Spelling / DOB Differs",
            "labelTe": "కాదు — పేరు / పుట్టిన తేదీలో తేడా ఉంది"
          }
        ]
      }
    ],
    "feesJson": [
      {
        "id": "apaar-free",
        "labelEn": "Official APAAR / ABC ID Generation Fee",
        "labelTe": "అధికారిక APAAR / ABC ఐడి ఫీజు",
        "amountInr": 0,
        "breakdownEn": "₹0 — Ministry of Education issues APAAR and ABC IDs completely free of charge.",
        "breakdownTe": "₹0 — కేంద్ర విద్యా మంత్రిత్వ శాఖ APAAR మరియు ABC ఐడిలను పూర్తిగా ఉచితంగా జారీ చేస్తుంది.",
        "noteEn": "Do not pay any third-party website or cyber cafe ₹100–₹300 for ABC/APAAR ID generation.",
        "noteTe": "ABC/APAAR ఐడి కోసం ఏ ప్రైవేట్ వెబ్‌సైట్‌కు లేదా ఏజెంట్‌కు డబ్బులు చెల్లించకండి."
      }
    ],
    "documentsJson": [
      {
        "id": "apaar-aadhaar",
        "nameEn": "Student's Aadhaar Card (with Active Linked Mobile)",
        "nameTe": "విద్యార్థి ఆధార్ కార్డు (యాక్టివ్ మొబైల్ లింక్ అయి ఉండాలి)",
        "required": true,
        "originalsNeeded": false,
        "attestationEn": "Copy for school UDISE+ verification; OTP for college DigiLocker",
        "attestationTe": "స్కూల్ UDISE+ కోసం జిరాక్స్; కాలేజీ డిజిలాకర్ కోసం OTP",
        "alternativesEn": [
          "e-Aadhaar PDF downloaded from myaadhaar.uidai.gov.in"
        ],
        "alternativesTe": [
          "myaadhaar.uidai.gov.in నుండి డౌన్‌లోడ్ చేసిన e-Aadhaar PDF"
        ],
        "tipEn": "Student's name, DOB, and gender on Aadhaar are validated directly against UIDAI.",
        "tipTe": "ఆధార్‌లోని పేరు, పుట్టిన తేదీ మరియు లింగం UIDAI తో నేరుగా తనిఖీ అవుతాయి."
      },
      {
        "id": "apaar-parent-consent",
        "nameEn": "Signed Parental / Guardian Consent Form (UDISE+)",
        "nameTe": "తల్లిదండ్రుల / సంరక్షకుల సంతకం చేసిన సమ్మతి ఫారమ్ (UDISE+)",
        "required": true,
        "originalsNeeded": true,
        "attestationEn": "Physical signed form submitted to school class teacher / headmaster",
        "attestationTe": "సంతకం చేసిన ఫారమ్‌ను స్కూల్ హెడ్‌మాస్టర్ / క్లాస్ టీచర్‌కు ఇవ్వాలి",
        "alternativesEn": [
          "School-provided bilingual APAAR consent slip"
        ],
        "alternativesTe": [
          "స్కూల్ అందించే APAAR సమ్మతి స్లిప్"
        ],
        "tipEn": "Mandatory for all minor students under 18 before the school can trigger UDISE+ APAAR creation.",
        "tipTe": "18 ఏళ్ల లోపు విద్యార్థులకు UDISE+ ద్వారా APAAR ఐడి చేయడానికి తల్లిదండ్రుల సమ్మతి తప్పనిసరి.",
        "when": {
          "studentLevel": [
            "school"
          ]
        }
      },
      {
        "id": "apaar-school-pen",
        "nameEn": "School Admission Record / Permanent Education Number (PEN)",
        "nameTe": "స్కూల్ అడ్మిషన్ రికార్డ్ / పర్మనెంట్ ఎడ్యుకేషన్ నంబర్ (PEN)",
        "required": true,
        "originalsNeeded": false,
        "attestationEn": "Maintained by school on UDISE+ portal",
        "attestationTe": "స్కూల్ UDISE+ పోర్టల్‌లో నిర్వహిస్తుంది",
        "alternativesEn": [
          "School ID card or latest progress report showing exact registered name"
        ],
        "alternativesTe": [
          "స్కూల్ ఐడి కార్డు లేదా రిజిస్టర్డ్ పేరు ఉన్న ప్రోగ్రెస్ కార్డు"
        ],
        "tipEn": "Ask your school operator to verify PEN details match Aadhaar before clicking Generate APAAR.",
        "tipTe": "APAAR జెనరేట్ చేసే ముందే PEN వివరాలు ఆధార్‌తో సరిపోలాయో స్కూల్ ఆపరేటర్‌తో తనిఖీ చేయించండి.",
        "when": {
          "studentLevel": [
            "school"
          ]
        }
      },
      {
        "id": "apaar-college-details",
        "nameEn": "College Roll / Registration Number, Institution Name & Admission Year",
        "nameTe": "కాలేజీ రోల్ / రిజిస్ట్రేషన్ నంబర్, సంస్థ పేరు & అడ్మిషన్ సంవత్సరం",
        "required": true,
        "originalsNeeded": false,
        "attestationEn": "Entered directly inside DigiLocker / abc.gov.in",
        "attestationTe": "డిజిలాకర్ లేదా abc.gov.in లో నేరుగా నమోదు చేయాలి",
        "alternativesEn": [
          "Hall Ticket Number or Provisional Admission Letter"
        ],
        "alternativesTe": [
          "హాల్ టికెట్ నంబర్ లేదా ప్రొవిజనల్ అడ్మిషన్ లెటర్"
        ],
        "tipEn": "Keep your University name handy (e.g., Osmania University, JNTUH, Kakatiya University).",
        "tipTe": "మీ యూనివర్సిటీ పేరు (ఉదా: Osmania University, JNTUH) సిద్ధంగా ఉంచుకోండి.",
        "when": {
          "studentLevel": [
            "college"
          ]
        }
      },
      {
        "id": "apaar-correction-proof",
        "nameEn": "Birth Certificate / 10th Memo (for Aadhaar or UDISE+ Correction)",
        "nameTe": "జనన ధృవీకరణ పత్రం / 10వ తరగతి మెమో (సవరణ కోసం)",
        "required": true,
        "originalsNeeded": true,
        "attestationEn": "Original required at Aadhaar Seva Kendra or school office",
        "attestationTe": "ఆధార్ సేవా కేంద్రం లేదా స్కూల్ ఆఫీసులో ఒరిజినల్ అవసరం",
        "alternativesEn": [
          "Transfer Certificate (TC) or School Bonafide with correct DOB"
        ],
        "alternativesTe": [
          "సరైన పుట్టిన తేదీ ఉన్న TC లేదా బోనఫైడ్ సర్టిఫికేట్"
        ],
        "tipEn": "Fix the demographic mismatch BEFORE requesting APAAR generation so UIDAI validation succeeds on the first try.",
        "tipTe": "APAAR కోసం దరఖాస్తు చేసే ముందే పేరు/పుట్టిన తేదీ తేడాను సరిచేయించండి.",
        "when": {
          "aadhaarMatch": [
            "mismatch"
          ]
        }
      }
    ],
    "stepsJson": [
      {
        "order": 1,
        "titleEn": "Verify Student Name & DOB Match Across Aadhaar and School/College",
        "titleTe": "ఆధార్ మరియు స్కూల్/కాలేజీ రికార్డులలో పేరు & పుట్టిన తేదీ సరిచూసుకోండి",
        "detailEn": "Confirm exact spelling, surname order, and date of birth match across Aadhaar and UDISE+ / University records.",
        "detailTe": "ఆధార్ మరియు స్కూల్/యూనివర్సిటీ రికార్డులలో పేరు, ఇంటిపేరు మరియు పుట్టిన తేదీ ఒకేలా ఉన్నాయో నిర్ధారించుకోండి."
      },
      {
        "order": 2,
        "titleEn": "Submit Signed Parental Consent Form at School",
        "titleTe": "స్కూల్‌లో తల్లిదండ్రుల సంతకం చేసిన సమ్మతి ఫారమ్ ఇవ్వండి",
        "detailEn": "Parents sign the UDISE+ APAAR consent form and submit it with the student's Aadhaar copy to the school. The school validates demographic data on UDISE+ and triggers APAAR ID generation.",
        "detailTe": "తల్లిదండ్రులు సమ్మతి ఫారమ్‌పై సంతకం చేసి ఆధార్ కాపీతో స్కూల్‌లో ఇవ్వండి. స్కూల్ UDISE+ లో ధృవీకరించి APAAR ఐడిని జారీ చేస్తుంది.",
        "when": {
          "studentLevel": [
            "school"
          ]
        }
      },
      {
        "order": 2,
        "titleEn": "Sign In to DigiLocker or abc.gov.in",
        "titleTe": "డిజిలాకర్ లేదా abc.gov.in లో లాగిన్ అవ్వండి",
        "detailEn": "Visit https://www.abc.gov.in (My Account → Student) or open DigiLocker → Search 'APAAR / ABC ID Card', select your University/College, Identity Type (Roll No / Registration No), and Admission Year.",
        "detailTe": "https://www.abc.gov.in లేదా డిజిలాకర్‌లో 'APAAR / ABC ID Card' వెతికి మీ యూనివర్సిటీ, రోల్ నంబర్ మరియు అడ్మిషన్ సంవత్సరం ఇచ్చి Get Document నొక్కండి.",
        "when": {
          "studentLevel": [
            "college"
          ]
        }
      },
      {
        "order": 3,
        "titleEn": "Download 12-Digit APAAR / ABC ID Card from DigiLocker",
        "titleTe": "డిజిలాకర్ నుండి 12-అంకెల APAAR / ABC ఐడి కార్డు డౌన్‌లోడ్ చేయండి",
        "detailEn": "Once generated, your 12-digit APAAR/ABC ID appears under DigiLocker 'Issued Documents'. Share the 12-digit number with your college exam branch or scholarship portal.",
        "detailTe": "మీ 12-అంకెల APAAR/ABC ఐడి డిజిలాకర్ 'Issued Documents' లోకి వస్తుంది. ఆ నంబర్‌ను మీ కాలేజీ ఎగ్జామ్ బ్రాంచ్ లేదా స్కాలర్‌షిప్ పోర్టల్‌లో ఇవ్వండి."
      }
    ],
    "rejectionTrapsJson": [
      {
        "id": "apaar-trap-udise-mismatch",
        "titleEn": "Demographic Validation Failure Due to Aadhaar vs. UDISE+ Mismatch",
        "titleTe": "ఆధార్ మరియు UDISE+ వివరాల తేడా వల్ల ధృవీకరణ విఫలం కావడం",
        "whyEn": "Even a single-letter difference or reversed surname between Aadhaar and school UDISE+ causes automatic UIDAI rejection.",
        "whyTe": "ఆధార్ మరియు స్కూల్ UDISE+ మధ్య ఒక్క అక్షరం తేడా ఉన్నా UIDAI తనిఖీ ఆటోమేటిక్‌గా విఫలమవుతుంది.",
        "fixEn": "Correct the school UDISE+ entry or update Aadhaar first before retrying APAAR generation.",
        "fixTe": "ముందుగా స్కూల్ UDISE+ లో లేదా ఆధార్‌లో పేరు సరిచేయించిన తర్వాతే APAAR కోసం ప్రయత్నించండి.",
        "severity": "high"
      },
      {
        "id": "apaar-trap-wrong-university",
        "titleEn": "Selecting Affiliated College Instead of Parent University on ABC Portal",
        "titleTe": "ABC పోర్టల్‌లో యూనివర్సిటీ బదులు వేరే సంస్థ పేరు ఎంచుకోవడం",
        "whyEn": "Many Telangana degree/engineering colleges award degrees through JNTUH, Osmania, or Kakatiya University—picking an unlisted college name fails credit sync.",
        "whyTe": "తెలంగాణలో చాలా కాలేజీలు JNTUH, ఉస్మానియా లేదా కాకతీయ యూనివర్సిటీ కింద ఉంటాయి; తప్పు సంస్థ ఎంచుకుంటే క్రెడిట్స్ సింక్ కావు.",
        "fixEn": "Confirm with your college exam cell whether to select the Autonomous College name or Parent University on abc.gov.in.",
        "fixTe": "abc.gov.in లో మీ అటానమస్ కాలేజీ పేరు ఎంచుకోవాలో లేక యూనివర్సిటీ పేరు ఎంచుకోవాలో కాలేజీ ఎగ్జామ్ సెల్‌లో నిర్ధారించుకోండి.",
        "severity": "medium"
      }
    ]
  },
  {
    "slug": "telangana-ews-certificate",
    "category": "CERTIFICATES",
    "titleEn": "EWS / EBC Certificate — Telangana MeeSeva",
    "titleTe": "EWS / EBC ధృవీకరణ పత్రం — తెలంగాణ మీసేవ",
    "summaryEn": "Apply for the Telangana 10% Economically Weaker Section (EWS / EBC) Certificate via MeeSeva—covering the ₹8 lakh annual family income rule, land/flat asset ceilings, and ₹45 official fee.",
    "summaryTe": "₹8 లక్షల వార్షిక కుటుంబ ఆదాయం మరియు ఆస్తి పరిమితుల ప్రకారం తెలంగాణ 10% EWS / EBC ధృవీకరణ పత్రాన్ని అధికారిక ₹45 మీసేవ ఫీజుతో పొందే పూర్తి మార్గదర్శి.",
    "officialPortalUrl": "https://ts.meeseva.telangana.gov.in",
    "estimatedTimeEn": "7–15 working days (MRO / Tahsildar field inquiry)",
    "estimatedTimeTe": "7–15 పని రోజులు (తహసీల్దార్ / MRO పరిశీలన)",
    "searchAliases": [
      "ews",
      "ebc",
      "ews certificate",
      "economically weaker section",
      "8 lakh income",
      "ఈడబ్ల్యూఎస్",
      "oc ews",
      "10 percent reservation"
    ],
    "lastVerifiedAt": "2026-12-01T00:00:00.000Z",
    "decisionTreeJson": [
      {
        "id": "purpose",
        "questionEn": "Where will you submit this EWS certificate?",
        "questionTe": "ఈ EWS సర్టిఫికేట్‌ను ఎక్కడ ఉపయోగించబోతున్నారు?",
        "options": [
          {
            "value": "central",
            "labelEn": "Central Govt Jobs / JEE / NEET / UPSC",
            "labelTe": "కేంద్ర ప్రభుత్వ ఉద్యోగాలు / JEE / NEET / UPSC",
            "hintEn": "Requires strict Income + Asset EWS format",
            "hintTe": "ఆదాయం + ఆస్తి పరిమితుల EWS ఫార్మాట్ అవసరం"
          },
          {
            "value": "state",
            "labelEn": "Telangana State Admissions / TS EAPCET / Jobs",
            "labelTe": "తెలంగాణ రాష్ట్ర అడ్మిషన్లు / TS EAPCET / ఉద్యోగాలు",
            "hintEn": "Telangana MeeSeva EWS / EBC format",
            "hintTe": "తెలంగాణ మీసేవ EWS / EBC ఫార్మాట్"
          }
        ]
      },
      {
        "id": "familyAssets",
        "questionEn": "Does your family meet the EWS income (< ₹8L) & asset ceilings?",
        "questionTe": "మీ కుటుంబం ₹8 లక్షల ఆదాయం & ఆస్తి పరిమితుల లోపు ఉందా?",
        "options": [
          {
            "value": "eligible",
            "labelEn": "Yes — Under ₹8L & Within Asset Limits",
            "labelTe": "అవును — ₹8 లక్షలు & ఆస్తి పరిమితి లోపు ఉంది"
          },
          {
            "value": "checkLimits",
            "labelEn": "Need Asset Limit Checklist",
            "labelTe": "ఆస్తి పరిమితుల వివరాలు చూడాలి"
          }
        ]
      }
    ],
    "feesJson": [
      {
        "id": "ews-meeseva-fee",
        "labelEn": "Telangana MeeSeva Official Application Fee",
        "labelTe": "తెలంగాణ మీసేవ అధికారిక దరఖాస్తు ఫీజు",
        "amountInr": 45,
        "breakdownEn": "₹45 statutory Telangana MeeSeva service charge (check receipt for exact Category-B printout fee; never pay ₹500–₹1,500 to brokers).",
        "breakdownTe": "₹45 అధికారిక తెలంగాణ మీసేవ ఛార్జీ (రసీదుపై ముద్రించిన మొత్తమే చెల్లించండి; బ్రోకర్లకు ₹500–₹1,500 ఇవ్వకండి).",
        "noteEn": "Notary stamp paper for self-declaration affidavit is separate (typically ₹20–₹50).",
        "noteTe": "సెల్ఫ్-డిక్లరేషన్ అఫిడవిట్ స్టాంప్ పేపర్ ఖర్చు అదనం (సాధారణంగా ₹20–₹50)."
      }
    ],
    "documentsJson": [
      {
        "id": "ews-app-form",
        "nameEn": "Signed MeeSeva EWS / EBC Application Form",
        "nameTe": "సంతకం చేసిన మీసేవ EWS / EBC దరఖాస్తు ఫారమ్",
        "required": true,
        "originalsNeeded": true,
        "attestationEn": "Signed by applicant (or parent for minor); upload PDF ≤ 200 KB",
        "attestationTe": "దరఖాస్తుదారు (లేదా మైనర్ అయితే తల్లిదండ్రులు) సంతకం చేయాలి; PDF ≤ 200 KB",
        "alternativesEn": [
          "Available at any Telangana MeeSeva counter or downloadable on ts.meeseva.telangana.gov.in"
        ],
        "alternativesTe": [
          "ఏదైనా మీసేవ కేంద్రంలో లేదా ts.meeseva.telangana.gov.in లో లభిస్తుంది"
        ],
        "tipEn": "Clearly tick whether you need Central Format (Income & Asset) or State EWS format.",
        "tipTe": "కేంద్ర ఫార్మాట్ (Income & Asset) లేదా రాష్ట్ర ఫార్మాట్ స్పష్టంగా టిక్ చేయండి."
      },
      {
        "id": "ews-income-proof",
        "nameEn": "Valid Financial-Year Income Proof (< ₹8,00,000 Gross Annual Family Income)",
        "nameTe": "ప్రస్తుత ఆర్థిక సంవత్సరం ఆదాయ రుజువు (₹8,00,000 లోపు కుటుంబ ఆదాయం)",
        "required": true,
        "originalsNeeded": true,
        "attestationEn": "Current-year Telangana Income Certificate or ITR / Form 16 / Salary Slips",
        "attestationTe": "ప్రస్తుత సంవత్సరం ఆదాయ పత్రం లేదా ITR / ఫారమ్ 16 / శాలరీ స్లిప్పులు",
        "alternativesEn": [
          "Ration Card + Parent Income Affidavit for agricultural/unorganized families"
        ],
        "alternativesTe": [
          "రైతు/అసంఘటిత కుటుంబాలకు రేషన్ కార్డు + తల్లిదండ్రుల ఆదాయ అఫిడవిట్"
        ],
        "tipEn": "Gross annual income includes parents, applicant, and siblings under 18 from salary, agriculture, business, and profession combined.",
        "tipTe": "తల్లిదండ్రులు, దరఖాస్తుదారు మరియు 18 ఏళ్ల లోపు తోబుట్టువుల అన్ని ఆదాయ వనరులు కలిపి ₹8 లక్షల లోపు ఉండాలి."
      },
      {
        "id": "ews-asset-affidavit",
        "nameEn": "Notarized EWS Income & Asset Self-Declaration Affidavit",
        "nameTe": "నోటరీ చేసిన EWS ఆదాయం & ఆస్తి స్వీయ ధృవీకరణ అఫిడవిట్",
        "required": true,
        "originalsNeeded": true,
        "attestationEn": "On ₹20 Non-Judicial Stamp Paper confirming OC status & asset ceilings",
        "attestationTe": "₹20 నాన్-జుడీషియల్ స్టాంప్ పేపర్‌పై OC స్థితి & ఆస్తి పరిమితుల ధృవీకరణ",
        "alternativesEn": [
          "Signed Self-Declaration Form attached with MeeSeva EWS application"
        ],
        "alternativesTe": [
          "మీసేవ EWS ఫారమ్‌తో జతచేసిన సెల్ఫ్-డిక్లరేషన్ ఫారమ్"
        ],
        "tipEn": "Must confirm: < 5 acres agricultural land, < 1,000 sq ft residential flat, < 100 sq yd plot in notified municipality (< 200 sq yd non-notified).",
        "tipTe": "5 ఎకరాల లోపు వ్యవసాయ భూమి, 1,000 చ.అ. లోపు ఫ్లాట్, మున్సిపాలిటీలో 100 గజాల లోపు ప్లాట్ ఉండాలని నిర్ధారించాలి."
      },
      {
        "id": "ews-id-address",
        "nameEn": "Applicant & Parents' Aadhaar Cards + Residence Proof",
        "nameTe": "దరఖాస్తుదారు & తల్లిదండ్రుల ఆధార్ కార్డులు + నివాస రుజువు",
        "required": true,
        "originalsNeeded": true,
        "attestationEn": "Self-attested photocopies + originals for verification",
        "attestationTe": "సెల్ఫ్-అటెస్టెడ్ జిరాక్స్ + తనిఖీ కోసం ఒరిజినల్స్",
        "alternativesEn": [
          "Ration Card, Electricity Bill, or Property Tax Receipt for local address"
        ],
        "alternativesTe": [
          "స్థానిక చిరునామా కోసం రేషన్ కార్డు, కరెంట్ బిల్లు లేదా ఇంటి పన్ను రసీదు"
        ],
        "tipEn": "Passport photo must be recent JPEG < 50 KB with plain light background.",
        "tipTe": "పాస్‌పోర్ట్ సైజు ఫోటో JPEG < 50 KB మరియు స్పష్టమైన బ్యాక్‌గ్రౌండ్‌తో ఉండాలి."
      },
      {
        "id": "ews-community-proof",
        "nameEn": "10th Memo / Transfer Certificate (TC) Confirming General (OC) Category",
        "nameTe": "జనరల్ (OC) కేటగిరీని నిర్ధారించే 10వ తరగతి మెమో / TC",
        "required": true,
        "originalsNeeded": true,
        "attestationEn": "Self-attested copy showing caste column as OC / Non-Reserved",
        "attestationTe": "కుల కాలమ్‌లో OC / అన్‌రిజర్వ్‌డ్ అని ఉన్న సెల్ఫ్-అటెస్టెడ్ జిరాక్స్",
        "alternativesEn": [
          "School Bonafide / Study Certificate mentioning community"
        ],
        "alternativesTe": [
          "కమ్యూనిటీ వివరాలు ఉన్న స్కూల్ బోనఫైడ్ / స్టడీ సర్టిఫికేట్"
        ],
        "tipEn": "EWS is exclusively for candidates NOT covered under SC, ST, or BC reservations.",
        "tipTe": "SC, ST, BC రిజర్వేషన్ పరిధిలోకి రాని జనరల్ (OC) అభ్యర్థులకు మాత్రమే EWS వర్తిస్తుంది."
      }
    ],
    "stepsJson": [
      {
        "order": 1,
        "titleEn": "Verify All 4 EWS Eligibility Thresholds First",
        "titleTe": "ముందుగా 4 EWS అర్హత నిబంధనలను సరిచూసుకోండి",
        "detailEn": "Confirm your family is General (OC), gross annual income is below ₹8 lakh, agricultural land is under 5 acres, residential flat is under 1,000 sq ft, and residential plot is under 100 sq yd (notified municipality) / 200 sq yd (non-notified).",
        "detailTe": "మీ కుటుంబం OC అని, వార్షిక ఆదాయం ₹8 లక్షల లోపు, వ్యవసాయ భూమి 5 ఎకరాల లోపు, ఫ్లాట్ 1,000 చ.అ. లోపు మరియు ప్లాట్ 100/200 గజాల లోపు ఉందని నిర్ధారించుకోండి."
      },
      {
        "order": 2,
        "titleEn": "Submit Application & Scan Bundle at Nearest MeeSeva Centre",
        "titleTe": "సమీప మీసేవ కేంద్రంలో దరఖాస్తు & పత్రాలు సమర్పించండి",
        "detailEn": "Hand over your filled EWS application, Income proof, notarized asset affidavit, Aadhaar, and TC. Pay the official ₹45 fee and collect the printed Transaction ID receipt.",
        "detailTe": "పూర్తి చేసిన ఫారమ్, ఆదాయ రుజువు, నోటరీ అఫిడవిట్, ఆధార్ మరియు TC ఇచ్చి ₹45 అధికారిక ఫీజు చెల్లించి ట్రాన్సాక్షన్ ఐడి రసీదు తీసుకోండి."
      },
      {
        "order": 3,
        "titleEn": "Complete Mandal Revenue Inspector (RI) Verification",
        "titleTe": "మండల రెవెన్యూ ఇన్‌స్పెక్టర్ (RI) విచారణ పూర్తి చేయండి",
        "detailEn": "Keep originals ready if the Mandal RI / Tahsildar office calls for field or office verification of your income and property declarations.",
        "detailTe": "మండల RI / తహసీల్దార్ కార్యాలయం విచారణకు పిలిస్తే ఒరిజినల్ పత్రాలతో హాజరుకండి."
      },
      {
        "order": 4,
        "titleEn": "Collect Digitally Signed EWS Certificate",
        "titleTe": "డిజిటల్ సంతకం గల EWS సర్టిఫికేట్ పొందండి",
        "detailEn": "Track status on ts.meeseva.telangana.gov.in using your Transaction ID; once approved by the Tahsildar, collect the printed certificate at MeeSeva or pull it into DigiLocker.",
        "detailTe": "ts.meeseva.telangana.gov.in లో స్టేటస్ చూసి తహసీల్దార్ ఆమోదం తర్వాత మీసేవ నుండి లేదా డిజిలాకర్ నుండి సర్టిఫికేట్ తీసుకోండి."
      }
    ],
    "rejectionTrapsJson": [
      {
        "id": "ews-trap-asset-breach",
        "titleEn": "Exceeding Any Single Asset Ceiling Even When Income Is Below ₹8 Lakh",
        "titleTe": "ఆదాయం ₹8 లక్షల లోపు ఉన్నా ఆస్తి పరిమితి మించడం",
        "whyEn": "Owning 5+ acres of agricultural land OR a flat of 1,000+ sq ft automatically disqualifies EWS regardless of low annual income.",
        "whyTe": "ఆదాయం తక్కువగా ఉన్నా 5 ఎకరాల కంటే ఎక్కువ భూమి లేదా 1,000 చ.అ. ఫ్లాట్ ఉంటే EWS అనర్హత అవుతుంది.",
        "fixEn": "Check combined family property holdings across all locations in India before submitting the affidavit.",
        "fixTe": "అఫిడవిట్ ఇచ్చే ముందే కుటుంబం పేరుమీద ఉన్న మొత్తం భూమి మరియు ఇళ్ల విస్తీర్ణాన్ని సరిచూసుకోండి.",
        "severity": "high"
      },
      {
        "id": "ews-trap-wrong-fy",
        "titleEn": "Using an Expired Previous-Financial-Year EWS Certificate",
        "titleTe": "గత ఆర్థిక సంవత్సరం గడువు ముగిసిన EWS సర్టిఫికేట్ వాడటం",
        "whyEn": "EWS certificates are valid only for the specific Financial Year (April 1 – March 31) based on the prior year's income; exam boards reject outdated FY certificates.",
        "whyTe": "EWS సర్టిఫికేట్ ఆ ఆర్థిక సంవత్సరానికి (ఏప్రిల్ 1 – మార్చి 31) మాత్రమే చెల్లుతుంది; పాత సర్టిఫికేట్లను పరీక్ష బోర్డులు తిరస్కరిస్తాయి.",
        "fixEn": "Apply for a fresh EWS certificate after April 1 each year before counselling or recruitment verification.",
        "fixTe": "ప్రతి ఏటా ఏప్రిల్ 1 తర్వాత కొత్త EWS సర్టిఫికేట్ తీసుకొని కౌన్సెలింగ్‌కు సిద్ధంగా ఉంచుకోండి.",
        "severity": "high"
      }
    ]
  },
  {
    "slug": "telangana-death-certificate",
    "category": "CERTIFICATES",
    "titleEn": "Death Certificate — GHMC / CDMA / MeeSeva",
    "titleTe": "మరణ ధృవీకరణ పత్రం — GHMC / CDMA / మీసేవ",
    "summaryEn": "Register a death and obtain certified Death Certificate copies across GHMC, Telangana Municipalities (CDMA), and Gram Panchayats—₹0 for timely registration within 21 days and ₹45 for certified MeeSeva copies.",
    "summaryTe": "GHMC, తెలంగాణ మున్సిపాలిటీలు (CDMA) మరియు గ్రామ పంచాయతీలలో మరణ నమోదు & సర్టిఫైడ్ కాపీల కోసం పూర్తి మార్గదర్శి — 21 రోజుల్లో నమోదు ₹0, మీసేవ కాపీ ఫీజు ₹45.",
    "officialPortalUrl": "https://ts.meeseva.telangana.gov.in",
    "estimatedTimeEn": "7–15 working days (longer if >1 year RDO order required)",
    "estimatedTimeTe": "7–15 పని రోజులు (ఏడాది దాటితే RDO ఆర్డర్‌కు అదనపు సమయం)",
    "searchAliases": [
      "death",
      "death certificate",
      "ghmc death",
      "cdma death",
      "form 4",
      "మరణ ధృవీకరణ",
      "rdo order",
      "డెత్ సర్టిఫికేట్"
    ],
    "lastVerifiedAt": "2026-12-01T00:00:00.000Z",
    "decisionTreeJson": [
      {
        "id": "delayWindow",
        "questionEn": "When did the death occur?",
        "questionTe": "మరణం ఎప్పుడు సంభవించింది?",
        "options": [
          {
            "value": "within21",
            "labelEn": "Within 21 Days (Timely — ₹0 Registration)",
            "labelTe": "21 రోజుల లోపు (సకాలంలో — ₹0 నమోదు)"
          },
          {
            "value": "21to365",
            "labelEn": "21 Days to 1 Year (Delayed Affidavit)",
            "labelTe": "21 రోజుల నుండి 1 సంవత్సరం లోపు"
          },
          {
            "value": "over1yr",
            "labelEn": "Over 1 Year Ago (Late RDO Order)",
            "labelTe": "1 సంవత్సరం దాటింది (RDO ఆర్డర్ అవసరం)"
          }
        ]
      },
      {
        "id": "placeOfDeath",
        "questionEn": "Where did the death take place?",
        "questionTe": "మరణం ఎక్కడ సంభవించింది?",
        "options": [
          {
            "value": "hospital",
            "labelEn": "Hospital (Form 4 Medical Certificate)",
            "labelTe": "ఆసుపత్రిలో (ఫారమ్ 4 మెడికల్ సర్టిఫికేట్)"
          },
          {
            "value": "home",
            "labelEn": "At Home (Form 4A / Burial Receipt)",
            "labelTe": "ఇంట్లో (ఫారమ్ 4A / దహన సంస్కార రసీదు)"
          }
        ]
      }
    ],
    "feesJson": [
      {
        "id": "death-timely-reg",
        "labelEn": "Statutory Timely Registration (Within 21 Days)",
        "labelTe": "సకాలంలో అధికారిక మరణ నమోదు (21 రోజుల్లో)",
        "amountInr": 0,
        "breakdownEn": "₹0 — Reporting and first registration within 21 days is free under the Registration of Births & Deaths Act.",
        "breakdownTe": "₹0 — జనన మరణ నమోదు చట్టం ప్రకారం 21 రోజుల్లోపు నమోదు పూర్తిగా ఉచితం.",
        "when": {
          "delayWindow": [
            "within21"
          ]
        }
      },
      {
        "id": "death-meeseva-copy",
        "labelEn": "Certified MeeSeva Copy / Application Charge",
        "labelTe": "మీసేవ సర్టిఫైడ్ కాపీ / దరఖాస్తు ఫీజు",
        "amountInr": 45,
        "breakdownEn": "₹45 per certified Death Certificate printout via Telangana MeeSeva / GHMC / CDMA.",
        "breakdownTe": "తెలంగాణ మీసేవ / GHMC / CDMA ద్వారా ప్రతి సర్టిఫైడ్ మరణ పత్రం కాపీకి ₹45.",
        "noteEn": "Never pay ₹1,000–₹3,000 to middlemen for standard Death Certificate copies.",
        "noteTe": "సాధారణ మరణ ధృవీకరణ పత్రం కోసం దళారులకు ₹1,000–₹3,000 చెల్లించకండి."
      }
    ],
    "documentsJson": [
      {
        "id": "death-hospital-form4",
        "nameEn": "Hospital Medical Certification of Cause of Death (Form 4) & Discharge Summary",
        "nameTe": "ఆసుపత్రి మరణ కారణ మెడికల్ సర్టిఫికేట్ (ఫారమ్ 4) & డిశ్చార్జ్ సమ్మరీ",
        "required": true,
        "originalsNeeded": true,
        "attestationEn": "Stamped & signed by attending doctor / hospital registrar",
        "attestationTe": "చికిత్స చేసిన డాక్టర్ / ఆసుపత్రి రిజిస్ట్రార్ సంతకం & స్టాంప్",
        "alternativesEn": [
          "Hospital Death Summary + Burial/Cremation Ground Receipt"
        ],
        "alternativesTe": [
          "ఆసుపత్రి డెత్ సమ్మరీ + శ్మశాన వాటిక రసీదు"
        ],
        "tipEn": "Most GHMC & municipal hospitals upload Form 4 digitally to the portal within 3–5 days; ask for the hospital acknowledgement slip.",
        "tipTe": "చాలా GHMC మరియు మున్సిపల్ ఆసుపత్రులు 3–5 రోజుల్లోనే పోర్టల్‌లో ఫారమ్ 4 అప్‌లోడ్ చేస్తాయి.",
        "when": {
          "placeOfDeath": [
            "hospital"
          ]
        }
      },
      {
        "id": "death-home-proof",
        "nameEn": "Doctor's Death Certificate (Form 4A) & Cremation / Burial Ground Receipt",
        "nameTe": "డాక్టర్ మరణ ధృవీకరణ (ఫారమ్ 4A) & దహన / ఖనన రసీదు",
        "required": true,
        "originalsNeeded": true,
        "attestationEn": "Original receipt from authorized graveyard/crematorium + 2 witness signatures",
        "attestationTe": "అధికారిక శ్మశాన వాటిక రసీదు + ఇద్దరు సాక్షుల సంతకాలు",
        "alternativesEn": [
          "Gram Panchayat Secretary / Ward Officer Spot Verification Report"
        ],
        "alternativesTe": [
          "గ్రామ పంచాయతీ సెక్రటరీ / వార్డు అధికారి పరిశీలన నివేదిక"
        ],
        "tipEn": "Ensure the deceased's exact name and date of death are written clearly on the burial receipt.",
        "tipTe": "శ్మశాన వాటిక రసీదుపై మరణించిన వారి పేరు మరియు తేదీ స్పష్టంగా రాయించండి.",
        "when": {
          "placeOfDeath": [
            "home"
          ]
        }
      },
      {
        "id": "death-deceased-id",
        "nameEn": "Deceased Person's Aadhaar Card / Voter ID / Ration Card",
        "nameTe": "మరణించిన వారి ఆధార్ కార్డు / ఓటర్ ఐడి / రేషన్ కార్డు",
        "required": true,
        "originalsNeeded": false,
        "attestationEn": "Clear photocopy matching bank/property name spelling",
        "attestationTe": "బ్యాంక్/ఆస్తి పత్రాలతో సరిపోలే స్పష్టమైన జిరాక్స్",
        "alternativesEn": [
          "PAN Card, Passport, or Pension PPO booklet"
        ],
        "alternativesTe": [
          "పాన్ కార్డు, పాస్‌పోర్ట్ లేదా పెన్షన్ PPO పుస్తకం"
        ],
        "tipEn": "Match the exact spelling from Aadhaar/Bank records—errors here block bank claims and Family Member Certificates later.",
        "tipTe": "ఆధార్/బ్యాంక్ రికార్డుల్లో ఉన్నట్లే పేరు స్పెల్లింగ్ ఇవ్వండి; తప్పు ఉంటే తర్వాత బ్యాంక్ క్లెయిమ్స్ ఆగిపోతాయి."
      },
      {
        "id": "death-informant-id",
        "nameEn": "Informant / Applicant Family Member's Aadhaar Card & Application Form",
        "nameTe": "దరఖాస్తు చేసే కుటుంబ సభ్యుని ఆధార్ కార్డు & దరఖాస్తు ఫారమ్",
        "required": true,
        "originalsNeeded": true,
        "attestationEn": "Self-attested copy + signed MeeSeva form (PDF ≤ 200 KB)",
        "attestationTe": "సెల్ఫ్-అటెస్టెడ్ జిరాక్స్ + సంతకం చేసిన మీసేవ ఫారమ్ (PDF ≤ 200 KB)",
        "alternativesEn": [
          "Voter ID or Driving Licence of the reporting relative"
        ],
        "alternativesTe": [
          "దరఖాస్తుదారుని ఓటర్ ఐడి లేదా డ్రైవింగ్ లైసెన్స్"
        ],
        "tipEn": "Keep 3–5 certified copies when issued—banks, LIC, EPF, and property mutation each ask for an original copy.",
        "tipTe": "సర్టిఫికేట్ వచ్చాక 3–5 సర్టిఫైడ్ కాపీలు తీసుకోండి—బ్యాంక్, LIC, EPF పనులకు ఒరిజినల్స్ అడుగుతారు."
      },
      {
        "id": "death-late-rdo",
        "nameEn": "Non-Availability Certificate (NAC), Notarized Affidavit & RDO Proceedings Order",
        "nameTe": "నాన్-అవైలబిలిటీ సర్టిఫికేట్ (NAC), నోటరీ అఫిడవిట్ & RDO ఆర్డర్",
        "required": true,
        "originalsNeeded": true,
        "attestationEn": "Notarized affidavit on ₹20 stamp paper + RDO / Sub-Divisional Magistrate order",
        "attestationTe": "₹20 స్టాంప్ పేపర్‌పై నోటరీ అఫిడవిట్ + RDO / సబ్-డివిజనల్ మెజిస్ట్రేట్ ఆర్డర్",
        "alternativesEn": [
          "Apply for Late Registration of Death via MeeSeva to route directly to RDO"
        ],
        "alternativesTe": [
          "RDO ఆర్డర్ కోసం మీసేవ ద్వారా Late Registration of Death దరఖాస్తు చేయండి"
        ],
        "tipEn": "Mandatory under Section 13(3) of the RBD Act whenever registration is delayed beyond 1 year.",
        "tipTe": "మరణం జరిగి 1 సంవత్సరం దాటితే సెక్షన్ 13(3) ప్రకారం RDO ప్రొసీడింగ్స్ తప్పనిసరి.",
        "when": {
          "delayWindow": [
            "over1yr"
          ]
        }
      },
      {
        "id": "death-delay-affidavit",
        "nameEn": "Notarized Delay Affidavit Explaining Reason for Late Reporting",
        "nameTe": "ఆలస్య నమోదుకు కారణం తెలిపే నోటరీ అఫిడవిట్",
        "required": true,
        "originalsNeeded": true,
        "attestationEn": "Signed before Notary Public on ₹20 Non-Judicial Stamp Paper",
        "attestationTe": "₹20 స్టాంప్ పేపర్‌పై నోటరీ పబ్లిక్ వద్ద సంతకం చేయించాలి",
        "alternativesEn": [
          "Municipal Registrar / Tahsildar written permission slip"
        ],
        "alternativesTe": [
          "మున్సిపల్ రిజిస్ట్రార్ / తహసీల్దార్ రాతపూర్వక అనుమతి"
        ],
        "tipEn": "Required for deaths reported between 21 days and 1 year after the event.",
        "tipTe": "21 రోజుల నుండి 1 సంవత్సరం లోపు ఆలస్యంగా నమోదు చేసేటప్పుడు ఈ అఫిడవిట్ అవసరం.",
        "when": {
          "delayWindow": [
            "21to365"
          ]
        }
      }
    ],
    "stepsJson": [
      {
        "order": 1,
        "titleEn": "Confirm Registration Jurisdiction (GHMC / Municipality / Gram Panchayat)",
        "titleTe": "నమోదు పరిధిని (GHMC / మున్సిపాలిటీ / గ్రామ పంచాయతీ) నిర్ధారించుకోండి",
        "detailEn": "Death must ALWAYS be registered in the jurisdiction where the death actually occurred (hospital location or home location), not necessarily the permanent home address.",
        "detailTe": "మరణం నిజంగా జరిగిన ప్రాంత పరిధిలోనే (ఆసుపత్రి లేదా ఇల్లు ఉన్న మున్సిపాలిటీ/గ్రామం) నమోదు చేయాలి."
      },
      {
        "order": 2,
        "titleEn": "Submit Registration / Certified Copy Request via MeeSeva, GHMC, or CDMA",
        "titleTe": "మీసేవ, GHMC లేదా CDMA ద్వారా నమోదు / కాపీ కోసం దరఖాస్తు చేయండి",
        "detailEn": "For hospital deaths already uploaded, request certified copies at MeeSeva / ghmc.gov.in / cdma.telangana.gov.in (₹45). For home or delayed deaths, submit Form 4A/cremation receipt and required affidavit.",
        "detailTe": "ఆసుపత్రి అప్‌లోడ్ చేసిన మరణాలకు మీసేవ / ghmc.gov.in / cdma.telangana.gov.in లో ₹45 చెల్లించి కాపీ తీసుకోండి. ఇంటి/ఆలస్య మరణాలకు ఫారమ్ 4A మరియు అఫిడవిట్ సమర్పించండి."
      },
      {
        "order": 3,
        "titleEn": "Complete Registrar / RDO Verification & Download Certified Copy",
        "titleTe": "రిజిస్ట్రార్ / RDO పరిశీలన తర్వాత సర్టిఫైడ్ కాపీ తీసుకోండి",
        "detailEn": "Track your Application Number online; once digitally signed by the Registrar of Births & Deaths, collect QR-verified copies from MeeSeva.",
        "detailTe": "ఆన్‌లైన్‌లో అప్లికేషన్ నంబర్ ట్రాక్ చేసి రిజిస్ట్రార్ డిజిటల్ సంతకం తర్వాత QR కోడ్ ఉన్న కాపీలను మీసేవలో తీసుకోండి."
      }
    ],
    "rejectionTrapsJson": [
      {
        "id": "death-trap-wrong-jurisdiction",
        "titleEn": "Applying in Home District Instead of Where the Death Occurred",
        "titleTe": "మరణం జరిగిన ప్రాంతం బదులు సొంత జిల్లాలో దరఖాస్తు చేయడం",
        "whyEn": "If a patient passed away in a Hyderabad hospital, their home district municipality cannot issue the original Death Certificate.",
        "whyTe": "హైదరాబాద్ ఆసుపత్రిలో మరణిస్తే సొంత జిల్లా మున్సిపాలిటీ ఒరిజినల్ మరణ పత్రం ఇవ్వలేదు.",
        "fixEn": "Always apply in the exact GHMC Circle, Municipality (CDMA), or Gram Panchayat where the hospital or place of death is located.",
        "fixTe": "ఎల్లప్పుడూ మరణం సంభవించిన ఆసుపత్రి లేదా ప్రాంత పరిధిలోని GHMC / మున్సిపాలిటీ / పంచాయతీలోనే దరఖాస్తు చేయండి.",
        "severity": "high"
      },
      {
        "id": "death-trap-spelling",
        "titleEn": "Name Spelling Mismatch with Bank / Insurance / Pension Records",
        "titleTe": "బ్యాంక్ / బీమా / పెన్షన్ రికార్డులతో పేరు స్పెల్లింగ్ తేడా",
        "whyEn": "Even a missing middle initial or different surname spelling causes banks and LIC to reject death claims.",
        "whyTe": "ఇంటిపేరు లేదా అక్షరాలలో చిన్న తేడా ఉన్నా బ్యాంకులు మరియు LIC క్లెయిమ్స్ తిరస్కరిస్తాయి.",
        "fixEn": "Cross-check the hospital Form 4 spelling against Aadhaar and bank passbook BEFORE the Registrar locks the certificate.",
        "fixTe": "రిజిస్ట్రార్ సర్టిఫికేట్ జారీ చేసే ముందే ఆసుపత్రి ఫారమ్ 4 లోని పేరు ఆధార్ & బ్యాంక్ పాస్‌బుక్‌తో సరిపోలుతుందో చూసుకోండి.",
        "severity": "high"
      }
    ]
  },
  {
    "slug": "telangana-family-member-certificate",
    "category": "CERTIFICATES",
    "titleEn": "Family Member Certificate — Telangana MeeSeva",
    "titleTe": "కుటుంబ సభ్యుల ధృవీకరణ పత్రం — తెలంగాణ మీసేవ",
    "summaryEn": "Obtain a Tahsildar/MRO-verified Telangana Family Member Certificate via MeeSeva (₹45 official fee) for family pension, compassionate appointment, bank claims, and welfare benefits.",
    "summaryTe": "కుటుంబ పెన్షన్, కారుణ్య నియామకం, బ్యాంక్ క్లెయిమ్స్ మరియు సంక్షేమ ప్రయోజనాల కోసం తహసీల్దార్ ధృవీకరించే కుటుంబ సభ్యుల పత్రాన్ని అధికారిక ₹45 మీసేవ ఫీజుతో పొందండి.",
    "officialPortalUrl": "https://ts.meeseva.telangana.gov.in",
    "estimatedTimeEn": "15 working days (Mandal RI & Tahsildar field inquiry)",
    "estimatedTimeTe": "15 పని రోజులు (మండల RI & తహసీల్దార్ క్షేత్ర విచారణ)",
    "searchAliases": [
      "family member certificate",
      "family certificate",
      "fmc",
      "legal heir",
      "pension claim",
      "కుటుంబ సభ్యుల పత్రం"
    ],
    "lastVerifiedAt": "2026-12-01T00:00:00.000Z",
    "decisionTreeJson": [
      {
        "id": "claimPurpose",
        "questionEn": "What is the primary purpose of this Family Member Certificate?",
        "questionTe": "ఈ కుటుంబ సభ్యుల పత్రాన్ని ప్రధానంగా దేనికోసం తీసుకుంటున్నారు?",
        "options": [
          {
            "value": "govtService",
            "labelEn": "Govt Employee Pension / Compassionate Job / GPF",
            "labelTe": "ప్రభుత్వ ఉద్యోగి పెన్షన్ / కారుణ్య నియామకం / GPF"
          },
          {
            "value": "welfareBank",
            "labelEn": "Bank / Insurance / Welfare / General Legal Proof",
            "labelTe": "బ్యాంక్ / బీమా / సంక్షేమ పథకాలు / సాధారణ రుజువు"
          }
        ]
      },
      {
        "id": "familyStatus",
        "questionEn": "Who are the surviving family members?",
        "questionTe": "జీవించి ఉన్న కుటుంబ సభ్యులు ఎవరు?",
        "options": [
          {
            "value": "standard",
            "labelEn": "Spouse & Children Only",
            "labelTe": "జీవిత భాగస్వామి & పిల్లలు మాత్రమే"
          },
          {
            "value": "extended",
            "labelEn": "Includes Surviving Parents / Married Daughters",
            "labelTe": "తల్లిదండ్రులు / వివాహిత కుమార్తెలు కూడా ఉన్నారు"
          }
        ]
      }
    ],
    "feesJson": [
      {
        "id": "fmc-meeseva-fee",
        "labelEn": "Telangana MeeSeva Official Application Fee",
        "labelTe": "తెలంగాణ మీసేవ అధికారిక దరఖాస్తు ఫీజు",
        "amountInr": 45,
        "breakdownEn": "₹45 statutory Telangana MeeSeva Category-B service fee (never pay ₹1,500–₹4,000 to middlemen).",
        "breakdownTe": "₹45 అధికారిక తెలంగాణ మీసేవ కేటగిరీ-B ఫీజు (దళారులకు ₹1,500–₹4,000 ఇవ్వకండి).",
        "noteEn": "Notarized affidavit stamp paper is separate (typically ₹20–₹100).",
        "noteTe": "నోటరీ అఫిడవిట్ స్టాంప్ పేపర్ ఖర్చు అదనం (సాధారణంగా ₹20–₹100)."
      }
    ],
    "documentsJson": [
      {
        "id": "fmc-app-form",
        "nameEn": "Signed MeeSeva Family Member Certificate Application Form",
        "nameTe": "సంతకం చేసిన మీసేవ కుటుంబ సభ్యుల పత్రం దరఖాస్తు ఫారమ్",
        "required": true,
        "originalsNeeded": true,
        "attestationEn": "Signed by applicant with full list of surviving family members (PDF ≤ 200 KB)",
        "attestationTe": "జీవించి ఉన్న కుటుంబ సభ్యులందరి వివరాలతో దరఖాస్తుదారు సంతకం (PDF ≤ 200 KB)",
        "alternativesEn": [
          "Collect printed form at nearest Telangana MeeSeva Centre"
        ],
        "alternativesTe": [
          "సమీప తెలంగాణ మీసేవ కేంద్రంలో ఫారమ్ లభిస్తుంది"
        ],
        "tipEn": "List exact names, ages, marital status, and relationship to the deceased matching Aadhaar.",
        "tipTe": "ఆధార్ ప్రకారం కుటుంబ సభ్యులందరి పేర్లు, వయస్సు, వివాహ స్థితి మరియు సంబంధం స్పష్టంగా రాయండి."
      },
      {
        "id": "fmc-death-cert",
        "nameEn": "Certified Death Certificate of the Deceased Head of Family",
        "nameTe": "మరణించిన కుటుంబ పెద్ద యొక్క సర్టిఫైడ్ మరణ ధృవీకరణ పత్రం",
        "required": true,
        "originalsNeeded": true,
        "attestationEn": "QR-verified GHMC / CDMA / Gram Panchayat Death Certificate",
        "attestationTe": "QR కోడ్ గల GHMC / CDMA / గ్రామ పంచాయతీ మరణ ధృవీకరణ పత్రం",
        "alternativesEn": [
          "Hospital Death Summary is NOT accepted—must be official Registrar Death Certificate"
        ],
        "alternativesTe": [
          "ఆసుపత్రి సమ్మరీ సరిపోదు—అధికారిక రిజిస్ట్రార్ మరణ పత్రమే తప్పనిసరి"
        ],
        "tipEn": "If you do not have the Death Certificate yet, complete our Death Certificate guide first.",
        "tipTe": "మరణ పత్రం ఇంకా లేకపోతే ముందుగా మా మరణ ధృవీకరణ పత్రం గైడ్ పూర్తి చేయండి."
      },
      {
        "id": "fmc-notarized-affidavit",
        "nameEn": "Notarized Family Tree & Relationship Affidavit (Non-Judicial Stamp Paper)",
        "nameTe": "నోటరీ చేసిన కుటుంబ సభ్యుల & సంబంధాల అఫిడవిట్ (స్టాంప్ పేపర్)",
        "required": true,
        "originalsNeeded": true,
        "attestationEn": "Executed on ₹20–₹100 Non-Judicial Stamp Paper before a Notary Public",
        "attestationTe": "₹20–₹100 నాన్-జుడీషియల్ స్టాంప్ పేపర్‌పై నోటరీ పబ్లిక్ ముందు చేయించాలి",
        "alternativesEn": [
          "Include No-Objection signatures from adult family members if requested during inquiry"
        ],
        "alternativesTe": [
          "విచారణలో అడిగితే పెద్దలైన కుటుంబ సభ్యుల అంగీకార సంతకాలు జతచేయండి"
        ],
        "tipEn": "Must truthfully list ALL Class-I legal heirs (spouse, sons, daughters including married daughters, and surviving mother).",
        "tipTe": "వివాహిత కుమార్తెలు మరియు జీవించి ఉన్న తల్లితో సహా అందరు వారసుల పేర్లను నిజాయితీగా చేర్చండి."
      },
      {
        "id": "fmc-all-aadhaars",
        "nameEn": "Aadhaar Cards & Passport Photos of All Surviving Family Members",
        "nameTe": "జీవించి ఉన్న కుటుంబ సభ్యులందరి ఆధార్ కార్డులు & పాస్‌పోర్ట్ ఫోటోలు",
        "required": true,
        "originalsNeeded": true,
        "attestationEn": "Self-attested photocopies + originals shown during RI inquiry",
        "attestationTe": "సెల్ఫ్-అటెస్టెడ్ జిరాక్స్ + RI విచారణలో ఒరిజినల్స్ చూపాలి",
        "alternativesEn": [
          "Ration Card / Food Security Card + Voter ID / Birth Certificates for minor children"
        ],
        "alternativesTe": [
          "రేషన్ కార్డు + చిన్న పిల్లలకు జనన పత్రం / స్కూల్ బోనఫైడ్"
        ],
        "tipEn": "Include your Food Security (Ration) Card copy—it is the fastest proof of household relationship for the Mandal RI.",
        "tipTe": "రేషన్ కార్డు కాపీ జతచేస్తే మండల RI పరిశీలన చాలా వేగంగా పూర్తవుతుంది."
      },
      {
        "id": "fmc-govt-service-proof",
        "nameEn": "Deceased's Service Book / Pension PPO / Department Forwarding Letter",
        "nameTe": "మరణించిన వారి సర్వీస్ బుక్ / పెన్షన్ PPO / శాఖ సిఫార్సు లేఖ",
        "required": true,
        "originalsNeeded": false,
        "attestationEn": "Attested copy from Drawing & Disbursing Officer (DDO) / Office Head",
        "attestationTe": "సంబంధిత శాఖ అధికారి (DDO) అటెస్ట్ చేసిన కాపీ",
        "alternativesEn": [
          "Official Employee ID Card + Last Pay Slip"
        ],
        "alternativesTe": [
          "అధికారిక ఉద్యోగి ఐడి కార్డు + చివరి జీతం స్లిప్"
        ],
        "tipEn": "Tahsildars prioritize Family Member Certificates for pension/compassionate claims when the department letter is attached.",
        "tipTe": "సంబంధిత శాఖ లేఖ జతచేస్తే పెన్షన్/కారుణ్య నియామక ఫైళ్లను తహసీల్దార్ త్వరగా పరిశీలిస్తారు.",
        "when": {
          "claimPurpose": [
            "govtService"
          ]
        }
      },
      {
        "id": "fmc-extended-proof",
        "nameEn": "Relationship & Current Address Proofs for Parents / Married Daughters",
        "nameTe": "తల్లిదండ్రులు / వివాహిత కుమార్తెల సంబంధం & చిరునామా రుజువులు",
        "required": true,
        "originalsNeeded": false,
        "attestationEn": "Aadhaar + 10th Memo / Marriage Certificate linking maiden surname",
        "attestationTe": "ఆధార్ + 10వ తరగతి మెమో / పెళ్లికి ముందు ఇంటిపేరు చూపే రుజువు",
        "alternativesEn": [
          "Voter ID or Passport showing father's/husband's name"
        ],
        "alternativesTe": [
          "తండ్రి/భర్త పేరు ఉన్న ఓటర్ ఐడి లేదా పాస్‌పోర్ట్"
        ],
        "tipEn": "Never omit married daughters—they are legal Class-I heirs and omitting them can void the certificate.",
        "tipTe": "వివాహిత కుమార్తెలను ఎప్పుడూ వదిలివేయకండి—వారిని వదిలితే సర్టిఫికేట్ రద్దు అయ్యే ప్రమాదం ఉంది.",
        "when": {
          "familyStatus": [
            "extended"
          ]
        }
      }
    ],
    "stepsJson": [
      {
        "order": 1,
        "titleEn": "Prepare the Notarized Family Tree Affidavit & Document Bundle",
        "titleTe": "నోటరీ కుటుంబ అఫిడవిట్ & పత్రాల ఫోల్డర్ సిద్ధం చేయండి",
        "detailEn": "Gather the official Death Certificate, Ration Card, Aadhaar cards of every surviving member, and execute the notarized affidavit listing all heirs accurately.",
        "detailTe": "అధికారిక మరణ పత్రం, రేషన్ కార్డు, కుటుంబ సభ్యులందరి ఆధార్ కార్డులు మరియు అందరు వారసుల పేర్లతో నోటరీ అఫిడవిట్ సిద్ధం చేయండి."
      },
      {
        "order": 2,
        "titleEn": "Submit Application at Nearest Telangana MeeSeva Centre (₹45)",
        "titleTe": "సమీప తెలంగాణ మీసేవ కేంద్రంలో దరఖాస్తు చేయండి (₹45)",
        "detailEn": "Apply under Revenue Department → 'Family Member Certificate', pay the official ₹45 fee, and collect your Transaction ID acknowledgement slip.",
        "detailTe": "రెవెన్యూ శాఖ → 'Family Member Certificate' కింద దరఖాస్తు చేసి ₹45 అధికారిక ఫీజు చెల్లించి ట్రాన్సాక్షన్ ఐడి రసీదు తీసుకోండి."
      },
      {
        "order": 3,
        "titleEn": "Attend Mandal Revenue Inspector (RI) Field Inquiry & Witness Check",
        "titleTe": "మండల రెవెన్యూ ఇన్‌స్పెక్టర్ (RI) క్షేత్ర విచారణలో పాల్గొనండి",
        "detailEn": "The Mandal RI visits your residence or calls you to the MRO office to verify originals and record statements from 2 local neighbours (Panchanama).",
        "detailTe": "మండల RI మీ ఇంటికి వచ్చి లేదా MRO ఆఫీసుకు పిలిచి ఒరిజినల్స్ తనిఖీ చేసి ఇద్దరు ఇరుగుపొరుగు సాక్షుల వాంగ్మూలం (పంచనామా) నమోదు చేస్తారు."
      },
      {
        "order": 4,
        "titleEn": "Collect Tahsildar-Signed Family Member Certificate",
        "titleTe": "తహసీల్దార్ డిజిటల్ సంతకం గల సర్టిఫికేట్ పొందండి",
        "detailEn": "Track your Transaction ID on ts.meeseva.telangana.gov.in; once the Tahsildar approves after the RI report, collect the QR-verified certificate at MeeSeva.",
        "detailTe": "ts.meeseva.telangana.gov.in లో స్టేటస్ చూసి RI నివేదిక తర్వాత తహసీల్దార్ ఆమోదించగానే మీసేవలో QR కోడ్ ఉన్న సర్టిఫికేట్ తీసుకోండి."
      }
    ],
    "rejectionTrapsJson": [
      {
        "id": "fmc-trap-omitting-heirs",
        "titleEn": "Leaving Out Married Daughters or Surviving Parents from the Affidavit",
        "titleTe": "వివాహిత కుమార్తెలు లేదా జీవించి ఉన్న తల్లిదండ్రుల పేర్లు వదిలివేయడం",
        "whyEn": "During Mandal RI neighbour verification, if an omitted family member is discovered, the Tahsildar immediately rejects the file for suppression of facts.",
        "whyTe": "మండల RI స్థానిక విచారణలో వదిలివేసిన కుటుంబ సభ్యుల వివరాలు తెలిస్తే తహసీల్దార్ వెంటనే దరఖాస్తును తిరస్కరిస్తారు.",
        "fixEn": "List every single surviving family member truthfully in both the MeeSeva form and notarized affidavit.",
        "fixTe": "మీసేవ ఫారమ్ మరియు నోటరీ అఫిడవిట్ రెండింటిలోనూ జీవించి ఉన్న కుటుంబ సభ్యులందరి పేర్లను చేర్చండి.",
        "severity": "high"
      },
      {
        "id": "fmc-trap-property-succession",
        "titleEn": "Confusing MeeSeva Family Member Certificate with a Civil Court Succession Certificate",
        "titleTe": "మీసేవ కుటుంబ సభ్యుల పత్రాన్ని సివిల్ కోర్టు వారసత్వ పత్రంగా భావించడం",
        "whyEn": "Under Telangana G.O.Ms.No. 145, Tahsildars issue Family Member Certificates primarily for govt pension, welfare benefits, and non-disputed administrative claims—NOT disputed immovable property or high-value shares.",
        "whyTe": "తెలంగాణ G.O.Ms.No. 145 ప్రకారం తహసీల్దార్ జారీ చేసే కుటుంబ సభ్యుల పత్రం పెన్షన్, సంక్షేమ & సాధారణ క్లెయిమ్స్‌కు మాత్రమే; వివాదాస్పద ఆస్తులకు సివిల్ కోర్టు సక్సెషన్ సర్టిఫికేట్ అవసరం.",
        "fixEn": "Confirm with your bank/department whether an MRO Family Member Certificate is sufficient before applying.",
        "fixTe": "దరఖాస్తు చేసే ముందే మీ బ్యాంక్ లేదా శాఖకు MRO ఫ్యామిలీ మెంబర్ సర్టిఫికేట్ సరిపోతుందో నిర్ధారించుకోండి.",
        "severity": "medium"
      }
    ]
  },
  {
    "slug": "telangana-gruha-jyothi",
    "category": "WELFARE",
    "titleEn": "Gruha Jyothi (200 Units Free Electricity)",
    "titleTe": "గృహ జ్యోతి (200 యూనిట్ల ఉచిత విద్యుత్)",
    "summaryEn": "Get a zero-rupee monthly electricity bill for domestic consumption up to 200 units under Telangana's Gruha Jyothi guarantee—open to eligible White Ration Card (FSC) owners and tenants (1 domestic meter per family).",
    "summaryTe": "తెలంగాణ గృహ జ్యోతి పథకం కింద అర్హులైన తెల్ల రేషన్ కార్డు (FSC) కుటుంబాలు & అద్దెదారులకు నెలకు 200 యూనిట్ల వరకు సున్నా కరెంట్ బిల్లు పొందే పూర్తి మార్గదర్శి.",
    "officialPortalUrl": "https://prajapalana.telangana.gov.in",
    "estimatedTimeEn": "15–30 days (reflected from next TGSPDCL/TGNPDCL billing cycle)",
    "estimatedTimeTe": "15–30 రోజులు (తదుపరి TGSPDCL/TGNPDCL బిల్లింగ్ సైకిల్ నుండి వర్తిస్తుంది)",
    "searchAliases": [
      "gruha jyothi",
      "200 units free",
      "zero bill",
      "tgspdcl",
      "tgnpdcl",
      "గృహ జ్యోతి",
      "praja palana",
      "ఉచిత కరెంట్"
    ],
    "lastVerifiedAt": "2026-12-01T00:00:00.000Z",
    "decisionTreeJson": [
      {
        "id": "residenceType",
        "questionEn": "Do you live in your own house or a rented house?",
        "questionTe": "మీరు సొంత ఇంట్లో ఉంటున్నారా లేక అద్దె ఇంట్లోనా?",
        "options": [
          {
            "value": "owner",
            "labelEn": "Own House (Domestic Meter)",
            "labelTe": "సొంత ఇల్లు (డొమెస్టిక్ మీటర్)"
          },
          {
            "value": "tenant",
            "labelEn": "Rented House (Tenant with Domestic Meter)",
            "labelTe": "అద్దె ఇల్లు (డొమెస్టిక్ మీటర్ ఉన్న అద్దెదారు)"
          }
        ]
      },
      {
        "id": "appStatus",
        "questionEn": "Have you already submitted the Praja Palana application?",
        "questionTe": "మీరు ఇప్పటికే ప్రజా పాలన దరఖాస్తు సమర్పించారా?",
        "options": [
          {
            "value": "newOrFix",
            "labelEn": "Need to Apply / Link Meter USC No.",
            "labelTe": "కొత్త దరఖాస్తు / మీటర్ USC నంబర్ లింక్ చేయాలి"
          },
          {
            "value": "billNotZero",
            "labelEn": "Applied — Still Getting Non-Zero Bill",
            "labelTe": "దరఖాస్తు చేశాను — ఇంకా సున్నా బిల్లు రావడం లేదు"
          }
        ]
      }
    ],
    "feesJson": [
      {
        "id": "gj-free",
        "labelEn": "Official Gruha Jyothi Registration & Meter Linking Fee",
        "labelTe": "గృహ జ్యోతి అధికారిక నమోదు & మీటర్ లింకింగ్ ఫీజు",
        "amountInr": 0,
        "breakdownEn": "₹0 — Praja Palana / MPDO / Municipal Ward Office registration and USC meter linking are 100% free.",
        "breakdownTe": "₹0 — ప్రజా పాలన / MPDO / మున్సిపల్ వార్డ్ ఆఫీస్‌లో నమోదు మరియు మీటర్ లింకింగ్ పూర్తిగా ఉచితం.",
        "noteEn": "Never pay linemen or middlemen to activate your zero bill.",
        "noteTe": "సున్నా బిల్లు యాక్టివేషన్ కోసం లైన్‌మెన్ లేదా దళారులకు డబ్బులు ఇవ్వకండి."
      }
    ],
    "documentsJson": [
      {
        "id": "gj-fsc",
        "nameEn": "Valid Telangana White Ration Card / Food Security Card (FSC)",
        "nameTe": "చెల్లుబాటు అయ్యే తెలంగాణ తెల్ల రేషన్ కార్డు (FSC)",
        "required": true,
        "originalsNeeded": false,
        "attestationEn": "Copy showing FSC number and applicant's Aadhaar-linked name",
        "attestationTe": "FSC నంబర్ మరియు దరఖాస్తుదారుని పేరు ఉన్న జిరాక్స్",
        "alternativesEn": [
          "EPDS FSC printout downloaded from epds.telangana.gov.in"
        ],
        "alternativesTe": [
          "epds.telangana.gov.in నుండి డౌన్‌లోడ్ చేసిన FSC ప్రింటవుట్"
        ],
        "tipEn": "Only 1 domestic electricity connection per Ration Card family is eligible for Gruha Jyothi.",
        "tipTe": "ఒక రేషన్ కార్డు కుటుంబానికి 1 డొమెస్టిక్ విద్యుత్ కనెక్షన్‌కు మాత్రమే గృహ జ్యోతి వర్తిస్తుంది."
      },
      {
        "id": "gj-aadhaar",
        "nameEn": "Applicant's Aadhaar Card",
        "nameTe": "దరఖాస్తుదారుని ఆధార్ కార్డు",
        "required": true,
        "originalsNeeded": false,
        "attestationEn": "Self-attested copy matching Ration Card member entry",
        "attestationTe": "రేషన్ కార్డులోని పేరుతో సరిపోలే సెల్ఫ్-అటెస్టెడ్ జిరాక్స్",
        "alternativesEn": [
          "e-Aadhaar PDF printout"
        ],
        "alternativesTe": [
          "e-Aadhaar PDF ప్రింటవుట్"
        ],
        "tipEn": "Aadhaar must be active on your Telangana FSC card.",
        "tipTe": "ఆధార్ మీ తెలంగాణ రేషన్ కార్డులో యాక్టివ్‌గా లింక్ అయి ఉండాలి."
      },
      {
        "id": "gj-bill-usc",
        "nameEn": "Latest TGSPDCL / TGNPDCL Electricity Bill (with 9-Digit USC Number)",
        "nameTe": "తాజా TGSPDCL / TGNPDCL కరెంట్ బిల్లు (USC నంబర్‌తో)",
        "required": true,
        "originalsNeeded": false,
        "attestationEn": "Domestic Category LT-1(A)/LT-1(B) bill copy",
        "attestationTe": "డొమెస్టిక్ కేటగిరీ LT-1 బిల్లు కాపీ",
        "alternativesEn": [
          "Meter Service Number / Unique Service Connection (USC) Number slip"
        ],
        "alternativesTe": [
          "మీటర్ సర్వీస్ నంబర్ / USC నంబర్ స్లిప్"
        ],
        "tipEn": "Double-check every digit of the USC number—one wrong digit sends your subsidy to another house.",
        "tipTe": "USC నంబర్ ప్రతి అంకెను సరిచూసుకోండి; ఒక్క అంకె తప్పుపడినా సున్నా బిల్లు రాదు."
      },
      {
        "id": "gj-tenant-proof",
        "nameEn": "Rental Agreement / Tenant Residence Declaration",
        "nameTe": "అద్దె ఒప్పంద పత్రం / అద్దెదారు నివాస ధృవీకరణ",
        "required": false,
        "originalsNeeded": false,
        "attestationEn": "Simple copy of rental agreement or owner consent if requested at MPDO/Ward office",
        "attestationTe": "MPDO/వార్డ్ ఆఫీస్‌లో అడిగితే అద్దె ఒప్పందం కాపీ చూపండి",
        "alternativesEn": [
          "Latest electricity bill of the rented portion (must have separate domestic meter)"
        ],
        "alternativesTe": [
          "అద్దె ఇంటి విడి డొమెస్టిక్ మీటర్ కరెంట్ బిల్లు"
        ],
        "tipEn": "Tenants are eligible even if the meter is in the landlord's name, provided the tenant has a Telangana FSC and a dedicated domestic meter.",
        "tipTe": "మీటర్ ఇంటి యజమాని పేరుమీద ఉన్నా, అద్దెదారుకు తెల్ల రేషన్ కార్డు & విడి మీటర్ ఉంటే గృహ జ్యోతి వర్తిస్తుంది.",
        "when": {
          "residenceType": [
            "tenant"
          ]
        }
      },
      {
        "id": "gj-praja-receipt",
        "nameEn": "Praja Palana Acknowledgement Receipt (for Correction / Re-Linking)",
        "nameTe": "ప్రజా పాలన రసీదు (సవరణ / రీ-లింకింగ్ కోసం)",
        "required": true,
        "originalsNeeded": false,
        "attestationEn": "Original or photo of Praja Palana token number",
        "attestationTe": "ప్రజా పాలన టోకెన్ నంబర్ రసీదు",
        "alternativesEn": [
          "Mobile number used during Praja Palana entry"
        ],
        "alternativesTe": [
          "ప్రజా పాలన నమోదులో ఇచ్చిన మొబైల్ నంబర్"
        ],
        "tipEn": "Carry this to the Praja Palana Helpdesk at your MPDO / GHMC Circle / Municipal Office to fix wrong USC entries.",
        "tipTe": "తప్పు USC నంబర్ సవరించడానికి మీ MPDO / GHMC / మున్సిపల్ ప్రజా పాలన హెల్ప్‌డెస్క్‌కు ఈ రసీదు తీసుకెళ్లండి.",
        "when": {
          "appStatus": [
            "billNotZero"
          ]
        }
      }
    ],
    "stepsJson": [
      {
        "order": 1,
        "titleEn": "Check Existing Status on prajapalana.telangana.gov.in",
        "titleTe": "prajapalana.telangana.gov.in లో మీ దరఖాస్తు స్టేటస్ చూడండి",
        "detailEn": "Verify whether your Praja Palana application is approved and your exact Electricity USC number is linked.",
        "detailTe": "మీ ప్రజా పాలన దరఖాస్తు ఆమోదించబడిందో మరియు సరైన కరెంట్ USC నంబర్ లింక్ అయిందో తనిఖీ చేయండి."
      },
      {
        "order": 2,
        "titleEn": "Visit MPDO / Municipal / GHMC Praja Palana Seva Kendra (Free)",
        "titleTe": "MPDO / మున్సిపల్ / GHMC ప్రజా పాలన సేవా కేంద్రానికి వెళ్లండి (ఉచితం)",
        "detailEn": "Submit your White Ration Card, Aadhaar, and latest domestic electricity bill to register newly or update a changed/wrong USC number.",
        "detailTe": "తెల్ల రేషన్ కార్డు, ఆధార్ మరియు తాజా కరెంట్ బిల్లు ఇచ్చి కొత్తగా నమోదు చేసుకోండి లేదా USC నంబర్ అప్‌డేట్ చేయించండి."
      },
      {
        "order": 3,
        "titleEn": "Verify Zero Bill When Monthly Usage Is ≤ 200 Units",
        "titleTe": "నెలవారీ వినియోగం ≤ 200 యూనిట్లు ఉన్నప్పుడు సున్నా బిల్లు సరిచూసుకోండి",
        "detailEn": "From the next billing cycle, the meter reader prints a ₹0 'Gruha Jyothi' bill whenever total monthly consumption is 200 units or below.",
        "detailTe": "తదుపరి నెల నుండి మీ వినియోగం 200 యూనిట్ల లోపు ఉన్నప్పుడల్లా రీడర్ ₹0 'గృహ జ్యోతి' బిల్లు జారీ చేస్తారు."
      }
    ],
    "rejectionTrapsJson": [
      {
        "id": "gj-trap-over-200",
        "titleEn": "Consuming 201+ Units in a Billing Cycle",
        "titleTe": "ఒక నెలలో 201 యూనిట్లు లేదా అంతకంటే ఎక్కువ వాడటం",
        "whyEn": "If monthly consumption crosses 200 units (even 201 units), the full regular slab bill applies for that month—zero subsidy is deducted.",
        "whyTe": "ఒక నెలలో 201 యూనిట్లు వాడినా ఆ నెలకు పూర్తి సాధారణ బిల్లు చెల్లించాల్సి ఉంటుంది.",
        "fixEn": "Track mid-month meter reading; if you return to ≤ 200 units next month, the ₹0 bill resumes automatically.",
        "fixTe": "నెల మధ్యలో మీటర్ రీడింగ్ చూసుకోండి; మరుసటి నెల మళ్ళీ ≤ 200 యూనిట్లు వాడితే ₹0 బిల్లు తిరిగి వస్తుంది.",
        "severity": "high"
      },
      {
        "id": "gj-trap-wrong-usc",
        "titleEn": "Wrong USC Number Entered or Unpaid Old Arrears",
        "titleTe": "తప్పు USC నంబర్ నమోదు లేదా పాత బకాయిలు",
        "whyEn": "Typo in the 9-digit USC number or commercial meter category prevents automatic zero-bill generation.",
        "whyTe": "USC నంబర్ తప్పుగా నమోదైనా లేదా కమర్షియల్ మీటర్ అయినా సున్నా బిల్లు రాదు.",
        "fixEn": "Update your exact domestic USC number at the local Praja Palana / MPDO counter free of charge.",
        "fixTe": "స్థానిక ప్రజా పాలన / MPDO కేంద్రంలో మీ సరైన డొమెస్టిక్ USC నంబర్‌ను ఉచితంగా అప్‌డేట్ చేయించండి.",
        "severity": "medium"
      }
    ]
  },
  {
    "slug": "telangana-mahalakshmi-scheme",
    "category": "WELFARE",
    "titleEn": "Mahalakshmi Scheme (₹500 LPG & Free Bus)",
    "titleTe": "మహాలక్ష్మి పథకం (₹500 గ్యాస్ & ఉచిత బస్సు)",
    "summaryEn": "Complete guide to both active Mahalakshmi benefits in Telangana: (1) instant zero-ticket TGSRTC bus travel for women, girls & transgenders with Telangana ID, and (2) ₹500 LPG cylinder subsidy for eligible White Ration Card families.",
    "summaryTe": "తెలంగాణ మహాలక్ష్మి పథకం రెండు ప్రయోజనాల పూర్తి మార్గదర్శి: (1) తెలంగాణ మహిళలు, బాలికలు & ట్రాన్స్‌జెండర్లకు ఉచిత TGSRTC బస్సు ప్రయాణం, (2) తెల్ల రేషన్ కార్డు కుటుంబాలకు ₹500 గ్యాస్ సబ్సిడీ.",
    "officialPortalUrl": "https://prajapalana.telangana.gov.in",
    "estimatedTimeEn": "Free Bus: Instant • ₹500 LPG Subsidy: 15–30 days after Praja Palana linking",
    "estimatedTimeTe": "ఉచిత బస్సు: తక్షణం • ₹500 గ్యాస్ సబ్సిడీ: ప్రజా పాలన లింకింగ్ తర్వాత 15–30 రోజులు",
    "searchAliases": [
      "mahalakshmi",
      "500 gas",
      "free bus",
      "tgsrtc",
      "lpg subsidy",
      "మహాలక్ష్మి",
      "tsrtc",
      "zero ticket",
      "ఉచిత బస్సు"
    ],
    "lastVerifiedAt": "2026-12-01T00:00:00.000Z",
    "decisionTreeJson": [
      {
        "id": "benefitTrack",
        "questionEn": "Which Mahalakshmi benefit do you need?",
        "questionTe": "మీకు ఏ మహాలక్ష్మి ప్రయోజనం కావాలి?",
        "options": [
          {
            "value": "lpg",
            "labelEn": "₹500 LPG Gas Cylinder Subsidy",
            "labelTe": "₹500 గ్యాస్ సిలిండర్ సబ్సిడీ"
          },
          {
            "value": "bus",
            "labelEn": "Free TGSRTC Bus Travel (Zero Ticket)",
            "labelTe": "ఉచిత TGSRTC బస్సు ప్రయాణం (జీరో టికెట్)"
          }
        ]
      }
    ],
    "feesJson": [
      {
        "id": "maha-free",
        "labelEn": "Official Scheme Enrollment Fee",
        "labelTe": "అధికారిక పథకం నమోదు ఫీజు",
        "amountInr": 0,
        "breakdownEn": "₹0 — Both TGSRTC Zero Ticket travel and ₹500 LPG subsidy registration via Praja Palana are completely free.",
        "breakdownTe": "₹0 — ఉచిత బస్సు ప్రయాణం మరియు ₹500 గ్యాస్ సబ్సిడీ నమోదు పూర్తిగా ఉచితం.",
        "noteEn": "For ₹500 LPG, pay the standard refill price on delivery; the state subsidy difference credits directly to the Aadhaar-seeded bank account.",
        "noteTe": "₹500 గ్యాస్ కోసం డెలివరీ సమయంలో సాధారణ ధర చెల్లిస్తే, సబ్సిడీ తేడా నేరుగా బ్యాంక్ ఖాతాలో జమ అవుతుంది."
      }
    ],
    "documentsJson": [
      {
        "id": "maha-bus-id",
        "nameEn": "Original Telangana Residence Photo ID (Aadhaar / Voter ID / DL / PAN with TS Address)",
        "nameTe": "తెలంగాణ చిరునామా ఉన్న ఒరిజినల్ ఫోటో ఐడి (ఆధార్ / ఓటర్ ఐడి / DL)",
        "required": true,
        "originalsNeeded": true,
        "attestationEn": "Show original card (or DigiLocker verified ID) to TGSRTC bus conductor",
        "attestationTe": "TGSRTC కండక్టర్‌కు ఒరిజినల్ కార్డు లేదా డిజిలాకర్ ఐడి చూపాలి",
        "alternativesEn": [
          "School/College ID + Aadhaar copy for young girls"
        ],
        "alternativesTe": [
          "చిన్న బాలికలకు స్కూల్/కాలేజీ ఐడి + ఆధార్"
        ],
        "tipEn": "Valid on TGSRTC Palle Velugu, Express, City Ordinary, and Metro Express buses within Telangana borders.",
        "tipTe": "తెలంగాణ పరిధిలోని పల్లె వెలుగు, ఎక్స్‌ప్రెస్, సిటీ ఆర్డినరీ & మెట్రో ఎక్స్‌ప్రెస్ బస్సుల్లో వర్తిస్తుంది.",
        "when": {
          "benefitTrack": [
            "bus"
          ]
        }
      },
      {
        "id": "maha-lpg-fsc",
        "nameEn": "Telangana White Ration Card / Food Security Card (FSC)",
        "nameTe": "తెలంగాణ తెల్ల రేషన్ కార్డు (FSC)",
        "required": true,
        "originalsNeeded": false,
        "attestationEn": "Active FSC card with applicant listed as family member",
        "attestationTe": "దరఖాస్తుదారు పేరు ఉన్న యాక్టివ్ FSC కార్డు",
        "alternativesEn": [
          "EPDS FSC printout from epds.telangana.gov.in"
        ],
        "alternativesTe": [
          "epds.telangana.gov.in ప్రింటవుట్"
        ],
        "tipEn": "Annual eligible cylinder quota is based on the household's average past 3-year LPG refill consumption.",
        "tipTe": "కుటుంబ గత 3 ఏళ్ల సగటు గ్యాస్ వినియోగం ప్రకారం సబ్సిడీ సిలిండర్ల సంఖ్య నిర్ణయిస్తారు.",
        "when": {
          "benefitTrack": [
            "lpg"
          ]
        }
      },
      {
        "id": "maha-lpg-book",
        "nameEn": "Active Domestic LPG Consumer Number / Gas Passbook (Indane / HP / BharatGas)",
        "nameTe": "యాక్టివ్ డొమెస్టిక్ LPG కన్స్యూమర్ నంబర్ / గ్యాస్ పాస్‌బుక్",
        "required": true,
        "originalsNeeded": false,
        "attestationEn": "Must have Aadhaar e-KYC completed at your gas agency",
        "attestationTe": "మీ గ్యాస్ ఏజెన్సీలో ఆధార్ e-KYC పూర్తయి ఉండాలి",
        "alternativesEn": [
          "Latest LPG cash memo showing 17-digit LPG ID"
        ],
        "alternativesTe": [
          "17-అంకెల LPG ఐడి ఉన్న తాజా గ్యాస్ బిల్లు"
        ],
        "tipEn": "Complete biometric e-KYC at your Indane/HP/BharatGas agency so DBT subsidy never bounces.",
        "tipTe": "సబ్సిడీ ఆగిపోకుండా ఉండటానికి మీ గ్యాస్ ఏజెన్సీలో బయోమెట్రిక్ e-KYC పూర్తి చేయండి.",
        "when": {
          "benefitTrack": [
            "lpg"
          ]
        }
      },
      {
        "id": "maha-lpg-bank",
        "nameEn": "Aadhaar-Seeded (NPCI DBT) Bank Account of the LPG Connection Holder",
        "nameTe": "LPG కనెక్షన్ దారుని ఆధార్-సీడెడ్ (NPCI DBT) బ్యాంక్ ఖాతా",
        "required": true,
        "originalsNeeded": false,
        "attestationEn": "Must be active for PAHAL / DBTL LPG subsidy credit",
        "attestationTe": "PAHAL / DBTL సబ్సిడీ జమకు యాక్టివ్‌గా ఉండాలి",
        "alternativesEn": [
          "India Post Payments Bank (IPPB) Aadhaar-linked account"
        ],
        "alternativesTe": [
          "ఇండియా పోస్ట్ పేమెంట్స్ బ్యాంక్ (IPPB) ఖాతా"
        ],
        "tipEn": "The subsidy difference between the market refill price and ₹500 is credited directly via DBT after cylinder delivery.",
        "tipTe": "సిలిండర్ డెలివరీ అయ్యాక ₹500 పోను మిగిలిన సబ్సిడీ మొత్తం నేరుగా బ్యాంక్ ఖాతాలో జమ అవుతుంది.",
        "when": {
          "benefitTrack": [
            "lpg"
          ]
        }
      }
    ],
    "stepsJson": [
      {
        "order": 1,
        "titleEn": "Board Any Eligible TGSRTC Bus & Show Telangana Photo ID",
        "titleTe": "అర్హమైన TGSRTC బస్సు ఎక్కి తెలంగాణ ఐడి చూపండి",
        "detailEn": "Show your original Telangana Aadhaar / Voter ID / DL to the conductor and collect your ₹0 Zero Ticket (keep it until you alight).",
        "detailTe": "కండక్టర్‌కు ఒరిజినల్ తెలంగాణ ఆధార్/ఓటర్ ఐడి చూపి ₹0 జీరో టికెట్ తీసుకోండి (దిగే వరకు జాగ్రత్తగా ఉంచుకోండి).",
        "when": {
          "benefitTrack": [
            "bus"
          ]
        }
      },
      {
        "order": 1,
        "titleEn": "Complete LPG Biometric e-KYC & Verify Praja Palana Entry",
        "titleTe": "గ్యాస్ ఏజెన్సీలో e-KYC పూర్తి చేసి ప్రజా పాలన స్టేటస్ చూడండి",
        "detailEn": "Ensure your LPG connection has active Aadhaar e-KYC at your distributor and verify your Praja Palana application on prajapalana.telangana.gov.in.",
        "detailTe": "మీ గ్యాస్ ఏజెన్సీలో e-KYC పూర్తి చేసి prajapalana.telangana.gov.in లో మీ దరఖాస్తు స్టేటస్ సరిచూసుకోండి.",
        "when": {
          "benefitTrack": [
            "lpg"
          ]
        }
      },
      {
        "order": 2,
        "titleEn": "Update Missing LPG Consumer ID at MPDO / Municipal Praja Palana Desk",
        "titleTe": "MPDO / మున్సిపల్ ప్రజా పాలన కేంద్రంలో LPG నంబర్ అప్‌డేట్ చేయండి",
        "detailEn": "If your LPG subsidy hasn't credited, visit your local MPDO / GHMC Circle Praja Palana desk with your White Ration Card, Aadhaar, and LPG passbook to link the exact 17-digit LPG ID.",
        "detailTe": "సబ్సిడీ రాకపోతే తెల్ల రేషన్ కార్డు, ఆధార్, గ్యాస్ పాస్‌బుక్‌తో MPDO / GHMC ప్రజా పాలన డెస్క్‌లో 17-అంకెల LPG ఐడి లింక్ చేయించండి.",
        "when": {
          "benefitTrack": [
            "lpg"
          ]
        }
      }
    ],
    "rejectionTrapsJson": [
      {
        "id": "maha-trap-ekyc-missing",
        "titleEn": "Pending Gas Agency e-KYC or Inactive NPCI Bank Mapping",
        "titleTe": "గ్యాస్ ఏజెన్సీ e-KYC పెండింగ్ లేదా NPCI బ్యాంక్ లింక్ లేకపోవడం",
        "whyEn": "Even if approved under Praja Palana, OMCs cannot credit the ₹500 subsidy difference without completed gas agency e-KYC and active DBT bank seeding.",
        "whyTe": "ప్రజా పాలనలో ఆమోదం ఉన్నా గ్యాస్ ఏజెన్సీ e-KYC మరియు NPCI బ్యాంక్ లింక్ లేకపోతే సబ్సిడీ జమ కాదు.",
        "fixEn": "Complete free biometric e-KYC at your Indane/HP/BharatGas agency and verify DBT status at your bank.",
        "fixTe": "మీ గ్యాస్ ఏజెన్సీలో ఉచిత e-KYC పూర్తి చేసి బ్యాంక్‌లో NPCI సీడింగ్ నిర్ధారించుకోండి.",
        "severity": "high"
      }
    ]
  },
  {
    "slug": "telangana-indiramma-indlu",
    "category": "WELFARE",
    "titleEn": "Indiramma Indlu Housing Scheme",
    "titleTe": "ఇందిరమ్మ ఇండ్లు గృహ నిర్మాణ పథకం",
    "summaryEn": "Apply and track ₹5 lakh staged housing construction assistance across 4 milestones (foundation, walls/plinth, roof slab, completion) for eligible Telangana own-plot (L1) and landless (L2) homeless families.",
    "summaryTe": "అర్హులైన సొంత స్థలం (L1) మరియు భూమి లేని (L2) తెలంగాణ కుటుంబాలకు 4 దశల్లో ₹5 లక్షల ఇందిరమ్మ ఇండ్ల నిర్మాణ సాయం పొందే పూర్తి మార్గదర్శి.",
    "officialPortalUrl": "https://indirammaindlu.telangana.gov.in",
    "estimatedTimeEn": "30–60 days (Gram Sabha / Ward verification & sanction)",
    "estimatedTimeTe": "30–60 రోజులు (గ్రామ సభ / వార్డ్ పరిశీలన & మంజూరు)",
    "searchAliases": [
      "indiramma indlu",
      "indiramma housing",
      "5 lakh house",
      "ఇందిరమ్మ ఇండ్లు",
      "ts housing",
      "ఇల్లు పథకం"
    ],
    "lastVerifiedAt": "2026-12-01T00:00:00.000Z",
    "decisionTreeJson": [
      {
        "id": "plotStatus",
        "questionEn": "Which beneficiary category applies to your family?",
        "questionTe": "మీ కుటుంబం ఏ కేటగిరీలోకి వస్తుంది?",
        "options": [
          {
            "value": "l1_own_plot",
            "labelEn": "L1 — Own Residential Plot (Need ₹5L Build Grant)",
            "labelTe": "L1 — సొంత స్థలం ఉంది (₹5 లక్షల నిర్మాణ సాయం)"
          },
          {
            "value": "l2_landless",
            "labelEn": "L2 — Landless / Homeless (Need House Site + ₹5L)",
            "labelTe": "L2 — స్థలం లేని నిరుపేదలు (స్థలం + ₹5 లక్షలు)"
          }
        ]
      }
    ],
    "feesJson": [
      {
        "id": "ind-free",
        "labelEn": "Official Indiramma Indlu Application & Survey Fee",
        "labelTe": "ఇందిరమ్మ ఇండ్లు అధికారిక దరఖాస్తు & సర్వే ఫీజు",
        "amountInr": 0,
        "breakdownEn": "₹0 — Praja Palana application, official field verification, and staged ₹5 lakh DBT disbursement are 100% free.",
        "breakdownTe": "₹0 — ప్రజా పాలన దరఖాస్తు, అధికారుల ఫీల్డ్ సర్వే మరియు 4 దశల ₹5 లక్షల DBT జమ పూర్తిగా ఉచితం.",
        "noteEn": "Report anyone demanding bribes or fake app fees immediately to Toll-Free Helpline 1800-599-5991.",
        "noteTe": "లంచాలు అడిగినా లేదా నకిలీ యాప్ ఫీజులు అడిగినా వెంటనే టోల్-ఫ్రీ 1800-599-5991 లో ఫిర్యాదు చేయండి."
      }
    ],
    "documentsJson": [
      {
        "id": "ind-praja-id",
        "nameEn": "Praja Palana Application Number & White Ration Card (FSC)",
        "nameTe": "ప్రజా పాలన అప్లికేషన్ నంబర్ & తెల్ల రేషన్ కార్డు (FSC)",
        "required": true,
        "originalsNeeded": false,
        "attestationEn": "Active Telangana household card + Praja Palana receipt",
        "attestationTe": "యాక్టివ్ తెలంగాణ రేషన్ కార్డు + ప్రజా పాలన రసీదు",
        "alternativesEn": [
          "Aadhaar-linked mobile number used during Praja Palana"
        ],
        "alternativesTe": [
          "ప్రజా పాలన నమోదులో ఇచ్చిన మొబైల్ నంబర్"
        ],
        "tipEn": "Priority is given to poorest-of-poor families without an existing pucca house, sanctioned in the name of the woman head of household.",
        "tipTe": "పక్కా ఇల్లు లేని అత్యంత నిరుపేద కుటుంబాలకు, కుటుంబ మహిళా పెద్ద పేరుమీద ప్రాధాన్యత ఇస్తారు."
      },
      {
        "id": "ind-aadhaar-bank",
        "nameEn": "Woman Beneficiary's Aadhaar Card & Aadhaar-Seeded Bank Account",
        "nameTe": "మహిళా లబ్ధిదారు ఆధార్ కార్డు & ఆధార్-సీడెడ్ బ్యాంక్ ఖాతా",
        "required": true,
        "originalsNeeded": true,
        "attestationEn": "NPCI DBT active account for 4 milestone transfers (₹1L → ₹1L → ₹2L → ₹1L)",
        "attestationTe": "4 దశల చెల్లింపుల కోసం NPCI DBT యాక్టివ్ బ్యాంక్ ఖాతా",
        "alternativesEn": [
          "Post Office Savings / IPPB Aadhaar-linked account"
        ],
        "alternativesTe": [
          "పోస్టాఫీసు / IPPB ఆధార్ లింక్ ఖాతా"
        ],
        "tipEn": "Stage payments credit directly to the woman beneficiary's account after geo-tagged milestone photo verification.",
        "tipTe": "ప్రతి దశ జియో-ట్యాగ్ ఫోటో పరిశీలన తర్వాత నేరుగా మహిళా లబ్ధిదారు ఖాతాలో డబ్బులు జమ అవుతాయి."
      },
      {
        "id": "ind-plot-proof",
        "nameEn": "Residential Plot Ownership Document / House Site Patta / Gram Panchayat Tax Receipt",
        "nameTe": "సొంత స్థలం పట్టా / రిజిస్ట్రేషన్ డాక్యుమెంట్ / ఇంటి పన్ను రసీదు",
        "required": true,
        "originalsNeeded": true,
        "attestationEn": "Shown to Housing AE / Panchayat Secretary during site inspection",
        "attestationTe": "స్థల పరిశీలన సమయంలో హౌసింగ్ AE / సెక్రటరీకి చూపాలి",
        "alternativesEn": [
          "Registered Sale Deed, Gift Deed, or Municipal Assessment"
        ],
        "alternativesTe": [
          "సేల్ డీడ్, గిఫ్ట్ డీడ్ లేదా మున్సిపల్ అసెస్‌మెంట్"
        ],
        "tipEn": "Sanctioned plinth area must be at least 400 sq ft (and within prescribed scheme norms) with kitchen and toilet.",
        "tipTe": "ఇంటి నిర్మాణం కనీసం 400 చ.అ. (వంటగది & మరుగుదొడ్డితో) నిబంధనల ప్రకారం ఉండాలి.",
        "when": {
          "plotStatus": [
            "l1_own_plot"
          ]
        }
      },
      {
        "id": "ind-landless-proof",
        "nameEn": "Current Residence Proof & Homeless Self-Declaration (for L2 List)",
        "nameTe": "ప్రస్తుత నివాస రుజువు & స్థలం లేని స్వీయ ధృవీకరణ (L2 జాబితా కోసం)",
        "required": true,
        "originalsNeeded": false,
        "attestationEn": "Verified during Gram Sabha / Ward Sabha Indiramma Committee scrutiny",
        "attestationTe": "గ్రామ సభ / వార్డ్ సభ ఇందిరమ్మ కమిటీ పరిశీలనలో ధృవీకరించబడుతుంది",
        "alternativesEn": [
          "Rental receipt / thatched hut verification photo taken by official surveyor"
        ],
        "alternativesTe": [
          "అద్దె రసీదు / అధికారుల సర్వే ఫోటో"
        ],
        "tipEn": "Do not pay any third party promising L2 house site allotment—lists are finalized only in public Gram/Ward Sabhas.",
        "tipTe": "L2 స్థలం ఇప్పిస్తామని డబ్బులు అడిగే ఏజెంట్లను నమ్మకండి—జాబితాలు గ్రామ/వార్డ్ సభల్లోనే ఖరారు అవుతాయి.",
        "when": {
          "plotStatus": [
            "l2_landless"
          ]
        }
      }
    ],
    "stepsJson": [
      {
        "order": 1,
        "titleEn": "Check Application & L1/L2 Status on indirammaindlu.telangana.gov.in",
        "titleTe": "indirammaindlu.telangana.gov.in లో మీ దరఖాస్తు & L1/L2 స్టేటస్ చూడండి",
        "detailEn": "Use 'Application Search' with your Mobile Number, Aadhaar, Ration Card, or Praja Palana ID to verify your survey status.",
        "detailTe": "'Application Search' లో మొబైల్ నంబర్, ఆధార్, రేషన్ కార్డు లేదా ప్రజా పాలన ఐడితో మీ సర్వే స్టేటస్ చూడండి."
      },
      {
        "order": 2,
        "titleEn": "Attend Official Field Survey & Gram / Ward Sabha Verification",
        "titleTe": "అధికారుల ఫీల్డ్ సర్వే & గ్రామ / వార్డ్ సభ పరిశీలనలో పాల్గొనండి",
        "detailEn": "Only official government surveyors using the official Indiramma app capture your geo-tagged site photo and submit the list to the Indiramma Committee.",
        "detailTe": "ప్రభుత్వ అధికారులు మాత్రమే అధికారిక యాప్ ద్వారా జియో-ట్యాగ్ ఫోటో తీసి ఇందిరమ్మ కమిటీకి పంపిస్తారు."
      },
      {
        "order": 3,
        "titleEn": "Receive ₹5 Lakh Across 4 Geo-Tagged Construction Milestones",
        "titleTe": "4 జియో-ట్యాగ్ నిర్మాణ దశలలో ₹5 లక్షలు పొందండి",
        "detailEn": "After receiving the sanction letter, funds credit via DBT across 4 stages: Foundation/Basement (₹1L), Walls/Lintel (₹1L), Roof Slab (₹2L), and Completion (₹1L).",
        "detailTe": "మంజూరు పత్రం వచ్చాక 4 దశల్లో DBT జమ అవుతుంది: పునాది (₹1 లక్ష), గోడలు/లింటెల్ (₹1 లక్ష), స్లాబ్ (₹2 లక్షలు), పూర్తి నిర్మాణం (₹1 లక్ష)."
      }
    ],
    "rejectionTrapsJson": [
      {
        "id": "ind-trap-fake-apps",
        "titleEn": "Installing Fake Play Store APKs or Paying Bribes for 'Guaranteed Sanction'",
        "titleTe": "నకిలీ మొబైల్ యాప్‌లు డౌన్‌లోడ్ చేయడం లేదా లంచాలు ఇవ్వడం",
        "whyEn": "Scammers circulate fake 'Indiramma Indlu Apply' APKs to steal Aadhaar/OTP data or collect ₹5,000–₹20,000 promising sanction letters.",
        "whyTe": "నకిలీ యాప్‌లతో ఆధార్/OTP దొంగిలించి లేదా మంజూరు ఇప్పిస్తామని ₹5,000–₹20,000 వసూలు చేసే మోసగాళ్లు ఉన్నారు.",
        "fixEn": "Use ONLY https://indirammaindlu.telangana.gov.in and report any bribe demand to toll-free 1800-599-5991.",
        "fixTe": "కేవలం https://indirammaindlu.telangana.gov.in మాత్రమే వాడండి; లంచం అడిగితే 1800-599-5991 కు ఫిర్యాదు చేయండి.",
        "severity": "high"
      }
    ]
  },
  {
    "slug": "telangana-kalyana-lakshmi",
    "category": "WELFARE",
    "titleEn": "Kalyana Lakshmi / Shaadi Mubarak",
    "titleTe": "కల్యాణ లక్ష్మి / షాదీ ముబారక్",
    "summaryEn": "Apply online on Telangana ePASS for ₹1,00,116 one-time marriage financial assistance for eligible Telangana brides aged 18+ from SC, ST, BC, EBC, and Minority families with annual income ≤ ₹2 lakh.",
    "summaryTe": "వార్షిక ఆదాయం ₹2 లక్షల లోపు ఉన్న SC, ST, BC, EBC & మైనారిటీ కుటుంబాల 18+ తెలంగాణ వధువులకు ePASS ద్వారా ₹1,00,116 వివాహ సాయం పొందే పూర్తి మార్గదర్శి.",
    "officialPortalUrl": "https://telanganaepass.cgg.gov.in",
    "estimatedTimeEn": "30–60 days (Mandal Tahsildar verification & bank DBT)",
    "estimatedTimeTe": "30–60 రోజులు (తహసీల్దార్ విచారణ & బ్యాంక్ DBT)",
    "searchAliases": [
      "kalyana lakshmi",
      "shaadi mubarak",
      "100116",
      "కల్యాణ లక్ష్మి",
      "షాదీ ముబారక్"
    ],
    "lastVerifiedAt": "2026-12-01T00:00:00.000Z",
    "decisionTreeJson": [
      {
        "id": "community",
        "questionEn": "Which scheme track applies to the bride?",
        "questionTe": "వధువుకు ఏ పథకం విభాగం వర్తిస్తుంది?",
        "options": [
          {
            "value": "kalyanaLakshmi",
            "labelEn": "Kalyana Lakshmi (SC / ST / BC / EBC)",
            "labelTe": "కల్యాణ లక్ష్మి (SC / ST / BC / EBC)"
          },
          {
            "value": "shaadiMubarak",
            "labelEn": "Shaadi Mubarak (Minority Communities)",
            "labelTe": "షాదీ ముబారక్ (మైనారిటీ వర్గాలు)"
          }
        ]
      }
    ],
    "feesJson": [
      {
        "id": "kl-free",
        "labelEn": "Official ePASS Application Fee",
        "labelTe": "అధికారిక ePASS దరఖాస్తు ఫీజు",
        "amountInr": 0,
        "breakdownEn": "₹0 — Online submission on telanganaepass.cgg.gov.in and Tahsildar verification are 100% free.",
        "breakdownTe": "₹0 — telanganaepass.cgg.gov.in లో ఆన్‌లైన్ దరఖాస్తు మరియు తహసీల్దార్ పరిశీలన పూర్తిగా ఉచితం.",
        "noteEn": "Never pay commission or 'percentage cut' to middlemen—the ₹1,00,116 amount is paid via cheque/DBT in the bride's mother's name.",
        "noteTe": "బ్రోకర్లకు కమిషన్ ఇవ్వకండి—₹1,00,116 నేరుగా వధువు తల్లి ఖాతా/చెక్కు ద్వారా అందుతుంది."
      }
    ],
    "documentsJson": [
      {
        "id": "kl-age-proof",
        "nameEn": "Bride's Age Proof Confirming 18+ Years on Marriage Date",
        "nameTe": "వివాహ తేదీ నాటికి వధువుకు 18 ఏళ్లు నిండిన వయస్సు రుజువు",
        "required": true,
        "originalsNeeded": true,
        "attestationEn": "10th Marks Memo / Birth Certificate / MeeSeva DOB Certificate (PDF ≤ 100 KB)",
        "attestationTe": "10వ తరగతి మెమో / జనన పత్రం / మీసేవ DOB సర్టిఫికేట్ (PDF ≤ 100 KB)",
        "alternativesEn": [
          "MeeSeva Birth Certificate or Government Hospital Age Certificate if illiterate"
        ],
        "alternativesTe": [
          "చదువుకోని వారికి మీసేవ జనన పత్రం లేదా ప్రభుత్వ ఆసుపత్రి వయస్సు పత్రం"
        ],
        "tipEn": "Bride MUST have completed 18 years on the exact date of wedding; even 1 day short results in permanent disqualification.",
        "tipTe": "వివాహ తేదీ నాటికి వధువుకు 18 ఏళ్లు పూర్తిగా నిండి ఉండాలి; ఒక్క రోజు తక్కువైనా అనర్హత అవుతుంది."
      },
      {
        "id": "kl-income-caste",
        "nameEn": "MeeSeva Income Certificate (≤ ₹2,00,000) & Caste Certificate",
        "nameTe": "మీసేవ ఆదాయ ధృవీకరణ (≤ ₹2,00,000) & కుల ధృవీకరణ పత్రం",
        "required": true,
        "originalsNeeded": true,
        "attestationEn": "Recent MeeSeva Income Certificate (issued within last 6 months)",
        "attestationTe": "గత 6 నెలల్లో జారీ అయిన మీసేవ ఆదాయ పత్రం & కుల పత్రం",
        "alternativesEn": [
          "MeeSeva EBC Certificate for General/EBC applicants"
        ],
        "alternativesTe": [
          "EBC అభ్యర్థులకు మీసేవ EBC ధృవీకరణ పత్రం"
        ],
        "tipEn": "Both rural and urban family annual income ceiling is ₹2,00,000.",
        "tipTe": "గ్రామీణ మరియు పట్టణ ప్రాంతాల రెండింటికీ వార్షిక ఆదాయ పరిమితి ₹2,00,000."
      },
      {
        "id": "kl-marriage-proof",
        "nameEn": "Wedding Invitation Card, Marriage Photo & Marriage Confirmation Certificate",
        "nameTe": "పెళ్లి పత్రిక, వివాహ ఫోటో & వివాహ ధృవీకరణ పత్రం",
        "required": true,
        "originalsNeeded": true,
        "attestationEn": "Signed by Gram Panchayat Secretary / Ward Officer / Qazi / Church / Temple Authority",
        "attestationTe": "పంచాయతీ సెక్రటరీ / వార్డ్ ఆఫీసర్ / ఖాజీ / చర్చి / దేవాలయ అధికారి సంతకం",
        "alternativesEn": [
          "Sub-Registrar Marriage Registration Certificate or Nikahnama"
        ],
        "alternativesTe": [
          "సబ్-రిజిస్ట్రార్ మ్యారేజ్ సర్టిఫికేట్ లేదా నిఖానామా"
        ],
        "tipEn": "Upload clear scanned PDFs (≤ 100 KB each) and bride's passport photo (≤ 50 KB).",
        "tipTe": "ప్రతి పత్రాన్ని స్పష్టంగా ≤ 100 KB PDF గా మరియు వధువు ఫోటో ≤ 50 KB గా అప్‌లోడ్ చేయండి."
      },
      {
        "id": "kl-aadhaar-bank",
        "nameEn": "Bride, Bride's Mother & Groom Aadhaar Cards + Mother's Bank Passbook",
        "nameTe": "వధువు, వధువు తల్లి & వరుని ఆధార్ కార్డులు + తల్లి బ్యాంక్ పాస్‌బుక్",
        "required": true,
        "originalsNeeded": true,
        "attestationEn": "Front page of active bank passbook in bride's mother's name (or bride if mother deceased)",
        "attestationTe": "వధువు తల్లి పేరుమీద యాక్టివ్ బ్యాంక్ పాస్‌బుక్ మొదటి పేజీ",
        "alternativesEn": [
          "Bride's own bank passbook with mother's Death Certificate if mother is not alive"
        ],
        "alternativesTe": [
          "తల్లి లేని పక్షంలో తల్లి మరణ పత్రంతో పాటు వధువు బ్యాంక్ పాస్‌బుక్"
        ],
        "tipEn": "First marriage of the bride only is eligible under the scheme.",
        "tipTe": "వధువు మొదటి వివాహానికి మాత్రమే ఈ పథకం వర్తిస్తుంది."
      }
    ],
    "stepsJson": [
      {
        "order": 1,
        "titleEn": "Apply Online on telanganaepass.cgg.gov.in Within 6 Months of Marriage",
        "titleTe": "వివాహం జరిగిన 6 నెలల్లోపు telanganaepass.cgg.gov.in లో అప్లై చేయండి",
        "detailEn": "Open 'Kalyana Lakshmi' or 'Shaadi Mubarak' → 'Registration', enter MeeSeva Income & Caste Certificate numbers, bride/groom details, mother's bank account, and upload documents.",
        "detailTe": "'కల్యాణ లక్ష్మి' లేదా 'షాదీ ముబారక్' → 'Registration' లో మీసేవ ఆదాయ, కుల నంబర్లు, వధూవరుల వివరాలు, తల్లి బ్యాంక్ ఖాతా ఇచ్చి పత్రాలు అప్‌లోడ్ చేయండి."
      },
      {
        "order": 2,
        "titleEn": "Submit Printed Acknowledgement & Copies at Mandal Tahsildar (MRO) Office",
        "titleTe": "ప్రింట్ చేసిన అప్లికేషన్ & జిరాక్స్ కాపీలను MRO ఆఫీస్‌లో ఇవ్వండి",
        "detailEn": "Hand over the printed ePASS application slip and supporting proofs at the bride's residence Tahsildar office for Revenue Inspector verification.",
        "detailTe": "వధువు నివాస మండల తహసీల్దార్ ఆఫీస్‌లో ప్రింట్ చేసిన ePASS ఫారమ్ & జిరాక్స్ కాపీలు ఇచ్చి RI విచారణ పూర్తి చేయండి."
      },
      {
        "order": 3,
        "titleEn": "Track ePASS Status & Receive ₹1,00,116 Assistance",
        "titleTe": "ePASS స్టేటస్ చూసి ₹1,00,116 ఆర్థిక సాయం పొందండి",
        "detailEn": "Check 'Application Status' on telanganaepass.cgg.gov.in; once approved by Tahsildar & RDO, ₹1,00,116 is disbursed in the mother's name.",
        "detailTe": "telanganaepass.cgg.gov.in లో స్టేటస్ చూసుకోండి; తహసీల్దార్ & RDO ఆమోదం తర్వాత ₹1,00,116 తల్లి పేరుమీద అందుతుంది."
      }
    ],
    "rejectionTrapsJson": [
      {
        "id": "kl-trap-underage",
        "titleEn": "Bride Under 18 Years on Wedding Date or Outdated Income Certificate",
        "titleTe": "వివాహ తేదీ నాటికి 18 ఏళ్లు నిండకపోవడం లేదా పాత ఆదాయ పత్రం",
        "whyEn": "Applications where bride is below 18 on the wedding date or income certificate is older than 6 months are automatically rejected.",
        "whyTe": "వివాహ తేదీకి 18 ఏళ్లు నిండకపోయినా లేదా 6 నెలల కంటే పాత ఆదాయ పత్రం ఇచ్చినా దరఖాస్తు తిరస్కరించబడుతుంది.",
        "fixEn": "Obtain a fresh MeeSeva Income Certificate (< 6 months old) and double-check DOB on 10th memo / Aadhaar.",
        "fixTe": "6 నెలల లోపు జారీ అయిన తాజా ఆదాయ పత్రం తీసుకొని 10వ తరగతి మెమో ప్రకారం పుట్టిన తేదీ సరిచూసుకోండి.",
        "severity": "high"
      }
    ]
  },
  {
    "slug": "telangana-cheyutha-pension",
    "category": "WELFARE",
    "titleEn": "Cheyutha (Aasara) Social Security Pensions",
    "titleTe": "చేయూత (ఆసరా) సామాజిక భద్రతా పింఛన్లు",
    "summaryEn": "Monthly Telangana social security pensions via SERP / Cheyutha: ₹2,016/month for senior citizens (57+), widows, single women, weavers, toddy tappers & beedi workers, and ₹4,016/month for Persons with Disabilities (SADAREM/UDID).",
    "summaryTe": "తెలంగాణ చేయూత (ఆసరా) కింద వృద్ధులు (57+), వితంతువులు, ఒంటరి మహిళలు, చేనేత, గీత, బీడీ కార్మికులకు నెలకు ₹2,016 & దివ్యాంగులకు (SADAREM/UDID) ₹4,016 పింఛన్ మార్గదర్శి.",
    "officialPortalUrl": "https://cheyutha.telangana.gov.in",
    "estimatedTimeEn": "30 days (Gram Panchayat / Ward & MPDO verification)",
    "estimatedTimeTe": "30 రోజులు (గ్రామ పంచాయతీ / వార్డ్ & MPDO విచారణ)",
    "searchAliases": [
      "cheyutha",
      "aasara",
      "old age pension",
      "widow pension",
      "sadarem",
      "చేయూత",
      "ఆసరా",
      "ఆసరా పింఛన్"
    ],
    "lastVerifiedAt": "2026-12-01T00:00:00.000Z",
    "decisionTreeJson": [
      {
        "id": "pensionType",
        "questionEn": "Which Cheyutha (Aasara) pension category applies?",
        "questionTe": "ఏ చేయూత (ఆసరా) పింఛన్ కేటగిరీ వర్తిస్తుంది?",
        "options": [
          {
            "value": "oldAge",
            "labelEn": "Old Age (57+ Years — ₹2,016/mo)",
            "labelTe": "వృద్ధాప్య పింఛన్ (57+ ఏళ్లు — ₹2,016/నెల)"
          },
          {
            "value": "widowSingle",
            "labelEn": "Widow / Single Woman (₹2,016/mo)",
            "labelTe": "వితంతువు / ఒంటరి మహిళ (₹2,016/నెల)"
          },
          {
            "value": "pwd",
            "labelEn": "Persons with Disabilities — Divyangjan (₹4,016/mo)",
            "labelTe": "దివ్యాంగుల పింఛన్ (₹4,016/నెల)"
          },
          {
            "value": "artisan",
            "labelEn": "Weaver / Toddy Tapper / Beedi / Dialysis (₹2,016/mo)",
            "labelTe": "చేనేత / గీత / బీడీ / డయాలసిస్ (₹2,016/నెల)"
          }
        ]
      }
    ],
    "feesJson": [
      {
        "id": "chy-free",
        "labelEn": "Official Cheyutha Pension Application Fee",
        "labelTe": "చేయూత పింఛన్ అధికారిక దరఖాస్తు ఫీజు",
        "amountInr": 0,
        "breakdownEn": "₹0 — Submission at Gram Panchayat, Municipal Ward Office, or MPDO Praja Palana counter is completely free.",
        "breakdownTe": "₹0 — గ్రామ పంచాయతీ, మున్సిపల్ వార్డ్ ఆఫీస్ లేదా MPDO ప్రజా పాలన కౌంటర్‌లో దరఖాస్తు పూర్తిగా ఉచితం."
      }
    ],
    "documentsJson": [
      {
        "id": "chy-aadhaar-fsc",
        "nameEn": "Applicant's Aadhaar Card & White Ration Card (FSC)",
        "nameTe": "దరఖాస్తుదారుని ఆధార్ కార్డు & తెల్ల రేషన్ కార్డు (FSC)",
        "required": true,
        "originalsNeeded": true,
        "attestationEn": "Self-attested copies + originals for MPDO/Panchayat verification",
        "attestationTe": "సెల్ఫ్-అటెస్టెడ్ జిరాక్స్ + MPDO/పంచాయతీ తనిఖీ కోసం ఒరిజినల్స్",
        "alternativesEn": [
          "Voter ID + Income Certificate (≤ ₹1.5L rural / ₹2L urban) if FSC pending"
        ],
        "alternativesTe": [
          "FSC లేకపోతే ఓటర్ ఐడి + ఆదాయ పత్రం (గ్రామీణ ≤ ₹1.5L / పట్టణ ≤ ₹2L)"
        ],
        "tipEn": "Only one pension per family is generally sanctioned except in special disability/severe illness exemptions.",
        "tipTe": "ప్రత్యేక దివ్యాంగుల మినహాయింపులు తప్ప సాధారణంగా ఒక కుటుంబానికి ఒక పింఛన్ మంజూరవుతుంది."
      },
      {
        "id": "chy-bank-post",
        "nameEn": "Aadhaar-Seeded Bank Passbook or Post Office Savings Account",
        "nameTe": "ఆధార్-సీడెడ్ బ్యాంక్ పాస్‌బుక్ లేదా పోస్టాఫీసు సేవింగ్స్ ఖాతా",
        "required": true,
        "originalsNeeded": false,
        "attestationEn": "Active account with recent transaction + 2 passport photos",
        "attestationTe": "యాక్టివ్ ఖాతా మొదటి పేజీ జిరాక్స్ + 2 పాస్‌పోర్ట్ ఫోటోలు",
        "alternativesEn": [
          "India Post Payments Bank (IPPB) biometric doorstep account"
        ],
        "alternativesTe": [
          "ఇండియా పోస్ట్ పేమెంట్స్ బ్యాంక్ (IPPB) ఖాతా"
        ],
        "tipEn": "Keep thumbprint biometric KYC updated so monthly pension disbursement never pauses.",
        "tipTe": "నెలవారీ పింఛన్ ఆగకుండా ఉండటానికి బయోమెట్రిక్ e-KYC అప్‌డేట్‌లో ఉంచుకోండి."
      },
      {
        "id": "chy-widow-death",
        "nameEn": "Husband's Certified Death Certificate (or Single Woman Tahsildar Certificate)",
        "nameTe": "భర్త మరణ ధృవీకరణ పత్రం (లేదా తహసీల్దార్ ఒంటరి మహిళ పత్రం)",
        "required": true,
        "originalsNeeded": true,
        "attestationEn": "Official GHMC/CDMA/MeeSeva Death Certificate or MRO Single Woman certificate",
        "attestationTe": "అధికారిక మరణ పత్రం లేదా MRO ఒంటరి మహిళ ధృవీకరణ పత్రం",
        "alternativesEn": [
          "Court Divorce / Separation order for single women (aged 18+ rural / 30+ unmarried)"
        ],
        "alternativesTe": [
          "ఒంటరి మహిళలకు కోర్టు విడాకుల/వేరుపడిన పత్రం"
        ],
        "tipEn": "Widows of any age (18+) are eligible without waiting for age 57.",
        "tipTe": "వితంతువులకు 57 ఏళ్ల నిబంధన లేదు—18 ఏళ్లు నిండిన వారందరూ అర్హులు.",
        "when": {
          "pensionType": [
            "widowSingle"
          ]
        }
      },
      {
        "id": "chy-sadarem",
        "nameEn": "SADAREM / UDID Disability Certificate (≥ 40% Disability)",
        "nameTe": "సదరం (SADAREM) / UDID దివ్యాంగ ధృవీకరణ పత్రం (≥ 40%)",
        "required": true,
        "originalsNeeded": true,
        "attestationEn": "Government Medical Board issued SADAREM certificate (no age limit)",
        "attestationTe": "ప్రభుత్వ మెడికల్ బోర్డ్ జారీ చేసిన సదరం (SADAREM) సర్టిఫికేట్",
        "alternativesEn": [
          "UDID card downloaded from swavlambancard.gov.in"
        ],
        "alternativesTe": [
          "swavlambancard.gov.in నుండి డౌన్‌లోడ్ చేసిన UDID కార్డు"
        ],
        "tipEn": "Eligible Divyangjan beneficiaries receive ₹4,016/month with no lower age limit.",
        "tipTe": "అర్హులైన దివ్యాంగులకు వయస్సు పరిమితి లేకుండా నెలకు ₹4,016 పింఛన్ అందుతుంది.",
        "when": {
          "pensionType": [
            "pwd"
          ]
        }
      },
      {
        "id": "chy-artisan-proof",
        "nameEn": "Cooperative Society / PF / Govt Hospital Dialysis Certificate",
        "nameTe": "సహకార సంఘం / PF / ప్రభుత్వ ఆసుపత్రి డయాలసిస్ ధృవీకరణ పత్రం",
        "required": true,
        "originalsNeeded": true,
        "attestationEn": "Issued by Handloom/Excise/Labour Dept or Aarogyasri Dialysis Centre",
        "attestationTe": "చేనేత/ఎక్సైజ్/లేబర్ శాఖ లేదా ఆరోగ్యశ్రీ డయాలసిస్ కేంద్రం జారీ చేసిన పత్రం",
        "alternativesEn": [
          "Beedi Worker PF Account Slip / Weaver ID Card"
        ],
        "alternativesTe": [
          "బీడీ కార్మికుల PF స్లిప్ / చేనేత ఐడి కార్డు"
        ],
        "tipEn": "Age eligibility is 50+ for weavers and toddy tappers; no age limit for dialysis patients.",
        "tipTe": "చేనేత & గీత కార్మికులకు 50+ ఏళ్లు; డయాలసిస్ రోగులకు వయస్సు పరిమితి లేదు.",
        "when": {
          "pensionType": [
            "artisan"
          ]
        }
      }
    ],
    "stepsJson": [
      {
        "order": 1,
        "titleEn": "Submit Application at Gram Panchayat / Municipal Ward / MPDO Office",
        "titleTe": "గ్రామ పంచాయతీ / మున్సిపల్ వార్డ్ / MPDO ఆఫీస్‌లో దరఖాస్తు చేయండి",
        "detailEn": "Fill the Cheyutha (Aasara) Praja Palana form, attach Aadhaar, Ration Card, bank passbook, and category proof (Death/SADAREM/Artisan certificate), and collect the acknowledgement.",
        "detailTe": "చేయూత ప్రజా పాలన ఫారమ్ నింపి ఆధార్, రేషన్ కార్డు, బ్యాంక్ పాస్‌బుక్ మరియు సంబంధిత రుజువు జతచేసి రసీదు తీసుకోండి."
      },
      {
        "order": 2,
        "titleEn": "Complete Field Verification by Panchayat Secretary / Bill Collector & MPDO",
        "titleTe": "పంచాయతీ సెక్రటరీ / బిల్ కలెక్టర్ & MPDO క్షేత్ర పరిశీలన పూర్తి చేయండి",
        "detailEn": "Officials verify eligibility locally and forward approved names to the District Rural Development Officer (DRDO) / Municipal Commissioner.",
        "detailTe": "స్థానిక అధికారులు అర్హతను పరిశీలించి ఆమోదించిన జాబితాను DRDO / మున్సిపల్ కమిషనర్‌కు పంపిస్తారు."
      },
      {
        "order": 3,
        "titleEn": "Check Sanction Status on cheyutha.telangana.gov.in",
        "titleTe": "cheyutha.telangana.gov.in లో పింఛన్ మంజూరు స్టేటస్ చూడండి",
        "detailEn": "Search your Pension ID / Aadhaar status online and draw monthly ₹2,016 (or ₹4,016) pension via Post Office or Aadhaar-linked bank.",
        "detailTe": "ఆన్‌లైన్‌లో పింఛన్ ఐడి స్టేటస్ చూసి ప్రతి నెలా పోస్టాఫీసు లేదా బ్యాంక్ ద్వారా పింఛన్ పొందండి."
      }
    ],
    "rejectionTrapsJson": [
      {
        "id": "chy-trap-age-doc",
        "titleEn": "Aadhaar Age Below 57 Years Without Valid DOB Proof",
        "titleTe": "ఆధార్‌లో వయస్సు 57 ఏళ్ల కంటే తక్కువగా ఉండటం",
        "whyEn": "Old-age pension checks Aadhaar DOB strictly; if Aadhaar shows an incorrect younger year of birth, the portal blocks sanction.",
        "whyTe": "వృద్ధాప్య పింఛన్ ఆధార్ పుట్టిన తేదీనే ప్రామాణికంగా తీసుకుంటుంది; తప్పు సంవత్సరం ఉంటే మంజూరు ఆగిపోతుంది.",
        "fixEn": "Update Aadhaar DOB using Voter ID/Birth proof first, or verify Voter List age proof at the MPDO desk.",
        "fixTe": "ముందుగా ఆధార్ పుట్టిన తేదీని సరిచేయించుకొని MPDO డెస్క్‌లో దరఖాస్తు చేయండి.",
        "severity": "high"
      }
    ]
  },
  {
    "slug": "telangana-rythu-bharosa",
    "category": "WELFARE",
    "titleEn": "Rythu Bharosa (Farmer Investment Support)",
    "titleTe": "రైతు భరోసా (వ్యవసాయ పెట్టుబడి సాయం)",
    "summaryEn": "₹12,000/acre/year (₹6,000 Vanakalam + ₹6,000 Yasangi, ₹150/gunta) automatic DBT for Telangana cultivable agricultural landholders on Bhu Bharati and ROFR patta holders—no separate application needed.",
    "summaryTe": "భూ భారతి పోర్టల్‌లో ఉన్న తెలంగాణ సాగు భూమి రైతులు & ROFR పట్టాదారులకు ఎకరాకు ఏటా ₹12,000 (వానాకాలం ₹6,000 + యాసంగి ₹6,000) ఆటోమేటిక్ DBT మార్గదర్శి.",
    "officialPortalUrl": "https://rythubharosa.telangana.gov.in",
    "estimatedTimeEn": "Seasonal DBT (Vanakalam & Yasangi cycles)",
    "estimatedTimeTe": "సీజనల్ DBT (వానాకాలం & యాసంగి సీజన్లలో)",
    "searchAliases": [
      "rythu bharosa",
      "rythu bandhu",
      "bhu bharati",
      "rofr patta",
      "రైతు భరోసా",
      "aatmeeya bharosa",
      "రైతు బంధు"
    ],
    "lastVerifiedAt": "2026-12-01T00:00:00.000Z",
    "decisionTreeJson": [
      {
        "id": "farmerType",
        "questionEn": "Which farmer / agricultural category applies to you?",
        "questionTe": "మీరు ఏ వ్యవసాయ కేటగిరీలోకి వస్తారు?",
        "options": [
          {
            "value": "pattadar",
            "labelEn": "Cultivable Landholder (Bhu Bharati Passbook)",
            "labelTe": "సాగు భూమి పట్టాదారు (భూ భారతి పాస్‌బుక్)"
          },
          {
            "value": "rofr",
            "labelEn": "ROFR Forest Patta Holder",
            "labelTe": "ROFR పోడు భూమి పట్టాదారు"
          },
          {
            "value": "landlessLabour",
            "labelEn": "Landless Agri-Labourer (Indiramma Aatmeeya Bharosa)",
            "labelTe": "భూమి లేని వ్యవసాయ కూలీ (ఇందిరమ్మ ఆత్మీయ భరోసా)"
          }
        ]
      }
    ],
    "feesJson": [
      {
        "id": "rb-free",
        "labelEn": "Official Rythu Bharosa Verification Fee",
        "labelTe": "రైతు భరోసా అధికారిక ధృవీకరణ ఫీజు",
        "amountInr": 0,
        "breakdownEn": "₹0 — Rythu Bharosa credits automatically based on Bhu Bharati land records. No online application fee or agent exists.",
        "breakdownTe": "₹0 — భూ భారతి భూ రికార్డుల ఆధారంగా రైతు భరోసా ఆటోమేటిక్‌గా జమ అవుతుంది. ఎటువంటి దరఖాస్తు ఫీజు లేదు."
      }
    ],
    "documentsJson": [
      {
        "id": "rb-passbook",
        "nameEn": "Active Bhu Bharati Digital Pattadar Passbook (or ROFR Patta)",
        "nameTe": "యాక్టివ్ భూ భారతి డిజిటల్ పట్టాదారు పాస్‌బుక్ (లేదా ROFR పట్టా)",
        "required": true,
        "originalsNeeded": false,
        "attestationEn": "Land must be classified as cultivable agricultural land (non-NALA / non-real-estate)",
        "attestationTe": "సాగుకు యోగ్యమైన వ్యవసాయ భూమిగా భూ భారతిలో నమోదై ఉండాలి",
        "alternativesEn": [
          "ROFR Forest Rights Patta issued by Tribal Welfare / ITDA"
        ],
        "alternativesTe": [
          "గిరిజన సంక్షేమ శాఖ / ITDA జారీ చేసిన ROFR పట్టా"
        ],
        "tipEn": "No separate application is required—eligible acres are pulled directly from Bhu Bharati revenue records each season.",
        "tipTe": "ప్రత్యేక దరఖాస్తు అవసరం లేదు—భూ భారతి రికార్డుల నుండి అర్హత గల ఎకరాలకు ఆటోమేటిక్‌గా జమ అవుతుంది.",
        "when": {
          "farmerType": [
            "pattadar",
            "rofr"
          ]
        }
      },
      {
        "id": "rb-aadhaar-npci",
        "nameEn": "Aadhaar Card & Active NPCI-Seeded Bank Account",
        "nameTe": "ఆధార్ కార్డు & యాక్టివ్ NPCI-సీడెడ్ బ్యాంక్ ఖాతా",
        "required": true,
        "originalsNeeded": false,
        "attestationEn": "Aadhaar number must match Pattadar Passbook & active bank DBT seeding",
        "attestationTe": "పాస్‌బుక్‌లోని ఆధార్ & బ్యాంక్ NPCI సీడింగ్ ఒకేలా ఉండాలి",
        "alternativesEn": [
          "Submit updated bank passbook to Village Agriculture Extension Officer (AEO)"
        ],
        "alternativesTe": [
          "బ్యాంక్ ఖాతా మారితే గ్రామ వ్యవసాయ విస్తరణ అధికారి (AEO) కు పాస్‌బుక్ ఇవ్వండి"
        ],
        "tipEn": "New mutation/passbook holders should submit Aadhaar + Passbook + Bank copy to their cluster AEO before the season cutoff.",
        "tipTe": "కొత్తగా పాస్‌బుక్ వచ్చిన రైతులు సీజన్ ముందే తమ క్లస్టర్ AEO కు ఆధార్, పాస్‌బుక్, బ్యాంక్ కాపీ ఇవ్వాలి."
      },
      {
        "id": "rb-mgnregs",
        "nameEn": "MGNREGS Job Card (≥ 20 Workdays) & White Ration Card (for Aatmeeya Bharosa)",
        "nameTe": "ఉపాధి హామీ (MGNREGS) జాబ్ కార్డు (≥ 20 రోజులు) & తెల్ల రేషన్ కార్డు",
        "required": true,
        "originalsNeeded": false,
        "attestationEn": "Verified by Gram Sabha for ₹12,000/year Indiramma Aatmeeya Bharosa",
        "attestationTe": "ఏటా ₹12,000 ఇందిరమ్మ ఆత్మీయ భరోసా కోసం గ్రామ సభ ధృవీకరణ",
        "alternativesEn": [
          "Check rural landless labourer eligibility with Panchayat Secretary / MPDO"
        ],
        "alternativesTe": [
          "గ్రామ పంచాయతీ సెక్రటరీ / MPDO వద్ద జాబితా తనిఖీ చేసుకోండి"
        ],
        "tipEn": "Landless rural agricultural labourer families receive ₹12,000/year under the companion Indiramma Aatmeeya Bharosa scheme.",
        "tipTe": "భూమి లేని గ్రామీణ వ్యవసాయ కూలీలకు ఇందిరమ్మ ఆత్మీయ భరోసా కింద ఏటా ₹12,000 అందుతుంది.",
        "when": {
          "farmerType": [
            "landlessLabour"
          ]
        }
      }
    ],
    "stepsJson": [
      {
        "order": 1,
        "titleEn": "Verify Land & Passbook Status on Bhu Bharati / rythubharosa.telangana.gov.in",
        "titleTe": "భూ భారతి / rythubharosa.telangana.gov.in లో భూమి & స్టేటస్ చూడండి",
        "detailEn": "Confirm your survey numbers are marked as cultivable agricultural land (not non-agricultural/real-estate/hillock) and your Aadhaar is linked.",
        "detailTe": "మీ సర్వే నంబర్లు సాగు భూమిగా ఉన్నాయో మరియు ఆధార్ సరిగ్గా లింక్ అయిందో సరిచూసుకోండి."
      },
      {
        "order": 2,
        "titleEn": "Submit Bank Copy to Cluster AEO Only If New Passbook or Account Changed",
        "titleTe": "కొత్త పాస్‌బుక్ లేదా బ్యాంక్ ఖాతా మారితేనే క్లస్టర్ AEO కు వివరాలు ఇవ్వండి",
        "detailEn": "Existing beneficiaries receive automatic ₹6,000/acre per season (₹150/gunta). Newly mutated passbook holders must register bank IFSC once with their cluster Agriculture Extension Officer (AEO).",
        "detailTe": "పాత లబ్ధిదారులకు సీజన్‌కు ఎకరాకు ₹6,000 (గుంటకు ₹150) ఆటోమేటిక్‌గా జమ అవుతుంది. కొత్త పాస్‌బుక్ ఉన్నవారు ఒక్కసారి AEO వద్ద బ్యాంక్ వివరాలు ఇవ్వాలి."
      },
      {
        "order": 3,
        "titleEn": "Verify Seasonal DBT Credit & Raise Missed-Credit Grievance with AEO / Mandal Agriculture Officer",
        "titleTe": "సీజనల్ DBT జమ చూసుకొని రాకపోతే AEO / MAO కు తెలియజేయండి",
        "detailEn": "If credit fails due to bank merger/dormant account, update NPCI seeding at your bank and inform the Mandal Agriculture Officer (MAO).",
        "detailTe": "బ్యాంక్ ఖాతా పనిచేయకపోవడం వల్ల జమ ఆగితే బ్యాంక్‌లో NPCI అప్‌డేట్ చేసి మండల వ్యవసాయ అధికారి (MAO) కు చెప్పండి."
      }
    ],
    "rejectionTrapsJson": [
      {
        "id": "rb-trap-non-agri",
        "titleEn": "Real-Estate Layouts, Mining, or NALA-Converted Plots Excluded",
        "titleTe": "రియల్ ఎస్టేట్ వెంచర్లు, NALA మారిన భూములకు వర్తించకపోవడం",
        "whyEn": "Rythu Bharosa strictly covers cultivable agricultural land verified by revenue/satellite survey; non-cultivable or NALA plots are excluded.",
        "whyTe": "సాగుకు యోగ్యమైన వ్యవసాయ భూములకు మాత్రమే రైతు భరోసా వర్తిస్తుంది; వెంచర్లు & NALA భూములు తొలగిస్తారు.",
        "fixEn": "If your active farm was mistakenly marked non-cultivable, submit a written objection with your AEO & Tahsildar during Gram Sabha verification.",
        "fixTe": "మీ సాగు భూమి పొరపాటున తొలగించబడితే గ్రామ సభలో AEO & తహసీల్దార్‌కు రాతపూర్వక అభ్యంతరం ఇవ్వండి.",
        "severity": "high"
      }
    ]
  },
  {
    "slug": "telangana-rajiv-yuva-vikasam",
    "category": "WELFARE",
    "titleEn": "Rajiv Yuva Vikasam (Self-Employment Loan)",
    "titleTe": "రాజీవ్ యువ వికాసం (స్వయం ఉపాధి రుణం)",
    "summaryEn": "Apply via Telangana OBMMS for subsidized self-employment loans up to ₹4 lakh (60%–100% subsidy tiers) for unemployed SC, ST, BC, Minority, and EBC/EWS youth aged 21–55 (non-agri) / 21–60 (agri).",
    "summaryTe": "SC, ST, BC, మైనారిటీ & EBC/EWS నిరుద్యోగ యువత (21–55 ఏళ్లు నాన్-అగ్రి / 21–60 అగ్రి) కోసం OBMMS ద్వారా ₹4 లక్షల వరకు రాయితీ స్వయం ఉపాధి రుణ మార్గదర్శి.",
    "officialPortalUrl": "https://tgobmmsnew.cgg.gov.in",
    "estimatedTimeEn": "30–60 days (Mandal/Municipal screening & bank sanction)",
    "estimatedTimeTe": "30–60 రోజులు (మండల/మున్సిపల్ పరిశీలన & బ్యాంక్ మంజూరు)",
    "searchAliases": [
      "rajiv yuva vikasam",
      "obmms",
      "tgobmms",
      "youth loan",
      "రాజీవ్ యువ వికాసం",
      "ryv",
      "స్వయం ఉపాధి రుణం"
    ],
    "lastVerifiedAt": "2026-12-01T00:00:00.000Z",
    "decisionTreeJson": [
      {
        "id": "loanTier",
        "questionEn": "Which unit cost / subsidy loan category are you targeting?",
        "questionTe": "మీరు ఏ యూనిట్ వ్యయం / రాయితీ రుణ కేటగిరీకి దరఖాస్తు చేస్తున్నారు?",
        "options": [
          {
            "value": "cat1",
            "labelEn": "Category I (Up to ₹1 Lakh — 80%–100% Subsidy)",
            "labelTe": "కేటగిరీ I (₹1 లక్ష వరకు — 80%–100% రాయితీ)"
          },
          {
            "value": "cat2",
            "labelEn": "Category II (₹1L – ₹2 Lakh — 70% Subsidy)",
            "labelTe": "కేటగిరీ II (₹1L – ₹2 లక్షలు — 70% రాయితీ)"
          },
          {
            "value": "cat3",
            "labelEn": "Category III (₹2L – ₹4 Lakh — 60% Subsidy)",
            "labelTe": "కేటగిరీ III (₹2L – ₹4 లక్షలు — 60% రాయితీ)"
          }
        ]
      },
      {
        "id": "sector",
        "questionEn": "Is your proposed unit Non-Agricultural or Agricultural?",
        "questionTe": "మీరు పెట్టబోయే యూనిట్ నాన్-అగ్రికల్చర్ లేక వ్యవసాయ అనుబంధమా?",
        "options": [
          {
            "value": "nonAgri",
            "labelEn": "Non-Agri Shop / Service / Transport (Age 21–55)",
            "labelTe": "నాన్-అగ్రి షాప్ / సర్వీస్ / రవాణా (21–55 ఏళ్లు)"
          },
          {
            "value": "agri",
            "labelEn": "Agri-Allied / Dairy / Minor Irrigation (Age 21–60)",
            "labelTe": "వ్యవసాయ అనుబంధ / డెయిరీ (21–60 ఏళ్లు)"
          }
        ]
      }
    ],
    "feesJson": [
      {
        "id": "ryv-free",
        "labelEn": "Official OBMMS Online Application Fee",
        "labelTe": "అధికారిక OBMMS ఆన్‌లైన్ దరఖాస్తు ఫీజు",
        "amountInr": 0,
        "breakdownEn": "₹0 — Applying online at tgobmmsnew.cgg.gov.in and submitting hard copies at MPDO/Municipal offices is 100% free.",
        "breakdownTe": "₹0 — tgobmmsnew.cgg.gov.in లో ఆన్‌లైన్ దరఖాస్తు మరియు MPDO/మున్సిపల్ ఆఫీస్‌లో సమర్పణ పూర్తిగా ఉచితం.",
        "noteEn": "For official help, call Telangana Rajiv Yuva Vikasam Helpline 040-23120334. Never pay loan brokers.",
        "noteTe": "అధికారిక సహాయం కోసం 040-23120334 కు కాల్ చేయండి. రుణ దళారులకు డబ్బులు ఇవ్వకండి."
      }
    ],
    "documentsJson": [
      {
        "id": "ryv-aadhaar-fsc",
        "nameEn": "Applicant's Aadhaar Card & Telangana Food Security (Ration) Card",
        "nameTe": "దరఖాస్తుదారుని ఆధార్ కార్డు & తెలంగాణ రేషన్ కార్డు (FSC)",
        "required": true,
        "originalsNeeded": true,
        "attestationEn": "Self-attested copies + recent passport photo (≤ 50 KB)",
        "attestationTe": "సెల్ఫ్-అటెస్టెడ్ జిరాక్స్ + పాస్‌పోర్ట్ ఫోటో (≤ 50 KB)",
        "alternativesEn": [
          "MeeSeva Income Certificate (≤ ₹1.5L rural / ₹2L urban) if Ration Card unavailable"
        ],
        "alternativesTe": [
          "రేషన్ కార్డు లేకపోతే మీసేవ ఆదాయ పత్రం (గ్రామీణ ≤ ₹1.5L / పట్టణ ≤ ₹2L)"
        ],
        "tipEn": "Only 1 eligible unemployed youth per family is sanctioned under Rajiv Yuva Vikasam.",
        "tipTe": "ఒక కుటుంబంలో ఒక అర్హత గల నిరుద్యోగ యువకునికి మాత్రమే రాజీవ్ యువ వికాసం వర్తిస్తుంది."
      },
      {
        "id": "ryv-caste-income",
        "nameEn": "MeeSeva Caste / Community (or EWS) Certificate & Income Proof",
        "nameTe": "మీసేవ కుల (లేదా EWS) & ఆదాయ ధృవీకరణ పత్రం",
        "required": true,
        "originalsNeeded": true,
        "attestationEn": "Valid MeeSeva certificate number (SC/ST/BC/Minority/EBC-EWS)",
        "attestationTe": "చెల్లుబాటు అయ్యే మీసేవ సర్టిఫికేట్ నంబర్ (SC/ST/BC/మైనారిటీ/EWS)",
        "alternativesEn": [
          "Integrated Community Certificate from Telangana MeeSeva"
        ],
        "alternativesTe": [
          "తెలంగాణ మీసేవ ఇంటిగ్రేటెడ్ కుల ధృవీకరణ పత్రం"
        ],
        "tipEn": "Family income must be ≤ ₹1.5 lakh/year in rural areas and ≤ ₹2 lakh/year in urban areas.",
        "tipTe": "గ్రామీణ ప్రాంతాల్లో ₹1.5 లక్షలు, పట్టణ ప్రాంతాల్లో ₹2 లక్షల లోపు వార్షిక ఆదాయం ఉండాలి."
      },
      {
        "id": "ryv-bank-project",
        "nameEn": "Bank Passbook, Clean CIBIL Status & Brief Unit / Project Proposal",
        "nameTe": "బ్యాంక్ పాస్‌బుక్, క్లీన్ CIBIL & చిన్న యూనిట్ ప్రాజెక్ట్ వివరాలు",
        "required": true,
        "originalsNeeded": false,
        "attestationEn": "Bank account in the same Mandal/Municipal branch where unit will operate",
        "attestationTe": "యూనిట్ పెట్టే మండలం/మున్సిపాలిటీ బ్యాంక్ బ్రాంచ్ పాస్‌బుక్",
        "alternativesEn": [
          "Driving Licence copy if applying for transport/auto/cab unit"
        ],
        "alternativesTe": [
          "రవాణా/ఆటో యూనిట్‌కు డ్రైవింగ్ లైసెన్స్ కాపీ జతచేయాలి"
        ],
        "tipEn": "Existing bank loan defaulters are rejected during bank-linkage screening for Categories II & III.",
        "tipTe": "కేటగిరీ II & III బ్యాంక్ లింకేజీలో పాత బ్యాంక్ బకాయిదారుల దరఖాస్తులు తిరస్కరించబడతాయి."
      },
      {
        "id": "ryv-agri-land",
        "nameEn": "Pattadar Passbook / Lease Proof (for Agricultural Allied Units)",
        "nameTe": "పట్టాదారు పాస్‌బుక్ / కౌలు రుజువు (వ్యవసాయ అనుబంధ యూనిట్లకు)",
        "required": true,
        "originalsNeeded": false,
        "attestationEn": "Copy of Bhu Bharati passbook for dairy/minor irrigation units",
        "attestationTe": "డెయిరీ / మైనర్ ఇరిగేషన్ యూనిట్లకు భూ భారతి పాస్‌బుక్ కాపీ",
        "alternativesEn": [
          "Gram Panchayat endorsement for allied animal husbandry unit"
        ],
        "alternativesTe": [
          "పశుపోషణ యూనిట్‌కు గ్రామ పంచాయతీ ధృవీకరణ"
        ],
        "tipEn": "Age limit is relaxed up to 60 years for agricultural allied units (vs. 55 for non-agri).",
        "tipTe": "వ్యవసాయ అనుబంధ యూనిట్లకు గరిష్ట వయస్సు 60 ఏళ్లు (నాన్-అగ్రికి 55 ఏళ్లు).",
        "when": {
          "sector": [
            "agri"
          ]
        }
      }
    ],
    "stepsJson": [
      {
        "order": 1,
        "titleEn": "Register Online on tgobmmsnew.cgg.gov.in",
        "titleTe": "tgobmmsnew.cgg.gov.in లో ఆన్‌లైన్‌లో నమోదు చేయండి",
        "detailEn": "Select your Welfare Corporation (SC/ST/BC/Minority/EBC), choose Loan Category I/II/III and Sector, enter Aadhaar, FSC/Income & Caste numbers, and upload documents.",
        "detailTe": "మీ సంక్షేమ కార్పొరేషన్ (SC/ST/BC/మైనారిటీ/EBC), రుణ కేటగిరీ I/II/III ఎంచుకొని ఆధార్, రేషన్/ఆదాయ, కుల నంబర్లు ఇచ్చి అప్‌లోడ్ చేయండి."
      },
      {
        "order": 2,
        "titleEn": "Submit Printed OBMMS Application at MPDO / Municipal Praja Palana Counter",
        "titleTe": "ప్రింట్ చేసిన OBMMS దరఖాస్తును MPDO / మున్సిపల్ కౌంటర్‌లో ఇవ్వండి",
        "detailEn": "Hand over your signed printout with self-attested copies at your local MPDO / Municipal Office for Mandal Screening Committee verification.",
        "detailTe": "సంతకం చేసిన ప్రింటవుట్ మరియు జిరాక్స్ కాపీలను మీ MPDO / మున్సిపల్ ఆఫీస్‌లో సమర్పించండి."
      },
      {
        "order": 3,
        "titleEn": "Complete Bank Consent & Receive Sanction Letter",
        "titleTe": "బ్యాంక్ సమ్మతి పూర్తి చేసి మంజూరు పత్రం పొందండి",
        "detailEn": "Selected applicants receive bank consent & District Collector approval, followed by unit grounding and subsidy release. Helpline: 040-23120334.",
        "detailTe": "ఎంపికైన వారికి బ్యాంక్ సమ్మతి & కలెక్టర్ ఆమోదం తర్వాత యూనిట్ గ్రౌండింగ్ & రాయితీ విడుదల అవుతుంది. హెల్ప్‌లైన్: 040-23120334."
      }
    ],
    "rejectionTrapsJson": [
      {
        "id": "ryv-trap-duplicate-family",
        "titleEn": "Multiple Applications from the Same Ration Card Family or Active Loan Default",
        "titleTe": "ఒకే రేషన్ కార్డు కుటుంబం నుండి ఒకటి కంటే ఎక్కువ దరఖాస్తులు లేదా పాత బ్యాంక్ బకాయిలు",
        "whyEn": "OBMMS deduplicates by Ration Card/Aadhaar family unit and banks reject Category II/III files with NPA/overdue loans.",
        "whyTe": "ఒకే కుటుంబం నుండి ఒకటి కంటే ఎక్కువ దరఖాస్తులు వేసినా లేదా పాత బ్యాంక్ బకాయిలు ఉన్నా దరఖాస్తు తిరస్కరించబడుతుంది.",
        "fixEn": "Submit only 1 strongest application per family and verify your bank account has zero overdue loan defaults.",
        "fixTe": "ఒక కుటుంబానికి ఒకే దరఖాస్తు వేసి, మీ బ్యాంక్ ఖాతాలో పాత రుణ బకాయిలు లేవని నిర్ధారించుకోండి.",
        "severity": "high"
      }
    ]
  },
  {
    "slug": "pm-kisan-samman-nidhi",
    "category": "WELFARE",
    "titleEn": "PM-KISAN Samman Nidhi",
    "titleTe": "పీఎం-కిసాన్ సమ్మాన్ నిధి",
    "summaryEn": "Receive ₹6,000/year in three ₹2,000 DBT installments for eligible landholding farmer families—complete guide to registration, mandatory OTP/biometric e-KYC, Aadhaar bank seeding, and land seeding checks.",
    "summaryTe": "అర్హులైన భూమి గల రైతు కుటుంబాలకు ఏటా ₹6,000 (మూడు ₹2,000 DBT వాయిదాలు) పొందడానికి నమోదు, తప్పనిసరి e-KYC, ఆధార్ బ్యాంక్ & ల్యాండ్ సీడింగ్ పూర్తి మార్గదర్శి.",
    "officialPortalUrl": "https://pmkisan.gov.in",
    "estimatedTimeEn": "15–30 days (State Nodal & Land Seeding verification)",
    "estimatedTimeTe": "15–30 రోజులు (రాష్ట్ర నోడల్ & ల్యాండ్ సీడింగ్ పరిశీలన)",
    "searchAliases": [
      "pm kisan",
      "pmkisan",
      "6000 farmer",
      "land seeding",
      "పీఎం కిసాన్"
    ],
    "lastVerifiedAt": "2026-12-01T00:00:00.000Z",
    "decisionTreeJson": [
      {
        "id": "stage",
        "questionEn": "What do you need to do for PM-KISAN?",
        "questionTe": "పీఎం-కిసాన్ కోసం మీకు ఏ సహాయం కావాలి?",
        "options": [
          {
            "value": "newReg",
            "labelEn": "New Farmer Registration",
            "labelTe": "కొత్త రైతు నమోదు"
          },
          {
            "value": "fixStop",
            "labelEn": "Installment Stopped (Fix e-KYC / Land / Bank Seeding)",
            "labelTe": "వాయిదా ఆగిపోయింది (e-KYC / ల్యాండ్ / బ్యాంక్ సీడింగ్ సవరణ)"
          }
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
        "alternativesEn": [
          "Biometric e-KYC at CSC or Face-Auth e-KYC in PM-KISAN app if mobile not linked"
        ],
        "alternativesTe": [
          "మొబైల్ లింక్ లేకపోతే CSC బయోమెట్రిక్ లేదా PM-KISAN యాప్ ఫేస్ e-KYC"
        ],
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
        "alternativesEn": [
          "Certified Pahani / Adangal copy signed by Mandal Revenue Officer"
        ],
        "alternativesTe": [
          "మండల రెవెన్యూ అధికారి సంతకం చేసిన పహాణీ / అడంగల్ కాపీ"
        ],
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
        "alternativesEn": [
          "Open a quick zero-balance India Post Payments Bank (IPPB) account for instant DBT seeding"
        ],
        "alternativesTe": [
          "త్వరిత DBT సీడింగ్ కోసం ఇండియా పోస్ట్ పేమెంట్స్ బ్యాంక్ (IPPB) ఖాతా తెరవండి"
        ],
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
    ]
  },
  {
    "slug": "pm-ujjwala-yojana",
    "category": "WELFARE",
    "titleEn": "PM Ujjwala Yojana (Free LPG Connection)",
    "titleTe": "పీఎం ఉజ్వల యోజన (ఉచిత గ్యాస్ కనెక్షన్)",
    "summaryEn": "Get a deposit-free domestic LPG gas connection (plus first refill & stove support under Ujjwala 2.0) for adult women from eligible BPL, AAY, SC/ST, or SECC households with no existing LPG connection.",
    "summaryTe": "ఇప్పటికే గ్యాస్ కనెక్షన్ లేని BPL, AAY, SC/ST లేదా SECC కుటుంబాల మహిళలకు ఇండేన్, హెచ్‌పీ లేదా భారత్‌గ్యాస్ ద్వారా డిపాజిట్ లేని ఉచిత LPG కనెక్షన్ మార్గదర్శి.",
    "officialPortalUrl": "https://www.pmuy.gov.in",
    "estimatedTimeEn": "7–15 days (distributor e-KYC & deduplication check)",
    "estimatedTimeTe": "7–15 రోజులు (గ్యాస్ ఏజెన్సీ e-KYC & డీడూప్లికేషన్ పరిశీలన)",
    "searchAliases": [
      "pmuy",
      "ujjwala",
      "free gas connection",
      "indane",
      "hp gas",
      "bharatgas",
      "ఉజ్వల",
      "lpg connection",
      "ఉచిత గ్యాస్"
    ],
    "lastVerifiedAt": "2026-12-01T00:00:00.000Z",
    "decisionTreeJson": [
      {
        "id": "applicantSituation",
        "questionEn": "Are you applying at your permanent address or as a migrant family?",
        "questionTe": "మీరు సొంత చిరునామాలో దరఖాస్తు చేస్తున్నారా లేక వలస కుటుంబమా?",
        "options": [
          {
            "value": "resident",
            "labelEn": "Local Resident (Have Ration Card)",
            "labelTe": "స్థానిక నివాసి (రేషన్ కార్డు ఉంది)"
          },
          {
            "value": "migrant",
            "labelEn": "Migrant Family (No Local Address Proof — Ujjwala 2.0)",
            "labelTe": "వలస కుటుంబం (స్థానిక చిరునామా రుజువు లేదు — ఉజ్వల 2.0)"
          }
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
        "alternativesEn": [
          "Biometric Aadhaar e-KYC done directly at Indane / HP / BharatGas counter"
        ],
        "alternativesTe": [
          "ఇండేన్ / హెచ్‌పీ / భారత్‌గ్యాస్ ఏజెన్సీలో నేరుగా బయోమెట్రిక్ e-KYC"
        ],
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
        "alternativesEn": [
          "Caste Certificate (SC/ST), PMAY-G Beneficiary Letter, or Forest Dweller Patta"
        ],
        "alternativesTe": [
          "SC/ST కుల పత్రం, PMAY-G మంజూరు పత్రం లేదా పోడు పట్టా"
        ],
        "tipEn": "Ensure the household does not already hold an active domestic LPG connection from ANY oil company.",
        "tipTe": "కుటుంబంలో ఎవరి పేరుమీదా ఏ కంపెనీ గ్యాస్ కనెక్షన్ లేదని నిర్ధారించుకోండి.",
        "when": {
          "applicantSituation": [
            "resident"
          ]
        }
      },
      {
        "id": "pmuy-migrant-decl",
        "nameEn": "Ujjwala 2.0 Migrant Self-Declaration (Annexure I — Family Composition & Address)",
        "nameTe": "ఉజ్వల 2.0 వలస కుటుంబ స్వీయ ధృవీకరణ (అనెక్చర్ I)",
        "required": true,
        "originalsNeeded": true,
        "attestationEn": "Signed self-declaration replaces Ration Card & local address proof for migrants",
        "attestationTe": "వలస కుటుంబాలకు రేషన్ కార్డు & స్థానిక చిరునామా బదులు ఈ స్వీయ ధృవీకరణ సరిపోతుంది",
        "alternativesEn": [
          "Form available free at pmuy.gov.in and every LPG distributorship"
        ],
        "alternativesTe": [
          "pmuy.gov.in లో మరియు ప్రతి గ్యాస్ ఏజెన్సీలో ఉచితంగా లభిస్తుంది"
        ],
        "tipEn": "Migrant families do NOT need a local Ration Card under Ujjwala 2.0.",
        "tipTe": "ఉజ్వల 2.0 కింద వలస కుటుంబాలకు స్థానిక రేషన్ కార్డు అవసరం లేదు.",
        "when": {
          "applicantSituation": [
            "migrant"
          ]
        }
      },
      {
        "id": "pmuy-bank",
        "nameEn": "Applicant's Bank Passbook (IFSC & Account No.) + 2 Passport Photos",
        "nameTe": "దరఖాస్తుదారుని బ్యాంక్ పాస్‌బుక్ + 2 పాస్‌పోర్ట్ ఫోటోలు",
        "required": true,
        "originalsNeeded": false,
        "attestationEn": "Aadhaar-seeded savings account for LPG subsidy DBT",
        "attestationTe": "గ్యాస్ సబ్సిడీ DBT కోసం ఆధార్-సీడెడ్ బ్యాంక్ ఖాతా",
        "alternativesEn": [
          "Jan Dhan / Post Office Savings Account passbook"
        ],
        "alternativesTe": [
          "జన్ ధన్ / పోస్టాఫీసు ఖాతా పాస్‌బుక్"
        ],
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
    ]
  },
  {
    "slug": "pm-awas-yojana",
    "category": "WELFARE",
    "titleEn": "PM Awas Yojana — Urban 2.0 & Gramin (PMAY)",
    "titleTe": "పీఎం ఆవాస్ యోజన — అర్బన్ 2.0 & గ్రామీణ (PMAY)",
    "summaryEn": "Complete guide for families without a pucca house across India: PMAY-Urban 2.0 four verticals (BLC, AHP, ARH, Interest Subsidy Scheme) and PMAY-Gramin rural Gram Sabha verification.",
    "summaryTe": "పక్కా ఇల్లు లేని కుటుంబాల కోసం PMAY-అర్బన్ 2.0 (BLC, AHP, ARH, వడ్డీ రాయితీ) మరియు PMAY-గ్రామీణ (గ్రామ సభ ధృవీకరణ) పూర్తి మార్గదర్శి.",
    "officialPortalUrl": "https://pmay-urban.gov.in",
    "estimatedTimeEn": "30–90 days (ULB / Gram Sabha & bank sanction)",
    "estimatedTimeTe": "30–90 రోజులు (మున్సిపాలిటీ / గ్రామ సభ & బ్యాంక్ మంజూరు)",
    "searchAliases": [
      "pmay",
      "pm awas yojana",
      "pmay urban 2.0",
      "pmay gramin",
      "పీఎం ఆవాస్ యోజన",
      "housing subsidy",
      "iss"
    ],
    "lastVerifiedAt": "2026-12-01T00:00:00.000Z",
    "decisionTreeJson": [
      {
        "id": "areaType",
        "questionEn": "Are you applying in an Urban (City/Town) or Rural (Village) area?",
        "questionTe": "మీరు పట్టణ (నగరం/మున్సిపాలిటీ) లేక గ్రామీణ ప్రాంతంలో దరఖాస్తు చేస్తున్నారా?",
        "options": [
          {
            "value": "urban",
            "labelEn": "Urban — PMAY-U 2.0 (Cities / Municipalities)",
            "labelTe": "పట్టణ ప్రాంతం — PMAY-U 2.0 (నగరాలు / మున్సిపాలిటీలు)"
          },
          {
            "value": "rural",
            "labelEn": "Rural — PMAY-Gramin (Villages / Gram Panchayat)",
            "labelTe": "గ్రామీణ ప్రాంతం — PMAY-గ్రామీణ (గ్రామ పంచాయతీ)"
          }
        ]
      },
      {
        "id": "urbanVertical",
        "questionEn": "For Urban PMAY-U 2.0, which vertical fits your need?",
        "questionTe": "పట్టణ PMAY-U 2.0 లో మీకు ఏ విభాగం సరిపోతుంది?",
        "options": [
          {
            "value": "blc",
            "labelEn": "BLC — Build on Own Land (EWS ≤ ₹3L)",
            "labelTe": "BLC — సొంత స్థలంలో నిర్మాణం (EWS ≤ ₹3L)"
          },
          {
            "value": "iss",
            "labelEn": "ISS — Home Loan Interest Subsidy (EWS/LIG/MIG ≤ ₹9L)",
            "labelTe": "ISS — గృహ రుణ వడ్డీ రాయితీ (ఆదాయం ≤ ₹9L)"
          },
          {
            "value": "ahpArh",
            "labelEn": "AHP / ARH — Affordable Housing / Rental",
            "labelTe": "AHP / ARH — అఫర్డబుల్ ఇళ్లు / అద్దె గృహాలు"
          }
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
        "alternativesEn": [
          "Active bank account linked with Aadhaar for DBT transfers"
        ],
        "alternativesTe": [
          "DBT జమ కోసం ఆధార్ లింక్ అయిన బ్యాంక్ ఖాతా"
        ],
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
        "alternativesEn": [
          "ITR / Form 16 / Salary Slips for ISS home loan interest subsidy"
        ],
        "alternativesTe": [
          "ISS వడ్డీ రాయితీ కోసం ITR / ఫారమ్ 16 / శాలరీ స్లిప్స్"
        ],
        "tipEn": "Under PMAY-U 2.0 ISS, interest subsidy up to ₹1.80 lakh is available on home loans up to ₹25 lakh (house value ≤ ₹35 lakh).",
        "tipTe": "PMAY-U 2.0 ISS కింద ₹25 లక్షల లోపు గృహ రుణంపై ₹1.80 లక్షల వరకు వడ్డీ రాయితీ లభిస్తుంది.",
        "when": {
          "areaType": [
            "urban"
          ]
        }
      },
      {
        "id": "pmay-urban-land",
        "nameEn": "Clear Land Ownership Title / Registered Patta (for BLC Vertical)",
        "nameTe": "సొంత స్థలం పట్టా / రిజిస్ట్రేషన్ పత్రం (BLC విభాగం కోసం)",
        "required": true,
        "originalsNeeded": true,
        "attestationEn": "Verified by Urban Local Body (GHMC / Municipality)",
        "attestationTe": "మున్సిపాలిటీ / GHMC అధికారులు పరిశీలిస్తారు",
        "alternativesEn": [
          "Municipal Property Assessment / Registered Sale Deed"
        ],
        "alternativesTe": [
          "మున్సిపల్ అసెస్‌మెంట్ / రిజిస్టర్డ్ సేల్ డీడ్"
        ],
        "tipEn": "All-weather pucca house construction under BLC requires geo-tagged stage photos.",
        "tipTe": "BLC నిర్మాణ దశలలో జియో-ట్యాగ్ ఫోటోలు అప్‌లోడ్ చేయడం తప్పనిసరి.",
        "when": {
          "areaType": [
            "urban"
          ],
          "urbanVertical": [
            "blc"
          ]
        }
      },
      {
        "id": "pmay-rural-proof",
        "nameEn": "MGNREGS Job Card, Bank Passbook & AwaasPlus / Gram Sabha Verification",
        "nameTe": "ఉపాధి హామీ జాబ్ కార్డు, బ్యాంక్ పాస్‌బుక్ & గ్రామ సభ ఆవాస్‌ప్లస్ పరిశీలన",
        "required": true,
        "originalsNeeded": false,
        "attestationEn": "Beneficiary priority list finalized strictly in open Gram Sabha (pmayg.nic.in)",
        "attestationTe": "లబ్ధిదారుల జాబితా గ్రామ సభలోనే ఖరారు అవుతుంది (pmayg.nic.in)",
        "alternativesEn": [
          "White Ration Card + Aadhaar + existing kutcha house photo"
        ],
        "alternativesTe": [
          "తెల్ల రేషన్ కార్డు + ఆధార్ + ప్రస్తుత కచ్చా ఇంటి ఫోటో"
        ],
        "tipEn": "PMAY-G beneficiaries also receive 90–95 days of MGNREGS unskilled wage support and Swachh Bharat toilet grant.",
        "tipTe": "PMAY-G లబ్ధిదారులకు ఉపాధి హామీ కూలీ & స్వచ్ఛ భారత్ మరుగుదొడ్డి సాయం అదనంగా లభిస్తుంది.",
        "when": {
          "areaType": [
            "rural"
          ]
        }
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
    ]
  },
  {
    "slug": "atal-pension-yojana",
    "category": "WELFARE",
    "titleEn": "Atal Pension Yojana (APY)",
    "titleTe": "అటల్ పెన్షన్ యోజన (APY)",
    "summaryEn": "Enroll via your savings bank or Post Office for a government-guaranteed ₹1,000 to ₹5,000 monthly pension after age 60—open to Indian citizens aged 18–40 who are not income-tax payers.",
    "summaryTe": "18–40 ఏళ్ల ఆదాయపు పన్ను చెల్లించని భారతీయ పౌరులకు 60 ఏళ్ల తర్వాత నెలకు ₹1,000 నుండి ₹5,000 వరకు ప్రభుత్వ హామీ పింఛన్ పొందే అటల్ పెన్షన్ యోజన మార్గదర్శి.",
    "officialPortalUrl": "https://www.npscra.nsdl.co.in",
    "estimatedTimeEn": "1–7 days (instant PRAN via netbanking/branch)",
    "estimatedTimeTe": "1–7 రోజులు (నెట్‌బ్యాంకింగ్/బ్రాంచ్‌లో తక్షణ PRAN)",
    "searchAliases": [
      "apy",
      "atal pension",
      "guaranteed pension",
      "nps",
      "అటల్ పెన్షన్ యోజన",
      "pfrda"
    ],
    "lastVerifiedAt": "2026-12-01T00:00:00.000Z",
    "decisionTreeJson": [
      {
        "id": "pensionSlab",
        "questionEn": "Which guaranteed monthly pension after age 60 do you want?",
        "questionTe": "60 ఏళ్ల తర్వాత నెలకు ఎంత హామీ పింఛన్ ఎంచుకోవాలి?",
        "options": [
          {
            "value": "p1000",
            "labelEn": "₹1,000 / month (₹1.7L nominee corpus)",
            "labelTe": "₹1,000 / నెల (నామినీకి ₹1.7 లక్షలు)"
          },
          {
            "value": "p3000",
            "labelEn": "₹3,000 / month (₹5.1L nominee corpus)",
            "labelTe": "₹3,000 / నెల (నామినీకి ₹5.1 లక్షలు)"
          },
          {
            "value": "p5000",
            "labelEn": "₹5,000 / month (₹8.5L nominee corpus)",
            "labelTe": "₹5,000 / నెల (నామినీకి ₹8.5 లక్షలు)"
          }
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
        "alternativesEn": [
          "Enroll directly inside SBI YONO, HDFC, ICICI, or Post Office mobile/net banking"
        ],
        "alternativesTe": [
          "SBI YONO, ఇతర బ్యాంక్ యాప్‌లు లేదా పోస్టాఫీసులో నేరుగా చేరవచ్చు"
        ],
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
        "alternativesEn": [
          "e-KYC via bank netbanking / Protean e-APY portal"
        ],
        "alternativesTe": [
          "బ్యాంక్ నెట్‌బ్యాంకింగ్ ద్వారా e-KYC"
        ],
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
    ]
  },
  {
    "slug": "sukanya-samriddhi-yojana",
    "category": "WELFARE",
    "titleEn": "Sukanya Samriddhi Yojana (SSY)",
    "titleTe": "సుకన్య సమృద్ధి యోజన (SSY)",
    "summaryEn": "Open a government-backed EEE tax-exempt high-interest savings account for a girl child below age 10 at any India Post Office or authorized public/private bank—minimum ₹250/year up to ₹1.5 lakh/year.",
    "summaryTe": "10 ఏళ్ల లోపు ఆడపిల్లల చదువు & వివాహం కోసం ఏ పోస్టాఫీసు లేదా బ్యాంక్‌లోనైనా ₹250 నుండి ₹1.5 లక్షల వరకు జమ చేసుకునే అధిక వడ్డీ & పన్ను మినహాయింపు (EEE) సుకన్య సమృద్ధి ఖాతా మార్గదర్శి.",
    "officialPortalUrl": "https://www.indiapost.gov.in",
    "estimatedTimeEn": "1–3 days (same-day passbook at Post Office / Bank)",
    "estimatedTimeTe": "1–3 రోజులు (పోస్టాఫీసు / బ్యాంక్‌లో అదే రోజు పాస్‌బుక్)",
    "searchAliases": [
      "ssy",
      "sukanya samriddhi",
      "girl child scheme",
      "post office",
      "సుకన్య సమృద్ధి",
      "beti bachao",
      "80c"
    ],
    "lastVerifiedAt": "2026-12-01T00:00:00.000Z",
    "decisionTreeJson": [
      {
        "id": "channel",
        "questionEn": "Where do you prefer to open the SSY account?",
        "questionTe": "మీరు SSY ఖాతాను ఎక్కడ తెరవాలనుకుంటున్నారు?",
        "options": [
          {
            "value": "postOffice",
            "labelEn": "India Post Office (with IPPB Online Deposit)",
            "labelTe": "ఇండియా పోస్టాఫీసు (IPPB ఆన్‌లైన్ డిపాజిట్‌తో)"
          },
          {
            "value": "bank",
            "labelEn": "Authorized Bank (SBI / PNB / HDFC / ICICI etc.)",
            "labelTe": "అధికారిక బ్యాంక్ (SBI / PNB / HDFC / ICICI మొ.)"
          }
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
        "alternativesEn": [
          "Hospital Birth Record is NOT sufficient—official Municipal/Panchayat Birth Certificate required"
        ],
        "alternativesTe": [
          "ఆసుపత్రి స్లిప్ సరిపోదు—అధికారిక మున్సిపల్/పంచాయతీ జనన పత్రమే అవసరం"
        ],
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
        "alternativesEn": [
          "Voter ID / Passport / Driving Licence if Aadhaar address differs"
        ],
        "alternativesTe": [
          "చిరునామా తేడా ఉంటే ఓటర్ ఐడి / పాస్‌పోర్ట్ / DL"
        ],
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
        "alternativesEn": [
          "Online SSY opening via SBI YONO / major bank portals for existing bank customers"
        ],
        "alternativesTe": [
          "ఇప్పటికే బ్యాంక్ ఖాతా ఉన్నవారు SBI YONO / బ్యాంక్ పోర్టల్‌లో ఆన్‌లైన్‌లో తెరవవచ్చు"
        ],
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
    ]
  },
  {
    "slug": "pm-svanidhi-loan",
    "category": "WELFARE",
    "titleEn": "PM SVANidhi (Street Vendor Working Capital)",
    "titleTe": "పీఎం స్వనిధి (వీధి వ్యాపారుల వర్కింగ్ క్యాపిటల్ రుణం)",
    "summaryEn": "Restructured PM SVANidhi (extended till March 2030) offers collateral-free working capital loans of ₹15,000 / ₹25,000 / ₹50,000, 7% interest subsidy, UPI-linked RuPay Credit Card up to ₹30,000, and digital cashback up to ₹1,600.",
    "summaryTe": "మార్చి 2030 వరకు పొడిగించిన పీఎం స్వనిధి ద్వారా వీధి వ్యాపారులకు హామీ లేని ₹15,000 / ₹25,000 / ₹50,000 రుణాలు, 7% వడ్డీ రాయితీ, ₹30,000 UPI రూపే క్రెడిట్ కార్డు & ₹1,600 డిజిటల్ క్యాష్‌బ్యాక్ మార్గదర్శి.",
    "officialPortalUrl": "https://pmsvanidhi.mohua.gov.in",
    "estimatedTimeEn": "15–23 days (ULB LoR & bank/NBFC disbursement)",
    "estimatedTimeTe": "15–23 రోజులు (మున్సిపల్ LoR & బ్యాంక్ మంజూరు)",
    "searchAliases": [
      "pm svanidhi",
      "svanidhi",
      "street vendor loan",
      "cov",
      "lor",
      "పీఎం స్వనిధి",
      "వీధి వ్యాపారుల రుణం"
    ],
    "lastVerifiedAt": "2026-12-01T00:00:00.000Z",
    "decisionTreeJson": [
      {
        "id": "tranche",
        "questionEn": "Which PM SVANidhi loan tranche are you applying for?",
        "questionTe": "మీరు ఏ పీఎం స్వనిధి రుణ విడతకు దరఖాస్తు చేస్తున్నారు?",
        "options": [
          {
            "value": "t1",
            "labelEn": "1st Tranche — ₹15,000 (Enhanced Limit)",
            "labelTe": "1వ విడత — ₹15,000 (పెంచిన పరిమితి)"
          },
          {
            "value": "t2",
            "labelEn": "2nd Tranche — ₹25,000 (After Repaying 1st)",
            "labelTe": "2వ విడత — ₹25,000 (1వ రుణం తీర్చాక)"
          },
          {
            "value": "t3",
            "labelEn": "3rd Tranche — ₹50,000 + ₹30k UPI RuPay Card",
            "labelTe": "3వ విడత — ₹50,000 + ₹30వేల UPI రూపే కార్డు"
          }
        ]
      },
      {
        "id": "vendorCard",
        "questionEn": "Do you have a Municipal Certificate of Vending (CoV) / Vendor ID?",
        "questionTe": "మీ దగ్గర మున్సిపల్ సర్టిఫికేట్ ఆఫ్ వెండింగ్ (CoV) / వెండర్ ఐడి ఉందా?",
        "options": [
          {
            "value": "hasCov",
            "labelEn": "Yes — Have CoV / Survey ID",
            "labelTe": "అవును — CoV / సర్వే ఐడి ఉంది"
          },
          {
            "value": "needsLor",
            "labelEn": "No — Need Letter of Recommendation (LoR) from ULB",
            "labelTe": "లేదు — మున్సిపాలిటీ నుండి LoR కావాలి"
          }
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
        "alternativesEn": [
          "Provisional Vending Certificate from ULB survey"
        ],
        "alternativesTe": [
          "మున్సిపల్ సర్వే ప్రొవిజనల్ వెండింగ్ సర్టిఫికేట్"
        ],
        "tipEn": "Enter your CoV / SRN number directly on pmsvanidhi.mohua.gov.in for fastest approval.",
        "tipTe": "త్వరిత ఆమోదం కోసం pmsvanidhi.mohua.gov.in లో మీ CoV / SRN నంబర్ నేరుగా నమోదు చేయండి.",
        "when": {
          "vendorCard": [
            "hasCov"
          ]
        }
      },
      {
        "id": "sva-lor",
        "nameEn": "Letter of Recommendation (LoR) Request + Vending Activity Proof",
        "nameTe": "సిఫార్సు లేఖ (LoR) అభ్యర్థన + వ్యాపార రుజువు",
        "required": true,
        "originalsNeeded": false,
        "attestationEn": "Apply online on PM SVANidhi portal for free ULB/TVC LoR issuance (typically 15 days)",
        "attestationTe": "PM SVANidhi పోర్టల్‌లో ఉచిత మున్సిపల్ LoR కోసం ఆన్‌లైన్‌లో దరఖాస్తు చేయండి",
        "alternativesEn": [
          "Membership slip of Street Vendor Association or local market photo/receipt"
        ],
        "alternativesTe": [
          "వీధి వ్యాపారుల సంఘం సభ్యత్వ పత్రం లేదా మార్కెట్ రసీదు"
        ],
        "tipEn": "Vendors left out of the ULB survey can still get loans via an online LoR from GHMC / MEPMA.",
        "tipTe": "సర్వేలో పేరు లేని వీధి వ్యాపారులు కూడా GHMC / MEPMA నుండి ఆన్‌లైన్ LoR ద్వారా రుణం పొందవచ్చు.",
        "when": {
          "vendorCard": [
            "needsLor"
          ]
        }
      },
      {
        "id": "sva-aadhaar-bank",
        "nameEn": "Aadhaar Card (Linked to Mobile), Voter ID & Active Bank Account with UPI QR",
        "nameTe": "మొబైల్ లింక్ అయిన ఆధార్, ఓటర్ ఐడి & UPI QR ఉన్న యాక్టివ్ బ్యాంక్ ఖాతా",
        "required": true,
        "originalsNeeded": true,
        "attestationEn": "Required for e-KYC, DBT loan credit & UPI digital cashback tracking",
        "attestationTe": "e-KYC, రుణం జమ & UPI క్యాష్‌బ్యాక్ ట్రాకింగ్ కోసం తప్పనిసరి",
        "alternativesEn": [
          "Any Scheduled Commercial Bank, Regional Rural Bank, or Small Finance Bank account"
        ],
        "alternativesTe": [
          "ఏదైనా కమర్షియల్ బ్యాంక్, గ్రామీణ బ్యాంక్ లేదా స్మాల్ ఫైనాన్స్ బ్యాంక్ ఖాతా"
        ],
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
        "alternativesEn": [
          "Loan closure receipt from previous bank/MFI"
        ],
        "alternativesTe": [
          "మునుపటి బ్యాంక్ రుణం ముగింపు రసీదు"
        ],
        "tipEn": "After timely repayment of the 2nd tranche, vendors also qualify for a UPI-linked RuPay Credit Card with limit up to ₹30,000.",
        "tipTe": "2వ విడత సకాలంలో తీర్చిన వ్యాపారులకు ₹30,000 వరకు పరిమితి గల UPI-లింక్డ్ రూపే క్రెడిట్ కార్డు అర్హత లభిస్తుంది.",
        "when": {
          "tranche": [
            "t2",
            "t3"
          ]
        }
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
    ]
  },
  {
    "slug": "nsp-central-scholarships",
    "category": "SCHOLARSHIPS",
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
        "alternativesEn": [
          "Parent Aadhaar Face Auth only for minors without Aadhaar (EID fallback)"
        ],
        "alternativesTe": [
          "మైనర్లకు ఆధార్ లేని ప్రత్యేక సందర్భాల్లో తల్లిదండ్రుల ఆధార్ ఫేస్ ఆథ్"
        ],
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
        "alternativesEn": [
          "India Post Payments Bank (IPPB) Aadhaar-seeded account"
        ],
        "alternativesTe": [
          "ఇండియా పోస్ట్ పేమెంట్స్ బ్యాంక్ (IPPB) ఆధార్-సీడెడ్ ఖాతా"
        ],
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
        "alternativesEn": [
          "ITR / Form 16 only if explicitly listed by specific central ministry scheme"
        ],
        "alternativesTe": [
          "సంబంధిత కేంద్ర మంత్రిత్వ శాఖ అనుమతిస్తే మాత్రమే ITR / ఫారమ్ 16"
        ],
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
        "alternativesEn": [
          "DigiLocker-verified CBSE/TSBIE marksheet"
        ],
        "alternativesTe": [
          "డిజిలాకర్ ధృవీకరించిన మార్కుల మెమో"
        ],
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
        "alternativesEn": [
          "Transfer Certificate showing community only if accepted at pre-matric level"
        ],
        "alternativesTe": [
          "ప్రీ-మెట్రిక్ స్థాయిలో అనుమతిస్తే కులం ఉన్న TC"
        ],
        "tipEn": "Keep the scan crisp and under 200 KB using CivicEase Prep Studio.",
        "tipTe": "CivicEase ప్రెప్ స్టూడియో ద్వారా 200 KB లోపు స్పష్టమైన PDF గా మార్చి అప్‌లోడ్ చేయండి.",
        "when": {
          "schemeGroup": [
            "minorityScSt"
          ]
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
        "alternativesEn": [
          "Valid SADAREM certificate while UDID card is under dispatch"
        ],
        "alternativesTe": [
          "UDID కార్డు వచ్చే వరకు చెల్లుబాటు అయ్యే సదరం పత్రం"
        ],
        "tipEn": "Enter your exact 18-digit UDID number so NSP auto-validates with Swavlamban portal.",
        "tipTe": "18-అంకెల UDID నంబర్‌ను సరిగ్గా నమోదు చేస్తే NSP నేరుగా ధృవీకరిస్తుంది.",
        "when": {
          "schemeGroup": [
            "disability"
          ]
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
    ]
  },
  {
    "slug": "telangana-bonafide-gap-certificate",
    "category": "SCHOLARSHIPS",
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
      "గ్యాప్ సర్టిఫికేట్",
      "eapcet"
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
          "certNeed": [
            "bonafide7yr"
          ]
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
          "certNeed": [
            "gapAffidavit"
          ]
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
          "certNeed": [
            "residenceAlt"
          ]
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
        "alternativesEn": [
          "Previous school ID card or progress report card"
        ],
        "alternativesTe": [
          "పాత స్కూల్ ఐడి కార్డు లేదా ప్రోగ్రెస్ రిపోర్ట్"
        ],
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
        "alternativesEn": [
          "College/School Student ID Card"
        ],
        "alternativesTe": [
          "కాలేజీ / స్కూల్ స్టూడెంట్ ఐడి కార్డు"
        ],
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
        "alternativesEn": [
          "Gazetted Officer / Tahsildar attested Gap Certificate if requested by university"
        ],
        "alternativesTe": [
          "యూనివర్సిటీ అడిగితే గెజిటెడ్ అధికారి / తహసీల్దార్ సంతకం చేసిన గ్యాప్ పత్రం"
        ],
        "tipEn": "Include your SSC Hall Ticket number and exact gap period (e.g., May 2025 to June 2026) clearly.",
        "tipTe": "అఫిడవిట్‌లో SSC హాల్ టికెట్ నంబర్ మరియు ఖచ్చితమైన గ్యాప్ తేదీలను తప్పనిసరిగా రాయించండి.",
        "when": {
          "certNeed": [
            "gapAffidavit"
          ]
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
        "alternativesEn": [
          "Parent's Telangana Government Service / Transfer Certificate"
        ],
        "alternativesTe": [
          "తల్లిదండ్రుల తెలంగాణ ప్రభుత్వ ఉద్యోగ / బదిలీ ధృవీకరణ పత్రం"
        ],
        "tipEn": "Apply for the MeeSeva Residence Certificate at least 15 days before EAPCET/TGPSC certificate verification.",
        "tipTe": "EAPCET/TGPSC సర్టిఫికేట్ వెరిఫికేషన్‌కు కనీసం 15 రోజుల ముందే మీసేవ నివాస పత్రానికి దరఖాస్తు చేయండి.",
        "when": {
          "certNeed": [
            "residenceAlt"
          ]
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
          "certNeed": [
            "bonafide7yr"
          ]
        }
      },
      {
        "order": 2,
        "titleEn": "Print Gap Declaration on ₹20–₹50 Stamp Paper & Notarize",
        "titleTe": "₹20–₹50 స్టాంప్ పేపర్‌పై గ్యాప్ డిక్లరేషన్ ప్రింట్ చేసి నోటరీ చేయించండి",
        "detailEn": "Buy a ₹20 or ₹50 Non-Judicial Stamp Paper in the student's name, sign before a licensed Notary Public with Aadhaar, and get the official Notary seal.",
        "detailTe": "విద్యార్థి పేరుతో ₹20 లేదా ₹50 స్టాంప్ పేపర్ తీసుకుని, ఆధార్‌తో నోటరీ పబ్లిక్ ముందు సంతకం చేసి స్టాంప్ వేయించండి.",
        "when": {
          "certNeed": [
            "gapAffidavit"
          ]
        }
      },
      {
        "order": 2,
        "titleEn": "Apply for MRO Residence Certificate at MeeSeva (₹45)",
        "titleTe": "మీసేవలో ₹45 ఫీజుతో MRO నివాస పత్రానికి దరఖాస్తు చేయండి",
        "detailEn": "Submit residence proofs & self-declaration at MeeSeva so the Mandal Revenue Inspector verifies your 7-year stay in Telangana.",
        "detailTe": "మీసేవలో నివాస రుజువులు సమర్పించి, మండల RI విచారణ తర్వాత డిజిటల్ నివాస పత్రం పొందండి.",
        "when": {
          "certNeed": [
            "residenceAlt"
          ]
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
    ]
  },
  {
    "slug": "telangana-deet-employment-exchange",
    "category": "SCHOLARSHIPS",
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
      "ఉద్యోగ నమోదు",
      "x-10",
      "employment card"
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
        "alternativesEn": [
          "PAN / Voter ID (accepted as secondary ID on NCS)"
        ],
        "alternativesTe": [
          "NCS లో అదనపు గుర్తింపు కోసం పాన్ / ఓటర్ ఐడి"
        ],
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
        "alternativesEn": [
          "DigiLocker-fetched SSC/Inter/Degree certificates"
        ],
        "alternativesTe": [
          "డిజిలాకర్ నుండి పొందిన SSC/ఇంటర్/డిగ్రీ పత్రాలు"
        ],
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
        "alternativesEn": [
          "Skip if registering under General / Unreserved category"
        ],
        "alternativesTe": [
          "జనరల్ / అన్‌రిజర్వ్‌డ్ అభ్యర్థులకు కుల పత్రం అవసరం లేదు"
        ],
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
        "alternativesEn": [
          "Retrieve lost X-10 number at District Employment Office using Aadhaar & SSC DOB"
        ],
        "alternativesTe": [
          "X-10 నంబర్ మర్చిపోతే ఆధార్ & SSC తేదీతో జిల్లా ఎంప్లాయ్‌మెంట్ ఆఫీస్‌లో తెలుసుకోవచ్చు"
        ],
        "tipEn": "Always use 'Update / Add Qualification' on your existing profile—NEVER create a duplicate new registration.",
        "tipTe": "కొత్త అర్హత చేర్చడానికి ఎప్పుడూ పాత ప్రొఫైల్‌నే అప్‌డేట్ చేయండి—కొత్త అకౌంట్ తెరిస్తే సీనియారిటీ పోతుంది.",
        "when": {
          "actionType": [
            "renewalUpgrade"
          ]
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
          "portalScope": [
            "deetTs"
          ]
        }
      },
      {
        "order": 1,
        "titleEn": "Register Free as Jobseeker on ncs.gov.in",
        "titleTe": "ncs.gov.in లో జాబ్‌సీకర్‌గా ఉచితంగా నమోదు చేయండి",
        "detailEn": "Click 'New User? Sign Up' → Jobseeker → verify via Aadhaar/PAN + mobile OTP to generate your unique 19-character NCS ID.",
        "detailTe": "'New User? Sign Up' → Jobseeker ఎంచుకుని ఆధార్/పాన్ + OTP తో మీ 19-అక్షరాల NCS ఐడి పొందండి.",
        "when": {
          "portalScope": [
            "ncsNational"
          ]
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
    ]
  },
  {
    "slug": "pm-vidyalaxmi-education-loan",
    "category": "SCHOLARSHIPS",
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
      "విద్యా రుణం",
      "cbdc"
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
        "alternativesEn": [
          "Seat Allotment Order (JoSAA / CSAB / EAPCET / CAT / GATE) + Institute Fee Demand Letter"
        ],
        "alternativesTe": [
          "JoSAA / EAPCET / CAT / GATE అలాట్‌మెంట్ ఆర్డర్ + కాలేజీ ఫీజు డిమాండ్ లెటర్"
        ],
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
        "alternativesEn": [
          "Passport / Voter ID as supplementary address proof"
        ],
        "alternativesTe": [
          "అదనపు చిరునామా రుజువుగా పాస్‌పోర్ట్ / ఓటర్ ఐడి"
        ],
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
        "alternativesEn": [
          "DigiLocker-verified CBSE/TSBIE marksheets"
        ],
        "alternativesTe": [
          "డిజిలాకర్ ధృవీకరించిన మార్కుల మెమోలు"
        ],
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
        "alternativesEn": [
          "No alternative—bank salary slips/ITR alone do NOT substitute for statutory Income Certificate"
        ],
        "alternativesTe": [
          "ప్రత్యామ్నాయం లేదు—రాయితీకి తహసీల్దార్ ఆదాయ ధృవీకరణ పత్రం తప్పనిసరి"
        ],
        "tipEn": "You must NOT be receiving any other central/state scholarship or fee reimbursement simultaneously to claim interest subvention.",
        "tipTe": "వడ్డీ రాయితీ పొందాలంటే అదే కోర్సుకు ఇతర ప్రభుత్వ స్కాలర్‌షిప్/ఫీజు రీయింబర్స్‌మెంట్ పొందకూడదు.",
        "when": {
          "incomeSlab": [
            "upto4_5l",
            "upto8l"
          ]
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
        "alternativesEn": [
          "Bank-assisted CBDC activation at your sanctioning branch"
        ],
        "alternativesTe": [
          "మీ రుణం మంజూరు చేసిన బ్యాంక్ బ్రాంచ్ సహాయంతో CBDC యాక్టివేషన్"
        ],
        "tipEn": "Install only your lending bank's official RBI-approved Digital Rupee app—never share OTP or PIN.",
        "tipTe": "మీ బ్యాంక్ అధికారిక డిజిటల్ రూపాయి యాప్ మాత్రమే వాడండి—OTP లేదా పిన్ ఎవరికీ చెప్పకండి.",
        "when": {
          "incomeSlab": [
            "upto4_5l",
            "upto8l"
          ]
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
    ]
  },
  {
    "slug": "telangana-overseas-scholarship",
    "category": "SCHOLARSHIPS",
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
      "విదేశీ విద్యా నిధి",
      "ambedkar overseas"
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
        "alternativesEn": [
          "Apply with I-20/Offer Letter and upload Visa copy before first ₹10L installment release"
        ],
        "alternativesTe": [
          "అడ్మిషన్ లెటర్‌తో దరఖాస్తు చేసి, మొదటి ₹10 లక్షల వాయిదాకు ముందే వీసా కాపీ అప్‌లోడ్ చేయవచ్చు"
        ],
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
        "alternativesEn": [
          "Check latest GO for country-specific GRE waivers (e.g., UK/Australia)"
        ],
        "alternativesTe": [
          "UK/ఆస్ట్రేలియా వంటి దేశాలకు GRE మినహాయింపు కోసం తాజా GO సరిచూసుకోండి"
        ],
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
        "alternativesEn": [
          "Provisional Degree Certificate + Consolidated Marks Memo (CMM)"
        ],
        "alternativesTe": [
          "ప్రొవిజనల్ డిగ్రీ సర్టిఫికేట్ + కన్సాలిడేటెడ్ మార్కుల మెమో (CMM)"
        ],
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
        "alternativesEn": [
          "No alternative—MeeSeva IC number is verified electronically on ePASS"
        ],
        "alternativesTe": [
          "ప్రత్యామ్నాయం లేదు—మీసేవ IC నంబర్ ఆన్‌లైన్‌లో ధృవీకరించబడుతుంది"
        ],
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
        "alternativesEn": [
          "EBC applicants submit MeeSeva EBC/EWS + Income Certificate"
        ],
        "alternativesTe": [
          "EBC విద్యార్థులు మీసేవ EBC/EWS & ఆదాయ పత్రం సమర్పించాలి"
        ],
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
    ]
  },
  {
    "slug": "ayushman-bharat-vay-vandana",
    "category": "HEALTHCARE",
    "titleEn": "Ayushman Bharat (PM-JAY), Vay Vandana (70+) & ABHA",
    "titleTe": "ఆయుష్మాన్ భారత్ (PM-JAY), వయ వందన (70+) & ABHA",
    "summaryEn": "Clear bilingual guide separating (1) Universal ₹5 Lakh Ayushman Vay Vandana cashless card for EVERY Indian citizen aged 70+ regardless of income, (2) PM-JAY ₹5 Lakh family hospital cover, and (3) voluntary 14-digit ABHA digital health ID. Helpline: 14555.",
    "summaryTe": "(1) ఆదాయ పరిమితి లేకుండా 70+ ఏళ్ల వృద్ధులందరికీ ₹5 లక్షల ఉచిత ఆయుష్మాన్ వయ వందన కార్డు, (2) అర్హులైన కుటుంబాలకు PM-JAY ₹5 లక్షల నగదు రహిత బీమా, (3) అందరికీ ఉచిత 14-అంకెల ABHA ఐడి — మూడింటి మధ్య స్పష్టమైన తేడా & దరఖాస్తు మార్గదర్శి. హెల్ప్‌లైన్: 14555.",
    "officialPortalUrl": "https://beneficiary.nha.gov.in",
    "estimatedTimeEn": "Instant – 7 days (Self e-KYC via Ayushman App / beneficiary.nha.gov.in)",
    "estimatedTimeTe": "తక్షణం – 7 రోజులు (ఆయుష్మాన్ యాప్ / beneficiary.nha.gov.in లో సెల్ఫ్ e-KYC)",
    "searchAliases": [
      "ayushman bharat",
      "pmjay",
      "pm-jay",
      "vay vandana",
      "vaya vandana",
      "70 plus health card",
      "senior citizen ayushman",
      "14555",
      "abha",
      "వయ వందన",
      "ఆయుష్మాన్ కార్డు",
      "70 plus"
    ],
    "lastVerifiedAt": "2026-12-19T00:00:00.000Z",
    "decisionTreeJson": [
      {
        "id": "track",
        "questionEn": "Which Ayushman Bharat service do you need?",
        "questionTe": "మీకు ఏ ఆయుష్మాన్ భారత్ సేవ కావాలి?",
        "options": [
          {
            "value": "vayVandana70",
            "labelEn": "Ayushman Vay Vandana Card (All Citizens Aged 70+ — Any Income)",
            "labelTe": "ఆయుష్మాన్ వయ వందన కార్డు (70+ ఏళ్ల వారందరికీ — ఆదాయ పరిమితి లేదు)",
            "hintEn": "Universal ₹5 lakh/year cashless hospital cover using ONLY Aadhaar e-KYC",
            "hintTe": "కేవలం ఆధార్ e-KYC తో ఏ ఆదాయ వర్గమైనా ₹5 లక్షల నగదు రహిత చికిత్స"
          },
          {
            "value": "pmjayFamily",
            "labelEn": "PM-JAY ₹5 Lakh Family Cashless Card (Eligible Households)",
            "labelTe": "PM-JAY ₹5 లక్షల కుటుంబ నగదు రహిత కార్డు (అర్హులైన కుటుంబాలు)",
            "hintEn": "For SECC / White Ration Card / eligible families across India",
            "hintTe": "SECC / తెల్ల రేషన్ కార్డు / అర్హత జాబితాలోని కుటుంబాల కోసం"
          },
          {
            "value": "abhaOnly",
            "labelEn": "ABHA 14-Digit Digital Health ID (Voluntary Medical Records Locker)",
            "labelTe": "ABHA 14-అంకెల డిజిటల్ హెల్త్ ఐడి (మెడికల్ రికార్డుల కోసం)",
            "hintEn": "Free health record ID & fast OPD QR scan—NOT an insurance policy",
            "hintTe": "ఉచిత హెల్త్ రికార్డు ఐడి & OPD క్యూ స్కిప్—ఇది బీమా పాలసీ కాదు"
          }
        ]
      }
    ],
    "feesJson": [
      {
        "id": "ayushman-free",
        "labelEn": "Official NHA / Ayushman Bharat Enrollment Fee",
        "labelTe": "అధికారిక NHA / ఆయుష్మాన్ భారత్ నమోదు ఫీజు",
        "amountInr": 0,
        "breakdownEn": "₹0 — 100% Free self-enrollment & e-card PDF download on beneficiary.nha.gov.in & abha.abdm.gov.in",
        "breakdownTe": "₹0 — beneficiary.nha.gov.in & abha.abdm.gov.in లో నమోదు & e-కార్డు డౌన్‌లోడ్ పూర్తిగా ఉచితం",
        "noteEn": "Do not pay ₹200–₹500 to cyber cafes or agents—you can complete e-KYC from home on the official Ayushman App and print your PDF for ₹10. Call 14555 for help.",
        "noteTe": "సైబర్ కేఫ్‌లకు లేదా ఏజెంట్లకు ₹200–₹500 ఇవ్వకండి—అధికారిక ఆయుష్మాన్ యాప్‌లో ఇంటి నుండే ఉచితంగా e-KYC పూర్తి చేయవచ్చు. సహాయం: 14555."
      }
    ],
    "documentsJson": [
      {
        "id": "ab-aadhaar-ekyc",
        "nameEn": "Aadhaar Card & Mobile OTP (or Aadhaar FaceRD Live Selfie)",
        "nameTe": "ఆధార్ కార్డు & మొబైల్ OTP (లేదా ఆధార్ ఫేస్ ఆథ్ సెల్ఫీ)",
        "required": true,
        "originalsNeeded": true,
        "attestationEn": "For Vay Vandana (70+), Aadhaar Date of Birth MUST confirm age 70 or above (sole eligibility proof)",
        "attestationTe": "వయ వందన (70+) కోసం ఆధార్‌లో పుట్టిన తేదీ ప్రకారం 70 ఏళ్లు నిండి ఉండాలి (ఇదే ఏకైక అర్హత రుజువు)",
        "alternativesEn": [
          "Biometric fingerprint e-KYC at any empaneled hospital Ayushman Mitra desk or CSC"
        ],
        "alternativesTe": [
          "ఆధార్ మొబైల్ లింక్ లేకపోతే నెట్‌వర్క్ ఆసుపత్రి ఆయుష్మాన్ మిత్ర డెస్క్ వద్ద వేలిముద్ర e-KYC"
        ],
        "tipEn": "If Aadhaar shows only birth year (e.g. 1955), the portal considers 1 Jan of the following year—verify age ≥ 70 before enrolling.",
        "tipTe": "ఆధార్‌లో కేవలం పుట్టిన సంవత్సరం మాత్రమే ఉంటే, 70 ఏళ్లు నిండినట్లు పోర్టల్ చూపిస్తుందో సరిచూసుకోండి."
      },
      {
        "id": "ab-family-ration",
        "nameEn": "White Ration Card / FSC / PM-JAY Family ID",
        "nameTe": "తెల్ల రేషన్ కార్డు / FSC / PM-JAY ఫ్యామిలీ ఐడి",
        "required": true,
        "originalsNeeded": true,
        "attestationEn": "Used to look up existing family eligibility on beneficiary.nha.gov.in",
        "attestationTe": "beneficiary.nha.gov.in లో కుటుంబ అర్హత జాబితాను తనిఖీ చేయడానికి",
        "alternativesEn": [
          "PM-JAY SECC Letter / State Health Card Number"
        ],
        "alternativesTe": [
          "PM-JAY SECC లెటర్ / రాష్ట్ర ఆరోగ్య కార్డు నంబర్"
        ],
        "tipEn": "In Telangana, White Ration Card holders get ₹10 Lakh cover under converged Rajiv Aarogyasri + PM-JAY.",
        "tipTe": "తెలంగాణలో తెల్ల రేషన్ కార్డు కుటుంబాలకు రాజీవ్ ఆరోగ్యశ్రీ + PM-JAY కింద ₹10 లక్షల వరకు కవరేజ్ లభిస్తుంది.",
        "when": {
          "track": [
            "pmjayFamily"
          ]
        }
      },
      {
        "id": "ab-existing-scheme-choice",
        "nameEn": "One-Time Choice Confirmation (Only if Holding CGHS / ECHS / CAPF)",
        "nameTe": "ఒకసారి ఎంపిక నిర్ధారణ (CGHS / ECHS / CAPF ఉంటే మాత్రమే)",
        "required": false,
        "originalsNeeded": false,
        "attestationEn": "70+ seniors with Private Health Insurance or ESIC CAN keep BOTH; CGHS/ECHS/CAPF beneficiaries choose either their existing scheme OR Vay Vandana",
        "attestationTe": "ప్రైవేట్ బీమా లేదా ESIC ఉన్న 70+ వృద్ధులు రెండింటినీ ఉంచుకోవచ్చు; CGHS/ECHS/CAPF వారు రెండింటిలో ఒకదానిని ఎంచుకోవాలి",
        "alternativesEn": [
          "No extra document needed for retirees with private or no health insurance"
        ],
        "alternativesTe": [
          "ప్రైవేట్ బీమా ఉన్న లేదా బీమా లేని వృద్ధులకు అదనపు పత్రాలు అవసరం లేదు"
        ],
        "tipEn": "If a family already holds PM-JAY, 70+ senior members receive an EXCLUSIVE additional ₹5 lakh top-up shared among 70+ seniors!",
        "tipTe": "ఇప్పటికే PM-JAY ఉన్న కుటుంబంలోని 70+ వృద్ధులకు అదనంగా ప్రత్యేక ₹5 లక్షల టాప్-అప్ కవరేజ్ లభిస్తుంది!",
        "when": {
          "track": [
            "vayVandana70"
          ]
        }
      }
    ],
    "stepsJson": [
      {
        "order": 1,
        "titleEn": "Open beneficiary.nha.gov.in (or Official Ayushman App)",
        "titleTe": "beneficiary.nha.gov.in (లేదా అధికారిక ఆయుష్మాన్ యాప్) తెరవండి",
        "detailEn": "Select 'Beneficiary' login, enter your mobile OTP, and click 'Enroll for Senior Citizens 70+' (for Vay Vandana) or search by State + Ration Card/Aadhaar (for PM-JAY).",
        "detailTe": "'Beneficiary' లాగిన్ అయి, 70+ వృద్ధులైతే 'Enroll for Senior Citizens 70+' ఎంచుకోండి లేదా PM-JAY కోసం రాష్ట్రం + రేషన్ కార్డు/ఆధార్‌తో వెతకండి.",
        "when": {
          "track": [
            "vayVandana70",
            "pmjayFamily"
          ]
        }
      },
      {
        "order": 1,
        "titleEn": "Generate Your Voluntary 14-Digit ABHA ID on abha.abdm.gov.in",
        "titleTe": "abha.abdm.gov.in లో 14-అంకెల ABHA ఐడి సృష్టించండి",
        "detailEn": "Click 'Create ABHA Number' → 'Using Aadhaar' → enter OTP → download your digital ABHA QR card immediately.",
        "detailTe": "'Create ABHA Number' → 'Using Aadhaar' → OTP నమోదు చేసి తక్షణమే ABHA QR కార్డు డౌన్‌లోడ్ చేసుకోండి.",
        "when": {
          "track": [
            "abhaOnly"
          ]
        }
      },
      {
        "order": 2,
        "titleEn": "Complete Aadhaar OTP / FaceRD e-KYC & Capture Live Photo",
        "titleTe": "ఆధార్ OTP / ఫేస్ e-KYC పూర్తి చేసి లైవ్ ఫోటో తీసుకోండి",
        "detailEn": "Confirm your Aadhaar details, capture a clear live selfie, declare existing public scheme status (if 70+), and submit.",
        "detailTe": "ఆధార్ వివరాలు సరిచూసుకుని, స్పష్టమైన లైవ్ సెల్ఫీ అప్‌లోడ్ చేసి సబ్మిట్ చేయండి.",
        "when": {
          "track": [
            "vayVandana70",
            "pmjayFamily"
          ]
        }
      },
      {
        "order": 3,
        "titleEn": "Download Your Approved Ayushman / Vay Vandana Card PDF",
        "titleTe": "ఆమోదించబడిన ఆయుష్మాన్ / వయ వందన కార్డు PDF డౌన్‌లోడ్ చేయండి",
        "detailEn": "Approval usually completes within minutes to 7 days. Present the card + Aadhaar at any empaneled hospital's Ayushman Mitra desk (Helpline: 14555).",
        "detailTe": "నిమిషాల నుండి 7 రోజుల్లో కార్డు ఆమోదం అవుతుంది. ఆసుపత్రిలో చేరేటప్పుడు ఆయుష్మాన్ మిత్ర డెస్క్ వద్ద చూపించండి (హెల్ప్‌లైన్: 14555)."
      }
    ],
    "rejectionTrapsJson": [
      {
        "id": "ab-trap-abha-confusion",
        "titleEn": "Mistaking a 14-Digit ABHA Health ID for ₹5 Lakh Cashless Hospital Cover",
        "titleTe": "14-అంకెల ABHA ఐడిని ₹5 లక్షల నగదు రహిత బీమా కార్డుగా పొరపడటం",
        "whyEn": "ABHA is only a digital health record locker—hospitals cannot bill cashless surgery on ABHA alone unless you have an approved PM-JAY or Vay Vandana (70+) card.",
        "whyTe": "ABHA కేవలం మెడికల్ రికార్డు ఐడి మాత్రమే; నగదు రహిత చికిత్సకు PM-JAY లేదా వయ వందన (70+) కార్డు తప్పనిసరి.",
        "fixEn": "If you are 70+, complete the separate Vay Vandana enrollment on beneficiary.nha.gov.in so cashless cover is active BEFORE any hospitalization.",
        "fixTe": "70+ వృద్ధులు ఆసుపత్రి అవసరం రాకముందే beneficiary.nha.gov.in లో వయ వందన కార్డును ప్రత్యేకంగా యాక్టివేట్ చేసుకోండి.",
        "severity": "high"
      },
      {
        "id": "ab-trap-agent-fee",
        "titleEn": "Paying ₹200–₹500 for 'PVC Ayushman Card Registration'",
        "titleTe": "'PVC ఆయుష్మాన్ కార్డు నమోదు' పేరుతో ₹200–₹500 చెల్లించడం",
        "whyEn": "Enrolling for Vay Vandana / PM-JAY and downloading the official e-Card is 100% free on beneficiary.nha.gov.in and Ayushman App.",
        "whyTe": "వయ వందన / PM-JAY నమోదు మరియు e-కార్డు డౌన్‌లోడ్ ప్రభుత్వ పోర్టల్‌లో పూర్తిగా ఉచితం.",
        "fixEn": "Complete self e-KYC on your smartphone (or at any government hospital Ayushman Mitra counter for ₹0) and report overcharging on 14555.",
        "fixTe": "మీ ఫోన్‌లోనే సెల్ఫ్ e-KYC చేసుకోండి లేదా ప్రభుత్వ ఆసుపత్రిలో ఉచితంగా పొందండి. అక్రమ వసూళ్లపై 14555 కు ఫిర్యాదు చేయండి.",
        "severity": "medium"
      }
    ]
  },
  {
    "slug": "telangana-sadarem-udid-card",
    "category": "HEALTHCARE",
    "titleEn": "SADAREM Disability Certificate & UDID Card",
    "titleTe": "సదరం (SADAREM) దివ్యాంగ పత్రం & UDID కార్డు",
    "summaryEn": "Step-by-step guide to book a Telangana Government Hospital Medical Board assessment via swavlambancard.gov.in (₹0) or MeeSeva (₹45) to obtain a 40%+ benchmark SADAREM / UDID Disability Card for ₹4,016 Cheyutha pension, education/job quotas, and railway concessions.",
    "summaryTe": "₹4,016 చేయూత పింఛన్, విద్య/ఉద్యోగ రిజర్వేషన్లు & రైల్వే రాయితీల కోసం swavlambancard.gov.in (₹0) లేదా మీసేవ (₹45) ద్వారా ప్రభుత్వ ఆసుపత్రి మెడికల్ బోర్డ్ సదరం / UDID దివ్యాంగ కార్డు పొందే పూర్తి మార్గదర్శి.",
    "officialPortalUrl": "https://swavlambancard.gov.in",
    "estimatedTimeEn": "15–30 days (Hospital Medical Board assessment + e-UDID download & Speed Post dispatch)",
    "estimatedTimeTe": "15–30 రోజులు (ప్రభుత్వ ఆసుపత్రి మెడికల్ బోర్డ్ పరీక్ష + e-UDID డౌన్‌లోడ్ & స్పీడ్ పోస్ట్)",
    "searchAliases": [
      "sadarem",
      "udid",
      "udid card",
      "swavlamban",
      "disability certificate",
      "handicapped certificate",
      "divyangjan",
      "4016 pension",
      "సదరం",
      "దివ్యాంగ కార్డు",
      "వికలాంగుల సర్టిఫికేట్"
    ],
    "lastVerifiedAt": "2026-12-19T00:00:00.000Z",
    "decisionTreeJson": [
      {
        "id": "applyMode",
        "questionEn": "Are you applying for a fresh Medical Board assessment or converting an old SADAREM certificate to UDID?",
        "questionTe": "మీరు కొత్తగా మెడికల్ బోర్డ్ పరీక్షకు దరఖాస్తు చేస్తున్నారా లేదా పాత సదరం కార్డును UDID గా మారుస్తున్నారా?",
        "options": [
          {
            "value": "newAssessment",
            "labelEn": "New Disability Assessment (Book Hospital Medical Board Slot)",
            "labelTe": "కొత్త దివ్యాంగ పరీక్ష (ఆసుపత్రి మెడికల్ బోర్డ్ స్లాట్ బుకింగ్)",
            "hintEn": "First-time clinical evaluation by Government Hospital specialists",
            "hintTe": "ప్రభుత్వ ఆసుపత్రి నిపుణుల మెడికల్ బోర్డ్ ద్వారా మొదటిసారి పరీక్ష"
          },
          {
            "value": "existingSadaremToUdid",
            "labelEn": "Convert / Renew Existing SADAREM Certificate to UDID Card",
            "labelTe": "పాత సదరం (SADAREM) పత్రాన్ని UDID కార్డుగా మార్చడం / రెన్యూవల్",
            "hintEn": "Upload existing SADAREM certificate on swavlambancard.gov.in for national UDID PVC card",
            "hintTe": "పాత సదరం పత్రంతో swavlambancard.gov.in లో జాతీయ UDID కార్డు పొందండి"
          }
        ]
      },
      {
        "id": "bookingChannel",
        "questionEn": "How do you plan to submit the application?",
        "questionTe": "మీరు ఏ విధానంలో దరఖాస్తు చేయాలనుకుంటున్నారు?",
        "options": [
          {
            "value": "onlineSwavlamban",
            "labelEn": "Online Self-Application on swavlambancard.gov.in (₹0)",
            "labelTe": "swavlambancard.gov.in లో ఉచిత ఆన్‌లైన్ దరఖాస్తు (₹0)",
            "hintEn": "Free national UDID portal synced with Telangana District Hospitals",
            "hintTe": "తెలంగాణ జిల్లా ఆసుపత్రులతో అనుసంధానమైన ఉచిత UDID పోర్టల్"
          },
          {
            "value": "meesevaSlot",
            "labelEn": "Telangana MeeSeva SADAREM Slot Booking (₹45)",
            "labelTe": "తెలంగాణ మీసేవ సదరం స్లాట్ బుకింగ్ (₹45)",
            "hintEn": "Book District/Area Hospital SADAREM camp slot via nearest MeeSeva",
            "hintTe": "సమీప మీసేవ కేంద్రంలో జిల్లా/ఏరియా ఆసుపత్రి సదరం స్లాట్ బుక్ చేయండి"
          }
        ]
      }
    ],
    "feesJson": [
      {
        "id": "udid-online-free",
        "labelEn": "Swavlamban UDID Online Registration Fee",
        "labelTe": "స్వావలంబన్ UDID ఆన్‌లైన్ నమోదు ఫీజు",
        "amountInr": 0,
        "breakdownEn": "₹0 — Online UDID application, Medical Board evaluation & Speed Post PVC dispatch are 100% Free",
        "breakdownTe": "₹0 — ఆన్‌లైన్ UDID దరఖాస్తు, మెడికల్ బోర్డ్ పరీక్ష & స్పీడ్ పోస్ట్ కార్డు పూర్తిగా ఉచితం",
        "noteEn": "Never pay middlemen to 'guarantee 40%+ percentage'—assessment is strictly clinical and digitally logged by specialists.",
        "noteTe": "40%+ సర్టిఫికేట్ ఇప్పిస్తామని డబ్బు అడిగే దళారులను నమ్మకండి—పరీక్ష పూర్తిగా ప్రభుత్వ వైద్య నిపుణుల ఆధ్వర్యంలో జరుగుతుంది.",
        "when": {
          "bookingChannel": [
            "onlineSwavlamban"
          ]
        }
      },
      {
        "id": "sadarem-meeseva-fee",
        "labelEn": "MeeSeva SADAREM Slot Booking Fee",
        "labelTe": "మీసేవ సదరం స్లాట్ బుకింగ్ ఫీజు",
        "amountInr": 45,
        "breakdownEn": "₹45 MeeSeva service fee for slot booking / certificate print; Medical Board assessment is ₹0",
        "breakdownTe": "స్లాట్ బుకింగ్ / ప్రింట్ కోసం ₹45 మీసేవ ఫీజు; ప్రభుత్వ ఆసుపత్రి మెడికల్ బోర్డ్ పరీక్ష ₹0 ఉచితం",
        "noteEn": "Collect your printed MeeSeva SADAREM Slot Receipt showing hospital name, date, and reporting time.",
        "noteTe": "ఆసుపత్రి పేరు, తేదీ మరియు సమయం ఉన్న మీసేవ సదరం స్లాట్ రసీదును తప్పనిసరిగా తీసుకోండి.",
        "when": {
          "bookingChannel": [
            "meesevaSlot"
          ]
        }
      }
    ],
    "documentsJson": [
      {
        "id": "sd-aadhaar-photo",
        "nameEn": "Aadhaar Card, Address Proof & 4 Recent Passport-Size Photos",
        "nameTe": "ఆధార్ కార్డు, చిరునామా రుజువు & 4 తాజా పాస్‌పోర్ట్ సైజ్ ఫోటోలు",
        "required": true,
        "originalsNeeded": true,
        "attestationEn": "Original Aadhaar for biometric verification at the hospital camp + clear photo/signature scan for UDID",
        "attestationTe": "ఆసుపత్రి క్యాంపులో బయోమెట్రిక్ కోసం అసలు ఆధార్ + UDID కోసం ఫోటో/సంతకం స్కాన్",
        "alternativesEn": [
          "Parent/Guardian Aadhaar + Birth Certificate for minors below age 18"
        ],
        "alternativesTe": [
          "18 ఏళ్ల లోపు పిల్లలకు తల్లిదండ్రుల ఆధార్ & జనన ధృవీకరణ పత్రం"
        ],
        "tipEn": "Keep a scanned signature or thumb impression ready (10–30 KB JPG) for swavlambancard.gov.in.",
        "tipTe": "swavlambancard.gov.in అప్‌లోడ్ కోసం సంతకం లేదా వేలిముద్ర స్కాన్ సిద్ధంగా ఉంచుకోండి."
      },
      {
        "id": "sd-clinical-records",
        "nameEn": "Prior Medical Records & Specialist Diagnostic Reports",
        "nameTe": "పాత మెడికల్ రికార్డులు & నిపుణుల పరీక్షా రిపోర్టులు",
        "required": true,
        "originalsNeeded": true,
        "attestationEn": "Carry recent X-rays, MRI, Audiogram (for hearing), Ophthalmology vision test, or Clinical Psychologist IQ/assessment report",
        "attestationTe": "ఎక్స్-రే, MRI, ఆడియోగ్రామ్ (వినికిడి), కంటి పరీక్ష లేదా సైకాలజిస్ట్ IQ రిపోర్టులను తప్పనిసరిగా తీసుకెళ్లండి",
        "alternativesEn": [
          "Government Hospital OPD slip if first clinical evaluation is scheduled on-site"
        ],
        "alternativesTe": [
          "అక్కడే పరీక్ష జరిగే సందర్భాలలో ప్రభుత్వ ఆసుపత్రి OPD స్లిప్"
        ],
        "tipEn": "Arriving with specialist diagnostic reports prevents rescheduling to another camp month.",
        "tipTe": "నిపుణుల రిపోర్టులు వెంట తీసుకెళితే పరీక్ష వాయిదా పడకుండా అదే రోజు పూర్తవుతుంది."
      },
      {
        "id": "sd-old-sadarem",
        "nameEn": "Existing SADAREM / State Disability Certificate (For Conversion / Renewal)",
        "nameTe": "పాత సదరం (SADAREM) / రాష్ట్ర దివ్యాంగ సర్టిఫికేట్ (మార్పిడి / రెన్యూవల్ కోసం)",
        "required": true,
        "originalsNeeded": true,
        "attestationEn": "Original & clear scan of your existing SADAREM ID certificate",
        "attestationTe": "పాత సదరం ఐడి సర్టిఫికేట్ అసలు & స్పష్టమైన స్కాన్ కాపీ",
        "alternativesEn": [
          "Retrieve SADAREM ID via sadarem.telangana.gov.in using Aadhaar"
        ],
        "alternativesTe": [
          "ఆధార్ నంబర్‌తో sadarem.telangana.gov.in లో పాత సదరం ఐడి తెలుసుకోవచ్చు"
        ],
        "tipEn": "Permanent SADAREM certificates usually convert to UDID without full re-testing; temporary certificates require fresh evaluation upon expiry.",
        "tipTe": "శాశ్వత సదరం పత్రాలు సాధారణంగా మళ్లీ పరీక్ష లేకుండానే UDID గా మారతాయి; తాత్కాలిక పత్రాలకు గడువు తర్వాత మళ్లీ పరీక్ష అవసరం.",
        "when": {
          "applyMode": [
            "existingSadaremToUdid"
          ]
        }
      }
    ],
    "stepsJson": [
      {
        "order": 1,
        "titleEn": "Submit Application on swavlambancard.gov.in (or Book MeeSeva SADAREM Slot)",
        "titleTe": "swavlambancard.gov.in లో దరఖాస్తు చేయండి (లేదా మీసేవలో సదరం స్లాట్ బుక్ చేయండి)",
        "detailEn": "Fill personal, disability type, and Telangana district hospital details, upload photo & Aadhaar, and print your Enrolment / Slot Slip.",
        "detailTe": "వ్యక్తిగత, దివ్యాంగత్వ రకం మరియు జిల్లా ఆసుపత్రి వివరాలు నింపి ఫోటో & ఆధార్ అప్‌లోడ్ చేసి స్లాట్/ఎన్‌రోల్‌మెంట్ స్లిప్ ప్రింట్ తీసుకోండి."
      },
      {
        "order": 2,
        "titleEn": "Attend Government Hospital Medical Board Assessment",
        "titleTe": "ప్రభుత్వ ఆసుపత్రి మెడికల్ బోర్డ్ పరీక్షకు హాజరు కండి",
        "detailEn": "Visit the allotted District/Area/Teaching Hospital (e.g., Gandhi, Osmania, NIMS, Sarojini Devi Eye, ENT Koti) with original Aadhaar and diagnostic reports.",
        "detailTe": "కేటాయించిన ప్రభుత్వ ఆసుపత్రికి (గాంధీ, ఉస్మానియా, సరోజినీ దేవి కంటి ఆసుపత్రి, ENT కోటి మొ.) అసలు ఆధార్ & మెడికల్ రిపోర్టులతో వెళ్లండి."
      },
      {
        "order": 3,
        "titleEn": "Download e-UDID Card & Receive Physical PVC Card by Speed Post",
        "titleTe": "e-UDID కార్డు డౌన్‌లోడ్ చేసి స్పీడ్ పోస్ట్ ద్వారా PVC కార్డు పొందండి",
        "detailEn": "Once the CMO approves the Medical Board score, download your 18-digit e-UDID & Disability Certificate from swavlambancard.gov.in. If scored ≥40%, apply for Telangana Cheyutha ₹4,016/month pension.",
        "detailTe": "CMO ఆమోదం తర్వాత swavlambancard.gov.in నుండి 18-అంకెల e-UDID డౌన్‌లోడ్ చేయండి. 40%+ వస్తే ₹4,016 చేయూత పింఛన్‌కు దరఖాస్తు చేసుకోవచ్చు."
      }
    ],
    "rejectionTrapsJson": [
      {
        "id": "sd-trap-no-reports",
        "titleEn": "Visiting the Medical Board Without Specialist Test Reports",
        "titleTe": "నిపుణుల పరీక్షా రిపోర్టులు లేకుండా మెడికల్ బోర్డ్‌కు వెళ్లడం",
        "whyEn": "Doctors cannot certify hearing, visual, or neurological disability percentages without valid audiometry, refraction, or clinical evaluation records, forcing a 1–2 month deferral.",
        "whyTe": "ఆడియోగ్రామ్, కంటి పరీక్ష లేదా క్లినికల్ రిపోర్టులు లేకపోతే వైద్యులు శాతం నిర్ధారించలేరు, దాంతో పరీక్ష మరో 1–2 నెలలు వాయిదా పడుతుంది.",
        "fixEn": "Get baseline diagnostic tests done at a government hospital OPD before your scheduled Medical Board slot date.",
        "fixTe": "స్లాట్ తేదీకి ముందే ప్రభుత్వ ఆసుపత్రి OPD లో అవసరమైన పరీక్షా రిపోర్టులు సిద్ధం చేసుకోండి.",
        "severity": "high"
      },
      {
        "id": "sd-trap-benchmark-40",
        "titleEn": "Confusing <40% Disability Assessment with Benchmark 40%+ Benefits",
        "titleTe": "40% కంటే తక్కువ శాతాన్ని బెంచ్‌మార్క్ 40%+ ప్రయోజనాలతో పొరపడటం",
        "whyEn": "Under the RPwD Act 2016, Telangana Cheyutha ₹4,016 pension, education/job quotas, and UDID concessions require ≥40% benchmark disability.",
        "whyTe": "RPwD చట్టం 2016 ప్రకారం ₹4,016 చేయూత పింఛన్ & రిజర్వేషన్లకు కనీసం 40% దివ్యాంగత్వం తప్పనిసరి.",
        "fixEn": "If you believe your assessment was underestimated, file an official appeal to the State Appellate Medical Board through the District Welfare Officer—never pay brokers.",
        "fixTe": "శాతం తక్కువగా అంచనా వేశారని భావిస్తే జిల్లా సంక్షేమ అధికారి ద్వారా అప్పిలేట్ మెడికల్ బోర్డ్‌కు అధికారికంగా అప్పీల్ చేయండి.",
        "severity": "medium"
      }
    ]
  },
  {
    "slug": "telangana-senior-citizen-card",
    "category": "HEALTHCARE",
    "titleEn": "Senior Citizen Identity Card (Telangana)",
    "titleTe": "సీనియర్ సిటిజన్ గుర్తింపు కార్డు (తెలంగాణ)",
    "summaryEn": "Official Telangana MeeSeva checklist for residents aged 60+ to obtain the Senior Citizen Identity Card (₹45 fee) for government hospital priority queues, senior bank benefits, and civic/travel concessions.",
    "summaryTe": "60 ఏళ్లు నిండిన తెలంగాణ వృద్ధులకు ప్రభుత్వ ఆసుపత్రి ప్రాధాన్యత, బ్యాంక్ సీనియర్ ప్రయోజనాలు & ప్రయాణ రాయితీల కోసం ₹45 మీసేవ సీనియర్ సిటిజన్ గుర్తింపు కార్డు పూర్తి మార్గదర్శి.",
    "officialPortalUrl": "https://ts.meeseva.telangana.gov.in",
    "estimatedTimeEn": "7–15 days (District Welfare Officer approval via MeeSeva)",
    "estimatedTimeTe": "7–15 రోజులు (మీసేవ ద్వారా జిల్లా సంక్షేమ అధికారి ఆమోదం)",
    "searchAliases": [
      "senior citizen card",
      "senior citizen id",
      "60 plus card",
      "elderly id telangana",
      "meeseva senior citizen",
      "సీనియర్ సిటిజన్ కార్డు",
      "వృద్ధుల గుర్తింపు కార్డు",
      "senior citizen",
      "60 plus",
      "elderly id",
      "వృద్ధుల కార్డు"
    ],
    "lastVerifiedAt": "2026-12-19T00:00:00.000Z",
    "decisionTreeJson": [
      {
        "id": "ageProofType",
        "questionEn": "Does your Aadhaar show your exact Date of Birth (DD-MM-YYYY) confirming age 60+?",
        "questionTe": "మీ ఆధార్‌లో 60+ ఏళ్లు నిండినట్లు పూర్తి పుట్టిన తేదీ (తేదీ-నెల-సంవత్సరం) ఉందా?",
        "options": [
          {
            "value": "fullDob",
            "labelEn": "Yes — Full DD-MM-YYYY Date of Birth on Aadhaar",
            "labelTe": "అవును — ఆధార్‌లో పూర్తి పుట్టిన తేదీ ఉంది",
            "hintEn": "Aadhaar works as both Age Proof and Telangana Residence Proof",
            "hintTe": "ఆధార్ కార్డే వయస్సు మరియు తెలంగాణ నివాస రుజువుగా పనిచేస్తుంది"
          },
          {
            "value": "yearOnly",
            "labelEn": "No — Aadhaar Shows Only Birth Year (Need Secondary Age Proof)",
            "labelTe": "లేదు — ఆధార్‌లో కేవలం సంవత్సరం మాత్రమే ఉంది (అదనపు రుజువు అవసరం)",
            "hintEn": "Attach SSC Memo, Voter ID, Passport, PAN, or Govt Doctor Age Certificate",
            "hintTe": "SSC మెమో, ఓటర్ ఐడి, పాస్‌పోర్ట్, పాన్ లేదా ప్రభుత్వ వైద్యుడి వయస్సు పత్రం జతచేయాలి"
          }
        ]
      }
    ],
    "feesJson": [
      {
        "id": "senior-meeseva-45",
        "labelEn": "Telangana MeeSeva Senior Citizen Card Fee",
        "labelTe": "తెలంగాణ మీసేవ సీనియర్ సిటిజన్ కార్డు ఫీజు",
        "amountInr": 45,
        "breakdownEn": "₹45 statutory MeeSeva fee (Department for Empowerment of Senior Citizens, Telangana)",
        "breakdownTe": "₹45 అధికారిక మీసేవ ఫీజు (తెలంగాణ వృద్ధుల సంక్షేమ శాఖ)",
        "noteEn": "Do not pay ₹300–₹500 to agents—official MeeSeva submission + printed card costs ₹45.",
        "noteTe": "ఏజెంట్లకు ₹300–₹500 చెల్లించకండి—మీసేవ అధికారిక ఫీజు కేవలం ₹45 మాత్రమే."
      }
    ],
    "documentsJson": [
      {
        "id": "sc-aadhaar",
        "nameEn": "Aadhaar Card (Telangana Address, Age 60+)",
        "nameTe": "ఆధార్ కార్డు (తెలంగాణ చిరునామా, 60+ ఏళ్లు)",
        "required": true,
        "originalsNeeded": true,
        "attestationEn": "Self-attested photocopy + original for MeeSeva operator verification",
        "attestationTe": "స్వీయ-ధృవీకరించిన జిరాక్స్ + మీసేవ తనిఖీ కోసం అసలు కార్డు",
        "alternativesEn": [
          "Voter ID + Utility Bill / Ration Card showing Telangana residence"
        ],
        "alternativesTe": [
          "తెలంగాణ చిరునామా ఉన్న ఓటర్ ఐడి + కరెంట్ బిల్లు / రేషన్ కార్డు"
        ],
        "tipEn": "Applicant must have completed 60 years of age on the date of application.",
        "tipTe": "దరఖాస్తు చేసే తేదీ నాటికి కనీసం 60 సంవత్సరాలు నిండి ఉండాలి."
      },
      {
        "id": "sc-blood-group",
        "nameEn": "Diagnostic Lab Blood Group Test Report",
        "nameTe": "ల్యాబ్ రక్త వర్గం (బ్లడ్ గ్రూప్) పరీక్షా రిపోర్ట్",
        "required": true,
        "originalsNeeded": true,
        "attestationEn": "Mandatory field printed on the Telangana Senior Citizen Card for emergency medical care",
        "attestationTe": "అత్యవసర వైద్య సహాయం కోసం కార్డుపై రక్త వర్గం ముద్రించడానికి ల్యాబ్ రిపోర్ట్ తప్పనిసరి",
        "alternativesEn": [
          "Hospital Discharge Summary / Driving Licence explicitly mentioning blood group"
        ],
        "alternativesTe": [
          "రక్త వర్గం స్పష్టంగా ఉన్న ఆసుపత్రి డిశ్చార్జ్ సమ్మరీ లేదా డ్రైవింగ్ లైసెన్స్"
        ],
        "tipEn": "A quick blood-group slip costs ~₹50–₹100 at any diagnostic lab or is free at Government PHC/Basti Dawakhana.",
        "tipTe": "ప్రభుత్వ PHC లేదా బస్తీ దవాఖానాలో బ్లడ్ గ్రూప్ పరీక్ష ఉచితంగా చేయించుకోవచ్చు."
      },
      {
        "id": "sc-photos-form",
        "nameEn": "2 Recent Passport-Size Photos & MeeSeva Application Form",
        "nameTe": "2 తాజా పాస్‌పోర్ట్ సైజ్ ఫోటోలు & మీసేవ దరఖాస్తు ఫారమ్",
        "required": true,
        "originalsNeeded": true,
        "attestationEn": "Include an emergency family contact phone number & name to print on the card",
        "attestationTe": "అత్యవసర పరిస్థితుల్లో సంప్రదించడానికి కుటుంబ సభ్యుల పేరు & ఫోన్ నంబర్ ఫారమ్‌లో రాయండి",
        "alternativesEn": [
          "Live photo capture at MeeSeva center if available"
        ],
        "alternativesTe": [
          "అందుబాటులో ఉంటే మీసేవ కేంద్రంలోనే లైవ్ ఫోటో"
        ],
        "tipEn": "Double-check the emergency contact mobile number before the operator locks your submission.",
        "tipTe": "ఆపరేటర్ సబ్మిట్ చేసే ముందే ఎమర్జెన్సీ ఫోన్ నంబర్ సరిగ్గా ఉందో చూసుకోండి."
      },
      {
        "id": "sc-secondary-age",
        "nameEn": "Secondary Date of Birth Proof (SSC / Voter ID / Passport / PAN / Govt Doctor Certificate)",
        "nameTe": "అదనపు పుట్టిన తేదీ రుజువు (SSC / ఓటర్ ఐడి / పాస్‌పోర్ట్ / పాన్ / ప్రభుత్వ వైద్య పత్రం)",
        "required": true,
        "originalsNeeded": true,
        "attestationEn": "Required whenever Aadhaar lists only birth year without exact day/month",
        "attestationTe": "ఆధార్‌లో కేవలం సంవత్సరం మాత్రమే ఉన్నప్పుడు వయస్సు నిర్ధారణకు తప్పనిసరి",
        "alternativesEn": [
          "Pension Payment Order (PPO) or Municipal Birth Certificate"
        ],
        "alternativesTe": [
          "పెన్షన్ పేమెంట్ ఆర్డర్ (PPO) లేదా మున్సిపల్ జనన పత్రం"
        ],
        "tipEn": "Keep the secondary age proof photocopy attached directly behind Aadhaar.",
        "tipTe": "అదనపు వయస్సు రుజువు జిరాక్స్‌ను ఆధార్ వెనుకే జతచేయండి.",
        "when": {
          "ageProofType": [
            "yearOnly"
          ]
        }
      }
    ],
    "stepsJson": [
      {
        "order": 1,
        "titleEn": "Collect Blood Group Report & Age/Address Proofs",
        "titleTe": "బ్లడ్ గ్రూప్ రిపోర్ట్ & వయస్సు/చిరునామా రుజువులు సిద్ధం చేసుకోండి",
        "detailEn": "Gather Aadhaar, blood group slip, 2 passport photos, and an emergency contact phone number (plus secondary age proof if Aadhaar has year-only DOB).",
        "detailTe": "ఆధార్, బ్లడ్ గ్రూప్ రిపోర్ట్, 2 ఫోటోలు & ఎమర్జెన్సీ ఫోన్ నంబర్ సిద్ధం చేసుకోండి."
      },
      {
        "order": 2,
        "titleEn": "Submit Application at Nearest Telangana MeeSeva Centre (₹45)",
        "titleTe": "సమీప తెలంగాణ మీసేవ కేంద్రంలో ₹45 తో దరఖాస్తు చేయండి",
        "detailEn": "Request 'Senior Citizen Identity Card' under Welfare Department, verify the preview spelling & blood group on screen, pay ₹45, and collect your Transaction ID receipt.",
        "detailTe": "సంక్షేమ శాఖ కింద 'సీనియర్ సిటిజన్ ఐడి కార్డు' ఎంచుకుని, స్క్రీన్‌పై పేరు & బ్లడ్ గ్రూప్ సరిచూసుకుని ₹45 చెల్లించి రసీదు తీసుకోండి."
      },
      {
        "order": 3,
        "titleEn": "Collect Approved Senior Citizen Card After SMS Confirmation",
        "titleTe": "SMS వచ్చిన తర్వాత ఆమోదించబడిన సీనియర్ సిటిజన్ కార్డు తీసుకోండి",
        "detailEn": "Track Transaction ID on ts.meeseva.telangana.gov.in; once approved by the District Welfare Officer (7–15 days), collect the laminated card from MeeSeva.",
        "detailTe": "ts.meeseva.telangana.gov.in లో స్టేటస్ చూసి, 7–15 రోజుల్లో ఆమోదం రాగానే మీసేవ నుండి కార్డు తీసుకోండి."
      }
    ],
    "rejectionTrapsJson": [
      {
        "id": "sc-trap-no-bloodgroup",
        "titleEn": "Submitting Without a Lab Blood Group Proof",
        "titleTe": "బ్లడ్ గ్రూప్ ల్యాబ్ రిపోర్ట్ లేకుండా దరఖాస్తు చేయడం",
        "whyEn": "District Welfare Officers routinely return Senior Citizen Card files when blood group is entered verbally without a supporting lab slip or hospital record.",
        "whyTe": "ల్యాబ్ రిపోర్ట్ లేకుండా నోటి మాటగా బ్లడ్ గ్రూప్ చెబితే జిల్లా సంక్షేమ అధికారులు దరఖాస్తును వెనక్కి పంపుతున్నారు.",
        "fixEn": "Get a printed blood group test slip (free at PHC/Basti Dawakhana) and scan it with your MeeSeva form.",
        "fixTe": "PHC/బస్తీ దవాఖానా లేదా ల్యాబ్ నుండి ప్రింటెడ్ బ్లడ్ గ్రూప్ స్లిప్ తీసుకుని దరఖాస్తుకు జతచేయండి.",
        "severity": "high"
      },
      {
        "id": "sc-trap-year-only",
        "titleEn": "Aadhaar Showing Only Birth Year Without Secondary Age Proof",
        "titleTe": "ఆధార్‌లో సంవత్సరం మాత్రమే ఉండి అదనపు వయస్సు రుజువు ఇవ్వకపోవడం",
        "whyEn": "Files right at age 60 get queried when Aadhaar lacks exact day/month and no Voter ID/PAN/SSC proof is attached.",
        "whyTe": "ఆధార్‌లో పూర్తి తేదీ లేకపోతే 60 ఏళ్లు నిండాయో లేదో నిర్ధారణ కాక దరఖాస్తు పెండింగ్‌లో పడుతుంది.",
        "fixEn": "Attach a photocopy of PAN, Voter ID, Passport, or PPO alongside Aadhaar.",
        "fixTe": "ఆధార్‌తో పాటు పాన్, ఓటర్ ఐడి, పాస్‌పోర్ట్ లేదా PPO కాపీని తప్పనిసరిగా జతచేయండి.",
        "severity": "medium"
      }
    ]
  },
  {
    "slug": "telangana-learners-licence-llr",
    "category": "TRANSPORT",
    "titleEn": "Learner's Licence (LLR) & Traffic Signs Test — TS RTA",
    "titleTe": "లెర్నర్స్ లైసెన్స్ (LLR) & ట్రాఫిక్ గుర్తుల పరీక్ష — TS RTA",
    "summaryEn": "Dedicated beginner checklist for applying for a Telangana Learner's Licence (LLR) via Sarathi / tgtransport.net: exact ₹200–₹350 fees, Form 1/1A rules, 20-question traffic signs test prep (12/20 to pass), and 30-to-180 day conversion to Permanent DL.",
    "summaryTe": "సారథి / tgtransport.net ద్వారా తెలంగాణ లెర్నర్స్ లైసెన్స్ (LLR) కోసం పూర్తి మార్గదర్శి: ₹200–₹350 అధికారిక ఫీజులు, ఫారమ్ 1/1A, 20 ప్రశ్నల ట్రాఫిక్ గుర్తుల పరీక్ష (12 మార్కులు పాస్) & 30–180 రోజుల్లో పర్మనెంట్ DL విధానం.",
    "officialPortalUrl": "https://sarathi.parivahan.gov.in",
    "estimatedTimeEn": "Same day (Instant digital LLR download after passing 20-question traffic signs test)",
    "estimatedTimeTe": "అదే రోజు (20 ప్రశ్నల ట్రాఫిక్ పరీక్ష పాసైన వెంటనే డిజిటల్ LLR డౌన్‌లోడ్)",
    "searchAliases": [
      "learners licence",
      "learner license",
      "llr slot",
      "traffic signs test",
      "sarathi llr",
      "tgtransport llr",
      "లెర్నర్స్ లైసెన్స్",
      "ట్రాఫిక్ పరీక్ష",
      "learner licence",
      "rta llr slot",
      "లెర్నర్స్ టెస్ట్"
    ],
    "lastVerifiedAt": "2026-12-19T00:00:00.000Z",
    "decisionTreeJson": [
      {
        "id": "vehicleClass",
        "questionEn": "Which vehicle class(es) do you want on your Learner's Licence?",
        "questionTe": "మీ LLR లో ఏ వాహన తరగతి (Vehicle Class) కావాలి?",
        "options": [
          {
            "value": "single",
            "labelEn": "Single Class (2-Wheeler MCWG OR 4-Wheeler LMV)",
            "labelTe": "ఒక తరగతి మాత్రమే (2-వీలర్ MCWG లేదా 4-వీలర్ LMV)",
            "hintEn": "₹150 issue fee + ₹50 traffic test fee = ₹200",
            "hintTe": "₹150 జారీ ఫీజు + ₹50 పరీక్ష ఫీజు = ₹200"
          },
          {
            "value": "combined",
            "labelEn": "Combined (Both 2-Wheeler MCWG + 4-Wheeler LMV)",
            "labelTe": "రెండూ కలిపి (2-వీలర్ MCWG + 4-వీలర్ LMV)",
            "hintEn": "₹300 issue fee (2 classes) + ₹50 traffic test = ₹350",
            "hintTe": "₹300 జారీ ఫీజు + ₹50 పరీక్ష ఫీజు = ₹350"
          }
        ]
      },
      {
        "id": "ageGroup",
        "questionEn": "What is the applicant's age group?",
        "questionTe": "దరఖాస్తుదారు వయస్సు ఎంత?",
        "options": [
          {
            "value": "18to39",
            "labelEn": "18 – 39 Years (Self-Declaration Form 1)",
            "labelTe": "18 – 39 సంవత్సరాలు (స్వీయ ధృవీకరణ ఫారమ్ 1)",
            "hintEn": "No doctor visit needed; digital Form 1 suffices",
            "hintTe": "డాక్టర్ సర్టిఫికేట్ అవసరం లేదు; ఫారమ్ 1 సరిపోతుంది"
          },
          {
            "value": "40plus",
            "labelEn": "40+ Years (Doctor Medical Form 1A Mandatory)",
            "labelTe": "40+ సంవత్సరాలు (MBBS డాక్టర్ ఫారమ్ 1A తప్పనిసరి)",
            "hintEn": "Must upload MBBS doctor-stamped Form 1A",
            "hintTe": "MBBS డాక్టర్ సంతకం & స్టాంప్ ఉన్న ఫారమ్ 1A అప్‌లోడ్ చేయాలి"
          }
        ]
      }
    ],
    "feesJson": [
      {
        "id": "llr-single-fee",
        "labelEn": "Telangana RTA LLR — Single Vehicle Class",
        "labelTe": "తెలంగాణ RTA LLR — ఒక వాహన తరగతి",
        "amountInr": 200,
        "breakdownEn": "₹150 Learner's Licence fee + ₹50 Computer Traffic Signs Test fee",
        "breakdownTe": "₹150 LLR ఫీజు + ₹50 కంప్యూటర్ ట్రాఫిక్ గుర్తుల పరీక్ష ఫీజు",
        "noteEn": "Do not pay agents ₹1,500–₹2,500 for an LLR—you can book your own slot on sarathi.parivahan.gov.in / tgtransport.net in 10 minutes.",
        "noteTe": "LLR కోసం దళారులకు ₹1,500–₹2,500 చెల్లించకండి—sarathi.parivahan.gov.in / tgtransport.net లో 10 నిమిషాల్లో మీరే బుక్ చేసుకోవచ్చు.",
        "when": {
          "vehicleClass": [
            "single"
          ]
        }
      },
      {
        "id": "llr-combined-fee",
        "labelEn": "Telangana RTA LLR — Combined 2W + 4W",
        "labelTe": "తెలంగాణ RTA LLR — 2W + 4W రెండూ కలిపి",
        "amountInr": 350,
        "breakdownEn": "₹300 Learner's Licence fee (₹150 × 2 classes) + ₹50 Computer Test fee",
        "breakdownTe": "₹300 LLR ఫీజు (₹150 × 2) + ₹50 కంప్యూటర్ పరీక్ష ఫీజు",
        "noteEn": "Combined LLR saves an extra RTA cycle if you plan to learn both bike and car within 6 months.",
        "noteTe": "6 నెలల్లో బైక్ & కారు రెండూ నేర్చుకోవాలనుకుంటే కలిపి అప్లై చేయడం ఉత్తమం.",
        "when": {
          "vehicleClass": [
            "combined"
          ]
        }
      }
    ],
    "documentsJson": [
      {
        "id": "llr-aadhaar",
        "nameEn": "Aadhaar Card with Telangana Address & Linked Mobile",
        "nameTe": "తెలంగాణ చిరునామా & లింక్ అయిన మొబైల్ ఉన్న ఆధార్ కార్డు",
        "required": true,
        "originalsNeeded": true,
        "attestationEn": "Original Aadhaar for OTP e-KYC / RTA counter verification + 1 photocopy",
        "attestationTe": "ఆధార్ OTP e-KYC / RTA కౌంటర్ తనిఖీ కోసం ఒరిజినల్ + 1 జిరాక్స్",
        "alternativesEn": [
          "Indian Passport or Voter ID + Utility Bill (non-Aadhaar slot track)"
        ],
        "alternativesTe": [
          "పాస్‌పోర్ట్ లేదా ఓటర్ ఐడి + కరెంట్ బిల్లు"
        ],
        "tipEn": "Check that your pincode maps to the correct Telangana RTA office before paying.",
        "tipTe": "ఫీజు చెల్లించే ముందే మీ పిన్‌కోడ్ సరైన తెలంగాణ RTA ఆఫీస్‌కు మ్యాప్ అయిందో చూడండి."
      },
      {
        "id": "llr-age-proof",
        "nameEn": "Date of Birth Proof (SSC Memo / PAN / Passport / Birth Certificate)",
        "nameTe": "పుట్టిన తేదీ రుజువు (SSC మెమో / పాన్ / పాస్‌పోర్ట్ / బర్త్ సర్టిఫికేట్)",
        "required": true,
        "originalsNeeded": true,
        "attestationEn": "Clear scan under 200 KB + original at RTA counter",
        "attestationTe": "200 KB లోపు స్కాన్ + RTA కౌంటర్‌లో ఒరిజినల్",
        "alternativesEn": [
          "Aadhaar with full DD-MM-YYYY DOB"
        ],
        "alternativesTe": [
          "పూర్తి పుట్టిన తేదీ ఉన్న ఆధార్ కార్డు"
        ],
        "tipEn": "Applicants aged 16–17 may only apply for gearless ≤50cc vehicles (MCWOG) with parent consent.",
        "tipTe": "16–17 ఏళ్ల వారు తల్లిదండ్రుల సమ్మతితో గేర్ లేని ≤50cc వాహనాలకు మాత్రమే అర్హులు."
      },
      {
        "id": "llr-form1a",
        "nameEn": "Form 1A — Registered MBBS Doctor Medical Certificate (Age 40+)",
        "nameTe": "ఫారమ్ 1A — MBBS డాక్టర్ మెడికల్ సర్టిఫికేట్ (40+ ఏళ్లకు)",
        "required": true,
        "originalsNeeded": true,
        "attestationEn": "Doctor's stamp, signature, and Medical Council Registration Number across your passport photo",
        "attestationTe": "మీ పాస్‌పోర్ట్ ఫోటోపై డాక్టర్ స్టాంప్, సంతకం మరియు రిజిస్ట్రేషన్ నంబర్ ఉండాలి",
        "alternativesEn": [
          "Government PHC / Area Hospital Medical Officer signed Form 1A"
        ],
        "alternativesTe": [
          "ప్రభుత్వ PHC / ఏరియా ఆసుపత్రి డాక్టర్ సంతకం చేసిన ఫారమ్ 1A"
        ],
        "tipEn": "Upload Form 1A cleanly as PDF/JPG under 200 KB before booking the test slot.",
        "tipTe": "స్లాట్ బుక్ చేసే ముందే ఫారమ్ 1A ను 200 KB లోపు PDF/JPG గా అప్‌లోడ్ చేయండి.",
        "when": {
          "ageGroup": [
            "40plus"
          ]
        }
      },
      {
        "id": "llr-receipt",
        "nameEn": "Printed Application Form, Fee Receipt & RTA Slot Slip",
        "nameTe": "ప్రింట్ చేసిన అప్లికేషన్, ఫీజు రసీదు & RTA స్లాట్ స్లిప్",
        "required": true,
        "originalsNeeded": false,
        "attestationEn": "Carry 2 passport photos and printed Form 1 + Slot Acknowledgement on test day",
        "attestationTe": "పరీక్ష రోజున 2 పాస్‌పోర్ట్ ఫోటోలు, ఫారమ్ 1 & స్లాట్ రసీదు ప్రింట్ తీసుకెళ్లండి",
        "alternativesEn": [
          "Reprint anytime on sarathi.parivahan.gov.in / tgtransport.net"
        ],
        "alternativesTe": [
          "పోర్టల్‌లో అప్లికేషన్ నంబర్‌తో ఎప్పుడైనా రీప్రింట్ తీసుకోవచ్చు"
        ],
        "tipEn": "Arrive 20 minutes early at the RTA counter for photo/signature biometrics.",
        "tipTe": "ఫోటో/సంతకం బయోమెట్రిక్ కోసం 20 నిమిషాల ముందే RTA కు చేరుకోండి."
      }
    ],
    "stepsJson": [
      {
        "order": 1,
        "titleEn": "Apply Online on sarathi.parivahan.gov.in / tgtransport.net",
        "titleTe": "sarathi.parivahan.gov.in / tgtransport.net లో ఆన్‌లైన్ దరఖాస్తు చేయండి",
        "detailEn": "Select State 'Telangana' → Apply for Learner Licence → complete Aadhaar OTP / details, select vehicle classes (MCWG/LMV), and upload photo & signature.",
        "detailTe": "'Telangana' ఎంచుకుని Apply for Learner Licence ద్వారా ఆధార్ వివరాలు, వాహన తరగతులు (MCWG/LMV) & ఫోటో/సంతకం అప్‌లోడ్ చేయండి."
      },
      {
        "order": 2,
        "titleEn": "Pay ₹200 / ₹350 Statutory Fee & Book LLR Slot",
        "titleTe": "₹200 / ₹350 అధికారిక ఫీజు చెల్లించి LLR స్లాట్ బుక్ చేయండి",
        "detailEn": "Pay online via UPI/NetBanking, watch the mandatory Road Safety tutorial video, and book your RTA date/time slot.",
        "detailTe": "ఆన్‌లైన్‌లో ప్రభుత్వ ఫీజు చెల్లించి, తప్పనిసరి రోడ్ సేఫ్టీ వీడియో చూసి RTA స్లాట్ బుక్ చేసుకోండి."
      },
      {
        "order": 3,
        "titleEn": "Pass the 20-Question Traffic Signs Test (12/20) & Download LLR",
        "titleTe": "20 ప్రశ్నల ట్రాఫిక్ గుర్తుల పరీక్ష (12/20) పాసై LLR డౌన్‌లోడ్ చేయండి",
        "detailEn": "Score at least 12/20 in English/Telugu on mandatory, cautionary & informatory signs. Download your 6-month LLR immediately and book Permanent DL after 30 days.",
        "detailTe": "ఇంగ్లీష్/తెలుగులో కనీసం 12/20 మార్కులు సాధించి వెంటనే 6 నెలల LLR డౌన్‌లోడ్ చేసుకోండి; 30 రోజుల తర్వాత పర్మనెంట్ DL బుక్ చేయండి."
      }
    ],
    "rejectionTrapsJson": [
      {
        "id": "llr-trap-fail-retest",
        "titleEn": "Skipping Official Traffic Signs Practice Before the Computer Test",
        "titleTe": "ట్రాఫిక్ గుర్తులను ప్రాక్టీస్ చేయకుండానే కంప్యూటర్ పరీక్షకు వెళ్లడం",
        "whyEn": "Each question has a short 30-second timer; scoring below 12/20 fails the attempt and requires paying a ₹50 re-test fee and rebooking.",
        "whyTe": "ప్రతి ప్రశ్నకు 30 సెకన్ల సమయమే ఉంటుంది; 12 మార్కులు రాకపోతే ఫెయిల్ అయి మళ్లీ ₹50 కట్టి స్లాట్ బుక్ చేయాలి.",
        "fixEn": "Review the official Parivahan Mock LL Test (mandatory red circles, cautionary triangles, blue info signs) for 15 minutes beforehand.",
        "fixTe": "పరీక్షకు ముందు 15 నిమిషాలు సారథి మాక్ టెస్ట్ (ఎరుపు వృత్తం, త్రిభుజం, నీలం గుర్తులు) ప్రాక్టీస్ చేయండి.",
        "severity": "medium"
      },
      {
        "id": "llr-trap-solo-drive",
        "titleEn": "Driving Solo on Public Roads with an LLR (No Licensed Companion)",
        "titleTe": "LLR తో పక్కన పర్మనెంట్ లైసెన్స్ వ్యక్తి లేకుండా ఒంటరిగా వాహనం నడపడం",
        "whyEn": "An LLR legally requires a Permanent DL holder beside you and red 'L' plates front & back—driving solo invalidates insurance in an accident.",
        "whyTe": "LLR ఉన్నప్పుడు పక్కన పర్మనెంట్ DL వ్యక్తి మరియు వాహనంపై 'L' బోర్డు తప్పనిసరి—లేకపోతే ఇన్సూరెన్స్ చెల్లదు.",
        "fixEn": "Affix red 'L' stickers and convert to Permanent DL between Day 31 and Day 180.",
        "fixTe": "వాహనంపై ఎరుపు 'L' స్టిక్కర్ అతికించి, 31 నుండి 180 రోజుల మధ్య పర్మనెంట్ DL తీసుకోండి.",
        "severity": "high"
      }
    ]
  },
  {
    "slug": "telangana-hypothecation-termination",
    "category": "TRANSPORT",
    "titleEn": "Vehicle Loan Hypothecation Termination (Form 35)",
    "titleTe": "వాహన లోన్ హైపోథికేషన్ తొలగింపు (ఫారమ్ 35 — TS RTA)",
    "summaryEn": "Complete Telangana RTA checklist to remove bank/NBFC financier hypothecation from your vehicle RC after loan closure using Bank NOC, duplicate signed Form 35, original RC, valid insurance & PUC via tgtransport.net (helpline: 040-23370081).",
    "summaryTe": "వాహన లోన్ పూర్తిగా చెల్లించిన తర్వాత బ్యాంక్ NOC, రెండు కాపీల ఫారమ్ 35, ఒరిజినల్ RC, ఇన్సూరెన్స్ & PUC తో tgtransport.net ద్వారా RC పై ఫైనాన్షియర్ పేరు తొలగించే పూర్తి మార్గదర్శి (హెల్ప్‌లైన్: 040-23370081).",
    "officialPortalUrl": "https://tgtransport.net",
    "estimatedTimeEn": "15–30 days (Updated Smart Card RC delivered by Speed Post)",
    "estimatedTimeTe": "15–30 రోజులు (కొత్త స్మార్ట్ కార్డ్ RC స్పీడ్ పోస్ట్ ద్వారా అందుతుంది)",
    "searchAliases": [
      "hypothecation termination",
      "form 35",
      "remove bank name rc",
      "vehicle loan noc",
      "hp cancel",
      "tgtransport form 35",
      "హైపోథికేషన్ తొలగింపు",
      "ఫారమ్ 35",
      "loan closure rc",
      "bank noc rta"
    ],
    "lastVerifiedAt": "2026-12-19T00:00:00.000Z",
    "decisionTreeJson": [
      {
        "id": "vehicleType",
        "questionEn": "Select your vehicle category",
        "questionTe": "మీ వాహన రకాన్ని ఎంచుకోండి",
        "options": [
          {
            "value": "2w",
            "labelEn": "2-Wheeler (Bike / Scooter)",
            "labelTe": "2-వీలర్ (బైక్ / స్కూటీ)",
            "hintEn": "Statutory HP termination + Smart Card fee",
            "hintTe": "అధికారిక HP తొలగింపు + స్మార్ట్ కార్డ్ ఫీజు"
          },
          {
            "value": "4w",
            "labelEn": "4-Wheeler (Car / LMV)",
            "labelTe": "4-వీలర్ (కారు / LMV)",
            "hintEn": "Statutory LMV HP termination + Smart Card fee",
            "hintTe": "అధికారిక LMV HP తొలగింపు + స్మార్ట్ కార్డ్ ఫీజు"
          }
        ]
      },
      {
        "id": "submissionMode",
        "questionEn": "Did your bank upload a Digital NOC on Vahan/TG Transport or give a physical paper NOC?",
        "questionTe": "మీ బ్యాంక్ ఆన్‌లైన్ డిజిటల్ NOC అప్‌లోడ్ చేసిందా లేదా పేపర్ NOC ఇచ్చిందా?",
        "options": [
          {
            "value": "physicalNoc",
            "labelEn": "Physical Bank NOC + Signed Form 35 (Book RTA Slot)",
            "labelTe": "పేపర్ బ్యాంక్ NOC + సంతకం చేసిన ఫారమ్ 35 (RTA స్లాట్)",
            "hintEn": "Submit original NOC, 2× Form 35 & RC at your jurisdictional RTA",
            "hintTe": "ఒరిజినల్ NOC, 2× ఫారమ్ 35 & RC ను మీ RTA ఆఫీస్‌లో సమర్పించాలి"
          },
          {
            "value": "digitalNoc",
            "labelEn": "Digital / Faceless Bank NOC + Aadhaar OTP Track",
            "labelTe": "డిజిటల్ బ్యాంక్ NOC + ఆధార్ OTP విజిట్‌లెస్ విధానం",
            "hintEn": "Where financier integrates digitally, complete e-KYC online without visiting RTA",
            "hintTe": "బ్యాంక్ డిజిటల్ NOC అప్‌లోడ్ చేస్తే RTA కు వెళ్లకుండానే ఆన్‌లైన్‌లో పూర్తి చేయవచ్చు"
          }
        ]
      }
    ],
    "feesJson": [
      {
        "id": "hpt-2w",
        "labelEn": "2-Wheeler Hypothecation Termination + Smart Card RC",
        "labelTe": "2-వీలర్ హైపోథికేషన్ తొలగింపు + స్మార్ట్ కార్డ్ RC",
        "amountInr": 300,
        "breakdownEn": "₹100 statutory endorsement fee + ₹200 Smart Card RC fee (+ postal/service charge ~₹35–₹50)",
        "breakdownTe": "₹100 అధికారిక ఫీజు + ₹200 స్మార్ట్ కార్డ్ RC ఫీజు (+ పోస్టల్ చార్జీ ~₹35–₹50)",
        "noteEn": "Agents routinely quote ₹1,200–₹2,000 for Form 35—paying directly on tgtransport.net saves ₹1,000+.",
        "noteTe": "ఏజెంట్లు ఫారమ్ 35 కోసం ₹1,200–₹2,000 అడుగుతారు—tgtransport.net లో మీరే నేరుగా చెల్లిస్తే ₹1,000+ ఆదా అవుతుంది.",
        "when": {
          "vehicleType": [
            "2w"
          ]
        }
      },
      {
        "id": "hpt-4w",
        "labelEn": "4-Wheeler (LMV) Hypothecation Termination + Smart Card RC",
        "labelTe": "4-వీలర్ (LMV) హైపోథికేషన్ తొలగింపు + స్మార్ట్ కార్డ్ RC",
        "amountInr": 300,
        "breakdownEn": "₹100 statutory endorsement fee + ₹200 Smart Card RC fee (+ postal/service charge ~₹35–₹50)",
        "breakdownTe": "₹100 అధికారిక ఫీజు + ₹200 స్మార్ట్ కార్డ్ RC ఫీజు (+ పోస్టల్ చార్జీ ~₹35–₹50)",
        "noteEn": "Clear any pending Telangana Traffic Police e-Challans before applying.",
        "noteTe": "దరఖాస్తుకు ముందే పెండింగ్ ట్రాఫిక్ చలాన్లన్నీ చెల్లించండి.",
        "when": {
          "vehicleType": [
            "4w"
          ]
        }
      }
    ],
    "documentsJson": [
      {
        "id": "hpt-noc-form35",
        "nameEn": "Original Bank / Financier Loan Closure NOC & Signed Form 35 (Duplicate — 2 Copies)",
        "nameTe": "బ్యాంక్ / ఫైనాన్షియర్ లోన్ క్లోజర్ ఒరిజినల్ NOC & సంతకం చేసిన ఫారమ్ 35 (2 కాపీలు)",
        "required": true,
        "originalsNeeded": true,
        "attestationEn": "Bank/NBFC Manager signature & round seal on both copies of Form 35 + NOC issued within the last 90 days",
        "attestationTe": "రెండు ఫారమ్ 35 కాపీలపై బ్యాంక్ మేనేజర్ సంతకం & సీల్ + 90 రోజులలోపు జారీ అయిన NOC",
        "alternativesEn": [
          "Direct digital financier NOC pushed to Vahan/TG Transport (for faceless track)"
        ],
        "alternativesTe": [
          "బ్యాంక్ నేరుగా పోర్టల్‌లో అప్‌లోడ్ చేసిన డిజిటల్ NOC"
        ],
        "tipEn": "Verify Vehicle Registration No., Engine No., and Chassis No. on the NOC before leaving the bank branch.",
        "tipTe": "బ్యాంక్ నుండి వచ్చే ముందే NOC పై వాహన నంబర్, ఇంజిన్ & చాసిస్ నంబర్లు సరిగా ఉన్నాయో చూసుకోండి."
      },
      {
        "id": "hpt-rc-ins-puc",
        "nameEn": "Original Smart Card RC + Valid Insurance + Valid PUC Certificate",
        "nameTe": "ఒరిజినల్ స్మార్ట్ కార్డ్ RC + చెల్లుబాటు అయ్యే ఇన్సూరెన్స్ + PUC",
        "required": true,
        "originalsNeeded": true,
        "attestationEn": "Original RC surrendered at RTA counter + active Insurance & Pollution (PUC) printouts",
        "attestationTe": "RTA కౌంటర్‌లో ఒరిజినల్ RC + యాక్టివ్ ఇన్సూరెన్స్ & పొల్యూషన్ (PUC) కాపీలు",
        "alternativesEn": [
          "DigiLocker / mParivahan copies for Insurance & PUC"
        ],
        "alternativesTe": [
          "ఇన్సూరెన్స్ & PUC కోసం డిజిలాకర్ / mParivahan ప్రింట్లు"
        ],
        "tipEn": "Take a clear photo of both sides of your original RC before submitting it at the RTA.",
        "tipTe": "RTA లో ఒరిజినల్ RC ఇచ్చే ముందే రెండు వైపులా స్పష్టమైన ఫోటో తీసి ఉంచుకోండి."
      },
      {
        "id": "hpt-owner-id",
        "nameEn": "Vehicle Owner's Aadhaar Card, PAN & Online Slot/Fee Receipt",
        "nameTe": "వాహన యజమాని ఆధార్ కార్డు, పాన్ & ఆన్‌లైన్ ఫీజు/స్లాట్ రసీదు",
        "required": true,
        "originalsNeeded": true,
        "attestationEn": "Self-attested Aadhaar/PAN photocopy + printed TG Transport application & fee receipt",
        "attestationTe": "స్వీయ-ధృవీకరించిన ఆధార్/పాన్ జిరాక్స్ + TG ట్రాన్స్‌పోర్ట్ అప్లికేషన్ & ఫీజు రసీదు",
        "alternativesEn": [
          "Passport / Driving Licence as ID proof"
        ],
        "alternativesTe": [
          "గుర్తింపు రుజువుగా పాస్‌పోర్ట్ / డ్రైవింగ్ లైసెన్స్"
        ],
        "tipEn": "Confirm your mobile number linked to RC is active to receive SMS dispatch updates.",
        "tipTe": "SMS అప్‌డేట్‌ల కోసం RC కు లింక్ అయిన మొబైల్ నంబర్ యాక్టివ్‌గా ఉందో చూసుకోండి."
      }
    ],
    "stepsJson": [
      {
        "order": 1,
        "titleEn": "Collect Loan Closure NOC + 2 Signed Copies of Form 35 from Financier",
        "titleTe": "బ్యాంక్/ఫైనాన్షియర్ నుండి లోన్ క్లోజర్ NOC & 2 ఫారమ్ 35 కాపీలు తీసుకోండి",
        "detailEn": "After your final EMI clears, collect the signed NOC and duplicate Form 35—submit to RTA strictly within 90 days.",
        "detailTe": "చివరి EMI కట్టిన తర్వాత బ్యాంక్ నుండి NOC & 2 ఫారమ్ 35 కాపీలు తీసుకుని 90 రోజులలోపే RTA లో సమర్పించండి."
      },
      {
        "order": 2,
        "titleEn": "Apply Online on tgtransport.net & Pay Official Fee",
        "titleTe": "tgtransport.net లో ఆన్‌లైన్ దరఖాస్తు చేసి అధికారిక ఫీజు చెల్లించండి",
        "detailEn": "Select Registration → Termination of Hypothecation, enter Vehicle No. & last 5 digits of Chassis No., pay ₹300 + postal fee, and choose visitless e-KYC or book an RTA slot.",
        "detailTe": "Registration → Termination of Hypothecation ఎంచుకుని వాహన నంబర్ & చాసిస్ చివరి 5 అంకెలు ఇచ్చి ₹300 ఫీజు చెల్లించి స్లాట్ బుక్ చేయండి."
      },
      {
        "order": 3,
        "titleEn": "Submit Originals at RTA & Receive Clean Smart Card RC by Speed Post",
        "titleTe": "RTA లో పత్రాలు సమర్పించి కొత్త స్మార్ట్ కార్డ్ RC పొందండి",
        "detailEn": "Hand over NOC, 2× Form 35, and original RC at the counter (if physical track). Track approval on T-App Folio/mParivahan and receive the clean RC in 15–30 days.",
        "detailTe": "కౌంటర్‌లో NOC, ఫారమ్ 35 & పాత RC సమర్పించండి. 15–30 రోజుల్లో లోన్ పేరు తొలగించిన కొత్త స్మార్ట్ కార్డ్ RC స్పీడ్ పోస్ట్‌లో వస్తుంది."
      }
    ],
    "rejectionTrapsJson": [
      {
        "id": "hpt-trap-90day",
        "titleEn": "Letting the Bank NOC Expire Past 90 Days",
        "titleTe": "బ్యాంక్ NOC జారీ అయిన 90 రోజులు దాటిపోవడం",
        "whyEn": "Telangana RTA strictly rejects financier NOCs older than 90 days, forcing you to request a fresh revalidated NOC from the bank.",
        "whyTe": "90 రోజులు దాటిన పాత బ్యాంక్ NOC ను తెలంగాణ RTA అంగీకరించదు—బ్యాంక్ నుండి మళ్లీ కొత్త NOC తెచ్చుకోవాల్సి వస్తుంది.",
        "fixEn": "Apply on tgtransport.net within 1–2 weeks of receiving your bank closure letter.",
        "fixTe": "బ్యాంక్ NOC అందిన 1–2 వారాల్లోపే tgtransport.net లో దరఖాస్తు చేయండి.",
        "severity": "high"
      },
      {
        "id": "hpt-trap-insurance-update",
        "titleEn": "Forgetting to Remove Hypothecation from Vehicle Insurance After RC Update",
        "titleTe": "RC అప్‌డేట్ తర్వాత వాహన ఇన్సూరెన్స్ పాలసీలో బ్యాంక్ పేరు తొలగించడం మర్చిపోవడం",
        "whyEn": "If a theft/total-loss claim happens later, the insurer pays the old bank listed on the policy unless you submit the clean RC to endorse the policy.",
        "whyTe": "పాలసీలో బ్యాంక్ పేరు అలాగే ఉంటే క్లెయిమ్ సమయంలో ఇన్సూరెన్స్ డబ్బు పాత బ్యాంక్‌కు వెళ్లే సమస్య వస్తుంది.",
        "fixEn": "Email your new clean Smart Card RC to your insurer immediately to get a free 'Hypothecation Removal Endorsement'.",
        "fixTe": "కొత్త RC రాగానే మీ ఇన్సూరెన్స్ కంపెనీకి పంపి ఉచితంగా బ్యాంక్ పేరు తొలగింపు ఎండార్స్‌మెంట్ తీసుకోండి.",
        "severity": "medium"
      }
    ]
  },
  {
    "slug": "telangana-hsrp-echallan",
    "category": "TRANSPORT",
    "titleEn": "HSRP Number Plate & Telangana Police e-Challan Check",
    "titleTe": "HSRP నంబర్ ప్లేట్ & తెలంగాణ పోలీస్ e-చలాన్ తనిఖీ",
    "summaryEn": "Official guide to check HSRP fitment status on tgtransport.net / SIAM authorized OEM dealers (mandatory for pre-April 2019 vehicles), verify & pay genuine Telangana Police / Parivahan e-Challans, and avoid fake WhatsApp/SMS challan .apk malware scams.",
    "summaryTe": "ఏప్రిల్ 2019 ముందు వాహనాలకు తప్పనిసరి HSRP నంబర్ ప్లేట్ బుకింగ్ (tgtransport.net / SIAM డీలర్), అసలు తెలంగాణ పోలీస్ e-చలాన్ తనిఖీ/చెల్లింపు & నకిలీ వాట్సాప్/SMS చలాన్ APK మోసాల నుండి రక్షణ మార్గదర్శి.",
    "officialPortalUrl": "https://echallan.tspolice.gov.in",
    "estimatedTimeEn": "e-Challan check: Instant • HSRP fitment slot: 3–10 days at authorized dealer",
    "estimatedTimeTe": "e-చలాన్ తనిఖీ: తక్షణం • HSRP ఫిట్‌మెంట్: అధీకృత డీలర్ వద్ద 3–10 రోజులు",
    "searchAliases": [
      "hsrp",
      "high security number plate",
      "echallan",
      "e-challan",
      "ts police challan",
      "traffic fine telangana",
      "parivahan challan",
      "నంబర్ ప్లేట్",
      "ట్రాఫిక్ చలాన్",
      "traffic fine"
    ],
    "lastVerifiedAt": "2026-12-19T00:00:00.000Z",
    "decisionTreeJson": [
      {
        "id": "serviceNeed",
        "questionEn": "What do you want to do right now?",
        "questionTe": "మీరు ప్రస్తుతం ఏ సేవ కోసం చూస్తున్నారు?",
        "options": [
          {
            "value": "echallanCheck",
            "labelEn": "Check & Pay Telangana Police / Parivahan e-Challans (₹0 Check)",
            "labelTe": "తెలంగాణ పోలీస్ / పరివాహన్ e-చలాన్ తనిఖీ & చెల్లింపు (₹0 తనిఖీ)",
            "hintEn": "Verify photographic violation proof before paying on echallan.tspolice.gov.in",
            "hintTe": "echallan.tspolice.gov.in లో ఫోటో రుజువు చూసుకున్న తర్వాతే చలాన్ చెల్లించండి"
          },
          {
            "value": "hsrpBike",
            "labelEn": "Book HSRP Number Plate — 2-Wheeler (Pre-Apr 2019)",
            "labelTe": "HSRP నంబర్ ప్లేట్ బుకింగ్ — 2-వీలర్ (ఏప్రిల్ 2019 ముందు వాహనం)",
            "hintEn": "Approx. ₹531 at SIAM-authorized OEM dealership fitment center",
            "hintTe": "అధీకృత OEM డీలర్ ఫిట్‌మెంట్ సెంటర్ వద్ద సుమారు ₹531"
          },
          {
            "value": "hsrpCar",
            "labelEn": "Book HSRP Number Plate + Color Sticker — 4-Wheeler (Pre-Apr 2019)",
            "labelTe": "HSRP నంబర్ ప్లేట్ + కలర్ స్టిక్కర్ — 4-వీలర్ (ఏప్రిల్ 2019 ముందు వాహనం)",
            "hintEn": "Approx. ₹879 including 3rd registration windshield fuel sticker",
            "hintTe": "విండ్‌షీల్డ్ ఫ్యూయల్ స్టిక్కర్‌తో కలిపి సుమారు ₹879"
          }
        ]
      }
    ],
    "feesJson": [
      {
        "id": "echallan-free-check",
        "labelEn": "Official e-Challan Status Verification",
        "labelTe": "అధికారిక e-చలాన్ స్టేటస్ తనిఖీ",
        "amountInr": 0,
        "breakdownEn": "₹0 to view challans & photo evidence on echallan.tspolice.gov.in or echallan.parivahan.gov.in",
        "breakdownTe": "echallan.tspolice.gov.in లో చలాన్లు & ఫోటో రుజువు చూడటం ₹0 పూర్తిగా ఉచితం",
        "noteEn": "Only pay exact government fine amounts inside .gov.in portals—NEVER install .apk files sent via WhatsApp/SMS.",
        "noteTe": ".gov.in పోర్టళ్లలో మాత్రమే అసలు చలాన్ చెల్లించండి—వాట్సాప్/SMS లో వచ్చే .apk ఫైళ్లను ఎప్పుడూ ఇన్‌స్టాల్ చేయకండి.",
        "when": {
          "serviceNeed": [
            "echallanCheck"
          ]
        }
      },
      {
        "id": "hsrp-2w-fee",
        "labelEn": "2-Wheeler HSRP Fitment (Authorized OEM / SIAM Vendor)",
        "labelTe": "2-వీలర్ HSRP నంబర్ ప్లేట్ ఫిట్‌మెంట్ (అధీకృత డీలర్)",
        "amountInr": 531,
        "breakdownEn": "Approx. ₹531 (incl. GST & snap-lock rivets) via OEM-authorized HSRP vendor",
        "breakdownTe": "సుమారు ₹531 (GST & స్నాప్-లాక్ రివెట్స్‌తో కలిపి) అధీకృత HSRP డీలర్ వద్ద",
        "noteEn": "Verify your vehicle's HSRP availability first on tgtransport.net/tgcfstonline/Reports/VehicleHSRPDetails.aspx or siam.in.",
        "noteTe": "ముందుగా tgtransport.net HSRP రిపోర్ట్ లేదా siam.in లో మీ వాహన HSRP వివరాలు తనిఖీ చేయండి.",
        "when": {
          "serviceNeed": [
            "hsrpBike"
          ]
        }
      },
      {
        "id": "hsrp-4w-fee",
        "labelEn": "4-Wheeler HSRP + 3rd Windshield Sticker (Authorized OEM)",
        "labelTe": "4-వీలర్ HSRP + విండ్‌షీల్డ్ స్టిక్కర్ (అధీకృత డీలర్)",
        "amountInr": 879,
        "breakdownEn": "Approx. ₹879 (incl. GST, front/rear plates, snap-lock rivets & color-coded fuel sticker)",
        "breakdownTe": "సుమారు ₹879 (GST, ముందు/వెనుక ప్లేట్లు, రివెట్స్ & కలర్ ఫ్యూయల్ స్టిక్కర్‌తో కలిపి)",
        "noteEn": "Vehicles registered after 1 April 2019 already come factory-fitted with HSRP from the dealer.",
        "noteTe": "ఏప్రిల్ 1, 2019 తర్వాత రిజిస్టర్ అయిన వాహనాలకు డీలర్ వద్దే HSRP ఫిట్ అయి ఉంటుంది.",
        "when": {
          "serviceNeed": [
            "hsrpCar"
          ]
        }
      }
    ],
    "documentsJson": [
      {
        "id": "hsrp-rc-details",
        "nameEn": "Vehicle Registration Number, Last 5 Digits of Chassis & Engine Number (RC)",
        "nameTe": "వాహన నంబర్, చాసిస్ & ఇంజిన్ నంబర్ చివరి 5 అంకెలు (RC)",
        "required": true,
        "originalsNeeded": true,
        "attestationEn": "Carry Smart Card RC / DigiLocker RC to the authorized dealer fitment center",
        "attestationTe": "అధీకృత డీలర్ ఫిట్‌మెంట్ సెంటర్‌కు స్మార్ట్ కార్డ్ RC / డిజిలాకర్ RC తీసుకెళ్లండి",
        "alternativesEn": [
          "mParivahan virtual RC"
        ],
        "alternativesTe": [
          "mParivahan వర్చువల్ RC"
        ],
        "tipEn": "Plates must be affixed with non-removable snap-lock rivets—never use roadside acrylic/fancy plates.",
        "tipTe": "రోడ్డు పక్కన దొరికే ఫ్యాన్సీ/నకిలీ ప్లేట్లు వేయించకండి—అధీకృత రివెట్స్ ఉన్న అసలు HSRP మాత్రమే చెల్లుతుంది."
      },
      {
        "id": "hsrp-challan-proof",
        "nameEn": "Violation Photo & Wrong-Challan Dispute Evidence (If Contesting)",
        "nameTe": "చలాన్ ఫోటో & తప్పు చలాన్ అభ్యంతర రుజువు (తప్పుగా పడితే)",
        "required": false,
        "originalsNeeded": false,
        "attestationEn": "Download the violation image on echallan.tspolice.gov.in; if another vehicle cloned your plate, report to Traffic Police Helpdesk with your vehicle photo & RC",
        "attestationTe": "echallan.tspolice.gov.in లో ఫోటో చూసి, వేరే వాహనంపై తప్పు చలాన్ పడితే మీ వాహన ఫోటో & RC తో ట్రాఫిక్ హెల్ప్‌డెస్క్‌లో ఫిర్యాదు చేయండి",
        "alternativesEn": [
          "Raise wrong-challan dispute via Telangana Traffic Police official helpline / email"
        ],
        "alternativesTe": [
          "తెలంగాణ ట్రాఫిక్ పోలీస్ అధికారిక హెల్ప్‌డెస్క్ / ఇమెయిల్ ద్వారా అభ్యంతరం నమోదు"
        ],
        "tipEn": "Always inspect the photo before paying—fake-plate cloning disputes can be waived after verification.",
        "tipTe": "చెల్లించే ముందే ఫోటోను జాగ్రత్తగా చూడండి—తప్పుగా పడిన చలాన్లను పరిశీలన తర్వాత రద్దు చేస్తారు.",
        "when": {
          "serviceNeed": [
            "echallanCheck"
          ]
        }
      }
    ],
    "stepsJson": [
      {
        "order": 1,
        "titleEn": "Verify Pending e-Challans Only on echallan.tspolice.gov.in / echallan.parivahan.gov.in",
        "titleTe": "echallan.tspolice.gov.in / echallan.parivahan.gov.in లో మాత్రమే e-చలాన్ తనిఖీ చేయండి",
        "detailEn": "Enter your Vehicle Registration Number (e.g., TS09/TG09...) and captcha to inspect all pending challans with photographic proof and pay securely online.",
        "detailTe": "మీ వాహన నంబర్ & క్యాప్చా ఇచ్చి ఫోటో రుజువుతో పెండింగ్ చలాన్లు చూసి అధికారికంగా ఆన్‌లైన్‌లో చెల్లించండి.",
        "when": {
          "serviceNeed": [
            "echallanCheck"
          ]
        }
      },
      {
        "order": 1,
        "titleEn": "Check HSRP Status on tgtransport.net & Book via Authorized OEM / SIAM Link",
        "titleTe": "tgtransport.net లో HSRP స్టేటస్ చూసి SIAM అధీకృత OEM లింక్ ద్వారా బుక్ చేయండి",
        "detailEn": "Check tgtransport.net/tgcfstonline/Reports/VehicleHSRPDetails.aspx, then route through your vehicle brand's official SIAM HSRP booking portal (e.g., bookmyhsrp / makemymyhsrp via siam.in).",
        "detailTe": "tgtransport.net లో మీ వాహన HSRP స్టేటస్ చూసి, siam.in ద్వారా మీ వాహన కంపెనీ అధీకృత పోర్టల్‌లో స్లాట్ బుక్ చేయండి.",
        "when": {
          "serviceNeed": [
            "hsrpBike",
            "hsrpCar"
          ]
        }
      },
      {
        "order": 2,
        "titleEn": "Visit Authorized Dealership for Laser-Coded HSRP Rivet Fitment",
        "titleTe": "అధీకృత డీలర్ వద్దకు వెళ్లి లేజర్-కోడ్ HSRP రివెట్ ఫిట్‌మెంట్ చేయించండి",
        "detailEn": "Bring your booking receipt and RC; verify the permanent 10-digit laser PIN is uploaded to Vahan/TG Transport so future RTA transfers work smoothly.",
        "detailTe": "బుకింగ్ రసీదు & RC తో వెళ్లి HSRP బిగించుకుని, 10-అంకెల లేజర్ పిన్ Vahan/TG ట్రాన్స్‌పోర్ట్‌లో అప్‌డేట్ అయిందో నిర్ధారించుకోండి.",
        "when": {
          "serviceNeed": [
            "hsrpBike",
            "hsrpCar"
          ]
        }
      },
      {
        "order": 2,
        "titleEn": "Download Payment Receipt & Confirm Zero Pending Balance",
        "titleTe": "చెల్లింపు రసీదు డౌన్‌లోడ్ చేసి జీరో పెండింగ్ బ్యాలెన్స్ నిర్ధారించుకోండి",
        "detailEn": "Save the digital receipt PDF—clearing challans is mandatory before RC transfer, insurance renewal disputes, or RTA fitness checks.",
        "detailTe": "డిజిటల్ రసీదు PDF ను సేవ్ చేసుకోండి—RC బదిలీ మరియు RTA సేవలకు చలాన్లు క్లియర్ కావడం తప్పనిసరి.",
        "when": {
          "serviceNeed": [
            "echallanCheck"
          ]
        }
      }
    ],
    "rejectionTrapsJson": [
      {
        "id": "hsrp-trap-apk-scam",
        "titleEn": "Installing Fake 'RTO_Challan.apk' or 'mParivahan_Fine.apk' from WhatsApp/SMS",
        "titleTe": "వాట్సాప్/SMS లో వచ్చే నకిలీ 'RTO_Challan.apk' ఫైల్ ఇన్‌స్టాల్ చేయడం",
        "whyEn": "Cybercriminals send fake pending-challan messages with .apk attachments that steal SMS OTPs and empty bank accounts within minutes.",
        "whyTe": "మోసగాళ్లు నకిలీ చలాన్ పేరుతో పంపే .apk ఫైళ్లు ఇన్‌స్టాల్ చేస్తే మీ ఫోన్ OTP లు దొంగిలించి బ్యాంక్ ఖాతా ఖాళీ చేస్తారు.",
        "fixEn": "Telangana Traffic Police NEVER send .apk files. Always type echallan.tspolice.gov.in directly in your browser. Report cyber fraud immediately on 1930.",
        "fixTe": "పోలీసులు ఎప్పుడూ .apk ఫైళ్లు పంపరు. ఎప్పుడూ నేరుగా echallan.tspolice.gov.in లోనే చూడండి. మోసం జరిగితే వెంటనే 1930 కు కాల్ చేయండి.",
        "severity": "high"
      },
      {
        "id": "hsrp-trap-roadside-fake",
        "titleEn": "Installing Roadside 'IND' Duplicate Plates Without Vahan Laser Code",
        "titleTe": "Vahan లేజర్ కోడ్ లేని రోడ్డు పక్కన దొరికే నకిలీ 'IND' ప్లేట్లు వేయించడం",
        "whyEn": "Roadside sticker shops sell illegal 'IND' plates that lack the unique laser-etched PIN linked to your RC—traffic cameras and RTA still flag them as non-HSRP.",
        "whyTe": "రోడ్డు పక్కన వేయించే నకిలీ 'IND' ప్లేట్లకు RC కు లింక్ అయిన లేజర్ కోడ్ ఉండదు—RTA మరియు ట్రాఫిక్ పోలీసులు వాటిని ఆమోదించరు.",
        "fixEn": "Book strictly through your vehicle manufacturer's SIAM-authorized HSRP vendor so the laser PIN registers on Vahan.",
        "fixTe": "కేవలం SIAM అధీకృత OEM డీలర్ ద్వారానే HSRP బిగించుకుని లేజర్ కోడ్ నమోదు చేయించండి.",
        "severity": "high"
      }
    ]
  },
  {
    "slug": "telangana-encumbrance-certificate-ec",
    "category": "CERTIFICATES",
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
      "ఈసీ సర్టిఫికేట్",
      "encumbrance",
      "22-a"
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
          "ecMode": [
            "freeView"
          ]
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
          "ecMode": [
            "certified30"
          ]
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
          "ecMode": [
            "certifiedOver30"
          ]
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
        "alternativesEn": [
          "Property-based search: District, Mandal, Village, Survey No. / Plot No. / House No. & Boundaries"
        ],
        "alternativesTe": [
          "ఆస్తి వివరాలు: జిల్లా, మండలం, గ్రామం, సర్వే నంబర్ / ప్లాట్ నంబర్ / ఇంటి నంబర్"
        ],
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
        "alternativesEn": [
          "Not required for free public EC view on IGRS portal"
        ],
        "alternativesTe": [
          "ఉచిత ఆన్‌లైన్ EC వీక్షణకు గుర్తింపు కార్డు అవసరం లేదు"
        ],
        "tipEn": "Specify your exact Search Period (e.g., 01-01-1983 to today) on the certified EC form.",
        "tipTe": "సర్టిఫైడ్ EC ఫారమ్‌లో ఖచ్చితమైన శోధన తేదీలను (ఉదా: 01-01-1983 నుండి నేటి వరకు) రాయండి.",
        "when": {
          "ecMode": [
            "certified30",
            "certifiedOver30"
          ]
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
          "ecMode": [
            "certified30",
            "certifiedOver30"
          ]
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
    ]
  },
  {
    "slug": "telangana-bhu-bharati-land-records",
    "category": "CERTIFICATES",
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
      "పట్టాదార్ పాస్‌బుక్",
      "ror"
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
          "landService": [
            "publicSearch"
          ]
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
          "landService": [
            "passbook"
          ]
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
          "landService": [
            "rorCorrectionAppeal"
          ]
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
          "landService": [
            "mutation"
          ]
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
        "alternativesEn": [
          "Old Pahani / Adangal / Dharani Passbook Number (still valid)"
        ],
        "alternativesTe": [
          "పాత పహాణి / అడంగల్ / ధరణి పాస్‌బుక్ నంబర్"
        ],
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
        "alternativesEn": [
          "Legal heirs' Aadhaar + Death Certificate + Family Member Certificate (for succession)"
        ],
        "alternativesTe": [
          "వారసత్వ బదిలీకి వారసుల ఆధార్ + మరణ పత్రం + కుటుంబ సభ్యుల పత్రం"
        ],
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
        "alternativesEn": [
          "Civil Court Decree / Sada Bainama (if regularized under GO) / ROFR Patta"
        ],
        "alternativesTe": [
          "సివిల్ కోర్టు డిక్రీ / ROFR పట్టా"
        ],
        "tipEn": "Under Bhu Bharati 2025, attach survey/boundary sketches wherever extent mismatches exist.",
        "tipTe": "విస్తీర్ణంలో తేడాలు ఉంటే సర్వే/హద్దుల మ్యాప్‌ను తప్పనిసరిగా జతచేయండి.",
        "when": {
          "landService": [
            "mutation",
            "rorCorrectionAppeal"
          ]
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
    ]
  },
  {
    "slug": "tgspdcl-electricity-connection",
    "category": "CERTIFICATES",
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
      "విద్యుత్ మీటర్ పేరు మార్పు",
      "electricity meter",
      "name transfer"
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
          "powerService": [
            "nameTransfer"
          ]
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
          "powerService": [
            "newDomestic"
          ]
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
        "alternativesEn": [
          "GHMC / Municipal House Tax Assessment + Indemnity Bond on ₹100 stamp paper"
        ],
        "alternativesTe": [
          "GHMC / మున్సిపల్ ఇంటి పన్ను రసీదు + ₹100 స్టాంప్ పేపర్ ఇండెమ్నిటీ బాండ్"
        ],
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
        "alternativesEn": [
          "PAN Card / Passport / Driving Licence"
        ],
        "alternativesTe": [
          "పాన్ కార్డు / పాస్‌పోర్ట్ / డ్రైవింగ్ లైసెన్స్"
        ],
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
        "alternativesEn": [
          "Registered Sale Deed alone suffices with standard Indemnity Bond—previous owner signature is not mandatory after valid sale"
        ],
        "alternativesTe": [
          "రిజిస్టర్డ్ సేల్ డీడ్ + ఇండెమ్నిటీ బాండ్ ఉంటే పాత యజమాని సంతకం తప్పనిసరి కాదు"
        ],
        "tipEn": "Clear the current month's bill 24 hours before submitting Title Transfer.",
        "tipTe": "పేరు మార్పిడి దరఖాస్తుకు 24 గంటల ముందే ప్రస్తుత నెల బిల్లు పూర్తిగా చెల్లించండి.",
        "when": {
          "powerService": [
            "nameTransfer"
          ]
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
        "alternativesEn": [
          "Building Permit / Occupancy Plan copy for multi-meter apartment blocks"
        ],
        "alternativesTe": [
          "అపార్ట్‌మెంట్లకు బిల్డింగ్ పర్మిట్ / ఆక్యుపెన్సీ ప్లాన్ కాపీ"
        ],
        "tipEn": "Note your neighbor's USC number so TGSPDCL accurately identifies the nearest transformer & pole.",
        "tipTe": "సమీప ట్రాన్స్‌ఫార్మర్/పోల్ సులభంగా గుర్తించడానికి పక్కింటి USC నంబర్ నమోదు చేయండి.",
        "when": {
          "powerService": [
            "newDomestic"
          ]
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
    ]
  },
  {
    "slug": "hmwssb-water-sewerage-connection",
    "category": "CERTIFICATES",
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
      "వాటర్ బోర్డ్ కనెక్షన్",
      "water tap",
      "sewerage"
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
          "pipeSize": [
            "15mm"
          ]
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
          "pipeSize": [
            "20mm"
          ]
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
        "alternativesEn": [
          "Registered Gift / Partition Deed + GHMC PTIN receipt"
        ],
        "alternativesTe": [
          "రిజిస్టర్డ్ గిఫ్ట్ / పార్టిషన్ డీడ్ + GHMC PTIN రసీదు"
        ],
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
        "alternativesEn": [
          "BRS/LRS regularization order + existing building assessment (for older properties)"
        ],
        "alternativesTe": [
          "పాత ఇళ్లకు BRS/LRS క్రమబద్ధీకరణ ఆర్డర్ & అసెస్‌మెంట్ కాపీ"
        ],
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
        "alternativesEn": [
          "Install a compact recharge pit prior to Single Window Cell site inspection"
        ],
        "alternativesTe": [
          "సింగిల్ విండో సెల్ సైట్ పరిశీలనకు ముందే ఇంకుడు గుంత నిర్మించుకోండి"
        ],
        "tipEn": "Missing an RWH pit on plots > 100 sq. m. is the #1 reason HMWSSB holds back water release.",
        "tipTe": "100 చ.మీ. పైబడిన ప్లాట్లలో ఇంకుడు గుంత లేకపోవడమే కనెక్షన్ ఆగిపోవడానికి ప్రధాన కారణం.",
        "when": {
          "plotOver100": [
            "yes"
          ]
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
    ]
  },
  {
    "slug": "udyam-msme-registration",
    "category": "CERTIFICATES",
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
      "ఎంఎస్ఎంఈ రిజిస్ట్రేషన్",
      "msme",
      "ssi"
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
        "alternativesEn": [
          "Informal Micro Enterprises without PAN/GST can register via Udyam Assist Platform (UAP) through banks"
        ],
        "alternativesTe": [
          "పాన్/GST లేని అతి చిన్న వ్యాపారులు బ్యాంక్ ద్వారా ఉద్యమ్ అసిస్ట్ ప్లాట్‌ఫారమ్ (UAP) లో నమోదు కావచ్చు"
        ],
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
        "alternativesEn": [
          "GSTIN is optional if your turnover is below the GST exemption threshold"
        ],
        "alternativesTe": [
          "GST పరిమితి లోపు ఉన్న చిన్న వ్యాపారాలకు GSTIN తప్పనిసరి కాదు"
        ],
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
    ]
  },
  {
    "slug": "fssai-basic-food-registration",
    "category": "CERTIFICATES",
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
      "ఆహార నమోదు",
      "cloud kitchen"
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
          "turnover": [
            "upto12l"
          ],
          "validityYears": [
            "1yr"
          ]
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
          "turnover": [
            "upto12l"
          ],
          "validityYears": [
            "5yr"
          ]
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
          "turnover": [
            "above12l"
          ]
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
        "alternativesEn": [
          "Voter ID / Passport / Driving Licence"
        ],
        "alternativesTe": [
          "ఓటర్ ఐడి / పాస్‌పోర్ట్ / డ్రైవింగ్ లైసెన్స్"
        ],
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
        "alternativesEn": [
          "Sale Deed / Municipal Property Tax Receipt"
        ],
        "alternativesTe": [
          "సేల్ డీడ్ / మున్సిపల్ ఇంటి పన్ను రసీదు"
        ],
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
        "alternativesEn": [
          "Not required for ₹100 Basic Registration (Form A)"
        ],
        "alternativesTe": [
          "₹100 బేసిక్ రిజిస్ట్రేషన్ (ఫారమ్ A) కు ఇవి అవసరం లేదు"
        ],
        "tipEn": "Use an NABL-accredited lab for the potable water analysis report.",
        "tipTe": "తాగునీటి పరీక్ష రిపోర్ట్ NABL గుర్తింపు పొందిన ల్యాబ్ నుండి తీసుకోండి.",
        "when": {
          "turnover": [
            "above12l"
          ]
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
    ]
  }
];

export const EXPANDED_SERVICES_C: SeedServiceBlueprint[] = RAW_EXPANDED_SERVICES_C.map((svc) => ({
  ...svc,
  lastVerifiedAt: new Date(svc.lastVerifiedAt),
}));
