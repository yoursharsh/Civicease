import type { ServiceBlueprint } from '../../../types/service';

export const CHUNK_SERVICES: readonly ServiceBlueprint[] = [
  {
    "id": "offline-2",
    "slug": "telangana-driving-licence",
    "category": "transport",
    "titleEn": "Driving Licence — Telangana RTA",
    "titleTe": "డ్రైవింగ్ లైసెన్స్ — తెలంగాణ RTA",
    "summaryEn": "Complete checklist, exact Telangana RTA statutory fees, and track-test readiness for Learner’s Licence (LLR) and Permanent Driving Licence (2W / 4W).",
    "summaryTe": "తెలంగాణ RTA లెర్నర్స్ లైసెన్స్ (LLR) మరియు పర్మనెంట్ డ్రైవింగ్ లైసెన్స్ (2W / 4W) కోసం పూర్తి పత్రాలు, అధికారిక ఫీజులు మరియు ట్రాక్ టెస్ట్ మార్గదర్శి.",
    "officialPortalUrl": "https://transport.telangana.gov.in",
    "estimatedTimeEn": "LLR: Same day • Permanent DL: Eligible 30–180 days after LLR (Smart Card in 7–15 days)",
    "estimatedTimeTe": "LLR: అదే రోజు • పర్మనెంట్ DL: LLR తర్వాత 30–180 రోజుల్లో అర్హత (స్మార్ట్ కార్డ్ 7–15 రోజుల్లో)",
    "searchAliases": [
      "driving licence",
      "driving license",
      "drivers license",
      "dl",
      "llr",
      "ll",
      "learners license",
      "learners licence",
      "rta",
      "sarathi",
      "parivahan",
      "mcwg",
      "lmv",
      "2 wheeler",
      "4 wheeler",
      "car license",
      "bike license",
      "డ్రైవింగ్ లైసెన్స్",
      "లెర్నర్స్ లైసెన్స్"
    ],
    "lastVerifiedAt": "2026-12-01T00:00:00.000Z",
    "decisionTreeJson": [
      {
        "id": "stage",
        "questionEn": "Which licence stage are you applying for?",
        "questionTe": "మీరు ఏ దశ లైసెన్స్ కోసం దరఖాస్తు చేస్తున్నారు?",
        "options": [
          {
            "value": "llr",
            "labelEn": "Learner's Licence (LLR)",
            "labelTe": "లెర్నర్స్ లైసెన్స్ (LLR)",
            "hintEn": "Mandatory first step, valid for 6 months",
            "hintTe": "మొదటి దశ, 6 నెలల చెల్లుబాటు"
          },
          {
            "value": "dl",
            "labelEn": "Permanent Driving Licence (DL)",
            "labelTe": "పర్మనెంట్ డ్రైవింగ్ లైసెన్స్ (DL)",
            "hintEn": "Requires an active LLR at least 30 days old",
            "hintTe": "కనీసం 30 రోజుల పాత LLR ఉండాలి"
          }
        ]
      },
      {
        "id": "vehicleClass",
        "questionEn": "Which vehicle class do you need?",
        "questionTe": "మీకు ఏ వాహన తరగతి (Vehicle Class) కావాలి?",
        "options": [
          {
            "value": "2w",
            "labelEn": "2-Wheeler Only (MCWG)",
            "labelTe": "2-వీలర్ మాత్రమే (MCWG)",
            "hintEn": "Motorcycle / Scooter with or without gear",
            "hintTe": "బైక్ / స్కూటీ (గేర్ లేదా నాన్-గేర్)"
          },
          {
            "value": "4w",
            "labelEn": "4-Wheeler Only (LMV)",
            "labelTe": "4-వీలర్ మాత్రమే (LMV)",
            "hintEn": "Private Car / Light Motor Vehicle",
            "hintTe": "ప్రైవేట్ కారు (LMV)"
          },
          {
            "value": "both",
            "labelEn": "Both 2-Wheeler + 4-Wheeler",
            "labelTe": "రెండూ (2-వీలర్ + 4-వీలర్)",
            "hintEn": "Most popular combined option",
            "hintTe": "రెండు వాహనాలకు కలిపి ఒకేసారి"
          }
        ]
      },
      {
        "id": "ageBracket",
        "questionEn": "What is your age group?",
        "questionTe": "మీ వయస్సు ఎంత?",
        "options": [
          {
            "value": "under40",
            "labelEn": "18 – 39 Years",
            "labelTe": "18 – 39 సంవత్సరాలు",
            "hintEn": "Self-declaration Form 1 is enough",
            "hintTe": "స్వీయ ధృవీకరణ ఫారమ్ 1 సరిపోతుంది"
          },
          {
            "value": "40plus",
            "labelEn": "40 Years or Above",
            "labelTe": "40 సంవత్సరాలు లేదా ఆపైన",
            "hintEn": "Requires Registered Doctor Medical Certificate (Form 1A)",
            "hintTe": "డాక్టర్ మెడికల్ సర్టిఫికేట్ (ఫారమ్ 1A) తప్పనిసరి"
          }
        ]
      }
    ],
    "feesJson": [
      {
        "id": "llr-single",
        "labelEn": "Learner's Licence — Single Vehicle Class",
        "labelTe": "లెర్నర్స్ లైసెన్స్ — ఒక వాహన తరగతి",
        "amountInr": 200,
        "breakdownEn": "₹150 LL issue fee (1 class) + ₹50 LL test fee",
        "breakdownTe": "₹150 LL జారీ ఫీజు (1 తరగతి) + ₹50 LL పరీక్ష ఫీజు",
        "noteEn": "Official Telangana RTA / CMV Rules fee. Minor postal/service charges may show at checkout.",
        "noteTe": "అధికారిక తెలంగాణ RTA ఫీజు. ఆన్‌లైన్ చెక్‌అవుట్ వద్ద చిన్న సర్వీస్/పోస్టల్ చార్జీలు అదనంగా ఉండవచ్చు.",
        "when": {
          "stage": [
            "llr"
          ],
          "vehicleClass": [
            "2w",
            "4w"
          ]
        }
      },
      {
        "id": "llr-both",
        "labelEn": "Learner's Licence — Both 2W + 4W",
        "labelTe": "లెర్నర్స్ లైసెన్స్ — 2W + 4W రెండూ",
        "amountInr": 350,
        "breakdownEn": "₹300 LL issue fee (₹150 × 2 classes) + ₹50 LL test fee",
        "breakdownTe": "₹300 LL జారీ ఫీజు (₹150 × 2 తరగతులు) + ₹50 LL పరీక్ష ఫీజు",
        "noteEn": "Applying for 2W + 4W together saves a repeat RTA visit later.",
        "noteTe": "2W + 4W రెండూ కలిపి దరఖాస్తు చేస్తే మళ్లీ RTA కు వెళ్లే శ్రమ తగ్గుతుంది.",
        "when": {
          "stage": [
            "llr"
          ],
          "vehicleClass": [
            "both"
          ]
        }
      },
      {
        "id": "dl-single",
        "labelEn": "Permanent DL — Single Vehicle Class (Smart Card)",
        "labelTe": "పర్మనెంట్ DL — ఒక వాహన తరగతి (స్మార్ట్ కార్డ్)",
        "amountInr": 700,
        "breakdownEn": "₹300 driving test + ₹200 DL issue + ₹200 Smart Card (Form 7)",
        "breakdownTe": "₹300 డ్రైవింగ్ టెస్ట్ + ₹200 DL జారీ + ₹200 స్మార్ట్ కార్డ్ ఫీజు",
        "noteEn": "Speed Post delivery fee (approx. ₹35–₹50) is collected separately if applicable.",
        "noteTe": "స్పీడ్ పోస్ట్ డెలివరీ చార్జీ (సుమారు ₹35–₹50) అదనంగా ఉండవచ్చు.",
        "when": {
          "stage": [
            "dl"
          ],
          "vehicleClass": [
            "2w",
            "4w"
          ]
        }
      },
      {
        "id": "dl-both",
        "labelEn": "Permanent DL — Both 2W + 4W (Smart Card)",
        "labelTe": "పర్మనెంట్ DL — 2W + 4W రెండూ (స్మార్ట్ కార్డ్)",
        "amountInr": 1000,
        "breakdownEn": "₹600 driving tests (₹300 × 2 classes) + ₹200 DL issue + ₹200 Smart Card",
        "breakdownTe": "₹600 డ్రైవింగ్ టెస్ట్‌లు (₹300 × 2 తరగతులు) + ₹200 DL జారీ + ₹200 స్మార్ట్ కార్డ్",
        "noteEn": "Must pass track tests for both 2-wheeler and 4-wheeler on your slot day.",
        "noteTe": "స్లాట్ రోజున 2-వీలర్ మరియు 4-వీలర్ రెండు ట్రాక్ టెస్ట్‌లలోనూ పాస్ కావాలి.",
        "when": {
          "stage": [
            "dl"
          ],
          "vehicleClass": [
            "both"
          ]
        }
      }
    ],
    "documentsJson": [
      {
        "id": "rta-aadhaar",
        "nameEn": "Aadhaar Card (with Telangana Address & Linked Mobile)",
        "nameTe": "ఆధార్ కార్డ్ (తెలంగాణ చిరునామా & లింక్ అయిన మొబైల్ నంబర్)",
        "required": true,
        "originalsNeeded": true,
        "attestationEn": "Original + 1 photocopy (Aadhaar OTP speeds up e-KYC)",
        "attestationTe": "ఒరిజినల్ + 1 జిరాక్స్ (ఆధార్ OTP తో e-KYC వేగంగా అవుతుంది)",
        "alternativesEn": [
          "Passport",
          "Voter ID + Electricity Bill in applicant/parent name"
        ],
        "alternativesTe": [
          "పాస్‌పోర్ట్",
          "ఓటర్ ఐడి + దరఖాస్తుదారు/తల్లిదండ్రుల పేరుపై ఉన్న కరెంట్ బిల్లు"
        ],
        "tipEn": "Your RTA jurisdiction office (e.g., Khairatabad, Kondapur, Uppal, Medchal) is decided strictly by your address pincode.",
        "tipTe": "మీ చిరునామా పిన్‌కోడ్ ఆధారంగానే మీ RTA ఆఫీస్ (ఉదా: ఖైరతాబాద్, కొండాపూర్, ఉప్పల్) నిర్ణయించబడుతుంది."
      },
      {
        "id": "rta-age-proof",
        "nameEn": "Age Proof (10th SSC Memo / PAN / Birth Certificate)",
        "nameTe": "వయస్సు రుజువు (10వ తరగతి మెమో / పాన్ / బర్త్ సర్టిఫికేట్)",
        "required": true,
        "originalsNeeded": true,
        "attestationEn": "Original + 1 self-attested photocopy",
        "attestationTe": "ఒరిజినల్ + 1 సెల్ఫ్-అటెస్టెడ్ జిరాక్స్",
        "alternativesEn": [
          "Indian Passport",
          "Voter ID with full DOB"
        ],
        "alternativesTe": [
          "భారతీయ పాస్‌పోర్ట్",
          "పూర్తి పుట్టిన తేదీ ఉన్న ఓటర్ ఐడి"
        ],
        "tipEn": "Minimum age is 18 years for MCWG (geared 2-wheeler) and LMV (4-wheeler).",
        "tipTe": "గేర్ బైక్ (MCWG) మరియు కారు (LMV) లైసెన్స్ కోసం కనీస వయస్సు 18 ఏళ్లు."
      },
      {
        "id": "rta-form1",
        "nameEn": "Form 1 — Physical Fitness Self-Declaration",
        "nameTe": "ఫారమ్ 1 — శారీరక దారుఢ్య స్వీయ ధృవీకరణ",
        "required": true,
        "originalsNeeded": false,
        "attestationEn": "Filled digitally on portal & printed copy signed by applicant",
        "attestationTe": "పోర్టల్‌లో ఆన్‌లైన్‌లో నింపి, ప్రింట్ పై మీ సంతకం చేయండి",
        "alternativesEn": [
          "Auto-generated in Sarathi / Telangana Transport application PDF"
        ],
        "alternativesTe": [
          "సారథి / తెలంగాణ ట్రాన్స్‌పోర్ట్ అప్లికేషన్ PDF లో భాగంగా వస్తుంది"
        ],
        "tipEn": "Answer the vision and medical questions accurately during online filing.",
        "tipTe": "ఆన్‌లైన్ ఫారమ్ నింపేటప్పుడు కంటి చూపు మరియు ఆరోగ్య ప్రశ్నలకు సరిగ్గా సమాధానం ఇవ్వండి."
      },
      {
        "id": "rta-form1a",
        "nameEn": "Form 1A — Medical Certificate (Age 40+ Mandatory)",
        "nameTe": "ఫారమ్ 1A — డాక్టర్ మెడికల్ సర్టిఫికేట్ (40+ ఏళ్లకు తప్పనిసరి)",
        "required": true,
        "originalsNeeded": true,
        "attestationEn": "Signed & stamped by a Registered Medical Practitioner (MBBS) with registration number",
        "attestationTe": "రిజిస్టర్డ్ MBBS డాక్టర్ సంతకం, స్టాంప్ మరియు రిజిస్ట్రేషన్ నంబర్ ఉండాలి",
        "alternativesEn": [
          "Government Hospital Medical Officer signed Form 1A"
        ],
        "alternativesTe": [
          "ప్రభుత్వ ఆసుపత్రి డాక్టర్ సంతకం చేసిన ఫారమ్ 1A"
        ],
        "tipEn": "Download Form 1A from the portal, affix your passport photo, and get the doctor’s seal across the photo.",
        "tipTe": "పోర్టల్ నుండి ఫారమ్ 1A డౌన్‌లోడ్ చేసి, మీ ఫోటో అతికించి డాక్టర్ స్టాంప్ వేయించుకోండి.",
        "when": {
          "ageBracket": [
            "40plus"
          ]
        }
      },
      {
        "id": "rta-valid-llr",
        "nameEn": "Valid Learner’s Licence (30 to 180 Days Old)",
        "nameTe": "చెల్లుబాటు అయ్యే లెర్నర్స్ లైసెన్స్ (30 నుండి 180 రోజుల మధ్య)",
        "required": true,
        "originalsNeeded": true,
        "attestationEn": "Printed copy of valid LLR showing matching vehicle classes",
        "attestationTe": "సరైన వాహన తరగతులు ఉన్న LLR ప్రింట్ కాపీ",
        "alternativesEn": [
          "Digital LLR copy via T-App Folio / DigiLocker (carry 1 print copy to track)"
        ],
        "alternativesTe": [
          "T-App Folio / DigiLocker లోని LLR (ట్రాక్ వద్ద 1 ప్రింట్ కాపీ తీసుకెళ్లండి)"
        ],
        "tipEn": "Ensure your LLR has completed 30 full calendar days before booking the Permanent DL slot.",
        "tipTe": "పర్మనెంట్ DL స్లాట్ బుక్ చేసే ముందు మీ LLR జారీ అయి కనీసం 30 రోజులు పూర్తయి ఉండాలి.",
        "when": {
          "stage": [
            "dl"
          ]
        }
      },
      {
        "id": "rta-vehicle-papers",
        "nameEn": "Test Vehicle Documents (RC + Valid Insurance + PUC)",
        "nameTe": "టెస్ట్ వాహన పత్రాలు (RC + చెల్లుబాటు అయ్యే ఇన్సూరెన్స్ + PUC)",
        "required": true,
        "originalsNeeded": true,
        "attestationEn": "Valid RC, active third-party/comprehensive Insurance, and valid Pollution (PUC) certificate",
        "attestationTe": "చెల్లుబాటు అయ్యే RC, ఇన్సూరెన్స్ మరియు పొల్యూషన్ (PUC) సర్టిఫికేట్",
        "alternativesEn": [
          "Rented driving school vehicle with valid school dual-control papers"
        ],
        "alternativesTe": [
          "చెల్లుబాటు పత్రాలు ఉన్న డ్రైవింగ్ స్కూల్ వాహనం"
        ],
        "tipEn": "Put a red \"L\" sticker on the front and back of the test vehicle and wear a helmet/seatbelt on the track.",
        "tipTe": "టెస్ట్ వాహనం ముందు & వెనుక ఎరుపు \"L\" స్టిక్కర్ అతికించి, ట్రాక్‌పై హెల్మెట్ / సీట్‌బెల్ట్ తప్పక ధరించండి.",
        "when": {
          "stage": [
            "dl"
          ]
        }
      },
      {
        "id": "rta-slot-receipt",
        "nameEn": "Online Fee Receipt & Slot Booking Confirmation Slip",
        "nameTe": "ఆన్‌లైన్ ఫీజు రసీదు & స్లాట్ బుకింగ్ స్లిప్",
        "required": true,
        "originalsNeeded": false,
        "attestationEn": "Printout of Application Form + Payment Receipt + Slot Confirmation",
        "attestationTe": "అప్లికేషన్ ఫారమ్ + ఫీజు రసీదు + స్లాట్ కన్ఫర్మేషన్ ప్రింట్ కాపీలు",
        "alternativesEn": [
          "Reprint anytime using Application Number on transport.telangana.gov.in"
        ],
        "alternativesTe": [
          "transport.telangana.gov.in లో అప్లికేషన్ నంబర్‌తో మళ్లీ ప్రింట్ తీసుకోవచ్చు"
        ],
        "tipEn": "Carry 2 recent passport-size photos and a black/blue pen to the RTA verification counter.",
        "tipTe": "RTA కౌంటర్‌కు 2 తాజా పాస్‌పోర్ట్ సైజ్ ఫోటోలు మరియు పెన్ తీసుకెళ్లండి."
      }
    ],
    "stepsJson": [
      {
        "order": 1,
        "titleEn": "Open Telangana Transport / Sarathi Portal",
        "titleTe": "తెలంగాణ ట్రాన్స్‌పోర్ట్ / సారథి పోర్టల్ ఓపెన్ చేయండి",
        "detailEn": "Go to transport.telangana.gov.in → Online Services → Licence → choose Learner’s Licence or Permanent Driving Licence.",
        "detailTe": "transport.telangana.gov.in → ఆన్‌లైన్ సేవలు → లైసెన్స్ → లెర్నర్స్ లైసెన్స్ లేదా పర్మనెంట్ డ్రైవింగ్ లైసెన్స్ ఎంచుకోండి."
      },
      {
        "order": 2,
        "titleEn": "Enter Details, Upload Photo/Signature & Select RTA Office",
        "titleTe": "వివరాలు నింపి, ఫోటో/సంతకం అప్‌లోడ్ చేసి RTA ఆఫీస్ ఎంచుకోండి",
        "detailEn": "Select your vehicle class (MCWG / LMV), enter your Aadhaar-verified Telangana address, and upload scanned proofs.",
        "detailTe": "మీ వాహన తరగతి (MCWG / LMV), తెలంగాణ చిరునామా నమోదు చేసి అవసరమైన పత్రాలను అప్‌లోడ్ చేయండి."
      },
      {
        "order": 3,
        "titleEn": "Pay Official Statutory Fee & Book RTA Slot",
        "titleTe": "అధికారిక ఫీజు చెల్లించి RTA స్లాట్ బుక్ చేయండి",
        "detailEn": "Pay the government fee online (no agent needed) and select an open date/time slot at your jurisdictional RTA.",
        "detailTe": "బ్రోకర్ అవసరం లేకుండా నేరుగా ఆన్‌లైన్‌లో ప్రభుత్వ ఫీజు చెల్లించి, మీ సమీప RTA లో స్లాట్ బుక్ చేసుకోండి."
      },
      {
        "order": 4,
        "titleEn": "Pass the Traffic Signs Test (for LLR)",
        "titleTe": "ట్రాఫిక్ గుర్తుల పరీక్షలో పాస్ అవ్వండి (LLR కోసం)",
        "detailEn": "Attend the computer-based 20-question traffic signs test (12/20 to pass). Download your LLR the same day.",
        "detailTe": "20 ప్రశ్నల కంప్యూటర్ ట్రాఫిక్ గుర్తుల పరీక్షలో కనీసం 12 మార్కులు తెచ్చుకుని అదే రోజు LLR డౌన్‌లోడ్ చేసుకోండి.",
        "when": {
          "stage": [
            "llr"
          ]
        }
      },
      {
        "order": 4,
        "titleEn": "Complete Biometrics & Driving Track Test (for Permanent DL)",
        "titleTe": "బయోమెట్రిక్స్ & డ్రైవింగ్ ట్రాక్ టెస్ట్ పూర్తి చేయండి (DL కోసం)",
        "detailEn": "Verify originals at the RTA counter, then drive smoothly on the automated \"8\" / \"H\" / slope track without stalling or touching kerbs.",
        "detailTe": "RTA కౌంటర్‌లో ఒరిజినల్స్ చూపించి, ఆటోమేటెడ్ \"8\" / \"H\" ట్రాక్‌పై తడబడకుండా వాహనం నడిపి టెస్ట్ పూర్తి చేయండి.",
        "when": {
          "stage": [
            "dl"
          ]
        }
      },
      {
        "order": 5,
        "titleEn": "Receive Smart Card DL by Speed Post",
        "titleTe": "స్పీడ్ పోస్ట్ ద్వారా స్మార్ట్ కార్డ్ DL అందుకోండి",
        "detailEn": "Download your digital DL instantly on T-App Folio / DigiLocker while the physical Smart Card arrives in 7–15 working days.",
        "detailTe": "ఫిజికల్ స్మార్ట్ కార్డ్ 7–15 పని రోజుల్లో పోస్ట్‌లో వస్తుంది; అప్పటివరకు T-App Folio / DigiLocker లో డిజిటల్ DL వాడుకోవచ్చు.",
        "when": {
          "stage": [
            "dl"
          ]
        }
      }
    ],
    "rejectionTrapsJson": [
      {
        "id": "rta-trap-30day",
        "titleEn": "Booking Permanent DL Before 30 Days (or After 180 Days)",
        "titleTe": "LLR వచ్చి 30 రోజులు కాకముందే (లేదా 180 రోజుల తర్వాత) DL బుక్ చేయడం",
        "whyEn": "The RTA system blocks DL testing before day 30, and an expired LLR (>180 days) forces you to restart from LLR.",
        "whyTe": "30 రోజులు నిండకుండా DL టెస్ట్ అనుమతించరు; 180 రోజులు దాటితే LLR గడువు ముగిసి మళ్లీ మొదటి నుండి చేయాల్సి వస్తుంది.",
        "fixEn": "Set a phone reminder for Day 31 after your LLR issue date and book your DL slot well before Day 150.",
        "fixTe": "LLR వచ్చిన 31వ రోజుకు రిమైండర్ పెట్టుకుని, 150 రోజులలోపు DL స్లాట్ బుక్ చేసుకోండి.",
        "severity": "high",
        "when": {
          "stage": [
            "dl"
          ]
        }
      },
      {
        "id": "rta-trap-vehicle-docs",
        "titleEn": "Arriving at Track with Expired PUC or Insurance",
        "titleTe": "గడువు ముగిసిన PUC లేదా ఇన్సూరెన్స్ ఉన్న వాహనంతో ట్రాక్‌కు వెళ్లడం",
        "whyEn": "Motor Vehicle Inspectors check RC, Insurance, and PUC before letting a vehicle onto the test track—missing any cancels your slot.",
        "whyTe": "ట్రాక్‌పైకి పంపే ముందే ఇన్‌స్పెక్టర్ RC, ఇన్సూరెన్స్ మరియు PUC తనిఖీ చేస్తారు. ఏది లేకపోయినా స్లాట్ రద్దవుతుంది.",
        "fixEn": "Check all 3 vehicle documents a day earlier and wear proper shoes + helmet/seatbelt.",
        "fixTe": "ఒకరోజు ముందే వాహన RC, ఇన్సూరెన్స్, PUC చెల్లుబాటు చూసుకోండి; హెల్మెట్/సీట్‌బెల్ట్ తప్పనిసరి.",
        "severity": "high",
        "when": {
          "stage": [
            "dl"
          ]
        }
      },
      {
        "id": "rta-trap-jurisdiction",
        "titleEn": "Selecting the Wrong RTA Office for Your Address Pincode",
        "titleTe": "మీ పిన్‌కోడ్‌కు సంబంధం లేని RTA ఆఫీస్ ఎంచుకోవడం",
        "whyEn": "Officers reject applications if your address proof falls under a different Telangana RTA circle.",
        "whyTe": "మీ చిరునామా పిన్‌కోడ్ వేరే RTA పరిధిలోకి వస్తే కౌంటర్‌లో దరఖాస్తును తిరస్కరిస్తారు.",
        "fixEn": "Confirm your exact RTA zone using your Aadhaar/Address pincode before fee payment.",
        "fixTe": "ఫీజు చెల్లించే ముందే మీ ఆధార్ పిన్‌కోడ్ ఏ RTA పరిధిలో ఉందో నిర్ధారించుకోండి.",
        "severity": "medium"
      }
    ],
    "isActive": true
  },
  {
    "id": "offline-13",
    "slug": "telangana-vehicle-rc-transfer",
    "category": "transport",
    "titleEn": "Vehicle Ownership Transfer & RC Services — Telangana RTA",
    "titleTe": "వాహన యాజమాన్య బదిలీ & RC సేవలు — తెలంగాణ RTA",
    "summaryEn": "Transfer a used 2-wheeler or car RC (Form 29 & 30), remove bank hypothecation (Form 35), or apply for a Duplicate RC in Telangana.",
    "summaryTe": "సెకండ్ హ్యాండ్ బైక్/కారు RC బదిలీ (ఫారమ్ 29 & 30), బ్యాంక్ హైపోథికేషన్ తొలగింపు (ఫారమ్ 35) లేదా డూప్లికేట్ RC కోసం తెలంగాణ RTA గైడ్.",
    "officialPortalUrl": "https://transport.telangana.gov.in",
    "estimatedTimeEn": "7–15 working days (Smart Card RC via Speed Post)",
    "estimatedTimeTe": "7–15 పని రోజులు (స్పీడ్ పోస్ట్ ద్వారా స్మార్ట్ కార్డ్ RC)",
    "searchAliases": [
      "rc",
      "rc transfer",
      "vehicle transfer",
      "ownership transfer",
      "car transfer",
      "bike transfer",
      "form 29",
      "form 30",
      "form 35",
      "hypothecation",
      "duplicate rc",
      "rta",
      "vahan",
      "parivahan",
      "ఆర్‌సి బదిలీ",
      "వాహన బదిలీ",
      "ఆర్టీఏ"
    ],
    "lastVerifiedAt": "2026-12-01T00:00:00.000Z",
    "decisionTreeJson": [
      {
        "id": "rcServiceType",
        "questionEn": "Which RC service do you need?",
        "questionTe": "మీకు ఏ RC సేవ కావాలి?",
        "options": [
          {
            "value": "transfer",
            "labelEn": "Transfer of Ownership (Used Vehicle Sale)",
            "labelTe": "యాజమాన్య బదిలీ (వాహనం కొనుగోలు/అమ్మకం)",
            "hintEn": "Requires Form 29 & Form 30 signed by seller & buyer",
            "hintTe": "అమ్మినవారు & కొన్నవారు సంతకం చేసిన ఫారమ్ 29 & 30"
          },
          {
            "value": "hypothecation",
            "labelEn": "Hypothecation Termination (After Loan Closure)",
            "labelTe": "హైపోథికేషన్ తొలగింపు (లోన్ తీరిన తర్వాత)",
            "hintEn": "Remove bank/financier name using Form 35 + NOC",
            "hintTe": "బ్యాంక్ NOC & ఫారమ్ 35 తో లోన్ పేరు తొలగింపు"
          },
          {
            "value": "duplicate",
            "labelEn": "Duplicate RC (Lost / Damaged)",
            "labelTe": "డూప్లికేట్ RC (పోయినా / పాడైనా)",
            "hintEn": "Requires Form 26 + Police Lost Certificate",
            "hintTe": "ఫారమ్ 26 + పోలీస్ లాస్ట్ రిపోర్ట్ అవసరం"
          }
        ]
      },
      {
        "id": "vehicleType",
        "questionEn": "Select your vehicle type",
        "questionTe": "మీ వాహన రకాన్ని ఎంచుకోండి",
        "options": [
          {
            "value": "2w",
            "labelEn": "2-Wheeler (Bike / Scooter)",
            "labelTe": "2-వీలర్ (బైక్ / స్కూటీ)",
            "hintEn": "Lower CMV Rule 81 statutory fee",
            "hintTe": "తక్కువ అధికారిక ఫీజు"
          },
          {
            "value": "4w",
            "labelEn": "4-Wheeler (Private Car / LMV)",
            "labelTe": "4-వీలర్ (ప్రైవేట్ కారు / LMV)",
            "hintEn": "Standard LMV transfer / Smart Card fee",
            "hintTe": "సాధారణ LMV బదిలీ / స్మార్ట్ కార్డ్ ఫీజు"
          }
        ]
      }
    ],
    "feesJson": [
      {
        "id": "rc-2w-fee",
        "labelEn": "Telangana RTA 2-Wheeler RC Service + Smart Card",
        "labelTe": "తెలంగాణ RTA 2-వీలర్ RC సేవ + స్మార్ట్ కార్డ్",
        "amountInr": 350,
        "breakdownEn": "₹150 statutory transfer/service fee (CMV Rule 81) + ₹200 Smart Card RC fee",
        "breakdownTe": "₹150 అధికారిక బదిలీ/సేవ ఫీజు + ₹200 స్మార్ట్ కార్డ్ RC ఫీజు",
        "noteEn": "Speed Post dispatch (~₹35–₹50) and pending e-Challans must be cleared separately.",
        "noteTe": "స్పీడ్ పోస్ట్ చార్జీ (~₹35–₹50) మరియు పెండింగ్ ట్రాఫిక్ చలాన్లు విడిగా చెల్లించాలి.",
        "when": {
          "vehicleType": [
            "2w"
          ]
        }
      },
      {
        "id": "rc-4w-fee",
        "labelEn": "Telangana RTA 4-Wheeler (LMV) RC Service + Smart Card",
        "labelTe": "తెలంగాణ RTA 4-వీలర్ (LMV) RC సేవ + స్మార్ట్ కార్డ్",
        "amountInr": 500,
        "breakdownEn": "₹300 statutory LMV transfer/service fee (CMV Rule 81) + ₹200 Smart Card RC fee",
        "breakdownTe": "₹300 అధికారిక LMV ఫీజు + ₹200 స్మార్ట్ కార్డ్ RC ఫీజు",
        "noteEn": "If removing bank hypothecation simultaneously, an additional ₹100–₹200 endorsement fee applies.",
        "noteTe": "బ్యాంక్ హైపోథికేషన్ తొలగింపు కూడా కలిపి చేస్తే అదనంగా ₹100–₹200 ఫీజు ఉంటుంది.",
        "when": {
          "vehicleType": [
            "4w"
          ]
        }
      }
    ],
    "documentsJson": [
      {
        "id": "rc-original",
        "nameEn": "Original Smart Card RC + Valid Insurance + Valid PUC",
        "nameTe": "ఒరిజినల్ స్మార్ట్ కార్డ్ RC + చెల్లుబాటు అయ్యే ఇన్సూరెన్స్ + PUC",
        "required": true,
        "originalsNeeded": true,
        "attestationEn": "Original RC (except lost Duplicate RC) + active Insurance & Pollution (PUC) copies",
        "attestationTe": "ఒరిజినల్ RC (డూప్లికేట్ RC మినహా) + చెల్లుబాటు ఇన్సూరెన్స్ & పొల్యూషన్ (PUC) కాపీలు",
        "alternativesEn": [
          "mParivahan / DigiLocker Insurance & PUC digital printouts"
        ],
        "alternativesTe": [
          "mParivahan / DigiLocker లోని ఇన్సూరెన్స్ & PUC ప్రింట్లు"
        ],
        "tipEn": "Clear ALL pending Telangana Traffic Police e-Challans before applying—RTA blocks transfers on vehicles with unpaid challans.",
        "tipTe": "దరఖాస్తుకు ముందే పెండింగ్ ట్రాఫిక్ చలాన్లు అన్నీ చెల్లించండి—చలాన్లు ఉంటే RTA బదిలీ ఆపివేస్తుంది."
      },
      {
        "id": "rc-form29-30",
        "nameEn": "Signed Form 29 (2 Copies) & Form 30 (2 Copies) + Chassis Pencil Print",
        "nameTe": "సంతకం చేసిన ఫారమ్ 29 & ఫారమ్ 30 + చాసిస్ నంబర్ పెన్సిల్ ప్రింట్",
        "required": true,
        "originalsNeeded": true,
        "attestationEn": "Signed by both Seller and Buyer + clear pencil rubbing of vehicle chassis number + Buyer & Seller Aadhaar/PAN",
        "attestationTe": "అమ్మినవారు & కొన్నవారు సంతకాలు + వాహన చాసిస్ నంబర్ పెన్సిల్ ప్రింట్ + ఇద్దరి ఆధార్/పాన్",
        "alternativesEn": [
          "Aadhaar OTP paperless e-KYC transfer on Parivahan / Telangana Transport where enabled"
        ],
        "alternativesTe": [
          "ఆన్‌లైన్ ఆధార్ OTP పేపర్‌లెస్ బదిలీ (అందుబాటులో ఉన్న RTA లలో)"
        ],
        "tipEn": "Submit transfer within 14 days of sale (same state) to avoid late penalty fees.",
        "tipTe": "ఆలస్య జరిమానా తప్పించుకోవడానికి వాహనం కొన్న 14 రోజులలోపు RC బదిలీ దరఖాస్తు చేయండి.",
        "when": {
          "rcServiceType": [
            "transfer"
          ]
        }
      },
      {
        "id": "rc-form35-noc",
        "nameEn": "Bank Loan Closure NOC & Signed Form 35 (2 Copies)",
        "nameTe": "బ్యాంక్ లోన్ క్లోజర్ NOC & సంతకం చేసిన ఫారమ్ 35 (2 కాపీలు)",
        "required": true,
        "originalsNeeded": true,
        "attestationEn": "Original Financier NOC (valid for 90 days from issue) + Form 35 stamped by Bank/NBFC",
        "attestationTe": "బ్యాంక్/ఫైనాన్షియర్ స్టాంప్ ఉన్న ఒరిజినల్ NOC (90 రోజుల చెల్లుబాటు) + ఫారమ్ 35",
        "alternativesEn": [
          "Direct digital financier NOC uploaded by bank on Vahan portal"
        ],
        "alternativesTe": [
          "బ్యాంక్ నేరుగా Vahan పోర్టల్‌లో అప్‌లోడ్ చేసిన డిజిటల్ NOC"
        ],
        "tipEn": "File Form 35 within 90 days of the NOC issue date, otherwise you must ask the bank to reissue a fresh NOC.",
        "tipTe": "NOC జారీ అయిన 90 రోజులలోపు RTA లో సమర్పించండి, లేకపోతే బ్యాంక్ నుండి మళ్లీ కొత్త NOC తెచ్చుకోవాలి.",
        "when": {
          "rcServiceType": [
            "hypothecation"
          ]
        }
      },
      {
        "id": "rc-dup-fir",
        "nameEn": "Form 26 + Police Lost Document Certificate (TS Police / MeeSeva)",
        "nameTe": "ఫారమ్ 26 + పోలీస్ లాస్ట్ డాక్యుమెంట్ సర్టిఫికేట్",
        "required": true,
        "originalsNeeded": true,
        "attestationEn": "Signed Form 26 + Police Lost Report mentioning exact Vehicle Registration, Engine & Chassis numbers",
        "attestationTe": "వాహన నంబర్, ఇంజిన్ & చాసిస్ నంబర్లు ఉన్న పోలీస్ లాస్ట్ రిపోర్ట్ + సంతకం చేసిన ఫారమ్ 26",
        "alternativesEn": [
          "Damaged original RC card (no Police FIR needed if card is merely torn/broken)"
        ],
        "alternativesTe": [
          "కార్డ్ చిరిగినా/విరిగినా ఆ పాత కార్డ్ ఇస్తే చాలు (పోలీస్ రిపోర్ట్ అవసరం లేదు)"
        ],
        "tipEn": "If the vehicle is still under loan, get Form 26 counter-signed by your financier.",
        "tipTe": "వాహనంపై ఇంకా లోన్ ఉంటే ఫారమ్ 26 పై ఫైనాన్షియర్ సంతకం తీసుకోవాలి.",
        "when": {
          "rcServiceType": [
            "duplicate"
          ]
        }
      }
    ],
    "stepsJson": [
      {
        "order": 1,
        "titleEn": "Clear Pending e-Challans & Verify Insurance/PUC",
        "titleTe": "పెండింగ్ చలాన్లు చెల్లించి ఇన్సూరెన్స్/PUC సరిచూసుకోండి",
        "detailEn": "Check echallan.tspolice.gov.in and confirm active insurance and pollution certificate.",
        "detailTe": "echallan.tspolice.gov.in లో చలాన్లు చెల్లించి, ఇన్సూరెన్స్ & PUC చెల్లుబాటులో ఉన్నాయో చూడండి."
      },
      {
        "order": 2,
        "titleEn": "Apply Online on transport.telangana.gov.in & Pay Fee",
        "titleTe": "transport.telangana.gov.in లో ఆన్‌లైన్ దరఖాస్తు & ఫీజు చెల్లింపు",
        "detailEn": "Enter Vehicle Registration Number & last 5 digits of Chassis Number, select Transfer/Hypothecation/Duplicate RC, pay statutory fee, and book your RTA slot.",
        "detailTe": "వాహన నంబర్ & చాసిస్ చివరి 5 అంకెలు నమోదు చేసి, అవసరమైన సేవ ఎంచుకొని ఫీజు చెల్లించి RTA స్లాట్ బుక్ చేయండి."
      },
      {
        "order": 3,
        "titleEn": "Submit Signed Forms at RTA & Receive Smart Card RC",
        "titleTe": "RTA లో సంతకం చేసిన ఫారమ్‌లు ఇచ్చి స్మార్ట్ కార్డ్ RC పొందండి",
        "detailEn": "Submit originals/forms at the counter (or complete Aadhaar OTP online). Updated digital RC shows on mParivahan/T-App Folio while Smart Card arrives in 7–15 days.",
        "detailTe": "కౌంటర్‌లో పత్రాలు సమర్పించండి. 7–15 రోజుల్లో స్పీడ్ పోస్ట్‌లో కొత్త స్మార్ట్ కార్డ్ RC వస్తుంది."
      }
    ],
    "rejectionTrapsJson": [
      {
        "id": "rc-trap-hypothecation-active",
        "titleEn": "Trying to Transfer Ownership While Bank Loan Is Still on the RC",
        "titleTe": "బ్యాంక్ హైపోథికేషన్ తొలగించకుండానే వాహనం బదిలీ చేయడం",
        "whyEn": "RTA blocks ownership transfer if a financier’s hypothecation is still active on the RC.",
        "whyTe": "RC పై బ్యాంక్ లోన్ పేరు అలాగే ఉంటే RTA యాజమాన్య బదిలీని అనుమతించదు.",
        "fixEn": "Ask the seller to clear the loan and provide Bank NOC + Form 35 before paying full vehicle price.",
        "fixTe": "పూర్తి డబ్బు ఇచ్చే ముందే అమ్మినవారి నుండి బ్యాంక్ NOC + ఫారమ్ 35 తీసుకోండి.",
        "severity": "high"
      },
      {
        "id": "rc-trap-expired-noc",
        "titleEn": "Submitting a Bank NOC Older Than 90 Days",
        "titleTe": "90 రోజులు దాటిన పాత బ్యాంక్ NOC సమర్పించడం",
        "whyEn": "Financier NOCs expire after 90 days and are rejected at RTA scrutiny.",
        "whyTe": "బ్యాంక్ NOC గడువు 90 రోజులే; ఆ తర్వాత RTA ఆమోదించదు.",
        "fixEn": "Book your RTA slot immediately after receiving the NOC from your bank.",
        "fixTe": "బ్యాంక్ నుండి NOC అందిన వెంటనే RTA స్లాట్ బుక్ చేసుకోండి.",
        "severity": "medium"
      }
    ],
    "isActive": true
  },
  {
    "id": "offline-42",
    "slug": "telangana-learners-licence-llr",
    "category": "transport",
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
      "ట్రాఫిక్ పరీక్ష"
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
          "vehicleClass": ["single"]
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
          "vehicleClass": ["combined"]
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
        "alternativesEn": ["Indian Passport or Voter ID + Utility Bill (non-Aadhaar slot track)"],
        "alternativesTe": ["పాస్‌పోర్ట్ లేదా ఓటర్ ఐడి + కరెంట్ బిల్లు"],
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
        "alternativesEn": ["Aadhaar with full DD-MM-YYYY DOB"],
        "alternativesTe": ["పూర్తి పుట్టిన తేదీ ఉన్న ఆధార్ కార్డు"],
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
        "alternativesEn": ["Government PHC / Area Hospital Medical Officer signed Form 1A"],
        "alternativesTe": ["ప్రభుత్వ PHC / ఏరియా ఆసుపత్రి డాక్టర్ సంతకం చేసిన ఫారమ్ 1A"],
        "tipEn": "Upload Form 1A cleanly as PDF/JPG under 200 KB before booking the test slot.",
        "tipTe": "స్లాట్ బుక్ చేసే ముందే ఫారమ్ 1A ను 200 KB లోపు PDF/JPG గా అప్‌లోడ్ చేయండి.",
        "when": {
          "ageGroup": ["40plus"]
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
        "alternativesEn": ["Reprint anytime on sarathi.parivahan.gov.in / tgtransport.net"],
        "alternativesTe": ["పోర్టల్‌లో అప్లికేషన్ నంబర్‌తో ఎప్పుడైనా రీప్రింట్ తీసుకోవచ్చు"],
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
    ],
    "isActive": true
  },
  {
    "id": "offline-43",
    "slug": "telangana-hypothecation-termination",
    "category": "transport",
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
      "ఫారమ్ 35"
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
          "vehicleType": ["2w"]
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
          "vehicleType": ["4w"]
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
        "alternativesEn": ["Direct digital financier NOC pushed to Vahan/TG Transport (for faceless track)"],
        "alternativesTe": ["బ్యాంక్ నేరుగా పోర్టల్‌లో అప్‌లోడ్ చేసిన డిజిటల్ NOC"],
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
        "alternativesEn": ["DigiLocker / mParivahan copies for Insurance & PUC"],
        "alternativesTe": ["ఇన్సూరెన్స్ & PUC కోసం డిజిలాకర్ / mParivahan ప్రింట్లు"],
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
        "alternativesEn": ["Passport / Driving Licence as ID proof"],
        "alternativesTe": ["గుర్తింపు రుజువుగా పాస్‌పోర్ట్ / డ్రైవింగ్ లైసెన్స్"],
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
    ],
    "isActive": true
  },
  {
    "id": "offline-44",
    "slug": "telangana-hsrp-echallan",
    "category": "transport",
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
      "ట్రాఫిక్ చలాన్"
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
          "serviceNeed": ["echallanCheck"]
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
          "serviceNeed": ["hsrpBike"]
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
          "serviceNeed": ["hsrpCar"]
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
        "alternativesEn": ["mParivahan virtual RC"],
        "alternativesTe": ["mParivahan వర్చువల్ RC"],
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
        "alternativesEn": ["Raise wrong-challan dispute via Telangana Traffic Police official helpline / email"],
        "alternativesTe": ["తెలంగాణ ట్రాఫిక్ పోలీస్ అధికారిక హెల్ప్‌డెస్క్ / ఇమెయిల్ ద్వారా అభ్యంతరం నమోదు"],
        "tipEn": "Always inspect the photo before paying—fake-plate cloning disputes can be waived after verification.",
        "tipTe": "చెల్లించే ముందే ఫోటోను జాగ్రత్తగా చూడండి—తప్పుగా పడిన చలాన్లను పరిశీలన తర్వాత రద్దు చేస్తారు.",
        "when": {
          "serviceNeed": ["echallanCheck"]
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
          "serviceNeed": ["echallanCheck"]
        }
      },
      {
        "order": 1,
        "titleEn": "Check HSRP Status on tgtransport.net & Book via Authorized OEM / SIAM Link",
        "titleTe": "tgtransport.net లో HSRP స్టేటస్ చూసి SIAM అధీకృత OEM లింక్ ద్వారా బుక్ చేయండి",
        "detailEn": "Check tgtransport.net/tgcfstonline/Reports/VehicleHSRPDetails.aspx, then route through your vehicle brand's official SIAM HSRP booking portal (e.g., bookmyhsrp / makemymyhsrp via siam.in).",
        "detailTe": "tgtransport.net లో మీ వాహన HSRP స్టేటస్ చూసి, siam.in ద్వారా మీ వాహన కంపెనీ అధీకృత పోర్టల్‌లో స్లాట్ బుక్ చేయండి.",
        "when": {
          "serviceNeed": ["hsrpBike", "hsrpCar"]
        }
      },
      {
        "order": 2,
        "titleEn": "Visit Authorized Dealership for Laser-Coded HSRP Rivet Fitment",
        "titleTe": "అధీకృత డీలర్ వద్దకు వెళ్లి లేజర్-కోడ్ HSRP రివెట్ ఫిట్‌మెంట్ చేయించండి",
        "detailEn": "Bring your booking receipt and RC; verify the permanent 10-digit laser PIN is uploaded to Vahan/TG Transport so future RTA transfers work smoothly.",
        "detailTe": "బుకింగ్ రసీదు & RC తో వెళ్లి HSRP బిగించుకుని, 10-అంకెల లేజర్ పిన్ Vahan/TG ట్రాన్స్‌పోర్ట్‌లో అప్‌డేట్ అయిందో నిర్ధారించుకోండి.",
        "when": {
          "serviceNeed": ["hsrpBike", "hsrpCar"]
        }
      },
      {
        "order": 2,
        "titleEn": "Download Payment Receipt & Confirm Zero Pending Balance",
        "titleTe": "చెల్లింపు రసీదు డౌన్‌లోడ్ చేసి జీరో పెండింగ్ బ్యాలెన్స్ నిర్ధారించుకోండి",
        "detailEn": "Save the digital receipt PDF—clearing challans is mandatory before RC transfer, insurance renewal disputes, or RTA fitness checks.",
        "detailTe": "డిజిటల్ రసీదు PDF ను సేవ్ చేసుకోండి—RC బదిలీ మరియు RTA సేవలకు చలాన్లు క్లియర్ కావడం తప్పనిసరి.",
        "when": {
          "serviceNeed": ["echallanCheck"]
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
    ],
    "isActive": true
  }
];
