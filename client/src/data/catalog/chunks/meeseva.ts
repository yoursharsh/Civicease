import type { ServiceBlueprint } from '../../../types/service';

export const CHUNK_SERVICES: readonly ServiceBlueprint[] = [
  {
    "id": "offline-3",
    "slug": "telangana-income-certificate",
    "category": "meeseva",
    "titleEn": "Income Certificate — Telangana MeeSeva",
    "titleTe": "ఆదాయ ధృవీకరణ పత్రం — తెలంగాణ మీసేవ",
    "summaryEn": "Get your Telangana Tahsildar/MRO Income Certificate for ePASS scholarship, fee reimbursement, or welfare schemes at the official ₹80 MeeSeva tariff.",
    "summaryTe": "ePASS స్కాలర్‌షిప్, ఫీజు రీయింబర్స్‌మెంట్ లేదా సంక్షేమ పథకాల కోసం తెలంగాణ తహసీల్దార్ ఆదాయ ధృవీకరణ పత్రాన్ని అధికారిక ₹80 మీసేవ ఫీజుతో పొందండి.",
    "officialPortalUrl": "https://ts.meeseva.telangana.gov.in",
    "estimatedTimeEn": "7–10 working days (MRO / Tahsildar field verification)",
    "estimatedTimeTe": "7–10 పని రోజులు (తహసీల్దార్ / MRO పరిశీలన)",
    "searchAliases": [
      "income",
      "income certificate",
      "meeseva",
      "mee seva",
      "mro",
      "tahsildar",
      "salary certificate",
      "fee reimbursement",
      "ic number",
      "ఆదాయ ధృవీకరణ పత్రం",
      "ఆదాయం",
      "ఇన్కమ్ సర్టిఫికేట్",
      "మీసేవ"
    ],
    "lastVerifiedAt": "2026-12-01T00:00:00.000Z",
    "decisionTreeJson": [
      {
        "id": "applicantType",
        "questionEn": "What is the main source of family income?",
        "questionTe": "కుటుంబ ఆదాయ వనరు ఏమిటి?",
        "options": [
          {
            "value": "student",
            "labelEn": "Student (Parent’s Income)",
            "labelTe": "విద్యార్థి (తల్లిదండ్రుల ఆదాయం)",
            "hintEn": "Applying for ePASS / college fee reimbursement",
            "hintTe": "ePASS / కాలేజీ ఫీజు రీయింబర్స్‌మెంట్ కోసం"
          },
          {
            "value": "salaried",
            "labelEn": "Salaried Employee",
            "labelTe": "ఉద్యోగి (జీతం పొందేవారు)",
            "hintEn": "Private or Government salaried household",
            "hintTe": "ప్రైవేట్ లేదా ప్రభుత్వ ఉద్యోగం"
          },
          {
            "value": "selfEmployed",
            "labelEn": "Self-Employed / Agriculture / Daily Wage",
            "labelTe": "స్వయం ఉపాధి / వ్యవసాయం / కూలీ",
            "hintEn": "Business, farming, or informal income",
            "hintTe": "వ్యాపారం, వ్యవసాయం లేదా అసంఘటిత ఆదాయం"
          }
        ]
      },
      {
        "id": "purpose",
        "questionEn": "What will you use this Income Certificate for?",
        "questionTe": "ఈ ఆదాయ ధృవీకరణ పత్రాన్ని దేనికోసం ఉపయోగిస్తారు?",
        "options": [
          {
            "value": "scholarship",
            "labelEn": "ePASS Scholarship / Education",
            "labelTe": "ePASS స్కాలర్‌షిప్ / విద్య",
            "hintEn": "Needs MeeSeva IC number matching Aadhaar & SSC",
            "hintTe": "ఆధార్ & SSC కు సరిపోలే మీసేవ IC నంబర్ అవసరం"
          },
          {
            "value": "ewsWelfare",
            "labelEn": "EWS Certificate / State Welfare",
            "labelTe": "EWS సర్టిఫికేట్ / ప్రభుత్వ పథకాలు",
            "hintEn": "Prerequisite for Telangana EWS (< ₹8 Lakh)",
            "hintTe": "తెలంగాణ EWS (< ₹8 లక్షలు) కు తప్పనిసరి ప్రాథమిక పత్రం"
          }
        ]
      }
    ],
    "feesJson": [
      {
        "id": "meeseva-income-catb",
        "labelEn": "Telangana MeeSeva Category B Official Fee",
        "labelTe": "తెలంగాణ మీసేవ కేటగిరీ B అధికారిక ఫీజు",
        "amountInr": 80,
        "breakdownEn": "₹80 statutory user charge (inclusive of MeeSeva service charge & GST)",
        "breakdownTe": "₹80 అధికారిక రుసుము (మీసేవ సర్వీస్ చార్జీ & GST కలిపి)",
        "noteEn": "Extra document scanning/printing beyond standard pages costs ₹2.50/page. Always ask for the official printed MeeSeva receipt.",
        "noteTe": "అదనపు పేజీల స్కానింగ్/ప్రింటింగ్‌కు పేజీకి ₹2.50 చొప్పున ఉంటుంది. ఎల్లప్పుడూ అధికారిక మీసేవ రసీదు తీసుకోండి."
      }
    ],
    "documentsJson": [
      {
        "id": "inc-app-form",
        "nameEn": "Filled MeeSeva Income Application Form",
        "nameTe": "నింపిన మీసేవ ఆదాయ దరఖాస్తు ఫారమ్",
        "required": true,
        "originalsNeeded": true,
        "attestationEn": "Signed by applicant (or parent/guardian if student is a minor)",
        "attestationTe": "దరఖాస్తుదారు (లేదా మైనర్ అయితే తల్లి/తండ్రి) సంతకం చేయాలి",
        "alternativesEn": [
          "Available free at any MeeSeva counter or downloadable on tg.meeseva.gov.in"
        ],
        "alternativesTe": [
          "ఏ మీసేవ కేంద్రంలోనైనా లేదా tg.meeseva.gov.in లో లభిస్తుంది"
        ],
        "tipEn": "Clearly write annual household income from ALL sources (salary, agriculture, business, rent).",
        "tipTe": "కుటుంబంలోని అన్ని వనరుల (జీతం, వ్యవసాయం, వ్యాపారం) వార్షిక ఆదాయాన్ని స్పష్టంగా రాయండి."
      },
      {
        "id": "inc-aadhaar",
        "nameEn": "Aadhaar Card of Applicant & Parent/Guardian",
        "nameTe": "దరఖాస్తుదారు & తల్లి/తండ్రి ఆధార్ కార్డ్",
        "required": true,
        "originalsNeeded": true,
        "attestationEn": "Originals for verification + 1 photocopy each",
        "attestationTe": "పరిశీలన కోసం ఒరిజినల్స్ + ఒక్కొక్క జిరాక్స్ కాపీ",
        "alternativesEn": [
          "Voter ID (EPIC) if Aadhaar address is under update"
        ],
        "alternativesTe": [
          "ఆధార్ చిరునామా అప్‌డేట్ అవుతుంటే ఓటర్ ఐడి"
        ],
        "tipEn": "Verify the Mandal and Village/Ward name carefully so the file routes to the right Tahsildar office.",
        "tipTe": "ఫైల్ సరైన తహసీల్దార్ ఆఫీస్‌కు వెళ్లేలా మండలం మరియు గ్రామం/వార్డు పేరును సరిగ్గా తనిఖీ చేయండి."
      },
      {
        "id": "inc-ration-address",
        "nameEn": "Food Security (Ration) Card / Local Residence Proof",
        "nameTe": "ఆహార భద్రత (రేషన్) కార్డ్ / స్థానిక నివాస రుజువు",
        "required": true,
        "originalsNeeded": false,
        "attestationEn": "1 clear photocopy (attach Electricity Bill / House Tax receipt if no Ration Card)",
        "attestationTe": "1 స్పష్టమైన జిరాక్స్ కాపీ (రేషన్ కార్డ్ లేకపోతే కరెంట్ బిల్లు / ఇంటి పన్ను రసీదు)",
        "alternativesEn": [
          "Telangana Electricity Bill (latest)",
          "Municipal House Tax Receipt",
          "Voter ID"
        ],
        "alternativesTe": [
          "తాజా కరెంట్ బిల్లు",
          "మున్సిపల్ ఇంటి పన్ను రసీదు",
          "ఓటర్ ఐడి"
        ],
        "tipEn": "For ePASS, White Ration Card holders get faster MRO verification.",
        "tipTe": "ePASS దరఖాస్తుదారులకు తెల్ల రేషన్ కార్డ్ ఉంటే MRO పరిశీలన త్వరగా పూర్తవుతుంది."
      },
      {
        "id": "inc-student-bonafide",
        "nameEn": "Student College ID / Bonafide Certificate & SSC Memo",
        "nameTe": "విద్యార్థి కాలేజీ ఐడి / బోనఫైడ్ సర్టిఫికేట్ & SSC మెమో",
        "required": true,
        "originalsNeeded": false,
        "attestationEn": "Photocopy of current academic year Bonafide or Fee Receipt + SSC Memo",
        "attestationTe": "ప్రస్తుత విద్యా సంవత్సరం బోనఫైడ్ లేదా ఫీజు రసీదు + SSC మెమో జిరాక్స్",
        "alternativesEn": [
          "CET Allotment Order (for newly admitted 1st-year students)"
        ],
        "alternativesTe": [
          "CET అలాట్‌మెంట్ ఆర్డర్ (కొత్తగా చేరిన మొదటి సంవత్సరం విద్యార్థులకు)"
        ],
        "tipEn": "Ensure student’s name on the Income Certificate matches the SSC Memo spelling for ePASS auto-validation.",
        "tipTe": "ePASS లో ఆటోమేటిక్ వెరిఫికేషన్ కోసం ఆదాయ పత్రంలో విద్యార్థి పేరు SSC మెమోలాగే ఉండాలి.",
        "when": {
          "applicantType": [
            "student"
          ]
        }
      },
      {
        "id": "inc-salary-proof",
        "nameEn": "Latest Salary Slip / Employer Certificate / Form 16",
        "nameTe": "తాజా జీతం స్లిప్ / సంస్థ ధృవీకరణ / ఫారమ్ 16",
        "required": true,
        "originalsNeeded": true,
        "attestationEn": "Company stamped pay slip (last 3 months) or Form 16 / IT Return acknowledgement",
        "attestationTe": "గత 3 నెలల సంతకం చేసిన జీతం స్లిప్ లేదా ఫారమ్ 16 / ITR రసీదు",
        "alternativesEn": [
          "Bank statement showing monthly salary credits + Employer Letter"
        ],
        "alternativesTe": [
          "నెలవారీ జీతం జమ అయ్యే బ్యాంక్ స్టేట్‌మెంట్ + సంస్థ లేఖ"
        ],
        "tipEn": "Declare gross annual income honestly—MRO offices cross-check Form 16 / PAN records.",
        "tipTe": "వార్షిక ఆదాయాన్ని నిజాయితీగా నమోదు చేయండి; తహసీల్దార్ కార్యాలయం ఫారమ్ 16 / పాన్ వివరాలు తనిఖీ చేయవచ్చు.",
        "when": {
          "applicantType": [
            "salaried"
          ]
        }
      },
      {
        "id": "inc-self-affidavit",
        "nameEn": "Signed Income Self-Declaration / Pattadar Passbook (if farming)",
        "nameTe": "సంతకం చేసిన ఆదాయ స్వీయ ధృవీకరణ / పట్టాదార్ పాస్‌బుక్ (వ్యవసాయం ఉంటే)",
        "required": true,
        "originalsNeeded": true,
        "attestationEn": "Signed Self-Declaration form (or ₹10/₹20 stamp affidavit if requested by local Mandal RI)",
        "attestationTe": "సంతకం చేసిన స్వీయ ధృవీకరణ పత్రం (స్థానిక RI అడిగితే ₹10/₹20 బాండ్ అఫిడవిట్)",
        "alternativesEn": [
          "Dharani / Bhu Bharati Land Passbook copy for agricultural families"
        ],
        "alternativesTe": [
          "వ్యవసాయ కుటుంబాలకు భూమి పట్టాదార్ పాస్‌బుక్ కాపీ"
        ],
        "tipEn": "Include mobile number on the declaration so the Revenue Inspector (RI) can reach you quickly.",
        "tipTe": "రెవెన్యూ ఇన్‌స్పెక్టర్ (RI) త్వరగా సంప్రదించడానికి డిక్లరేషన్‌పై మీ మొబైల్ నంబర్ రాయండి.",
        "when": {
          "applicantType": [
            "selfEmployed"
          ]
        }
      },
      {
        "id": "inc-photo",
        "nameEn": "1 Passport-Size Photograph",
        "nameTe": "1 పాస్‌పోర్ట్ సైజ్ ఫోటో",
        "required": true,
        "originalsNeeded": true,
        "attestationEn": "Recent color photo affixed to MeeSeva application form",
        "attestationTe": "మీసేవ దరఖాస్తు ఫారమ్‌పై అతికించడానికి తాజా రంగు ఫోటో",
        "alternativesEn": [
          "Live webcam photo capture at MeeSeva center"
        ],
        "alternativesTe": [
          "మీసేవ కేంద్రంలో లైవ్ వెబ్‌క్యామ్ ఫోటో"
        ],
        "tipEn": "Keep a digital scan on your phone if applying online via Citizen Login.",
        "tipTe": "ఆన్‌లైన్ సిటిజన్ లాగిన్ ద్వారా దరఖాస్తు చేస్తే ఫోటో స్కాన్ ఫోన్‌లో ఉంచుకోండి."
      }
    ],
    "stepsJson": [
      {
        "order": 1,
        "titleEn": "Gather Proofs & Fill Income Declaration",
        "titleTe": "అవసరమైన పత్రాలు & ఆదాయ డిక్లరేషన్ సిద్ధం చేయండి",
        "detailEn": "Prepare photocopies of Aadhaar, Ration/Address proof, and income proof matching your exact Mandal & Village.",
        "detailTe": "మీ మండలం & గ్రామం సరిగ్గా ఉండేలా ఆధార్, రేషన్/నివాస రుజువు మరియు ఆదాయ పత్రాల జిరాక్స్ సిద్ధం చేసుకోండి."
      },
      {
        "order": 2,
        "titleEn": "Submit at MeeSeva Centre or tg.meeseva.gov.in",
        "titleTe": "మీసేవ కేంద్రంలో లేదా tg.meeseva.gov.in లో దరఖాస్తు చేయండి",
        "detailEn": "Ask for \"Revenue — Income Certificate\" (Category B). Verify name spelling, father’s name, and income figure on the operator’s preview screen before submission.",
        "detailTe": "\"రెవెన్యూ — ఆదాయ ధృవీకరణ పత్రం\" కోసం దరఖాస్తు చేయండి. సబ్మిట్ చేసే ముందు ఆపరేటర్ స్క్రీన్‌పై మీ పేరు, తండ్రి పేరు మరియు ఆదాయం సరిచూసుకోండి."
      },
      {
        "order": 3,
        "titleEn": "Pay ₹80 Official Fee & Save Your Application ID (IC...)",
        "titleTe": "₹80 అధికారిక ఫీజు చెల్లించి అప్లికేషన్ నంబర్ (IC...) భద్రపరుచుకోండి",
        "detailEn": "Collect the printed MeeSeva receipt containing your Transaction ID and Application Number.",
        "detailTe": "ట్రాన్సాక్షన్ ఐడి మరియు అప్లికేషన్ నంబర్ ఉన్న ప్రింటెడ్ మీసేవ రసీదును జాగ్రత్తగా ఉంచుకోండి."
      },
      {
        "order": 4,
        "titleEn": "Revenue Inspector (RI) & Tahsildar Verification",
        "titleTe": "రెవెన్యూ ఇన్‌స్పెక్టర్ (RI) & తహసీల్దార్ పరిశీలన",
        "detailEn": "Your application is routed to the local MRO office for enquiry (usually 7–10 working days). Respond promptly if the RI calls.",
        "detailTe": "దరఖాస్తు స్థానిక MRO ఆఫీస్‌కు వెళ్లి 7–10 పని రోజుల్లో పరిశీలన జరుగుతుంది. RI కాల్ చేస్తే వెంటనే స్పందించండి."
      },
      {
        "order": 5,
        "titleEn": "Track Status & Collect Digitally Signed Certificate",
        "titleTe": "స్టేటస్ ట్రాక్ చేసి డిజిటల్ సంతకం గల సర్టిఫికేట్ తీసుకోండి",
        "detailEn": "Check \"Know Your Application Status\" on tg.meeseva.gov.in. Once approved via SMS, collect the stamped printout from MeeSeva.",
        "detailTe": "tg.meeseva.gov.in లో స్టేటస్ చూసి, ఆమోదం SMS వచ్చిన తర్వాత మీసేవ నుండి సర్టిఫికేట్ ప్రింట్ తీసుకోండి."
      }
    ],
    "rejectionTrapsJson": [
      {
        "id": "inc-trap-name",
        "titleEn": "Applying in Student Name Instead of Parent Income Details",
        "titleTe": "విద్యార్థి పేరుతో వేసి తల్లిదండ్రుల ఆదాయ వివరాలు సరిగ్గా ఇవ్వకపోవడం",
        "whyEn": "For scholarships, MRO verifies the household breadwinner’s income. Missing parent Aadhaar/proof leads to \"Insufficient Evidence\" rejection.",
        "whyTe": "స్కాలర్‌షిప్ కోసం తల్లిదండ్రుల ఆదాయాన్ని MRO తనిఖీ చేస్తారు. తల్లి/తండ్రి ఆధార్ లేదా రుజువు లేకపోతే దరఖాస్తు తిరస్కరించబడుతుంది.",
        "fixEn": "Attach parent’s Aadhaar + income declaration alongside the student’s SSC Memo.",
        "fixTe": "విద్యార్థి SSC మెమోతో పాటు తల్లి/తండ్రి ఆధార్ మరియు ఆదాయ డిక్లరేషన్ తప్పక జతచేయండి.",
        "severity": "high",
        "when": {
          "applicantType": [
            "student"
          ]
        }
      },
      {
        "id": "inc-trap-mandal",
        "titleEn": "Wrong Mandal / Revenue Village Selected at MeeSeva",
        "titleTe": "మీసేవలో తప్పు మండలం లేదా రెవెన్యూ గ్రామం ఎంచుకోవడం",
        "whyEn": "Urban Hyderabad/Rangareddy addresses often have a different Revenue Mandal than their postal area; wrong selection causes automatic MRO rejection.",
        "whyTe": "హైదరాబాద్/రంగారెడ్డిలో పోస్టల్ ఏరియా వేరు, రెవెన్యూ మండలం వేరుగా ఉంటుంది; తప్పు మండలం పెడితే MRO తిరస్కరిస్తారు.",
        "fixEn": "Check your municipal house tax receipt, electricity bill, or ask a neighbour for the exact Revenue Mandal before applying.",
        "fixTe": "దరఖాస్తుకు ముందే ఇంటి పన్ను రసీదు లేదా కరెంట్ బిల్లు చూసి ఖచ్చితమైన రెవెన్యూ మండలాన్ని తెలుసుకోండి.",
        "severity": "high"
      },
      {
        "id": "inc-trap-validity",
        "titleEn": "Using an Outdated Income Certificate for New Academic Year",
        "titleTe": "పాత ఆదాయ పత్రాన్ని కొత్త విద్యా సంవత్సరానికి వాడటం",
        "whyEn": "Telangana ePASS requires an Income Certificate issued on or after the notified financial-year cutoff date.",
        "whyTe": "తెలంగాణ ePASS కోసం ఆ ఆర్థిక సంవత్సరం నోటిఫికేషన్ తేదీ తర్వాత జారీ అయిన కొత్త ఆదాయ పత్రమే చెల్లుతుంది.",
        "fixEn": "Apply for a fresh Income Certificate after April 1 of the target academic year.",
        "fixTe": "ప్రతి కొత్త విద్యా సంవత్సరానికి ఏప్రిల్ 1 తర్వాత కొత్త ఆదాయ ధృవీకరణ పత్రం తీసుకోండి.",
        "severity": "medium",
        "when": {
          "purpose": [
            "scholarship"
          ]
        }
      }
    ],
    "isActive": true
  },
  {
    "id": "offline-4",
    "slug": "telangana-caste-certificate",
    "category": "meeseva",
    "titleEn": "Caste / Community & EWS Certificate — Telangana MeeSeva",
    "titleTe": "కుల / కమ్యూనిటీ & EWS ధృవీకరణ పత్రం — తెలంగాణ మీసేవ",
    "summaryEn": "Step-by-step preparation for Telangana Integrated Community, Nativity & DOB Certificate (SC/ST/BC) and EWS Certificate via MeeSeva.",
    "summaryTe": "తెలంగాణ ఇంటిగ్రేటెడ్ కమ్యూనిటీ, నేటివిటీ & DOB సర్టిఫికేట్ (SC/ST/BC) మరియు EWS సర్టిఫికేట్ కోసం మీసేవ పూర్తి మార్గదర్శి.",
    "officialPortalUrl": "https://ts.meeseva.telangana.gov.in",
    "estimatedTimeEn": "7–15 working days (up to 30 days for first-time field enquiry)",
    "estimatedTimeTe": "7–15 పని రోజులు (మొదటిసారి కుటుంబ దరఖాస్తుకు గరిష్టంగా 30 రోజులు)",
    "searchAliases": [
      "caste",
      "caste certificate",
      "community certificate",
      "integrated certificate",
      "ews",
      "obc",
      "bc",
      "sc",
      "st",
      "ncl",
      "non creamy layer",
      "meeseva",
      "mee seva",
      "cnd",
      "కుల ధృవీకరణ పత్రం",
      "కులం",
      "కమ్యూనిటీ సర్టిఫికేట్",
      "ఈడబ్ల్యూఎస్"
    ],
    "lastVerifiedAt": "2026-12-01T00:00:00.000Z",
    "decisionTreeJson": [
      {
        "id": "communityType",
        "questionEn": "Which category certificate are you applying for?",
        "questionTe": "మీరు ఏ కేటగిరీ సర్టిఫికేట్ కోసం దరఖాస్తు చేస్తున్నారు?",
        "options": [
          {
            "value": "scst",
            "labelEn": "SC / ST (Integrated Community)",
            "labelTe": "SC / ST (ఇంటిగ్రేటెడ్ కమ్యూనిటీ)",
            "hintEn": "Permanent Community, Nativity & DOB Certificate",
            "hintTe": "శాశ్వత కుల, నేటివిటీ & పుట్టిన తేదీ పత్రం"
          },
          {
            "value": "bc",
            "labelEn": "BC (A / B / C / D / E)",
            "labelTe": "బీసీ — BC (A / B / C / D / E)",
            "hintEn": "Backward Classes Community Certificate",
            "hintTe": "వెనుకబడిన తరగతుల కుల ధృవీకరణ పత్రం"
          },
          {
            "value": "ews",
            "labelEn": "EWS (Economically Weaker Section)",
            "labelTe": "EWS (ఆర్థికంగా వెనుకబడిన వర్గాలు)",
            "hintEn": "General category with family income < ₹8 Lakh/year",
            "hintTe": "జనరల్ కేటగిరీ & కుటుంబ ఆదాయం ₹8 లక్షల లోపు"
          }
        ]
      },
      {
        "id": "familyHistory",
        "questionEn": "Does your father or sibling already have a digital Telangana MeeSeva Caste Certificate?",
        "questionTe": "మీ తండ్రి లేదా తోబుట్టువులకు ఇప్పటికే డిజిటల్ మీసేవ కుల ధృవీకరణ పత్రం ఉందా?",
        "options": [
          {
            "value": "existing",
            "labelEn": "Yes — Existing Digital Certificate",
            "labelTe": "అవును — డిజిటల్ సర్టిఫికేట్ ఉంది",
            "hintEn": "Much faster verification using existing certificate number",
            "hintTe": "పాత సర్టిఫికేట్ నంబర్‌తో పరిశీలన చాలా వేగంగా జరుగుతుంది"
          },
          {
            "value": "firstTime",
            "labelEn": "No — First-Time Application",
            "labelTe": "లేదు — మొదటిసారి దరఖాస్తు",
            "hintEn": "Requires school TC/study records & Mandal RI field enquiry",
            "hintTe": "పాఠశాల TC/స్టడీ పత్రాలు & RI ఫీల్డ్ ఎంక్వైరీ అవసరం"
          }
        ]
      }
    ],
    "feesJson": [
      {
        "id": "meeseva-caste-catb",
        "labelEn": "Telangana MeeSeva Integrated Community / EWS Fee",
        "labelTe": "తెలంగాణ మీసేవ కుల / EWS అధికారిక ఫీజు",
        "amountInr": 80,
        "breakdownEn": "₹80 statutory Category B tariff (inclusive of MeeSeva service charge & GST)",
        "breakdownTe": "₹80 అధికారిక కేటగిరీ B రుసుము (సర్వీస్ చార్జీ & GST కలిపి)",
        "noteEn": "Extra scan pages cost ₹2.50/page. Note: For EWS, obtaining a valid Telangana Income Certificate first also carries an ₹80 fee.",
        "noteTe": "అదనపు స్కాన్ పేజీలకు ₹2.50/పేజీ. గమనిక: EWS కు ముందుగా ఆదాయ పత్రం (₹80) తప్పనిసరి."
      }
    ],
    "documentsJson": [
      {
        "id": "caste-app-form",
        "nameEn": "Filled MeeSeva Community / EWS Application Form",
        "nameTe": "నింపిన మీసేవ కమ్యూనిటీ / EWS దరఖాస్తు ఫారమ్",
        "required": true,
        "originalsNeeded": true,
        "attestationEn": "Signed by applicant (or parent for minors) with exact sub-caste from Telangana Gazette",
        "attestationTe": "తెలంగాణ గెజిట్ ప్రకారం ఖచ్చితమైన ఉప-కులం రాసి దరఖాస్తుదారు సంతకం చేయాలి",
        "alternativesEn": [
          "Available at MeeSeva counter or tg.meeseva.gov.in"
        ],
        "alternativesTe": [
          "మీసేవ కేంద్రం లేదా tg.meeseva.gov.in లో లభిస్తుంది"
        ],
        "tipEn": "Double-check your exact sub-caste spelling and BC group letter (A/B/C/D/E) before submitting.",
        "tipTe": "సబ్మిట్ చేసే ముందే మీ ఉప-కులం స్పెల్లింగ్ మరియు BC గ్రూప్ (A/B/C/D/E) సరిగ్గా ఉన్నాయో చూసుకోండి."
      },
      {
        "id": "caste-aadhaar",
        "nameEn": "Aadhaar Card (Applicant & Father)",
        "nameTe": "ఆధార్ కార్డ్ (దరఖాస్తుదారు & తండ్రి)",
        "required": true,
        "originalsNeeded": true,
        "attestationEn": "Originals for verification + 1 photocopy each",
        "attestationTe": "ఒరిజినల్స్ + ఒక్కొక్క జిరాక్స్ కాపీ",
        "alternativesEn": [
          "Voter ID (EPIC) / Ration Card"
        ],
        "alternativesTe": [
          "ఓటర్ ఐడి / రేషన్ కార్డ్"
        ],
        "tipEn": "Caste verification in Telangana follows the paternal (father’s) lineage records.",
        "tipTe": "తెలంగాణలో కుల పరిశీలన తండ్రి వైపు పత్రాల ఆధారంగా జరుగుతుంది."
      },
      {
        "id": "caste-school-records",
        "nameEn": "SSC Marks Memo / School Transfer Certificate (TC) Showing Caste & DOB",
        "nameTe": "కులం & పుట్టిన తేదీ ఉన్న SSC మెమో / స్కూల్ TC & స్టడీ సర్టిఫికేట్లు",
        "required": true,
        "originalsNeeded": true,
        "attestationEn": "Original + 1 photocopy (Class 1–10 Study Certificates prove Nativity)",
        "attestationTe": "ఒరిజినల్ + 1 జిరాక్స్ (1–10వ తరగతి స్టడీ సర్టిఫికేట్లు స్థానికతకు రుజువు)",
        "alternativesEn": [
          "Municipal Birth Certificate + School Admission Register extract"
        ],
        "alternativesTe": [
          "మున్సిపల్ బర్త్ సర్టిఫికేట్ + పాఠశాల అడ్మిషన్ రిజిస్టర్ కాపీ"
        ],
        "tipEn": "Having caste explicitly printed on your School TC significantly speeds up RI approval.",
        "tipTe": "స్కూల్ TC లో మీ కులం స్పష్టంగా రాసి ఉంటే RI ఆమోదం చాలా త్వరగా వస్తుంది."
      },
      {
        "id": "caste-family-cert",
        "nameEn": "Father’s / Sibling’s Existing Digital MeeSeva Caste Certificate",
        "nameTe": "తండ్రి / తోబుట్టువుల పాత డిజిటల్ మీసేవ కుల ధృవీకరణ పత్రం",
        "required": true,
        "originalsNeeded": false,
        "attestationEn": "1 clear photocopy showing MeeSeva Certificate Number (CND...)",
        "attestationTe": "మీసేవ సర్టిఫికేట్ నంబర్ (CND...) స్పష్టంగా కనిపించే జిరాక్స్ కాపీ",
        "alternativesEn": [
          "Paternal uncle’s or grandfather’s revenue caste record"
        ],
        "alternativesTe": [
          "బాబాయి/పెదనాన్న లేదా తాతగారి రెవెన్యూ కుల పత్రం"
        ],
        "tipEn": "Provide the old CND number to the MeeSeva operator to link your family tree immediately.",
        "tipTe": "పాత CND నంబర్ మీసేవ ఆపరేటర్‌కు ఇస్తే మీ కుటుంబ వివరాలు వెంటనే లింక్ అవుతాయి.",
        "when": {
          "familyHistory": [
            "existing"
          ],
          "communityType": [
            "scst",
            "bc"
          ]
        }
      },
      {
        "id": "caste-firsttime-proofs",
        "nameEn": "Father’s School TC / Old Revenue Records + 2 Local Witness Declarations",
        "nameTe": "తండ్రి స్కూల్ TC / పాత రెవెన్యూ రికార్డులు + ఇద్దరు స్థానిక సాక్షుల వివరాలు",
        "required": true,
        "originalsNeeded": true,
        "attestationEn": "Photocopy of father’s TC / Pahani / Ration Card + Self-Declaration affidavit",
        "attestationTe": "తండ్రి TC / పహాణీ / రేషన్ కార్డ్ జిరాక్స్ + స్వీయ ధృవీకరణ అఫిడవిట్",
        "alternativesEn": [
          "Gazetted Officer / Local Sarpanch / Corporator community endorsement letter"
        ],
        "alternativesTe": [
          "గెజిటెడ్ అధికారి / సర్పంచ్ / కార్పొరేటర్ ధృవీకరణ లేఖ"
        ],
        "tipEn": "First-time applications require a physical visit by the Mandal Revenue Inspector (RI); stay reachable by phone.",
        "tipTe": "మొదటిసారి దరఖాస్తుకు మండల RI స్వయంగా విచారణ చేస్తారు; ఫోన్ అందుబాటులో ఉంచండి.",
        "when": {
          "familyHistory": [
            "firstTime"
          ],
          "communityType": [
            "scst",
            "bc"
          ]
        }
      },
      {
        "id": "caste-ews-income",
        "nameEn": "Valid Telangana Income Certificate (< ₹8 Lakh) + EWS Asset Declaration",
        "nameTe": "చెల్లుబాటు అయ్యే తెలంగాణ ఆదాయ పత్రం (< ₹8 లక్షలు) + EWS ఆస్తుల డిక్లరేషన్",
        "required": true,
        "originalsNeeded": true,
        "attestationEn": "Approved MeeSeva Income Certificate + signed EWS Self-Declaration (confirming land/flat limits)",
        "attestationTe": "ఆమోదించబడిన మీసేవ ఆదాయ పత్రం + భూమి/ఇంటి పరిమితులపై సంతకం చేసిన EWS డిక్లరేషన్",
        "alternativesEn": [
          "No alternative — Telangana MeeSeva requires a valid Income Certificate before EWS submission"
        ],
        "alternativesTe": [
          "ప్రత్యామ్నాయం లేదు — EWS కు ముందుగా చెల్లుబాటు అయ్యే ఆదాయ పత్రం తప్పనిసరి"
        ],
        "tipEn": "EWS requires family income < ₹8 Lakh AND meeting central/state agricultural land & residential flat limits. EWS must be renewed each financial year.",
        "tipTe": "EWS కోసం కుటుంబ ఆదాయం ₹8 లక్షల లోపు మరియు ఆస్తుల పరిమితి నిబంధనలు పాటించాలి. ప్రతి ఆర్థిక సంవత్సరం రెన్యూవల్ చేయాలి.",
        "when": {
          "communityType": [
            "ews"
          ]
        }
      },
      {
        "id": "caste-ration-card",
        "nameEn": "Ration Card / Electricity Bill / Voter ID (Residence Proof)",
        "nameTe": "రేషన్ కార్డ్ / కరెంట్ బిల్లు / ఓటర్ ఐడి (నివాస రుజువు)",
        "required": true,
        "originalsNeeded": false,
        "attestationEn": "1 clear photocopy showing current Telangana Mandal address",
        "attestationTe": "ప్రస్తుత తెలంగాణ మండల చిరునామా ఉన్న 1 స్పష్టమైన జిరాక్స్ కాపీ",
        "alternativesEn": [
          "Municipal House Tax Receipt"
        ],
        "alternativesTe": [
          "మున్సిపల్ ఇంటి పన్ను రసీదు"
        ],
        "tipEn": "Must match the Mandal selected on the MeeSeva portal.",
        "tipTe": "మీసేవ పోర్టల్‌లో ఎంచుకున్న మండలానికి చిరునామా సరిపోవాలి."
      }
    ],
    "stepsJson": [
      {
        "order": 1,
        "titleEn": "Obtain Income Certificate First (EWS Applicants Only)",
        "titleTe": "ముందుగా ఆదాయ ధృవీకరణ పత్రం పొందండి (EWS వారికి మాత్రమే)",
        "detailEn": "Apply for and download your Telangana MeeSeva Income Certificate (< ₹8 Lakh) before filing EWS.",
        "detailTe": "EWS దరఖాస్తుకు ముందే మీసేవ నుండి ₹8 లక్షల లోపు ఆదాయ ధృవీకరణ పత్రాన్ని పొందండి.",
        "when": {
          "communityType": [
            "ews"
          ]
        }
      },
      {
        "order": 2,
        "titleEn": "Verify Exact Sub-Caste & Gather Paternal/School Proofs",
        "titleTe": "ఖచ్చితమైన ఉప-కులం & పాఠశాల/కుటుంబ పత్రాలు సిద్ధం చేయండి",
        "detailEn": "Keep Aadhaar, SSC Memo/TC, Ration Card, and family caste reference (or EWS Income Certificate) ready.",
        "detailTe": "ఆధార్, SSC మెమో/TC, రేషన్ కార్డ్ మరియు కుటుంబ కుల పత్రం (లేదా EWS ఆదాయ పత్రం) సిద్ధంగా ఉంచండి."
      },
      {
        "order": 3,
        "titleEn": "Apply at MeeSeva Centre / tg.meeseva.gov.in & Pay ₹80",
        "titleTe": "మీసేవ కేంద్రం / tg.meeseva.gov.in లో ₹80 ఫీజుతో దరఖాస్తు చేయండి",
        "detailEn": "Request \"Integrated Certificate (Community, Nativity & DOB)\" or \"EWS Certificate\", verify every spelling on screen, pay ₹80, and collect the receipt.",
        "detailTe": "\"ఇంటిగ్రేటెడ్ సర్టిఫికేట్\" లేదా \"EWS సర్టిఫికేట్\" కోసం దరఖాస్తు చేసి, స్క్రీన్‌పై స్పెల్లింగ్‌లు చూసి ₹80 చెల్లించి రసీదు తీసుకోండి."
      },
      {
        "order": 4,
        "titleEn": "Cooperate with Mandal RI / Tahsildar Verification",
        "titleTe": "మండల RI / తహసీల్దార్ పరిశీలనకు సహకరించండి",
        "detailEn": "Track your Application ID online. Show originals if the Mandal Revenue Inspector calls or visits.",
        "detailTe": "ఆన్‌లైన్‌లో స్టేటస్ చూస్తూ ఉండండి. మండల RI కాల్ చేసినా లేదా విజిట్ చేసినా ఒరిజినల్స్ చూపించండి."
      },
      {
        "order": 5,
        "titleEn": "Collect Digitally Signed Certificate with CND/EWS Number",
        "titleTe": "CND / EWS నంబర్ ఉన్న డిజిటల్ సర్టిఫికేట్ తీసుకోండి",
        "detailEn": "Once you receive the approval SMS, print the digitally signed certificate at MeeSeva. SC/ST/BC Integrated Certificates are permanent; EWS is valid for the current financial year.",
        "detailTe": "ఆమోదం SMS వచ్చిన తర్వాత మీసేవలో ప్రింట్ తీసుకోండి. SC/ST/BC సర్టిఫికేట్ శాశ్వతం; EWS ఆ ఆర్థిక సంవత్సరానికే చెల్లుతుంది."
      }
    ],
    "rejectionTrapsJson": [
      {
        "id": "caste-trap-ews-prereq",
        "titleEn": "Applying for EWS Without an Approved Income Certificate",
        "titleTe": "ఆమోదించబడిన ఆదాయ పత్రం లేకుండా EWS దరఖాస్తు చేయడం",
        "whyEn": "EWS applications lacking a valid Telangana Income Certificate are rejected outright at MRO scrutiny.",
        "whyTe": "చెల్లుబాటు అయ్యే తెలంగాణ ఆదాయ పత్రం జతచేయకపోతే MRO స్థాయిలో EWS దరఖాస్తు వెంటనే తిరస్కరించబడుతుంది.",
        "fixEn": "Always complete your Income Certificate first and enter its IC number during EWS filing.",
        "fixTe": "ముందుగా ఆదాయ ధృవీకరణ పత్రం పొంది, ఆ IC నంబర్‌ను EWS ఫారమ్‌లో నమోదు చేయండి.",
        "severity": "high",
        "when": {
          "communityType": [
            "ews"
          ]
        }
      },
      {
        "id": "caste-trap-subcaste",
        "titleEn": "Sub-Caste Name Doesn’t Match Official Telangana Gazette List",
        "titleTe": "ఉప-కులం పేరు అధికారిక తెలంగాణ గెజిట్ జాబితాతో సరిపోకపోవడం",
        "whyEn": "Colloquial caste names or wrong BC group (e.g., BC-B vs BC-D) trigger MRO query/rejection.",
        "whyTe": "సాధారణ వాడుక పేరు లేదా తప్పు BC గ్రూప్ (ఉదా: BC-B బదులు BC-D) రాస్తే MRO తిరస్కరిస్తారు.",
        "fixEn": "Copy the exact sub-caste wording from your father’s digital certificate or official Telangana BC/SC/ST list.",
        "fixTe": "తండ్రి డిజిటల్ సర్టిఫికేట్ లేదా అధికారిక తెలంగాణ BC/SC/ST జాబితాలోని ఖచ్చితమైన పేరునే వాడండి.",
        "severity": "high",
        "when": {
          "communityType": [
            "scst",
            "bc"
          ]
        }
      },
      {
        "id": "caste-trap-noncreamy",
        "titleEn": "Confusing State BC Certificate with Central OBC-NCL",
        "titleTe": "రాష్ట్ర BC సర్టిఫికేట్‌ను సెంట్రల్ OBC-NCL గా పొరపడటం",
        "whyEn": "Telangana State BC Certificate works for Telangana ePASS/TSPSC, whereas Central jobs/JEE/NEET require a separate OBC Non-Creamy Layer certificate.",
        "whyTe": "తెలంగాణ BC సర్టిఫికేట్ రాష్ట్ర పథకాలకు (ePASS/TSPSC) మాత్రమే; కేంద్ర ఉద్యోగాలు/JEE/NEET కు వేరే OBC-NCL సర్టిఫికేట్ కావాలి.",
        "fixEn": "If applying for Central exams/admissions, specifically request the \"OBC Non-Creamy Layer (Central)\" service at MeeSeva.",
        "fixTe": "కేంద్ర పరీక్షలు/అడ్మిషన్ల కోసం మీసేవలో ప్రత్యేకంగా \"OBC నాన్-క్రీమీ లేయర్ (సెంట్రల్)\" అడగండి.",
        "severity": "medium",
        "when": {
          "communityType": [
            "bc"
          ]
        }
      }
    ],
    "isActive": true
  },
  {
    "id": "offline-10",
    "slug": "telangana-residence-certificate",
    "category": "meeseva",
    "titleEn": "Residence / Domicile Certificate — Telangana MeeSeva",
    "titleTe": "నివాస ధృవీకరణ పత్రం (Residence) — తెలంగాణ మీసేవ",
    "summaryEn": "Obtain your official Telangana MRO/Tahsildar Residence (Domicile / Local Status) Certificate for college admissions, jobs, or scholarships.",
    "summaryTe": "కాలేజీ అడ్మిషన్లు, ప్రభుత్వ ఉద్యోగాలు లేదా స్కాలర్‌షిప్‌ల కోసం తెలంగాణ తహసీల్దార్ నివాస (లోకల్ స్టేటస్) ధృవీకరణ పత్రం మార్గదర్శి.",
    "officialPortalUrl": "https://ts.meeseva.telangana.gov.in",
    "estimatedTimeEn": "7–10 working days (MRO / Tahsildar verification)",
    "estimatedTimeTe": "7–10 పని రోజులు (తహసీల్దార్ / MRO పరిశీలన)",
    "searchAliases": [
      "residence",
      "residence certificate",
      "domicile",
      "domicile certificate",
      "local status",
      "nativity",
      "meeseva",
      "mee seva",
      "mro",
      "tahsildar",
      "నివాస ధృవీకరణ పత్రం",
      "నివాస పత్రం",
      "లోకల్ సర్టిఫికేట్",
      "మీసేవ"
    ],
    "lastVerifiedAt": "2026-12-01T00:00:00.000Z",
    "decisionTreeJson": [
      {
        "id": "residencePurpose",
        "questionEn": "Why do you need the Residence Certificate?",
        "questionTe": "మీకు నివాస ధృవీకరణ పత్రం ఎందుకు అవసరం?",
        "options": [
          {
            "value": "general",
            "labelEn": "General Residence Proof (Jobs / Passport / Schemes)",
            "labelTe": "సాధారణ నివాస రుజువు (ఉద్యోగాలు / పథకాలు)",
            "hintEn": "Proves current residential stay in Telangana Mandal",
            "hintTe": "ప్రస్తుత తెలంగాణ మండల నివాస ధృవీకరణ"
          },
          {
            "value": "educationLocal",
            "labelEn": "Student Local Status (7-Year / Private Study)",
            "labelTe": "విద్యార్థి లోకల్ స్టేటస్ (7 ఏళ్ల నివాసం / ప్రైవేట్ చదువు)",
            "hintEn": "Used for EAPCET / ePASS when school bonafides are missing",
            "hintTe": "స్కూల్ బోనఫైడ్లు లేనప్పుడు EAPCET / ePASS కోసం"
          }
        ]
      }
    ],
    "feesJson": [
      {
        "id": "meeseva-residence-catb",
        "labelEn": "Telangana MeeSeva Category B Official Fee",
        "labelTe": "తెలంగాణ మీసేవ కేటగిరీ B అధికారిక ఫీజు",
        "amountInr": 80,
        "breakdownEn": "₹80 statutory MeeSeva Category B tariff (inclusive of service charge & GST)",
        "breakdownTe": "₹80 అధికారిక మీసేవ కేటగిరీ B రుసుము (సర్వీస్ చార్జీ & GST కలిపి)",
        "noteEn": "Extra page scanning is ₹2.50/page. Always collect the printed MeeSeva receipt with Application ID.",
        "noteTe": "అదనపు స్కానింగ్‌కు ₹2.50/పేజీ. అప్లికేషన్ నంబర్ ఉన్న ప్రింటెడ్ మీసేవ రసీదు తీసుకోండి."
      }
    ],
    "documentsJson": [
      {
        "id": "res-app-form",
        "nameEn": "Filled MeeSeva Residence Application Form + Passport Photo",
        "nameTe": "నింపిన మీసేవ నివాస దరఖాస్తు ఫారమ్ + పాస్‌పోర్ట్ ఫోటో",
        "required": true,
        "originalsNeeded": true,
        "attestationEn": "Signed by applicant (or parent for minors) mentioning exact years lived at the address",
        "attestationTe": "చిరునామాలో నివసిస్తున్న సంవత్సరాలు స్పష్టంగా రాసి సంతకం చేయాలి",
        "alternativesEn": [
          "Available free at any MeeSeva center or ts.meeseva.telangana.gov.in"
        ],
        "alternativesTe": [
          "ఏ మీసేవ కేంద్రంలోనైనా లేదా ts.meeseva.telangana.gov.in లో లభిస్తుంది"
        ],
        "tipEn": "Clearly write the exact duration of stay (e.g., \"From 2018 to Present\") matching your proofs.",
        "tipTe": "మీ ఆధార పత్రాలకు సరిపోయేలా నివాస కాలాన్ని (ఉదా: 2018 నుండి ఇప్పటి వరకు) స్పష్టంగా రాయండి."
      },
      {
        "id": "res-aadhaar",
        "nameEn": "Aadhaar Card & Voter ID / Ration Card",
        "nameTe": "ఆధార్ కార్డ్ & ఓటర్ ఐడి / రేషన్ కార్డ్",
        "required": true,
        "originalsNeeded": true,
        "attestationEn": "Originals for verification + 1 photocopy each",
        "attestationTe": "ఒరిజినల్స్ + ఒక్కొక్క జిరాక్స్ కాపీ",
        "alternativesEn": [
          "Indian Passport showing Telangana address"
        ],
        "alternativesTe": [
          "తెలంగాణ చిరునామా ఉన్న భారతీయ పాస్‌పోర్ట్"
        ],
        "tipEn": "Confirm the Revenue Mandal name (especially in Hyderabad / Rangareddy / Medchal).",
        "tipTe": "హైదరాబాద్ / రంగారెడ్డి / మేడ్చల్ ప్రాంతాల్లో ఖచ్చితమైన రెవెన్యూ మండలాన్ని నిర్ధారించుకోండి."
      },
      {
        "id": "res-utility",
        "nameEn": "House Tax Receipt / Electricity Bill / Registered Lease",
        "nameTe": "ఇంటి పన్ను రసీదు / కరెంట్ బిల్లు / రిజిస్టర్డ్ అద్దె ఒప్పందం",
        "required": true,
        "originalsNeeded": false,
        "attestationEn": "Photocopy showing house number and owner/family name",
        "attestationTe": "ఇంటి నంబర్ & కుటుంబ పెద్ద పేరు ఉన్న జిరాక్స్ కాపీ",
        "alternativesEn": [
          "Gas Connection Passbook / Bank Passbook with Telangana address"
        ],
        "alternativesTe": [
          "గ్యాస్ పాస్‌బుక్ / తెలంగాణ చిరునామా ఉన్న బ్యాంక్ పాస్‌బుక్"
        ],
        "tipEn": "If staying in a rented house, attach the landlord’s electricity bill alongside your rental agreement.",
        "tipTe": "అద్దె ఇంట్లో ఉంటే అద్దె ఒప్పందంతో పాటు ఇంటి యజమాని కరెంట్ బిల్లు జిరాక్స్ జతచేయండి."
      },
      {
        "id": "res-study-7yr",
        "nameEn": "Previous Years’ Study / Bonafide Certificates or Parent’s Stay Proof (7 Years)",
        "nameTe": "గత 7 సంవత్సరాల స్టడీ / బోనఫైడ్ లేదా తల్లిదండ్రుల నివాస రుజువులు",
        "required": true,
        "originalsNeeded": true,
        "attestationEn": "Photocopies of school bonafides / utility bills spanning the required local-status years",
        "attestationTe": "అవసరమైన 7 ఏళ్ల కాలాన్ని నిరూపించే స్టడీ బోనఫైడ్లు లేదా పాత బిల్లుల జిరాక్స్",
        "alternativesEn": [
          "Parent’s Telangana Employment / Transfer Order (for Govt employees)"
        ],
        "alternativesTe": [
          "ప్రభుత్వ ఉద్యోగులకు తల్లి/తండ్రి తెలంగాణ ఉద్యోగ/బదిలీ ఉత్తర్వులు"
        ],
        "tipEn": "For private/open-school students, MRO verifies continuous 7-year family residence in Telangana.",
        "tipTe": "ప్రైవేట్/ఓపెన్ స్కూల్ విద్యార్థులకు 7 ఏళ్ల నిరంతర నివాస రుజువులను MRO పరిశీలిస్తారు.",
        "when": {
          "residencePurpose": [
            "educationLocal"
          ]
        }
      }
    ],
    "stepsJson": [
      {
        "order": 1,
        "titleEn": "Confirm Exact Revenue Mandal & Assemble Proofs",
        "titleTe": "ఖచ్చితమైన రెవెన్యూ మండలం నిర్ధారించుకొని పత్రాలు సిద్ధం చేయండి",
        "detailEn": "Keep Aadhaar, House Tax / Electricity Bill, Ration Card, and study/stay proofs ready.",
        "detailTe": "ఆధార్, కరెంట్ బిల్లు/ఇంటి పన్ను, రేషన్ కార్డ్ మరియు నివాస ఆధారాలు సిద్ధంగా ఉంచండి."
      },
      {
        "order": 2,
        "titleEn": "Submit at MeeSeva Centre & Pay ₹80 Official Tariff",
        "titleTe": "మీసేవ కేంద్రంలో ₹80 ఫీజుతో దరఖాస్తు చేయండి",
        "detailEn": "Apply under \"Revenue — Residence Certificate\", verify address spelling on screen, and keep the MeeSeva Transaction ID.",
        "detailTe": "\"రెవెన్యూ — నివాస ధృవీకరణ పత్రం\" కోసం దరఖాస్తు చేసి, స్క్రీన్‌పై వివరాలు సరిచూసుకొని రసీదు తీసుకోండి."
      },
      {
        "order": 3,
        "titleEn": "Mandal RI Verification & Certificate Collection",
        "titleTe": "మండల RI పరిశీలన & సర్టిఫికేట్ సేకరణ",
        "detailEn": "Answer the Revenue Inspector’s call promptly; once SMS approval arrives (7–10 working days), print the digitally signed certificate at MeeSeva.",
        "detailTe": "RI కాల్ చేసినప్పుడు స్పందించండి; 7–10 పని రోజుల్లో SMS వచ్చాక మీసేవలో సర్టిఫికేట్ ప్రింట్ తీసుకోండి."
      }
    ],
    "rejectionTrapsJson": [
      {
        "id": "res-trap-no-duration",
        "titleEn": "Claiming 7-Year Local Residence Without Multi-Year Proof",
        "titleTe": "పాత ఆధారాలు లేకుండా 7 ఏళ్ల నివాస ధృవీకరణ అడగడం",
        "whyEn": "Submitting only a 1-month-old electricity bill cannot prove a 4-to-7-year local domicile claim.",
        "whyTe": "కేవలం గత నెల కరెంట్ బిల్లు ఇస్తే 7 ఏళ్ల స్థానిక నివాసాన్ని MRO ఆమోదించరు.",
        "fixEn": "Attach at least one older proof (old school TC, ration card issue date, or old property tax/gas bill).",
        "fixTe": "పాత స్కూల్ TC, రేషన్ కార్డు లేదా పాత ఇంటి పన్ను/గ్యాస్ బిల్లు వంటి పాత రుజువును జతచేయండి.",
        "severity": "high"
      }
    ],
    "isActive": true
  },
  {
    "id": "offline-11",
    "slug": "telangana-birth-death-certificate",
    "category": "meeseva",
    "titleEn": "Birth & Death Certificate — GHMC / CDMA / MeeSeva",
    "titleTe": "జనన & మరణ ధృవీకరణ పత్రం — GHMC / CDMA / మీసేవ",
    "summaryEn": "Apply for a new Birth or Death Certificate, child name inclusion, or late registration (delayed > 1 year) across GHMC, Municipalities, and Gram Panchayats.",
    "summaryTe": "GHMC, మున్సిపాలిటీలు మరియు గ్రామ పంచాయతీలలో కొత్త జనన/మరణ ధృవీకరణ పత్రం, శిశువు పేరు చేర్పు లేదా ఆలస్య నమోదు మార్గదర్శి.",
    "officialPortalUrl": "https://ts.meeseva.telangana.gov.in",
    "estimatedTimeEn": "Standard copy / Name inclusion: 7–15 days • Late (>1 yr): 15–30 days",
    "estimatedTimeTe": "సాధారణ కాపీ / పేరు చేర్పు: 7–15 రోజులు • ఆలస్య నమోదు (>1 ఏడాది): 15–30 రోజులు",
    "searchAliases": [
      "birth",
      "birth certificate",
      "death",
      "death certificate",
      "child name inclusion",
      "late birth registration",
      "ghmc",
      "cdma",
      "meeseva",
      "dob certificate",
      "జనన ధృవీకరణ పత్రం",
      "మరణ ధృవీకరణ పత్రం",
      "బర్త్ సర్టిఫికేట్",
      "డెత్ సర్టిఫికేట్"
    ],
    "lastVerifiedAt": "2026-12-01T00:00:00.000Z",
    "decisionTreeJson": [
      {
        "id": "recordType",
        "questionEn": "Which certificate do you need?",
        "questionTe": "మీకు ఏ ధృవీకరణ పత్రం కావాలి?",
        "options": [
          {
            "value": "birthNew",
            "labelEn": "Birth Certificate (Hospital Registered)",
            "labelTe": "జనన ధృవీకరణ పత్రం (ఆసుపత్రి నమోదు)",
            "hintEn": "Download / collect or include child’s name",
            "hintTe": "సర్టిఫికేట్ పొందడం లేదా శిశువు పేరు చేర్చడం"
          },
          {
            "value": "lateRegistration",
            "labelEn": "Late Registration (Delayed > 1 Year)",
            "labelTe": "ఆలస్య నమోదు (1 సంవత్సరం దాటిన తర్వాత)",
            "hintEn": "Requires Non-Availability Certificate & RDO/Tahsildar order",
            "hintTe": "నాన్-అవైలబిలిటీ పత్రం & RDO/తహసీల్దార్ ఉత్తర్వు అవసరం"
          },
          {
            "value": "deathCert",
            "labelEn": "Death Certificate",
            "labelTe": "మరణ ధృవీకరణ పత్రం",
            "hintEn": "Hospital / Crematorium certified death record",
            "hintTe": "ఆసుపత్రి / శ్మశానవాటిక రసీదు ఆధారంగా"
          }
        ]
      },
      {
        "id": "jurisdiction",
        "questionEn": "Where did the birth / death occur?",
        "questionTe": "జననం / మరణం ఎక్కడ జరిగింది?",
        "options": [
          {
            "value": "ghmcCdma",
            "labelEn": "GHMC (Hyderabad) / Telangana Municipality (CDMA)",
            "labelTe": "GHMC (హైదరాబాద్) / మున్సిపాలిటీ (CDMA)",
            "hintEn": "GHMC Citizen Portal / CDMA / MeeSeva",
            "hintTe": "GHMC / CDMA పోర్టల్ లేదా మీసేవ"
          },
          {
            "value": "gramPanchayat",
            "labelEn": "Village / Gram Panchayat",
            "labelTe": "గ్రామం / గ్రామ పంచాయతీ",
            "hintEn": "Panchayat Secretary / MeeSeva Revenue",
            "hintTe": "పంచాయతీ కార్యదర్శి / మీసేవ"
          }
        ]
      }
    ],
    "feesJson": [
      {
        "id": "bd-meeseva-std",
        "labelEn": "Telangana MeeSeva Service & Certified Print Fee",
        "labelTe": "తెలంగాణ మీసేవ సర్వీస్ & సర్టిఫికేట్ ప్రింట్ ఫీజు",
        "amountInr": 80,
        "breakdownEn": "₹0 registration within 21 days • ₹80 MeeSeva Category B service charge for certified copy / name inclusion",
        "breakdownTe": "21 రోజులలోపు నమోదు ₹0 • సర్టిఫైడ్ కాపీ / పేరు చేర్పు కోసం ₹80 మీసేవ కేటగిరీ B ఫీజు",
        "noteEn": "Late registration (>1 year) may carry a small statutory municipal/RDO penalty challan in addition to the ₹80 MeeSeva fee.",
        "noteTe": "1 ఏడాది దాటిన ఆలస్య నమోదుకు ₹80 మీసేవ ఫీజుతో పాటు స్వల్ప ప్రభుత్వ ఆలస్య రుసుము ఉండవచ్చు."
      }
    ],
    "documentsJson": [
      {
        "id": "bd-hospital-slip",
        "nameEn": "Hospital Discharge Summary / Birth Report Slip",
        "nameTe": "ఆసుపత్రి డిశ్చార్జ్ సమ్మరీ / జనన నివేదిక స్లిప్",
        "required": true,
        "originalsNeeded": true,
        "attestationEn": "Original hospital slip with baby’s DOB, time, gender, and parents’ names",
        "attestationTe": "శిశువు పుట్టిన తేదీ, సమయం, లింగం & తల్లిదండ్రుల పేర్లు ఉన్న ఒరిజినల్ ఆసుపత్రి స్లిప్",
        "alternativesEn": [
          "GHMC / CDMA Birth Registration Number (Ack Slip) if already registered without child name"
        ],
        "alternativesTe": [
          "ఇప్పటికే పేరు లేకుండా నమోదైతే GHMC / CDMA రిజిస్ట్రేషన్ నంబర్"
        ],
        "tipEn": "Hospitals in Telangana upload birth data directly to GHMC/CDMA; you can add the child’s name once within the allowed period via MeeSeva.",
        "tipTe": "తెలంగాణ ఆసుపత్రులు జనన వివరాలను నేరుగా GHMC/CDMA లో అప్‌లోడ్ చేస్తాయి; తర్వాత మీసేవలో శిశువు పేరు చేర్చవచ్చు.",
        "when": {
          "recordType": [
            "birthNew"
          ]
        }
      },
      {
        "id": "bd-parents-id",
        "nameEn": "Parents’ Aadhaar Cards & Marriage Proof / Affidavit",
        "nameTe": "తల్లిదండ్రుల ఆధార్ కార్డులు & వివాహ రుజువు / డిక్లరేషన్",
        "required": true,
        "originalsNeeded": true,
        "attestationEn": "Originals + 1 photocopy of both parents’ Aadhaar cards",
        "attestationTe": "తల్లిదండ్రులు ఇద్దరి ఒరిజినల్ ఆధార్ + ఒక్కొక్క జిరాక్స్ కాపీ",
        "alternativesEn": [
          "Passport / Voter ID of parents"
        ],
        "alternativesTe": [
          "తల్లిదండ్రుల పాస్‌పోర్ట్ / ఓటర్ ఐడి"
        ],
        "tipEn": "Verify the exact spelling of both parents’ names against their Aadhaar so future school & passport applications stay mismatch-free.",
        "tipTe": "భవిష్యత్తులో స్కూల్ & పాస్‌పోర్ట్ ఇబ్బందులు రాకుండా తల్లిదండ్రుల పేర్లు ఆధార్ ప్రకారమే రాయండి.",
        "when": {
          "recordType": [
            "birthNew",
            "lateRegistration"
          ]
        }
      },
      {
        "id": "bd-late-docs",
        "nameEn": "Non-Availability Certificate (NAC) + Notary Affidavit + 10th Memo/School Proof",
        "nameTe": "నాన్-అవైలబిలిటీ సర్టిఫికేట్ (NAC) + నోటరీ అఫిడవిట్ + స్కూల్/SSC రుజువు",
        "required": true,
        "originalsNeeded": true,
        "attestationEn": "NAC from GHMC/Municipality/Panchayat + ₹20/₹50 Non-Judicial stamp affidavit signed by parent/applicant",
        "attestationTe": "GHMC/మున్సిపాలిటీ/పంచాయతీ NAC + ₹20/₹50 స్టాంప్ పేపర్ నోటరీ అఫిడవిట్",
        "alternativesEn": [
          "Hospital Old Register extract / Immunization Card"
        ],
        "alternativesTe": [
          "పాత ఆసుపత్రి రిజిస్టర్ కాపీ / వ్యాక్సినేషన్ కార్డు"
        ],
        "tipEn": "Delayed registrations beyond 1 year legally require an RDO / Sub-Divisional Magistrate sanction order via MeeSeva.",
        "tipTe": "1 ఏడాది దాటిన ఆలస్య నమోదుకు మీసేవ ద్వారా RDO / తహసీల్దార్ ఆమోద ఉత్తర్వు తప్పనిసరి.",
        "when": {
          "recordType": [
            "lateRegistration"
          ]
        }
      },
      {
        "id": "bd-death-docs",
        "nameEn": "Doctor’s Cause of Death Form (Form 4/4A) + Burial/Cremation Receipt + Deceased Aadhaar",
        "nameTe": "డాక్టర్ మరణ ధృవీకరణ (ఫారమ్ 4/4A) + శ్మశానవాటిక రసీదు + మృతుడి ఆధార్",
        "required": true,
        "originalsNeeded": true,
        "attestationEn": "Original medical certificate + cremation/burial receipt + informant’s Aadhaar card",
        "attestationTe": "ఒరిజినల్ మెడికల్ సర్టిఫికేట్ + శ్మశానవాటిక రసీదు + దరఖాస్తుదారు ఆధార్",
        "alternativesEn": [
          "Police Post-Mortem Report / FIR (for accidental deaths)"
        ],
        "alternativesTe": [
          "ప్రమాదవశాత్తు మరణాలకు పోలీస్ పోస్ట్‌మార్టం రిపోర్ట్ / FIR"
        ],
        "tipEn": "Register within 21 days of death for free processing and fast issuance needed for bank/insurance claims.",
        "tipTe": "బ్యాంక్/ఇన్సూరెన్స్ క్లెయిమ్‌ల కోసం మరణించిన 21 రోజులలోపు ఉచితంగా నమోదు చేసుకోండి.",
        "when": {
          "recordType": [
            "deathCert"
          ]
        }
      }
    ],
    "stepsJson": [
      {
        "order": 1,
        "titleEn": "Check If Hospital Already Uploaded the Record",
        "titleTe": "ఆసుపత్రి ఇప్పటికే వివరాలు ఆన్‌లైన్‌లో అప్‌లోడ్ చేసిందో చూడండి",
        "detailEn": "Search on GHMC Citizen Portal / CDMA Telangana using Date of Event and Mother/Father name before filing a new request.",
        "detailTe": "కొత్త దరఖాస్తు వేసే ముందే GHMC / CDMA పోర్టల్‌లో తేదీ మరియు తల్లిదండ్రుల పేరుతో రికార్డ్ ఉందో వెతకండి."
      },
      {
        "order": 2,
        "titleEn": "Apply via MeeSeva Centre / Municipal Office",
        "titleTe": "మీసేవ కేంద్రం / మున్సిపల్ కార్యాలయంలో దరఖాస్తు చేయండి",
        "detailEn": "Select Birth/Death Certified Copy, Child Name Inclusion, or Late Registration; verify spelling carefully and pay ₹80.",
        "detailTe": "జనన/మరణ కాపీ, శిశువు పేరు చేర్పు లేదా ఆలస్య నమోదు ఎంచుకుని, స్పెల్లింగ్ సరిచూసి ₹80 ఫీజు చెల్లించండి."
      },
      {
        "order": 3,
        "titleEn": "Track Approval & Collect QR-Verified Certificate",
        "titleTe": "ఆమోదం ట్రాక్ చేసి QR కోడ్ ఉన్న సర్టిఫికేట్ తీసుకోండి",
        "detailEn": "Once approved by the Medical Officer / Registrar (or RDO for late cases), download or print the QR-verified certificate.",
        "detailTe": "మున్సిపల్ రిజిస్ట్రార్ (లేదా ఆలస్య కేసులకు RDO) ఆమోదం తర్వాత QR కోడ్ ఉన్న సర్టిఫికేట్ ప్రింట్ తీసుకోండి."
      }
    ],
    "rejectionTrapsJson": [
      {
        "id": "bd-trap-wrong-jurisdiction",
        "titleEn": "Applying Where You Live Instead of Where the Event Happened",
        "titleTe": "జననం/మరణం జరిగిన ప్రాంతం బదులు నివాస ప్రాంతంలో దరఖాస్తు చేయడం",
        "whyEn": "Under the RBD Act, Birth & Death records are issued strictly by the Municipality/GHMC/Panchayat where the hospital or event occurred.",
        "whyTe": "చట్టం ప్రకారం జననం/మరణం జరిగిన ఆసుపత్రి పరిధిలోని GHMC/మున్సిపాలిటీ/పంచాయతీ మాత్రమే సర్టిఫికేట్ ఇస్తుంది.",
        "fixEn": "Always select the hospital’s GHMC Circle / Municipality / Village—not your home address.",
        "fixTe": "మీ ఇంటి చిరునామా కాకుండా ఆసుపత్రి ఉన్న GHMC సర్కిల్ / మున్సిపాలిటీ / గ్రామాన్ని ఎంచుకోండి.",
        "severity": "high"
      }
    ],
    "isActive": true
  },
  {
    "id": "offline-12",
    "slug": "telangana-marriage-registration",
    "category": "meeseva",
    "titleEn": "Marriage Registration Certificate — Telangana IGRS",
    "titleTe": "వివాహ నమోదు ధృవీకరణ పత్రం — తెలంగాణ IGRS",
    "summaryEn": "Register your marriage online under the Hindu Marriage Act or Special Marriage Act and book your Sub-Registrar Office (SRO) slot in Telangana.",
    "summaryTe": "హిందూ వివాహ చట్టం లేదా ప్రత్యేక వివాహ చట్టం కింద తెలంగాణ సబ్-రిజిస్ట్రార్ ఆఫీస్ (SRO) లో వివాహ నమోదు కోసం పూర్తి మార్గదర్శి.",
    "officialPortalUrl": "https://registration.telangana.gov.in",
    "estimatedTimeEn": "Hindu Marriage Act: 1–3 days after SRO visit • Special Marriage Act: 30-day statutory notice",
    "estimatedTimeTe": "హిందూ వివాహ చట్టం: SRO విజిట్ తర్వాత 1–3 రోజులు • ప్రత్యేక వివాహ చట్టం: 30 రోజుల నోటీసు గడువు",
    "searchAliases": [
      "marriage",
      "marriage certificate",
      "marriage registration",
      "igrs",
      "sro",
      "sub registrar",
      "hindu marriage",
      "special marriage",
      "court marriage",
      "meeseva",
      "వివాహ నమోదు",
      "పెళ్లి సర్టిఫికేట్",
      "మ్యారేజ్ సర్టిఫికేట్"
    ],
    "lastVerifiedAt": "2026-12-01T00:00:00.000Z",
    "decisionTreeJson": [
      {
        "id": "marriageAct",
        "questionEn": "Under which Act are you registering the marriage?",
        "questionTe": "మీరు ఏ చట్టం కింద వివాహ నమోదు చేస్తున్నారు?",
        "options": [
          {
            "value": "hinduAct",
            "labelEn": "Hindu Marriage Act (Already Solemnized)",
            "labelTe": "హిందూ వివాహ చట్టం (ఇప్పటికే వివాహం జరిగినవారు)",
            "hintEn": "Hindus, Buddhists, Jains, Sikhs — quick SRO verification",
            "hintTe": "హిందూ/బౌద్ధ/జైన/సిక్కు — త్వరగా SRO నమోదు"
          },
          {
            "value": "specialAct",
            "labelEn": "Special Marriage Act (Inter-Faith / Civil)",
            "labelTe": "ప్రత్యేక వివాహ చట్టం (కులాంతర / మతాంతర / సివిల్)",
            "hintEn": "Requires 30-day public notice period before solemnization",
            "hintTe": "వివాహ నమోదుకు ముందు 30 రోజుల చట్టబద్ధ నోటీసు గడువు"
          }
        ]
      }
    ],
    "feesJson": [
      {
        "id": "ts-marriage-fee",
        "labelEn": "Telangana IGRS Statutory Marriage Registration Fee",
        "labelTe": "తెలంగాణ IGRS అధికారిక వివాహ నమోదు ఫీజు",
        "amountInr": 200,
        "breakdownEn": "₹200 official Telangana Stamps & Registration fee paid via e-Challan / MeeSeva",
        "breakdownTe": "₹200 అధికారిక తెలంగాణ స్టాంప్స్ & రిజిస్ట్రేషన్ ఫీజు (e-Challan / మీసేవ ద్వారా)",
        "noteEn": "If applying through a MeeSeva center for slot/form filing, an ₹80 MeeSeva service fee applies separately.",
        "noteTe": "మీసేవ కేంద్రం ద్వారా స్లాట్ బుక్ చేస్తే ₹80 మీసేవ సర్వీస్ చార్జీ అదనంగా ఉంటుంది."
      }
    ],
    "documentsJson": [
      {
        "id": "mar-id-age",
        "nameEn": "Bride & Groom Aadhaar + Age Proof (10th SSC Memo / Passport)",
        "nameTe": "వధూవరుల ఆధార్ కార్డులు + వయస్సు రుజువు (SSC మెమో / పాస్‌పోర్ట్)",
        "required": true,
        "originalsNeeded": true,
        "attestationEn": "Originals + 2 photocopies each (Minimum legal age: Bride 18+, Groom 21+)",
        "attestationTe": "ఒరిజినల్స్ + ఒక్కొక్కటి 2 జిరాక్స్ కాపీలు (కనీస వయస్సు: వధువు 18+, వరుడు 21+)",
        "alternativesEn": [
          "Municipal Birth Certificate / PAN Card + Voter ID"
        ],
        "alternativesTe": [
          "మున్సిపల్ బర్త్ సర్టిఫికేట్ / పాన్ కార్డ్ + ఓటర్ ఐడి"
        ],
        "tipEn": "Both bride and groom MUST appear in person at the Sub-Registrar Office on the booked slot date.",
        "tipTe": "స్లాట్ రోజున వధూవరులు ఇద్దరూ తప్పనిసరిగా సబ్-రిజిస్ట్రార్ ఆఫీస్‌కు స్వయంగా హాజరు కావాలి."
      },
      {
        "id": "mar-card-photos",
        "nameEn": "Wedding Invitation Card + 3 Wedding Ceremony Photos + Joint Photo",
        "nameTe": "పెళ్లి పత్రిక + 3 పెళ్లి ఫోటోలు + జంట ఫోటో",
        "required": true,
        "originalsNeeded": true,
        "attestationEn": "Original wedding card + 2–3 clear ritual photos + 2 passport photos each + 1 joint photo",
        "attestationTe": "ఒరిజినల్ పెళ్లి పత్రిక + 2–3 స్పష్టమైన పెళ్లి ఫోటోలు + జంట ఫోటో",
        "alternativesEn": [
          "Temple / Function Hall / Priest Receipt if wedding card was not printed"
        ],
        "alternativesTe": [
          "పెళ్లి పత్రిక లేకపోతే ఆలయం / ఫంక్షన్ హాల్ / పురోహితుడి రసీదు"
        ],
        "tipEn": "At least one ceremony photo should clearly show bride and groom in traditional wedding attire.",
        "tipTe": "వధూవరులు స్పష్టంగా కనిపించే పెళ్లి వేడుక ఫోటోలను తీసుకెళ్లండి.",
        "when": {
          "marriageAct": [
            "hinduAct"
          ]
        }
      },
      {
        "id": "mar-witnesses",
        "nameEn": "3 Adult Witnesses with Original Aadhaar Cards",
        "nameTe": "ఒరిజినల్ ఆధార్ కార్డులతో ముగ్గురు పెద్దల సాక్షులు",
        "required": true,
        "originalsNeeded": true,
        "attestationEn": "3 witnesses (parents, relatives, or friends aged 18+) must attend SRO with Original Aadhaar + 1 copy",
        "attestationTe": "ముగ్గురు సాక్షులు (తల్లిదండ్రులు/బంధువులు/స్నేహితులు) ఒరిజినల్ ఆధార్ + జిరాక్స్‌తో SRO కు రావాలి",
        "alternativesEn": [
          "Witness Voter ID / Driving Licence / Passport"
        ],
        "alternativesTe": [
          "సాక్షుల ఓటర్ ఐడి / డ్రైవింగ్ లైసెన్స్ / పాస్‌పోర్ట్"
        ],
        "tipEn": "Confirm all 3 witnesses are available for 1–2 hours on your SRO slot date.",
        "tipTe": "మీ SRO స్లాట్ రోజున ముగ్గురు సాక్షులు 1–2 గంటలు అందుబాటులో ఉండేలా ముందుగానే చూసుకోండి."
      },
      {
        "id": "mar-sma-notice",
        "nameEn": "30-Day Intended Marriage Notice & Unmarried / Divorce Affidavit",
        "nameTe": "30 రోజుల వివాహ నోటీసు ఫారమ్ & అవివాహిత / విడాకుల అఫిడవిట్",
        "required": true,
        "originalsNeeded": true,
        "attestationEn": "Signed Notice of Intended Marriage + residence proof showing ≥30 days stay in SRO district",
        "attestationTe": "సంతకం చేసిన నోటీసు ఫారమ్ + ఆ జిల్లాలో కనీసం 30 రోజుల నివాస రుజువు",
        "alternativesEn": [
          "Certified Court Divorce Decree / Death Certificate of former spouse (if remarrying)"
        ],
        "alternativesTe": [
          "పునర్వివాహం అయితే కోర్టు విడాకుల డిక్రీ / గత భాగస్వామి మరణ పత్రం"
        ],
        "tipEn": "Under the Special Marriage Act, solemnization happens only after the 30-day statutory objection window closes.",
        "tipTe": "ప్రత్యేక వివాహ చట్టం కింద 30 రోజుల నోటీసు గడువు ముగిసిన తర్వాతే వివాహ నమోదు జరుగుతుంది.",
        "when": {
          "marriageAct": [
            "specialAct"
          ]
        }
      }
    ],
    "stepsJson": [
      {
        "order": 1,
        "titleEn": "Book SRO Slot on registration.telangana.gov.in",
        "titleTe": "registration.telangana.gov.in లో SRO స్లాట్ బుక్ చేయండి",
        "detailEn": "Select Marriage Registration → enter bride, groom, and 3 witness details → select the Sub-Registrar Office matching the bride’s, groom’s, or venue’s jurisdiction.",
        "detailTe": "వివాహ నమోదు ఎంచుకుని వధూవరులు & ముగ్గురు సాక్షుల వివరాలు నింపి, మీ పరిధిలోని SRO స్లాట్ బుక్ చేయండి."
      },
      {
        "order": 2,
        "titleEn": "Pay ₹200 e-Challan & Print Application Bundle",
        "titleTe": "₹200 e-Challan చెల్లించి అప్లికేషన్ ప్రింట్ తీసుకోండి",
        "detailEn": "Pay the official ₹200 fee online and print the Marriage Registration form and slot slip.",
        "detailTe": "₹200 అధికారిక ఫీజు ఆన్‌లైన్‌లో చెల్లించి ఫారమ్ మరియు స్లాట్ స్లిప్ ప్రింట్ తీసుకోండి."
      },
      {
        "order": 3,
        "titleEn": "Visit SRO with 3 Witnesses & Collect Digitally Signed Certificate",
        "titleTe": "ముగ్గురు సాక్షులతో SRO కు వెళ్లి డిజిటల్ సర్టిఫికేట్ తీసుకోండి",
        "detailEn": "Complete live photo/biometric signing before the Sub-Registrar and download/collect the official Certificate (accepted globally for visas & passports).",
        "detailTe": "సబ్-రిజిస్ట్రార్ ముందు ఫోటో & సంతకం పూర్తి చేసి, వీసా/పాస్‌పోర్ట్‌కు చెల్లుబాటు అయ్యే అధికారిక సర్టిఫికేట్ పొందండి."
      }
    ],
    "rejectionTrapsJson": [
      {
        "id": "mar-trap-jurisdiction",
        "titleEn": "Booking an SRO Where Neither Spouse Resides Nor Married",
        "titleTe": "వధూవరుల చిరునామా లేదా వివాహ వేదిక పరిధిలో లేని SRO ఎంచుకోవడం",
        "whyEn": "Sub-Registrars refuse registration if none of the three addresses (bride, groom, or wedding venue) fall in their circle.",
        "whyTe": "వధువు, వరుడు లేదా పెళ్లి వేదిక చిరునామాల్లో ఏదీ ఆ SRO పరిధిలో లేకపోతే నమోదు నిరాకరిస్తారు.",
        "fixEn": "Verify the exact Sub-Registrar jurisdiction on registration.telangana.gov.in using your village/ward before paying.",
        "fixTe": "ఫీజు కట్టే ముందే మీ గ్రామం/వార్డు ఏ SRO పరిధిలో ఉందో పోర్టల్‌లో సరిచూసుకోండి.",
        "severity": "high"
      },
      {
        "id": "mar-trap-missing-witness",
        "titleEn": "Arriving with Fewer Than 3 Witnesses or Missing Original IDs",
        "titleTe": "ముగ్గురు సాక్షులు లేకుండా లేదా వారి ఒరిజినల్ ఆధార్ లేకుండా వెళ్లడం",
        "whyEn": "All 3 witnesses must be physically present with original photo ID for live webcam capture at the SRO.",
        "whyTe": "SRO లో లైవ్ వెబ్‌క్యామ్ ఫోటో మరియు సంతకం కోసం ముగ్గురు సాక్షులు ఒరిజినల్ ఐడితో రావడం తప్పనిసరి.",
        "fixEn": "Bring all 3 witnesses together 15 minutes before your booked time slot.",
        "fixTe": "స్లాట్ సమయానికి 15 నిమిషాల ముందే ముగ్గురు సాక్షులతో చేరుకోండి.",
        "severity": "high"
      }
    ],
    "isActive": true
  },
  {
    "id": "offline-18",
    "slug": "telangana-ews-certificate",
    "category": "meeseva",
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
      "ఈడబ్ల్యూఎస్"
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
    ],
    "isActive": true
  },
  {
    "id": "offline-19",
    "slug": "telangana-death-certificate",
    "category": "meeseva",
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
      "మరణ ధృవీకరణ"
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
          "delayWindow": ["within21"]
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
          "placeOfDeath": ["hospital"]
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
          "placeOfDeath": ["home"]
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
          "delayWindow": ["over1yr"]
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
          "delayWindow": ["21to365"]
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
    ],
    "isActive": true
  },
  {
    "id": "offline-20",
    "slug": "telangana-family-member-certificate",
    "category": "meeseva",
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
          "claimPurpose": ["govtService"]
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
          "familyStatus": ["extended"]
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
    ],
    "isActive": true
  }
];
