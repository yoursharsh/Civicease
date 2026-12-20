import type { ServiceBlueprint } from '../../../types/service';

export const CHUNK_SERVICES: readonly ServiceBlueprint[] = [
  {
    "id": "offline-1",
    "slug": "indian-passport",
    "category": "identity",
    "titleEn": "Indian Passport",
    "titleTe": "భారతీయ పాస్‌పోర్ట్",
    "summaryEn": "Step-by-step preparation for Fresh or Re-issue Indian Passport (Adult, Minor, Normal, Tatkaal & ECNR/ECR) at your nearest PSK/POPSK.",
    "summaryTe": "కొత్త లేదా రెన్యూవల్ భారతీయ పాస్‌పోర్ట్ (పెద్దలు, మైనర్లు, నార్మల్, తత్కాల్ & ECNR/ECR) కోసం పూర్తి పత్రాల జాబితా మరియు మార్గదర్శి.",
    "officialPortalUrl": "https://www.passportindia.gov.in",
    "estimatedTimeEn": "Normal: 15–30 days • Tatkaal: 1–3 working days",
    "estimatedTimeTe": "నార్మల్: 15–30 రోజులు • తత్కాల్: 1–3 పని రోజులు",
    "searchAliases": [
      "passport",
      "indian passport",
      "pass port",
      "psk",
      "popsk",
      "tatkaal",
      "tatkal",
      "ecnr",
      "ecr",
      "passport renewal",
      "minor passport",
      "పాస్‌పోర్ట్",
      "పాస్పోర్ట్",
      "తత్కాల్"
    ],
    "lastVerifiedAt": "2026-12-01T00:00:00.000Z",
    "decisionTreeJson": [
      {
        "id": "applicationType",
        "questionEn": "Are you applying for a fresh passport or renewing one?",
        "questionTe": "మీరు కొత్త పాస్‌పోర్ట్ కోసం దరఖాస్తు చేస్తున్నారా లేదా రెన్యూవల్ చేస్తున్నారా?",
        "options": [
          {
            "value": "fresh",
            "labelEn": "Fresh Passport",
            "labelTe": "కొత్త పాస్‌పోర్ట్",
            "hintEn": "Never held an Indian passport before",
            "hintTe": "ఇంతకు ముందు పాస్‌పోర్ట్ లేకపోతే"
          },
          {
            "value": "renewal",
            "labelEn": "Re-issue / Renewal",
            "labelTe": "రీ-ఇష్యూ / రెన్యూవల్",
            "hintEn": "Expiring, expired, pages full, or detail change",
            "hintTe": "గడువు ముగిసినా, పేజీలు నిండినా లేదా మార్పుల కోసం"
          }
        ]
      },
      {
        "id": "ageGroup",
        "questionEn": "Who is the passport for?",
        "questionTe": "పాస్‌పోర్ట్ ఎవరి కోసం?",
        "options": [
          {
            "value": "adult",
            "labelEn": "Adult (18+ years)",
            "labelTe": "పెద్దవారు (18+ సంవత్సరాలు)",
            "hintEn": "10-year validity passport",
            "hintTe": "10 సంవత్సరాల చెల్లుబాటు"
          },
          {
            "value": "minor",
            "labelEn": "Minor (Under 18)",
            "labelTe": "మైనర్ (18 ఏళ్ల లోపు)",
            "hintEn": "5-year validity or until age 18",
            "hintTe": "5 ఏళ్లు లేదా 18 ఏళ్లు నిండే వరకు"
          }
        ]
      },
      {
        "id": "speed",
        "questionEn": "How fast do you need it?",
        "questionTe": "మీకు పాస్‌పోర్ట్ ఎంత త్వరగా కావాలి?",
        "options": [
          {
            "value": "normal",
            "labelEn": "Normal Processing",
            "labelTe": "నార్మల్ ప్రాసెసింగ్",
            "hintEn": "Standard fee, 15–30 days",
            "hintTe": "సాధారణ ఫీజు, 15–30 రోజులు"
          },
          {
            "value": "tatkaal",
            "labelEn": "Tatkaal (Urgent)",
            "labelTe": "తత్కాల్ (అత్యవసరం)",
            "hintEn": "Extra ₹2,000 fee, dispatched in 1–3 working days",
            "hintTe": "అదనంగా ₹2,000 ఫీజు, 1–3 పని రోజుల్లో పంపిణీ"
          }
        ]
      },
      {
        "id": "education",
        "questionEn": "Have you passed Class 10 (SSC) or higher?",
        "questionTe": "మీరు 10వ తరగతి (SSC) లేదా అంతకంటే ఎక్కువ చదివారా?",
        "options": [
          {
            "value": "ecnr",
            "labelEn": "Yes — 10th Pass or Higher (ECNR)",
            "labelTe": "అవును — 10వ తరగతి లేదా ఆపైన (ECNR)",
            "hintEn": "Emigration Check Not Required",
            "hintTe": "ఎమిగ్రేషన్ చెక్ అవసరం లేదు"
          },
          {
            "value": "ecr",
            "labelEn": "No — Below 10th (ECR)",
            "labelTe": "కాదు — 10వ తరగతి లోపు (ECR)",
            "hintEn": "Emigration Check Required for select countries",
            "hintTe": "కొన్ని దేశాలకు ఎమిగ్రేషన్ చెక్ అవసరం"
          }
        ]
      }
    ],
    "feesJson": [
      {
        "id": "adult-normal-36",
        "labelEn": "Adult Normal Passport (36 Pages)",
        "labelTe": "పెద్దల నార్మల్ పాస్‌పోర్ట్ (36 పేజీలు)",
        "amountInr": 1500,
        "breakdownEn": "₹1,500 standard government fee (60-page jumbo booklet costs ₹2,000)",
        "breakdownTe": "₹1,500 ప్రభుత్వ ఫీజు (60 పేజీల జంబో బుక్‌లెట్ అయితే ₹2,000)",
        "noteEn": "Pay online while booking your PSK/POPSK slot on passportindia.gov.in.",
        "noteTe": "passportindia.gov.in లో అపాయింట్‌మెంట్ బుక్ చేసేటప్పుడు ఆన్‌లైన్‌లో చెల్లించాలి.",
        "when": {
          "ageGroup": [
            "adult"
          ],
          "speed": [
            "normal"
          ]
        }
      },
      {
        "id": "adult-tatkaal-36",
        "labelEn": "Adult Tatkaal Passport (36 Pages)",
        "labelTe": "పెద్దల తత్కాల్ పాస్‌పోర్ట్ (36 పేజీలు)",
        "amountInr": 3500,
        "breakdownEn": "₹1,500 base fee + ₹2,000 Tatkaal surcharge (60 pages: ₹4,000 total)",
        "breakdownTe": "₹1,500 ప్రాథమిక ఫీజు + ₹2,000 తత్కాల్ అదనపు ఫీజు (60 పేజీలు: మొత్తం ₹4,000)",
        "noteEn": "Post-passport police verification happens after dispatch.",
        "noteTe": "పాస్‌పోర్ట్ జారీ అయిన తర్వాత పోలీస్ వెరిఫికేషన్ జరుగుతుంది.",
        "when": {
          "ageGroup": [
            "adult"
          ],
          "speed": [
            "tatkaal"
          ]
        }
      },
      {
        "id": "minor-normal-36",
        "labelEn": "Minor Normal Passport (Under 18, 36 Pages)",
        "labelTe": "మైనర్ నార్మల్ పాస్‌పోర్ట్ (18 ఏళ్ల లోపు, 36 పేజీలు)",
        "amountInr": 1000,
        "breakdownEn": "₹1,000 standard minor passport fee (valid 5 years or until age 18)",
        "breakdownTe": "₹1,000 మైనర్ పాస్‌పోర్ట్ ఫీజు (5 ఏళ్లు లేదా 18 ఏళ్ల వరకు చెల్లుబాటు)",
        "when": {
          "ageGroup": [
            "minor"
          ],
          "speed": [
            "normal"
          ]
        }
      },
      {
        "id": "minor-tatkaal-36",
        "labelEn": "Minor Tatkaal Passport (Under 18, 36 Pages)",
        "labelTe": "మైనర్ తత్కాల్ పాస్‌పోర్ట్ (18 ఏళ్ల లోపు, 36 పేజీలు)",
        "amountInr": 3000,
        "breakdownEn": "₹1,000 minor base fee + ₹2,000 Tatkaal surcharge",
        "breakdownTe": "₹1,000 మైనర్ ప్రాథమిక ఫీజు + ₹2,000 తత్కాల్ అదనపు ఫీజు",
        "when": {
          "ageGroup": [
            "minor"
          ],
          "speed": [
            "tatkaal"
          ]
        }
      }
    ],
    "documentsJson": [
      {
        "id": "pp-address-proof",
        "nameEn": "Proof of Present Address (Aadhaar Card)",
        "nameTe": "ప్రస్తుత చిరునామా రుజువు (ఆధార్ కార్డ్)",
        "required": true,
        "originalsNeeded": true,
        "attestationEn": "Carry Original + 1 self-attested photocopy",
        "attestationTe": "అసలు (ఒరిజినల్) + 1 సెల్ఫ్-అటెస్టెడ్ జిరాక్స్ తీసుకెళ్లండి",
        "alternativesEn": [
          "Voter ID (EPIC)",
          "Electricity / Water / Postpaid Mobile Bill (last 1 year)",
          "Registered Rent Agreement (valid > 1 year)",
          "Bank Passbook with photo & recent statement"
        ],
        "alternativesTe": [
          "ఓటర్ ఐడి కార్డ్ (EPIC)",
          "కరెంట్ / నీటి / పోస్ట్‌పెయిడ్ ఫోన్ బిల్లు (గత ఏడాదిలోపు)",
          "రిజిస్టర్డ్ అద్దె ఒప్పందం (1 ఏడాదికి పైగా చెల్లుబాటు)",
          "ఫోటో ఉన్న బ్యాంక్ పాస్‌బుక్ & తాజా స్టేట్‌మెంట్"
        ],
        "tipEn": "If staying at a rented house for less than 1 year, enter both previous and current addresses in the form.",
        "tipTe": "అద్దె ఇంట్లో 1 ఏడాది కంటే తక్కువగా ఉంటుంటే, ఫారమ్‌లో పాత మరియు ప్రస్తుత చిరునామాలను రెండూ ఇవ్వండి."
      },
      {
        "id": "pp-dob-proof",
        "nameEn": "Proof of Date of Birth",
        "nameTe": "పుట్టిన తేదీ రుజువు",
        "required": true,
        "originalsNeeded": true,
        "attestationEn": "Carry Original + 1 self-attested photocopy",
        "attestationTe": "ఒరిజినల్ + 1 సెల్ఫ్-అటెస్టెడ్ జిరాక్స్ తీసుకెళ్లండి",
        "alternativesEn": [
          "Municipal Birth Certificate",
          "10th Class (SSC) Marks Memo / Transfer Certificate with DOB",
          "PAN Card",
          "Aadhaar Card showing full DD/MM/YYYY date of birth"
        ],
        "alternativesTe": [
          "మున్సిపల్ బర్త్ సర్టిఫికేట్",
          "పుట్టిన తేదీ ఉన్న 10వ తరగతి (SSC) మార్కుల మెమో / TC",
          "పాన్ కార్డ్",
          "పూర్తి తేదీ (DD/MM/YYYY) ఉన్న ఆధార్ కార్డ్"
        ],
        "tipEn": "Ensure your exact full name and DOB match character-for-character across Aadhaar and 10th Memo.",
        "tipTe": "ఆధార్ మరియు 10వ తరగతి మెమోలో మీ పూర్తి పేరు మరియు పుట్టిన తేదీ అక్షరాలా ఒకేలా ఉండేలా చూసుకోండి."
      },
      {
        "id": "pp-ecnr-10th",
        "nameEn": "Class 10 (SSC) Pass Certificate (for ECNR)",
        "nameTe": "10వ తరగతి (SSC) పాస్ సర్టిఫికేట్ (ECNR కోసం)",
        "required": true,
        "originalsNeeded": true,
        "attestationEn": "Original SSC Marks Memo + 1 self-attested photocopy",
        "attestationTe": "ఒరిజినల్ SSC మార్కుల మెమో + 1 సెల్ఫ్-అటెస్టెడ్ జిరాక్స్",
        "alternativesEn": [
          "Intermediate / Degree Certificate",
          "Income Tax Assessment Order"
        ],
        "alternativesTe": [
          "ఇంటర్మీడియట్ / డిగ్రీ సర్టిఫికేట్",
          "ఆదాయపు పన్ను అసెస్‌మెంట్ ఆర్డర్"
        ],
        "tipEn": "Without a 10th/higher certificate at PSK, your passport will be stamped ECR by default.",
        "tipTe": "PSK వద్ద 10వ తరగతి లేదా ఉన్నత విద్య సర్టిఫికేట్ చూపకపోతే పాస్‌పోర్ట్ ECR గా జారీ అవుతుంది.",
        "when": {
          "education": [
            "ecnr"
          ]
        }
      },
      {
        "id": "pp-old-passport",
        "nameEn": "Original Old Passport + Photocopies",
        "nameTe": "అసలు పాత పాస్‌పోర్ట్ + జిరాక్స్ కాపీలు",
        "required": true,
        "originalsNeeded": true,
        "attestationEn": "Original booklet + self-attested copy of first two & last two pages (including ECR/ECNR page)",
        "attestationTe": "ఒరిజినల్ పాస్‌పోర్ట్ + మొదటి రెండు & చివరి రెండు పేజీల సెల్ఫ్-అటెస్టెడ్ జిరాక్స్",
        "alternativesEn": [
          "Police FIR + Annexure F (only if old passport is lost/damaged)"
        ],
        "alternativesTe": [
          "పోలీస్ FIR + అనెక్సర్ F (పాత పాస్‌పోర్ట్ పోయినా లేదా పాడైనా మాత్రమే)"
        ],
        "tipEn": "Old passport is cancelled and returned to you at the PSK counter so valid visas remain usable.",
        "tipTe": "పాత పాస్‌పోర్ట్‌ను క్యాన్సిల్ చేసి మీకే తిరిగి ఇస్తారు; అందులో చెల్లుబాటు అయ్యే వీసాలు అలాగే పనిచేస్తాయి.",
        "when": {
          "applicationType": [
            "renewal"
          ]
        }
      },
      {
        "id": "pp-minor-annexure-d",
        "nameEn": "Annexure D (Signed by Both Parents) & Parents’ Passports",
        "nameTe": "అనెక్సర్ D (తల్లిదండ్రులు ఇద్దరి సంతకం) & తల్లిదండ్రుల పాస్‌పోర్ట్‌లు",
        "required": true,
        "originalsNeeded": true,
        "attestationEn": "Printed Annexure D signed by both parents + originals & photocopies of parents’ passports/Aadhaar",
        "attestationTe": "తల్లిదండ్రులు ఇద్దరూ సంతకం చేసిన అనెక్సర్ D + వారి ఒరిజినల్ పాస్‌పోర్ట్‌లు / ఆధార్ జిరాక్స్",
        "alternativesEn": [
          "Annexure C (if single parent / legal guardian with court custody order)"
        ],
        "alternativesTe": [
          "అనెక్సర్ C (ఒక్కరే తల్లి/తండ్రి లేదా కోర్టు గార్డియన్ ఆర్డర్ ఉన్నప్పుడు)"
        ],
        "tipEn": "For children under 4 years, carry 2 recent passport-size photos (white background, 4.5 × 3.5 cm).",
        "tipTe": "4 ఏళ్ల లోపు పిల్లలకు తెలుపు బ్యాక్‌గ్రౌండ్‌తో 2 తాజా పాస్‌పోర్ట్ సైజ్ ఫోటోలు తీసుకెళ్లండి.",
        "when": {
          "ageGroup": [
            "minor"
          ]
        }
      },
      {
        "id": "pp-tatkaal-3docs",
        "nameEn": "3 Standard ID Proofs for Tatkaal (Aadhaar + PAN + Voter ID/DL)",
        "nameTe": "తత్కాల్ కోసం 3 ప్రామాణిక గుర్తింపు కార్డులు (ఆధార్ + పాన్ + ఓటర్ ఐడి/DL)",
        "required": true,
        "originalsNeeded": true,
        "attestationEn": "Carry all 3 Originals + self-attested copies + signed Annexure E",
        "attestationTe": "మూడు ఒరిజినల్స్ + సెల్ఫ్-అటెస్టెడ్ జిరాక్స్ + సంతకం చేసిన అనెక్సర్ E తీసుకెళ్లండి",
        "alternativesEn": [
          "Driving Licence",
          "Government Service Photo ID",
          "Ration Card / Bank Photo Passbook"
        ],
        "alternativesTe": [
          "డ్రైవింగ్ లైసెన్స్",
          "ప్రభుత్వ ఉద్యోగ ఫోటో ఐడి",
          "రేషన్ కార్డ్ / బ్యాంక్ ఫోటో పాస్‌బుక్"
        ],
        "tipEn": "All 3 documents must have consistent spelling of your name and father’s name to clear Tatkaal counter verification.",
        "tipTe": "తత్కాల్ వెరిఫికేషన్ ఆగకుండా ఉండాలంటే 3 డాక్యుమెంట్లలో మీ పేరు మరియు తండ్రి పేరు ఒకేలా ఉండాలి.",
        "when": {
          "speed": [
            "tatkaal"
          ]
        }
      },
      {
        "id": "pp-appointment-receipt",
        "nameEn": "Online Application Receipt / Appointment SMS",
        "nameTe": "ఆన్‌లైన్ అపాయింట్‌మెంట్ రసీదు / SMS",
        "required": true,
        "originalsNeeded": false,
        "attestationEn": "Printed ARN receipt or official PSK appointment SMS on phone",
        "attestationTe": "ప్రింట్ చేసిన ARN రసీదు లేదా ఫోన్‌లో వచ్చిన అపాయింట్‌మెంట్ SMS",
        "alternativesEn": [
          "mPassport Seva mobile app appointment screen"
        ],
        "alternativesTe": [
          "mPassport Seva యాప్‌లోని అపాయింట్‌మెంట్ స్క్రీన్"
        ],
        "tipEn": "Reach the PSK / POPSK gate 15 minutes before your reporting batch time.",
        "tipTe": "మీ రిపోర్టింగ్ సమయానికి 15 నిమిషాల ముందే PSK / POPSK గేట్ వద్దకు చేరుకోండి."
      }
    ],
    "stepsJson": [
      {
        "order": 1,
        "titleEn": "Register on Passport Seva Portal",
        "titleTe": "పాస్‌పోర్ట్ సేవా పోర్టల్‌లో రిజిస్టర్ చేసుకోండి",
        "detailEn": "Create a free account on passportindia.gov.in using your email and select Regional Passport Office (e.g., Hyderabad / Secunderabad).",
        "detailTe": "passportindia.gov.in లో ఉచితంగా ఖాతా సృష్టించి, మీ రీజినల్ పాస్‌పోర్ట్ ఆఫీస్ (ఉదా: హైదరాబాద్ / సికింద్రాబాద్) ఎంచుకోండి."
      },
      {
        "order": 2,
        "titleEn": "Fill Online Application Form Carefully",
        "titleTe": "ఆన్‌లైన్ దరఖాస్తు ఫారమ్‌ను జాగ్రత్తగా నింపండి",
        "detailEn": "Enter your name, surname, and parents’ names exactly as printed on Aadhaar and 10th Memo. Double-check Present Address for police verification.",
        "detailTe": "ఆధార్ మరియు 10వ తరగతి మెమోలో ఉన్నట్లే మీ పేరు, ఇంటిపేరు మరియు తల్లిదండ్రుల పేర్లను నమోదు చేయండి."
      },
      {
        "order": 3,
        "titleEn": "Pay Official Fee & Book PSK / POPSK Slot",
        "titleTe": "అధికారిక ఫీజు చెల్లించి PSK / POPSK స్లాట్ బుక్ చేయండి",
        "detailEn": "Pay online via UPI, Net Banking, or Card and choose the earliest convenient PSK or Post Office Passport Seva Kendra slot.",
        "detailTe": "UPI, నెట్ బ్యాంకింగ్ లేదా కార్డ్ ద్వారా ఫీజు చెల్లించి, సమీప PSK లేదా POPSK లో స్లాట్ ఎంచుకోండి."
      },
      {
        "order": 4,
        "titleEn": "Visit PSK with Originals for Biometrics & Verification",
        "titleTe": "ఒరిజినల్ పత్రాలతో PSK కి వెళ్లి బయోమెట్రిక్స్ పూర్తి చేయండి",
        "detailEn": "Complete Counters A (photo/biometrics), B (document verification), and C (granting officer). Collect your printed acknowledgement.",
        "detailTe": "కౌంటర్ A (ఫోటో/వేలిముద్రలు), B (పత్రాల పరిశీలన), C (ఆమోద అధికారి) పూర్తి చేసి రసీదు తీసుకోండి."
      },
      {
        "order": 5,
        "titleEn": "Complete Local Police Verification & Track Speed Post",
        "titleTe": "పోలీస్ వెరిఫికేషన్ పూర్తి చేసి స్పీడ్ పోస్ట్ ట్రాక్ చేయండి",
        "detailEn": "Keep originals ready when your local police station calls/visits (mPassport Police app). Once approved, India Post delivers to your doorstep.",
        "detailTe": "స్థానిక పోలీస్ స్టేషన్ నుండి కాల్/విజిట్ వచ్చినప్పుడు ఒరిజినల్స్ చూపించండి. ఆమోదం తర్వాత స్పీడ్ పోస్ట్ ద్వారా పాస్‌పోర్ట్ వస్తుంది."
      }
    ],
    "rejectionTrapsJson": [
      {
        "id": "pp-trap-name-mismatch",
        "titleEn": "Name / Initial Mismatch Between Aadhaar and 10th Memo",
        "titleTe": "ఆధార్ మరియు 10వ తరగతి మెమోలో పేరు / ఇంటిపేరు తేడా",
        "whyEn": "South Indian initials (e.g., \"K. Ravi\" vs \"Katta Ravi\") are rejected at Counter B unless expanded consistently.",
        "whyTe": "తెలుగు వారి ఇంటిపేరు సంక్షిప్త రూపం (ఉదా: \"K. Ravi\" vs \"Katta Ravi\") ఒకేలా లేకపోతే కౌంటర్ B వద్ద అప్లికేషన్ ఆపివేస్తారు.",
        "fixEn": "Always write expanded Given Name and Surname in the Passport form and ensure Aadhaar matches before your appointment.",
        "fixTe": "పాస్‌పోర్ట్ ఫారమ్‌లో పూర్తి ఇంటిపేరు మరియు పేరు రాసి, ముందుగానే ఆధార్‌లో కూడా సరిచేసుకోండి.",
        "severity": "high"
      },
      {
        "id": "pp-trap-address-tenure",
        "titleEn": "Staying at Current Address for Under 1 Year",
        "titleTe": "ప్రస్తుత చిరునామాలో 1 ఏడాది కంటే తక్కువ కాలం ఉండటం",
        "whyEn": "If you hide a recent move, Police Verification returns an \"Adverse\" report, delaying passport issue by months.",
        "whyTe": "గత ఏడాదిలో మారిన పాత చిరునామాను ఫారమ్‌లో రాయకపోతే పోలీస్ వెరిఫికేషన్ \"Adverse\" అయి నెలల తరబడి ఆలస్యమవుతుంది.",
        "fixEn": "Declare all residential addresses lived in during the past 12 months accurately.",
        "fixTe": "గత 12 నెలల్లో మీరు నివసించిన అన్ని చిరునామాలను ఫారమ్‌లో స్పష్టంగా నమోదు చేయండి.",
        "severity": "high"
      },
      {
        "id": "pp-trap-tatkaal-docs",
        "titleEn": "Arriving for Tatkaal Without 3 Matching Photo IDs",
        "titleTe": "3 సరిపోలే గుర్తింపు కార్డులు లేకుండా తత్కాల్‌కు వెళ్లడం",
        "whyEn": "Missing even one of the 3 required proofs converts your appointment to Normal—and the ₹2,000 Tatkaal surcharge is non-refundable.",
        "whyTe": "మూడు గుర్తింపు పత్రాల్లో ఏ ఒక్కటి లోపించినా నార్మల్‌గా మారుస్తారు, అదనపు ₹2,000 ఫీజు తిరిగి ఇవ్వరు.",
        "fixEn": "Verify Aadhaar, PAN, and Voter ID/DL all have identical DOB and name before paying for Tatkaal.",
        "fixTe": "తత్కాల్ ఫీజు కట్టే ముందే ఆధార్, పాన్ మరియు ఓటర్ ఐడి/DL లో పేరు & పుట్టిన తేదీ ఒకేలా ఉన్నాయో చూసుకోండి.",
        "severity": "high",
        "when": {
          "speed": [
            "tatkaal"
          ]
        }
      }
    ],
    "isActive": true
  },
  {
    "id": "offline-6",
    "slug": "pan-card",
    "category": "identity",
    "titleEn": "PAN Card (New / Correction / Reprint)",
    "titleTe": "పాన్ కార్డ్ (కొత్తది / సవరణ / రీప్రింట్)",
    "summaryEn": "Apply for a free Instant e-PAN via Income Tax e-Filing or a physical PAN card, name/DOB correction, or reprint via Protean (NSDL) / UTIITSL.",
    "summaryTe": "ఆదాయపు పన్ను పోర్టల్ ద్వారా ఉచిత ఇన్‌స్టంట్ e-PAN లేదా Protean (NSDL) / UTIITSL ద్వారా కొత్త ఫిజికల్ పాన్ కార్డ్, సవరణ లేదా రీప్రింట్ మార్గదర్శి.",
    "officialPortalUrl": "https://www.incometax.gov.in/iec/foportal/",
    "estimatedTimeEn": "Instant e-PAN: 10 minutes • Physical PAN: 7–15 working days",
    "estimatedTimeTe": "ఇన్‌స్టంట్ e-PAN: 10 నిమిషాలు • ఫిజికల్ కార్డ్: 7–15 పని రోజులు",
    "searchAliases": [
      "pan",
      "pan card",
      "pancard",
      "epan",
      "e-pan",
      "instant pan",
      "nsdl",
      "protean",
      "utiitsl",
      "income tax",
      "pan correction",
      "pan reprint",
      "pan aadhaar link",
      "పాన్ కార్డ్",
      "పాన్",
      "ఇ-పాన్"
    ],
    "lastVerifiedAt": "2026-12-01T00:00:00.000Z",
    "decisionTreeJson": [
      {
        "id": "requestType",
        "questionEn": "What PAN service do you need?",
        "questionTe": "మీకు ఏ పాన్ సేవ కావాలి?",
        "options": [
          {
            "value": "instantEpan",
            "labelEn": "Free Instant e-PAN (First-Time)",
            "labelTe": "ఉచిత ఇన్‌స్టంట్ e-PAN (మొదటిసారి)",
            "hintEn": "₹0 fee via Aadhaar OTP (digital PDF only)",
            "hintTe": "ఆధార్ OTP తో ₹0 ఫీజు (డిజిటల్ PDF మాత్రమే)"
          },
          {
            "value": "newPhysical",
            "labelEn": "New Physical PAN Card",
            "labelTe": "కొత్త ఫిజికల్ పాన్ కార్డ్",
            "hintEn": "Printed card delivered to Indian address (₹107)",
            "hintTe": "భారతీయ చిరునామాకు ప్రింటెడ్ కార్డ్ (₹107)"
          },
          {
            "value": "correctionReprint",
            "labelEn": "Correction / Update / Reprint",
            "labelTe": "సవరణ / అప్‌డేట్ / రీప్రింట్",
            "hintEn": "Fix name/DOB/signature or order lost card reprint",
            "hintTe": "పేరు/పుట్టిన తేదీ మార్పు లేదా పోయిన కార్డ్ రీప్రింట్"
          }
        ]
      },
      {
        "id": "aadhaarMobile",
        "questionEn": "Is your mobile number linked with Aadhaar?",
        "questionTe": "మీ మొబైల్ నంబర్ ఆధార్‌కు లింక్ అయి ఉందా?",
        "options": [
          {
            "value": "yes",
            "labelEn": "Yes — Can Receive Aadhaar OTP",
            "labelTe": "అవును — ఆధార్ OTP వస్తుంది",
            "hintEn": "100% paperless e-KYC & e-Sign online",
            "hintTe": "పూర్తిగా పేపర్‌లెస్ ఆన్‌లైన్ e-KYC"
          },
          {
            "value": "no",
            "labelEn": "No — Not Linked to Aadhaar",
            "labelTe": "లేదు — లింక్ కాలేదు",
            "hintEn": "Upload scanned proofs or visit Protean/UTIITSL centre",
            "hintTe": "డాక్యుమెంట్ స్కాన్ అప్‌లోడ్ లేదా పాన్ కేంద్రం సందర్శన"
          }
        ]
      }
    ],
    "feesJson": [
      {
        "id": "pan-instant-free",
        "labelEn": "Instant e-PAN via Income Tax Portal",
        "labelTe": "ఆదాయపు పన్ను పోర్టల్ ఇన్‌స్టంట్ e-PAN",
        "amountInr": 0,
        "breakdownEn": "₹0 — Free Aadhaar-based e-PAN PDF generated in ~10 minutes",
        "breakdownTe": "₹0 — ఆధార్ OTP ద్వారా ~10 నిమిషాల్లో ఉచిత e-PAN PDF",
        "noteEn": "You can later order a printed physical card for ₹50 via Protean/UTIITSL.",
        "noteTe": "తర్వాత కావాలంటే Protean/UTIITSL లో ₹50 చెల్లించి ఫిజికల్ కార్డ్ పొందవచ్చు.",
        "when": {
          "requestType": [
            "instantEpan"
          ]
        }
      },
      {
        "id": "pan-new-physical",
        "labelEn": "New Physical PAN Card (Indian Address)",
        "labelTe": "కొత్త ఫిజికల్ పాన్ కార్డ్ (భారతీయ చిరునామా)",
        "amountInr": 107,
        "breakdownEn": "₹91 base fee + 18% GST = ₹107 (e-PAN only via Protean/UTIITSL costs ₹72)",
        "breakdownTe": "₹91 ప్రాథమిక ఫీజు + 18% GST = ₹107 (కేవలం e-PAN అయితే ₹72)",
        "noteEn": "Foreign dispatch address costs ₹1,017. Never hold two PAN cards (illegal under Sec 272B).",
        "noteTe": "విదేశీ చిరునామాకు ₹1,017. ఒక వ్యక్తికి రెండు పాన్ కార్డులు ఉండటం చట్టరీత్యా నేరం.",
        "when": {
          "requestType": [
            "newPhysical"
          ]
        }
      },
      {
        "id": "pan-correction-reprint",
        "labelEn": "PAN Correction / Reprint (Indian Address)",
        "labelTe": "పాన్ సవరణ / రీప్రింట్ (భారతీయ చిరునామా)",
        "amountInr": 50,
        "breakdownEn": "₹50 reprint/correction dispatch fee (full demographic change via Protean up to ₹107)",
        "breakdownTe": "₹50 రీప్రింట్ ఫీజు (పూర్తి వివరాలు & కొత్త కార్డ్ మార్పుకు గరిష్టంగా ₹107)",
        "noteEn": "If your existing PAN is inoperative due to non-linking with Aadhaar, a ₹1,000 late linking fee applies on incometax.gov.in.",
        "noteTe": "పాన్-ఆధార్ లింక్ కాకపోతే incometax.gov.in లో ₹1,000 అపరాధ రుసుము చెల్లించి లింక్ చేయాలి.",
        "when": {
          "requestType": [
            "correctionReprint"
          ]
        }
      }
    ],
    "documentsJson": [
      {
        "id": "pan-aadhaar",
        "nameEn": "Aadhaar Card (Full DD/MM/YYYY DOB & Exact Name)",
        "nameTe": "ఆధార్ కార్డ్ (పూర్తి పుట్టిన తేదీ & ఖచ్చితమైన పేరు)",
        "required": true,
        "originalsNeeded": false,
        "attestationEn": "Aadhaar number + OTP (or clear PDF scan if applying without e-KYC)",
        "attestationTe": "ఆధార్ నంబర్ + OTP (లేదా e-KYC లేకపోతే స్పష్టమైన PDF స్కాన్)",
        "alternativesEn": [
          "Passport / Voter ID / Driving Licence (only for non-eKYC Protean/UTIITSL upload)"
        ],
        "alternativesTe": [
          "పాస్‌పోర్ట్ / ఓటర్ ఐడి / డ్రైవింగ్ లైసెన్స్ (ఆన్‌లైన్ డాక్యుమెంట్ అప్‌లోడ్ కోసం)"
        ],
        "tipEn": "Your PAN name and DOB must match Aadhaar exactly so automatic PAN-Aadhaar linking succeeds.",
        "tipTe": "పాన్-ఆధార్ లింక్ ఆటోమేటిక్‌గా జరగాలంటే ఆధార్‌లో ఉన్న పేరు & పుట్టిన తేదీనే వాడండి."
      },
      {
        "id": "pan-photo-sign",
        "nameEn": "Passport Photo & Signature on White Paper (for Physical Card)",
        "nameTe": "పాస్‌పోర్ట్ సైజ్ ఫోటో & తెల్ల కాగితంపై సంతకం (ఫిజికల్ కార్డ్ కోసం)",
        "required": true,
        "originalsNeeded": false,
        "attestationEn": "JPEG photo (<50 KB) + black-ink signature scan (<50 KB) if you want custom photo/signature printed",
        "attestationTe": "JPEG ఫోటో (<50 KB) + నల్ల ఇంకు సంతకం స్కాన్ (<50 KB)",
        "alternativesEn": [
          "Aadhaar photo auto-fetched in e-KYC mode (card arrives without printed signature line)"
        ],
        "alternativesTe": [
          "e-KYC లో ఆధార్ ఫోటో నేరుగా వస్తుంది (సంతకం బాక్స్ ఖాళీగా వస్తుంది)"
        ],
        "tipEn": "Choose \"Submit scanned images through e-Sign\" if you want your actual signature printed on the PAN card for bank KYC.",
        "tipTe": "బ్యాంక్ KYC కోసం కార్డ్‌పై మీ సంతకం ప్రింట్ కావాలంటే e-Sign స్కాన్ అప్‌లోడ్ మోడ్ ఎంచుకోండి.",
        "when": {
          "requestType": [
            "newPhysical",
            "correctionReprint"
          ]
        }
      },
      {
        "id": "pan-existing-copy",
        "nameEn": "Existing PAN Number / Copy & Supporting Proof for Change",
        "nameTe": "పాత పాన్ నంబర్ / కాపీ & మార్పుకు ఆధార పత్రం",
        "required": true,
        "originalsNeeded": false,
        "attestationEn": "10-character PAN + Gazette / Marriage Certificate (for name change) or 10th Memo (for DOB fix)",
        "attestationTe": "10 అక్షరాల పాన్ నంబర్ + పేరు మార్పుకు గెజిట్/మ్యారేజ్ సర్టిఫికేట్ లేదా పుట్టిన తేదీకి SSC మెమో",
        "alternativesEn": [
          "PAN Allotment Letter PDF"
        ],
        "alternativesTe": [
          "పాన్ అలాట్‌మెంట్ లెటర్ PDF"
        ],
        "tipEn": "For simple lost-card reprint with zero changes, only your PAN number + Aadhaar OTP is needed.",
        "tipTe": "ఎటువంటి మార్పులు లేకుండా పోయిన కార్డ్ రీప్రింట్ కోసం పాన్ నంబర్ + ఆధార్ OTP సరిపోతాయి.",
        "when": {
          "requestType": [
            "correctionReprint"
          ]
        }
      },
      {
        "id": "pan-mobile-active",
        "nameEn": "Active Mobile Number & Personal Email ID",
        "nameTe": "యాక్టివ్ మొబైల్ నంబర్ & ఇమెయిల్ ఐడి",
        "required": true,
        "originalsNeeded": false,
        "attestationEn": "Used for OTP verification and receiving your password-protected e-PAN PDF",
        "attestationTe": "OTP మరియు పాస్‌వర్డ్ రక్షిత e-PAN PDF అందుకోవడానికి అవసరం",
        "alternativesEn": [
          "None — required for online tracking"
        ],
        "alternativesTe": [
          "ప్రత్యామ్నాయం లేదు"
        ],
        "tipEn": "The e-PAN PDF password is your full date of birth in DDMMYYYY format.",
        "tipTe": "e-PAN PDF పాస్‌వర్డ్ మీ పూర్తి పుట్టిన తేదీ (DDMMYYYY ఫార్మాట్‌లో) ఉంటుంది."
      }
    ],
    "stepsJson": [
      {
        "order": 1,
        "titleEn": "Choose Official Portal (Income Tax / Protean / UTIITSL)",
        "titleTe": "అధికారిక పోర్టల్ ఎంచుకోండి (Income Tax / Protean / UTIITSL)",
        "detailEn": "For free Instant e-PAN open incometax.gov.in → Instant e-PAN. For physical card/correction use onlineservices.nsdl.com (Protean) or pan.utiitsl.com.",
        "detailTe": "ఉచిత ఇన్‌స్టంట్ e-PAN కోసం incometax.gov.in ఓపెన్ చేయండి. ఫిజికల్ కార్డ్/సవరణకు Protean (NSDL) లేదా UTIITSL వాడండి."
      },
      {
        "order": 2,
        "titleEn": "Verify Identity via Aadhaar OTP or Upload Proofs",
        "titleTe": "ఆధార్ OTP తో ధృవీకరించండి లేదా పత్రాలు అప్‌లోడ్ చేయండి",
        "detailEn": "Enter your Aadhaar number, validate OTP, and confirm father’s name (printed on physical PAN) and exact Indian postal address.",
        "detailTe": "ఆధార్ నంబర్ మరియు OTP నమోదు చేసి, తండ్రి పేరు మరియు పోస్టల్ చిరునామాను సరిచూసుకోండి."
      },
      {
        "order": 3,
        "titleEn": "Pay Statutory Fee & Save 15-Digit Acknowledgement Number",
        "titleTe": "అధికారిక ఫీజు చెల్లించి 15-అంకెల రసీదు నంబర్ భద్రపరుచుకోండి",
        "detailEn": "Skip payment if using free Instant e-PAN; otherwise pay ₹50–₹107 online via UPI/Card and download the acknowledgement PDF.",
        "detailTe": "ఇన్‌స్టంట్ e-PAN కు ఫీజు లేదు; ఫిజికల్ కార్డ్ కోసం UPI/కార్డ్ ద్వారా ₹50–₹107 చెల్లించి రసీదు డౌన్‌లోడ్ చేయండి."
      },
      {
        "order": 4,
        "titleEn": "Download e-PAN PDF & Track India Post Delivery",
        "titleTe": "e-PAN PDF డౌన్‌లోడ్ చేసి స్పీడ్ పోస్ట్ ట్రాక్ చేయండి",
        "detailEn": "Receive e-PAN by email within hours/2 days; physical laminated card arrives by India Post in 7–15 working days.",
        "detailTe": "e-PAN ఇమెయిల్‌కు త్వరగా వస్తుంది; ఫిజికల్ కార్డ్ 7–15 పని రోజుల్లో పోస్ట్ ద్వారా చేరుతుంది."
      }
    ],
    "rejectionTrapsJson": [
      {
        "id": "pan-trap-duplicate",
        "titleEn": "Applying for a \"New\" PAN When You Lost Your Old One",
        "titleTe": "పాత పాన్ పోయిందని మళ్లీ \"కొత్త\" పాన్ దరఖాస్తు చేయడం",
        "whyEn": "Holding two PAN numbers is illegal and attracts up to a ₹10,000 penalty under Section 272B of the Income Tax Act.",
        "whyTe": "రెండు పాన్ నంబర్లు కలిగి ఉండటం చట్టవిరుద్ధం; సెక్షన్ 272B కింద ₹10,000 వరకు జరిమానా విధించవచ్చు.",
        "fixEn": "Always choose \"Reprint of PAN Card\" or retrieve your old PAN via Income Tax helpline / DigiLocker.",
        "fixTe": "పాన్ పోతే ఎల్లప్పుడూ \"Reprint\" మాత్రమే ఎంచుకోండి లేదా DigiLocker లో పాత నంబర్ చూడండి.",
        "severity": "high"
      },
      {
        "id": "pan-trap-no-sign",
        "titleEn": "Blank Signature Box on Aadhaar e-KYC Instant PAN",
        "titleTe": "ఆధార్ e-KYC ఇన్‌స్టంట్ పాన్‌పై సంతకం లేకపోవడం",
        "whyEn": "Some banks and visa embassies ask for a PAN card carrying a printed signature rather than a blank signature strip.",
        "whyTe": "కొన్ని బ్యాంకులు మరియు ఎంబసీలు సంతకం ప్రింట్ అయిన పాన్ కార్డునే అడుగుతాయి.",
        "fixEn": "Either sign in permanent marker on the white strip after delivery, or choose the e-Sign scan upload mode when ordering a physical card.",
        "fixTe": "ఫిజికల్ కార్డ్ ఆర్డర్ చేసేటప్పుడు e-Sign స్కాన్ అప్‌లోడ్ మోడ్ ఎంచుకుని మీ సంతకం అప్‌లోడ్ చేయండి.",
        "severity": "medium"
      }
    ],
    "isActive": true
  },
  {
    "id": "offline-7",
    "slug": "aadhaar-card-update",
    "category": "identity",
    "titleEn": "Aadhaar Card Update (Address / Mobile / Biometric)",
    "titleTe": "ఆధార్ కార్డ్ అప్‌డేట్ (చిరునామా / మొబైల్ / బయోమెట్రిక్)",
    "summaryEn": "Update your Aadhaar address online via myAadhaar or book an Aadhaar Seva Kendra slot for mobile number linking, demographic fix, or biometric update.",
    "summaryTe": "myAadhaar లో ఆన్‌లైన్‌లో చిరునామా మార్పు లేదా ఆధార్ సేవా కేంద్రంలో మొబైల్ నంబర్, పేరు/DOB మరియు బయోమెట్రిక్ అప్‌డేట్ మార్గదర్శి.",
    "officialPortalUrl": "https://myaadhaar.uidai.gov.in",
    "estimatedTimeEn": "Online Address / Mobile / Biometric: 5–30 days (usually 7–10 days)",
    "estimatedTimeTe": "ఆన్‌లైన్ చిరునామా / మొబైల్ / బయోమెట్రిక్: 5–30 రోజులు (సాధారణంగా 7–10 రోజులు)",
    "searchAliases": [
      "aadhaar",
      "aadhar",
      "adhar",
      "uidai",
      "myaadhaar",
      "aadhaar update",
      "aadhaar address",
      "aadhaar mobile",
      "aadhaar biometric",
      "aadhaar seva kendra",
      "blue aadhaar",
      "ఆధార్",
      "ఆధార్ కార్డ్",
      "ఆధార్ అప్‌డేట్",
      "చిరునామా మార్పు"
    ],
    "lastVerifiedAt": "2026-12-01T00:00:00.000Z",
    "decisionTreeJson": [
      {
        "id": "updateType",
        "questionEn": "What do you want to update in your Aadhaar?",
        "questionTe": "మీ ఆధార్‌లో ఏ వివరాలు అప్‌డేట్ చేయాలి?",
        "options": [
          {
            "value": "addressOnline",
            "labelEn": "Address Update (Online via myAadhaar)",
            "labelTe": "చిరునామా మార్పు (ఆన్‌లైన్ myAadhaar)",
            "hintEn": "Do from home if mobile is already linked",
            "hintTe": "మొబైల్ లింక్ అయి ఉంటే ఇంటి నుండే చేయవచ్చు"
          },
          {
            "value": "mobileDemographic",
            "labelEn": "Mobile Number / Name / DOB / Email",
            "labelTe": "మొబైల్ నంబర్ / పేరు / పుట్టిన తేదీ / ఇమెయిల్",
            "hintEn": "Requires in-person visit to Aadhaar Seva Kendra",
            "hintTe": "ఆధార్ సేవా కేంద్రానికి స్వయంగా వెళ్లాలి"
          },
          {
            "value": "biometric",
            "labelEn": "Photo / Fingerprints / Iris (Biometric)",
            "labelTe": "ఫోటో / వేలిముద్రలు / కంటి స్కాన్ (బయోమెట్రిక్)",
            "hintEn": "Recommended every 10 years & mandatory for children at 5/15",
            "hintTe": "ప్రతి 10 ఏళ్లకు & 5/15 ఏళ్ల పిల్లలకు తప్పనిసరి"
          }
        ]
      },
      {
        "id": "childMilestone",
        "questionEn": "Is this a mandatory child biometric update (age 5–7 or 15–17)?",
        "questionTe": "ఇది 5–7 లేదా 15–17 ఏళ్ల పిల్లల తప్పనిసరి బయోమెట్రిక్ అప్‌డేటా?",
        "options": [
          {
            "value": "no",
            "labelEn": "No — Adult / Standard Update",
            "labelTe": "కాదు — పెద్దలు / సాధారణ అప్‌డేట్",
            "hintEn": "Standard UIDAI statutory tariff applies",
            "hintTe": "సాధారణ UIDAI అధికారిక ఫీజు వర్తిస్తుంది"
          },
          {
            "value": "yes",
            "labelEn": "Yes — Mandatory Child Biometric (5–7 / 15–17 yrs)",
            "labelTe": "అవును — పిల్లల బయోమెట్రిక్ (5–7 / 15–17 ఏళ్లు)",
            "hintEn": "100% Free (₹0) at any Aadhaar Seva Kendra",
            "hintTe": "ఆధార్ సేవా కేంద్రంలో ₹0 పూర్తిగా ఉచితం"
          }
        ]
      }
    ],
    "feesJson": [
      {
        "id": "uidai-online-address",
        "labelEn": "Online Address / Document Update (myAadhaar)",
        "labelTe": "ఆన్‌లైన్ చిరునామా / డాక్యుమెంట్ అప్‌డేట్",
        "amountInr": 50,
        "breakdownEn": "₹50 official UIDAI online portal fee (₹0 during active UIDAI free document-update windows)",
        "breakdownTe": "₹50 UIDAI ఆన్‌లైన్ ఫీజు (ప్రత్యేక ఉచిత గడువులో డాక్యుమెంట్ అప్‌డేట్ ₹0)",
        "when": {
          "updateType": [
            "addressOnline"
          ],
          "childMilestone": [
            "no"
          ]
        }
      },
      {
        "id": "uidai-demographic",
        "labelEn": "Demographic / Mobile Update (Aadhaar Seva Kendra)",
        "labelTe": "మొబైల్ / డెమోగ్రాఫిక్ అప్‌డేట్ (ఆధార్ సేవా కేంద్రం)",
        "amountInr": 75,
        "breakdownEn": "₹75 revised UIDAI fee (inclusive of GST) at Aadhaar Seva Kendra / Bank / Post Office centre",
        "breakdownTe": "₹75 సవరించిన UIDAI ఫీజు (GST కలిపి) ఆధార్ సేవా కేంద్రం / పోస్ట్ ఆఫీస్ వద్ద",
        "noteEn": "You can update multiple demographic fields (e.g., mobile + email + address) in one visit for the same ₹75 fee.",
        "noteTe": "ఒకే విజిట్‌లో మొబైల్ + ఇమెయిల్ + చిరునామా కలిపి అదే ₹75 ఫీజుతో అప్‌డేట్ చేయవచ్చు.",
        "when": {
          "updateType": [
            "mobileDemographic"
          ],
          "childMilestone": [
            "no"
          ]
        }
      },
      {
        "id": "uidai-biometric",
        "labelEn": "Biometric + Demographic Update (Aadhaar Seva Kendra)",
        "labelTe": "బయోమెట్రిక్ + డెమోగ్రాఫిక్ అప్‌డేట్",
        "amountInr": 125,
        "breakdownEn": "₹125 revised UIDAI fee (covers fingerprints, iris, photo + any demographic updates together)",
        "breakdownTe": "₹125 సవరించిన UIDAI ఫీజు (వేలిముద్రలు, ఐరిస్, ఫోటో + ఇతర మార్పులు కలిపి)",
        "when": {
          "updateType": [
            "biometric"
          ],
          "childMilestone": [
            "no"
          ]
        }
      },
      {
        "id": "uidai-child-mbu-free",
        "labelEn": "Mandatory Child Biometric Update (Age 5–7 & 15–17)",
        "labelTe": "పిల్లల తప్పనిసరి బయోమెట్రిక్ అప్‌డేట్ (5–7 & 15–17 ఏళ్లు)",
        "amountInr": 0,
        "breakdownEn": "₹0 — Completely free under UIDAI Mandatory Biometric Update (MBU) rules",
        "breakdownTe": "₹0 — UIDAI నిబంధనల ప్రకారం పిల్లల తప్పనిసరి బయోమెట్రిక్ అప్‌డేట్ పూర్తిగా ఉచితం",
        "when": {
          "childMilestone": [
            "yes"
          ]
        }
      }
    ],
    "documentsJson": [
      {
        "id": "aad-existing",
        "nameEn": "Original Aadhaar Card / 12-Digit Aadhaar Number",
        "nameTe": "అసలు ఆధార్ కార్డ్ / 12-అంకెల ఆధార్ నంబర్",
        "required": true,
        "originalsNeeded": true,
        "attestationEn": "Carry original Aadhaar or e-Aadhaar printout (mobile link requires NO extra documents)",
        "attestationTe": "ఒరిజినల్ ఆధార్ లేదా e-Aadhaar ప్రింట్ (కేవలం మొబైల్ నంబర్ లింక్ చేయడానికి అదనపు పత్రాలు అవసరం లేదు)",
        "alternativesEn": [
          "mAadhaar app digital Aadhaar"
        ],
        "alternativesTe": [
          "mAadhaar యాప్ డిజిటల్ ఆధార్"
        ],
        "tipEn": "Mobile number update CANNOT be done online—you must visit an Aadhaar Seva Kendra, Post Office, or Bank Aadhaar desk in person.",
        "tipTe": "మొబైల్ నంబర్ మార్పు ఆన్‌లైన్‌లో కాదు—ఆధార్ సేవా కేంద్రం, పోస్ట్ ఆఫీస్ లేదా బ్యాంక్‌లో స్వయంగా చేయించుకోవాలి."
      },
      {
        "id": "aad-poa",
        "nameEn": "Valid Proof of Address (PoA) in Applicant’s Name",
        "nameTe": "దరఖాస్తుదారు పేరుపై ఉన్న చెల్లుబాటు చిరునామా రుజువు (PoA)",
        "required": true,
        "originalsNeeded": true,
        "attestationEn": "Color scan of original document (PDF/JPEG <2 MB) showing exact name & full Telangana pincode",
        "attestationTe": "పేరు & పూర్తి పిన్‌కోడ్ ఉన్న ఒరిజినల్ కలర్ స్కాన్ (PDF/JPEG <2 MB)",
        "alternativesEn": [
          "Electricity / Water / Gas Bill (not older than 3 months)",
          "Indian Passport / Voter ID / Ration Card",
          "Bank / Post Office Passbook with photo & stamped address",
          "Head of Family (HoF) based online address sharing via myAadhaar"
        ],
        "alternativesTe": [
          "కరెంట్ / నీటి / గ్యాస్ బిల్లు (3 నెలల లోపు)",
          "భారతీయ పాస్‌పోర్ట్ / ఓటర్ ఐడి / రేషన్ కార్డ్",
          "ఫోటో & స్టాంప్ ఉన్న బ్యాంక్ పాస్‌బుక్",
          "కుటుంబ పెద్ద (HoF) ఆమోదంతో ఆన్‌లైన్ చిరునామా అప్‌డేట్"
        ],
        "tipEn": "If you have no utility bill in your name, use myAadhaar \"Head of Family (HoF)\" address update with your parent’s/spouse’s Aadhaar OTP.",
        "tipTe": "మీ పేరుపై బిల్లు లేకపోతే తల్లిదండ్రులు/జీవిత భాగస్వామి ఆధార్ OTP తో \"Head of Family (HoF)\" ఆప్షన్ వాడండి.",
        "when": {
          "updateType": [
            "addressOnline",
            "mobileDemographic"
          ]
        }
      },
      {
        "id": "aad-poi-dob",
        "nameEn": "Proof of Identity / DOB (Only for Name or DOB Correction)",
        "nameTe": "గుర్తింపు / పుట్టిన తేదీ రుజువు (పేరు లేదా DOB సవరణకు మాత్రమే)",
        "required": false,
        "originalsNeeded": true,
        "attestationEn": "Original Gazette / 10th SSC Marks Memo / Passport / Municipal Birth Certificate",
        "attestationTe": "ఒరిజినల్ గెజిట్ / 10వ తరగతి SSC మెమో / పాస్‌పోర్ట్ / మున్సిపల్ బర్త్ సర్టిఫికేట్",
        "alternativesEn": [
          "PAN Card (for Name correction only — NOT accepted for DOB update)"
        ],
        "alternativesTe": [
          "పాన్ కార్డ్ (పేరు సవరణకు మాత్రమే — పుట్టిన తేదీ మార్పుకు చెల్లదు)"
        ],
        "tipEn": "UIDAI allows Name updates at most twice and Date of Birth update only ONCE in a lifetime—verify spelling carefully!",
        "tipTe": "జీవితకాలంలో పేరు మార్పు 2 సార్లు, పుట్టిన తేదీ మార్పు కేవలం 1 సారి మాత్రమే అనుమతిస్తారు—జాగ్రత్తగా సరిచూసుకోండి!",
        "when": {
          "updateType": [
            "mobileDemographic"
          ]
        }
      }
    ],
    "stepsJson": [
      {
        "order": 1,
        "titleEn": "Log In to myAadhaar or Book Aadhaar Seva Kendra Appointment",
        "titleTe": "myAadhaar లో లాగిన్ అవ్వండి లేదా ఆధార్ సేవా కేంద్రం స్లాట్ బుక్ చేయండి",
        "detailEn": "Open myaadhaar.uidai.gov.in for online Address Update, or book an appointment at appointments.uidai.gov.in (e.g., Madhapur / Begumpet / Post Office ASK).",
        "detailTe": "ఆన్‌లైన్ చిరునామా కోసం myaadhaar.uidai.gov.in ఓపెన్ చేయండి; మొబైల్/బయోమెట్రిక్ కోసం appointments.uidai.gov.in లో స్లాట్ బుక్ చేయండి."
      },
      {
        "order": 2,
        "titleEn": "Upload Color Scan or Complete In-Person Biometrics",
        "titleTe": "కలర్ స్కాన్ అప్‌లోడ్ చేయండి లేదా బయోమెట్రిక్ పూర్తి చేయండి",
        "detailEn": "Check both English and Telugu transliteration on the preview screen before submitting your update request.",
        "detailTe": "సబ్మిట్ చేసే ముందు ప్రివ్యూ స్క్రీన్‌పై ఇంగ్లీష్ మరియు తెలుగు స్పెల్లింగ్‌లు సరిగ్గా ఉన్నాయో చూసుకోండి."
      },
      {
        "order": 3,
        "titleEn": "Pay Official UIDAI Fee & Save Your 14-Digit URN / SRN Slip",
        "titleTe": "అధికారిక ఫీజు చెల్లించి 14-అంకెల URN / SRN రసీదు దాచుకోండి",
        "detailEn": "Track approval on myAadhaar using your URN/SRN. Download updated e-Aadhaar immediately once approved.",
        "detailTe": "URN/SRN తో myAadhaar లో స్టేటస్ చూసి, ఆమోదం వచ్చిన వెంటనే కొత్త e-Aadhaar డౌన్‌లోడ్ చేసుకోండి."
      }
    ],
    "rejectionTrapsJson": [
      {
        "id": "aad-trap-bw-scan",
        "titleEn": "Uploading Black-and-White Photocopy Instead of Original Color Scan",
        "titleTe": "ఒరిజినల్ కలర్ స్కాన్ బదులు బ్లాక్ & వైట్ జిరాక్స్ అప్‌లోడ్ చేయడం",
        "whyEn": "UIDAI backend verifiers auto-reject blurry phone photos and black-and-white photocopies of address proofs.",
        "whyTe": "మసకగా ఉన్న ఫోటోలు లేదా బ్లాక్ & వైట్ జిరాక్స్ కాపీలను UIDAI అధికారులు వెంటనే తిరస్కరిస్తారు.",
        "fixEn": "Scan the original document cleanly in full color with all 4 corners visible and readable text.",
        "fixTe": "ఒరిజినల్ డాక్యుమెంట్‌ను 4 మూలలు స్పష్టంగా కనిపించేలా కలర్ స్కాన్ చేసి అప్‌లోడ్ చేయండి.",
        "severity": "high"
      },
      {
        "id": "aad-trap-dob-limit",
        "titleEn": "Exhausting the One-Time Date of Birth Update Limit",
        "titleTe": "ఒక్కసారి మాత్రమే ఉండే పుట్టిన తేదీ మార్పు అవకాశాన్ని తప్పుగా వాడటం",
        "whyEn": "A second DOB correction requires an exceptional Regional Office escalation with a Municipal Birth Certificate.",
        "whyTe": "రెండోసారి పుట్టిన తేదీ మార్చాలంటే రీజినల్ ఆఫీస్ చుట్టూ తిరగాల్సి వస్తుంది.",
        "fixEn": "Match your DOB strictly to your Municipal Birth Certificate or 10th SSC Marks Memo the first time.",
        "fixTe": "మొదటిసారే 10వ తరగతి మెమో లేదా మున్సిపల్ బర్త్ సర్టిఫికేట్ ప్రకారం ఖచ్చితమైన తేదీ ఇవ్వండి.",
        "severity": "high"
      }
    ],
    "isActive": true
  },
  {
    "id": "offline-8",
    "slug": "voter-id-card",
    "category": "identity",
    "titleEn": "Voter ID Card (New Form 6 / Correction Form 8)",
    "titleTe": "ఓటర్ ఐడి కార్డ్ (కొత్త ఫారమ్ 6 / సవరణ ఫారమ్ 8)",
    "summaryEn": "Register as a new voter (Form 6), shift your constituency, or fix name/photo/address errors (Form 8) free on the Election Commission portal.",
    "summaryTe": "కొత్త ఓటర్ నమోదు (ఫారమ్ 6), నియోజకవర్గం మార్పు లేదా పేరు/ఫోటో/చిరునామా సవరణ (ఫారమ్ 8) కోసం ఎన్నికల సంఘం అధికారిక ఉచిత గైడ్.",
    "officialPortalUrl": "https://voters.eci.gov.in",
    "estimatedTimeEn": "15–30 days (BLO verification + e-EPIC instant download)",
    "estimatedTimeTe": "15–30 రోజులు (BLO పరిశీలన + ఆమోదం తర్వాత e-EPIC డౌన్‌లోడ్)",
    "searchAliases": [
      "voter",
      "voter id",
      "voterid",
      "epic",
      "e-epic",
      "eci",
      "nvsp",
      "form 6",
      "form 8",
      "election card",
      "voter registration",
      "voter transfer",
      "ఓటర్ ఐడి",
      "ఓటర్ కార్డ్",
      "ఎన్నికల కార్డ్"
    ],
    "lastVerifiedAt": "2026-12-01T00:00:00.000Z",
    "decisionTreeJson": [
      {
        "id": "formType",
        "questionEn": "Which Voter ID service do you need?",
        "questionTe": "మీకు ఏ ఓటర్ ఐడి సేవ కావాలి?",
        "options": [
          {
            "value": "newForm6",
            "labelEn": "New Voter Registration (Form 6)",
            "labelTe": "కొత్త ఓటర్ నమోదు (ఫారమ్ 6)",
            "hintEn": "Age 18+ registering for the first time",
            "hintTe": "18+ ఏళ్లు నిండి మొదటిసారి నమోదు"
          },
          {
            "value": "correctionForm8",
            "labelEn": "Correction / Photo Fix / Mobile Link (Form 8)",
            "labelTe": "సవరణ / ఫోటో మార్పు / మొబైల్ లింక్ (ఫారమ్ 8)",
            "hintEn": "Fix spelling, DOB, photo, or link mobile for e-EPIC",
            "hintTe": "పేరు, ఫోటో సవరణ లేదా e-EPIC కోసం మొబైల్ లింక్"
          },
          {
            "value": "shiftForm8",
            "labelEn": "Shift Residence / Constituency Transfer (Form 8)",
            "labelTe": "చిరునామా / నియోజకవర్గం మార్పు (ఫారమ్ 8)",
            "hintEn": "Moved to a new home or constituency",
            "hintTe": "కొత్త ఇల్లు లేదా వేరే నియోజకవర్గానికి మారినప్పుడు"
          }
        ]
      }
    ],
    "feesJson": [
      {
        "id": "eci-free",
        "labelEn": "Election Commission of India Official Fee",
        "labelTe": "భారత ఎన్నికల సంఘం అధికారిక ఫీజు",
        "amountInr": 0,
        "breakdownEn": "₹0 — 100% Free online registration, correction, e-EPIC PDF, and physical PVC card dispatch",
        "breakdownTe": "₹0 — కొత్త నమోదు, సవరణ, e-EPIC డౌన్‌లోడ్ మరియు PVC కార్డ్ పూర్తిగా ఉచితం"
      }
    ],
    "documentsJson": [
      {
        "id": "vot-photo",
        "nameEn": "Recent Color Passport-Size Photograph (White Background)",
        "nameTe": "తాజా రంగు పాస్‌పోర్ట్ సైజ్ ఫోటో (తెలుపు బ్యాక్‌గ్రౌండ్)",
        "required": true,
        "originalsNeeded": false,
        "attestationEn": "Clear front-facing JPEG (<2 MB)",
        "attestationTe": "స్పష్టమైన ఫ్రంట్ ఫేస్ JPEG ఫోటో (<2 MB)",
        "alternativesEn": [
          "Captured directly inside the Voter Helpline mobile app"
        ],
        "alternativesTe": [
          "Voter Helpline యాప్‌లో నేరుగా తీసిన ఫోటో"
        ],
        "tipEn": "Avoid selfies or dark backgrounds—BLO officers reject unclear photos.",
        "tipTe": "సెల్ఫీలు లేదా చీకటి బ్యాక్‌గ్రౌండ్ ఫోటోలు పెట్టవద్దు—BLO తిరస్కరించవచ్చు.",
        "when": {
          "formType": [
            "newForm6",
            "correctionForm8"
          ]
        }
      },
      {
        "id": "vot-age",
        "nameEn": "Proof of Age / Date of Birth",
        "nameTe": "వయస్సు / పుట్టిన తేదీ రుజువు",
        "required": true,
        "originalsNeeded": false,
        "attestationEn": "Self-attested scan (PDF/JPEG <2 MB)",
        "attestationTe": "సెల్ఫ్-అటెస్టెడ్ స్కాన్ (PDF/JPEG <2 MB)",
        "alternativesEn": [
          "Aadhaar Card",
          "10th SSC Marks Memo",
          "Birth Certificate",
          "PAN Card / Indian Passport"
        ],
        "alternativesTe": [
          "ఆధార్ కార్డ్",
          "10వ తరగతి SSC మెమో",
          "బర్త్ సర్టిఫికేట్",
          "పాన్ కార్డ్ / పాస్‌పోర్ట్"
        ],
        "tipEn": "Applicants aged 17+ can pre-apply in advance; ECI enrolls you on the next qualifying date (Jan 1 / Apr 1 / Jul 1 / Oct 1) after turning 18.",
        "tipTe": "17+ ఏళ్ల వారూ ముందుగా దరఖాస్తు చేయవచ్చు; 18 ఏళ్లు నిండిన తదుపరి అర్హత తేదీకి ఓటు హక్కు నమోదవుతుంది.",
        "when": {
          "formType": [
            "newForm6"
          ]
        }
      },
      {
        "id": "vot-address",
        "nameEn": "Proof of Ordinary Residence (Current Address)",
        "nameTe": "ప్రస్తుత నివాస చిరునామా రుజువు",
        "required": true,
        "originalsNeeded": false,
        "attestationEn": "Clear scan of address proof showing your current constituency",
        "attestationTe": "ప్రస్తుత నియోజకవర్గ చిరునామా ఉన్న స్పష్టమైన స్కాన్",
        "alternativesEn": [
          "Aadhaar Card",
          "Water / Electricity / Gas Bill (at least 1 year or recent)",
          "Current Bank Passbook / Registered Rent Agreement",
          "Indian Passport"
        ],
        "alternativesTe": [
          "ఆధార్ కార్డ్",
          "నీటి / కరెంట్ / గ్యాస్ బిల్లు",
          "బ్యాంక్ పాస్‌బుక్ / రిజిస్టర్డ్ అద్దె ఒప్పందం",
          "భారతీయ పాస్‌పోర్ట్"
        ],
        "tipEn": "Mentioning a family member’s existing EPIC number from the same house helps the BLO map your exact polling booth faster.",
        "tipTe": "అదే ఇంట్లోని కుటుంబ సభ్యుడి EPIC నంబర్ ఇస్తే BLO మీ పోలింగ్ బూత్‌ను త్వరగా నిర్ధారిస్తారు.",
        "when": {
          "formType": [
            "newForm6",
            "shiftForm8"
          ]
        }
      },
      {
        "id": "vot-epic-existing",
        "nameEn": "Existing 10-Character EPIC Number & Supporting Proof",
        "nameTe": "పాత 10-అక్షరాల EPIC నంబర్ & సవరణకు ఆధార పత్రం",
        "required": true,
        "originalsNeeded": false,
        "attestationEn": "EPIC number + Aadhaar/SSC Memo showing the corrected detail",
        "attestationTe": "EPIC నంబర్ + సరైన వివరాలు ఉన్న ఆధార్ / SSC మెమో",
        "alternativesEn": [
          "Search your EPIC number by name on electoralsearch.eci.gov.in"
        ],
        "alternativesTe": [
          "electoralsearch.eci.gov.in లో పేరుతో మీ EPIC నంబర్ వెతకవచ్చు"
        ],
        "tipEn": "Linking your mobile number via Form 8 unlocks instant digital e-EPIC PDF download anytime.",
        "tipTe": "ఫారమ్ 8 ద్వారా మొబైల్ నంబర్ లింక్ చేస్తే ఎప్పుడైనా తక్షణ e-EPIC PDF డౌన్‌లోడ్ చేసుకోవచ్చు.",
        "when": {
          "formType": [
            "correctionForm8",
            "shiftForm8"
          ]
        }
      }
    ],
    "stepsJson": [
      {
        "order": 1,
        "titleEn": "Sign Up on Voters’ Service Portal (voters.eci.gov.in)",
        "titleTe": "ఓటర్స్ సర్వీస్ పోర్టల్ (voters.eci.gov.in) లో సైన్ అప్ చేయండి",
        "detailEn": "Register with your mobile number and select Telangana + your Assembly Constituency.",
        "detailTe": "మీ మొబైల్ నంబర్‌తో రిజిస్టర్ అయి, తెలంగాణ రాష్ట్రం & మీ అసెంబ్లీ నియోజకవర్గాన్ని ఎంచుకోండి."
      },
      {
        "order": 2,
        "titleEn": "Fill Form 6 (New) or Form 8 (Correction / Transfer)",
        "titleTe": "ఫారమ్ 6 (కొత్తది) లేదా ఫారమ్ 8 (సవరణ / బదిలీ) నింపండి",
        "detailEn": "Check both English and Telugu auto-transliteration of your name, upload proofs, and submit for ₹0.",
        "detailTe": "మీ పేరు ఇంగ్లీష్ మరియు తెలుగులో సరిగ్గా ఉందో చూసి, పత్రాలు అప్‌లోడ్ చేసి ₹0 ఫీజుతో సబ్మిట్ చేయండి."
      },
      {
        "order": 3,
        "titleEn": "Save Reference ID, Complete BLO Check & Download e-EPIC",
        "titleTe": "రిఫరెన్స్ ఐడి సేవ్ చేసి, BLO పరిశీలన తర్వాత e-EPIC డౌన్‌లోడ్ చేయండి",
        "detailEn": "Keep your Reference ID to track status; once approved, download digital e-EPIC immediately while the PVC card arrives by post.",
        "detailTe": "రిఫరెన్స్ ఐడితో స్టేటస్ ట్రాక్ చేయండి; ఆమోదం రాగానే e-EPIC డౌన్‌లోడ్ చేసుకోండి, PVC కార్డ్ పోస్ట్‌లో వస్తుంది."
      }
    ],
    "rejectionTrapsJson": [
      {
        "id": "vot-trap-duplicate-form6",
        "titleEn": "Filing Form 6 Again After Moving Houses Instead of Form 8",
        "titleTe": "ఇల్లు మారినప్పుడు ఫారమ్ 8 బదులు మళ్లీ ఫారమ్ 6 వేయడం",
        "whyEn": "Duplicate voter entries across two constituencies are flagged and rejected by ECI deduplication checks.",
        "whyTe": "రెండు చోట్ల ఓటు నమోదు చేస్తే ECI డూప్లికేట్ చెక్‌లో దరఖాస్తు తిరస్కరించబడుతుంది.",
        "fixEn": "Always use Form 8 → \"Shifting of Residence\" when you already have an EPIC number.",
        "fixTe": "ఇప్పటికే EPIC నంబర్ ఉంటే ఎల్లప్పుడూ ఫారమ్ 8 → \"Shifting of Residence\" మాత్రమే ఎంచుకోండి.",
        "severity": "high"
      },
      {
        "id": "vot-trap-telugu-spelling",
        "titleEn": "Ignoring Auto-Translated Telugu Name Errors on Form 6/8",
        "titleTe": "ఆటోమేటిక్‌గా మారిన తెలుగు పేరు స్పెల్లింగ్ సరిచూసుకోకపోవడం",
        "whyEn": "The portal’s regional transliterator often misspells Telugu surnames, which then get printed on the PVC card.",
        "whyTe": "పోర్టల్ ఆటో-ట్రాన్స్‌లేటర్ తెలుగు ఇంటిపేర్లను తప్పుగా రాయవచ్చు; అదే కార్డ్‌పై ప్రింట్ అవుతుంది.",
        "fixEn": "Edit the Telugu name box manually with the on-screen keyboard before clicking Final Submit.",
        "fixTe": "ఫైనల్ సబ్మిట్ ముందే ఆన్‌స్క్రీన్ కీబోర్డుతో తెలుగు పేరును సరిగ్గా దిద్దండి.",
        "severity": "medium"
      }
    ],
    "isActive": true
  },
  {
    "id": "offline-14",
    "slug": "police-clearance-certificate",
    "category": "identity",
    "titleEn": "Police Clearance Certificate (PCC)",
    "titleTe": "పోలీస్ క్లియరెన్స్ సర్టిఫికేట్ (PCC)",
    "summaryEn": "Get an official Police Clearance Certificate for overseas jobs, immigration, PR visas (via Passport Seva) or domestic employment (via Telangana Police / MeeSeva).",
    "summaryTe": "విదేశీ ఉద్యోగాలు, ఇమ్మిగ్రేషన్ వీసాల కోసం పాస్‌పోర్ట్ సేవా PCC లేదా స్థానిక ఉద్యోగాల కోసం తెలంగాణ పోలీస్ / మీసేవ PCC మార్గదర్శి.",
    "officialPortalUrl": "https://www.passportindia.gov.in",
    "estimatedTimeEn": "Passport Seva PCC: 7–21 days • Telangana Police PCC: 7–15 days",
    "estimatedTimeTe": "పాస్‌పోర్ట్ సేవా PCC: 7–21 రోజులు • తెలంగాణ పోలీస్ PCC: 7–15 రోజులు",
    "searchAliases": [
      "pcc",
      "police clearance",
      "police clearance certificate",
      "police verification",
      "background check",
      "passport pcc",
      "tspolice",
      "visa pcc",
      "immigration pcc",
      "పోలీస్ క్లియరెన్స్",
      "పిసిసి",
      "పోలీస్ వెరిఫికేషన్"
    ],
    "lastVerifiedAt": "2026-12-01T00:00:00.000Z",
    "decisionTreeJson": [
      {
        "id": "pccChannel",
        "questionEn": "What do you need the Police Clearance Certificate (PCC) for?",
        "questionTe": "మీకు పోలీస్ క్లియరెన్స్ సర్టిఫికేట్ (PCC) ఎందుకు అవసరం?",
        "options": [
          {
            "value": "passportSeva",
            "labelEn": "Foreign Work Visa / PR / Immigration (Passport Seva)",
            "labelTe": "విదేశీ ఉద్యోగం / PR / వీసా (పాస్‌పోర్ట్ సేవా)",
            "hintEn": "Mandatory for embassies (Canada, UK, UAE, Australia, etc.)",
            "hintTe": "విదేశీ ఎంబసీలకు తప్పనిసరి (కెనడా, UK, UAE మొదలైనవి)"
          },
          {
            "value": "statePolice",
            "labelEn": "Domestic Job / Local Verification (Telangana Police / MeeSeva)",
            "labelTe": "స్థానిక ఉద్యోగం / సంస్థ వెరిఫికేషన్ (తెలంగాణ పోలీస్)",
            "hintEn": "Issued by Telangana State Police / Commissionerate",
            "hintTe": "తెలంగాణ పోలీస్ / మీసేవ ద్వారా జారీ"
          }
        ]
      }
    ],
    "feesJson": [
      {
        "id": "pcc-passport-fee",
        "labelEn": "Passport Seva PCC Official Fee",
        "labelTe": "పాస్‌పోర్ట్ సేవా PCC అధికారిక ఫీజు",
        "amountInr": 750,
        "breakdownEn": "₹750 revised Passport Seva government fee paid online while booking PSK/POPSK slot",
        "breakdownTe": "₹750 సవరించిన పాస్‌పోర్ట్ సేవా ప్రభుత్వ ఫీజు (PSK స్లాట్ బుకింగ్ వద్ద ఆన్‌లైన్ చెల్లింపు)",
        "when": {
          "pccChannel": [
            "passportSeva"
          ]
        }
      },
      {
        "id": "pcc-ts-police-fee",
        "labelEn": "Telangana Police / MeeSeva Verification Fee",
        "labelTe": "తెలంగాణ పోలీస్ / మీసేవ వెరిఫికేషన్ ఫీజు",
        "amountInr": 500,
        "breakdownEn": "₹500 Telangana Police character/PCC verification challan (+ ₹80 MeeSeva service charge if applied at counter)",
        "breakdownTe": "₹500 తెలంగాణ పోలీస్ వెరిఫికేషన్ చలాన్ (మీసేవ కౌంటర్‌లో వేస్తే ₹80 సర్వీస్ చార్జీ అదనం)",
        "when": {
          "pccChannel": [
            "statePolice"
          ]
        }
      }
    ],
    "documentsJson": [
      {
        "id": "pcc-passport",
        "nameEn": "Valid Original Indian Passport + Self-Attested Copies",
        "nameTe": "చెల్లుబాటు అయ్యే ఒరిజినల్ పాస్‌పోర్ట్ + సెల్ఫ్-అటెస్టెడ్ కాపీలు",
        "required": true,
        "originalsNeeded": true,
        "attestationEn": "Original passport + photocopies of first two, last two, and ECR/ECNR pages",
        "attestationTe": "ఒరిజినల్ పాస్‌పోర్ట్ + మొదటి రెండు & చివరి రెండు పేజీల సెల్ఫ్-అటెస్టెడ్ జిరాక్స్",
        "alternativesEn": [
          "None — valid Indian Passport is mandatory for Passport Seva PCC"
        ],
        "alternativesTe": [
          "ప్రత్యామ్నాయం లేదు — పాస్‌పోర్ట్ సేవా PCC కి చెల్లుబాటు పాస్‌పోర్ట్ తప్పనిసరి"
        ],
        "tipEn": "If your current address differs from the address printed on your passport, carry current address proof (Aadhaar/Utility Bill) to avoid police verification rejection.",
        "tipTe": "పాస్‌పోర్ట్‌లో ఉన్న చిరునామా మారి ఉంటే ప్రస్తుత చిరునామా రుజువు (ఆధార్/కరెంట్ బిల్లు) తప్పక తీసుకెళ్లండి.",
        "when": {
          "pccChannel": [
            "passportSeva"
          ]
        }
      },
      {
        "id": "pcc-address-id",
        "nameEn": "Present Address Proof (Aadhaar / Voter ID / Registered Lease)",
        "nameTe": "ప్రస్తుత చిరునామా రుజువు (ఆధార్ / ఓటర్ ఐడి / అద్దె ఒప్పందం)",
        "required": true,
        "originalsNeeded": true,
        "attestationEn": "Original + 1 photocopy showing exact local police station limits",
        "attestationTe": "స్థానిక పోలీస్ స్టేషన్ పరిధి స్పష్టంగా ఉన్న ఒరిజినల్ + 1 జిరాక్స్",
        "alternativesEn": [
          "Electricity / Water / Postpaid Bill",
          "Bank Passbook with photo"
        ],
        "alternativesTe": [
          "కరెంట్ / నీటి / పోస్ట్‌పెయిడ్ బిల్లు",
          "ఫోటో ఉన్న బ్యాంక్ పాస్‌బుక్"
        ],
        "tipEn": "Confirm your exact local Police Station name before submitting so your file isn’t bounced between stations.",
        "tipTe": "ఫైల్ ఆలస్యం కాకుండా మీ చిరునామా ఏ పోలీస్ స్టేషన్ పరిధిలోకి వస్తుందో ముందే నిర్ధారించుకోండి."
      },
      {
        "id": "pcc-purpose-letter",
        "nameEn": "Purpose Proof (Job Offer / Embassy Request / Employer Letter)",
        "nameTe": "కారణ రుజువు (ఉద్యోగ ఆఫర్ / ఎంబసీ లేఖ / సంస్థ లేఖ)",
        "required": false,
        "originalsNeeded": false,
        "attestationEn": "Copy of visa checklist, employment contract, or employer verification request letter",
        "attestationTe": "వీసా చెక్‌లిస్ట్, ఉద్యోగ ఒప్పందం లేదా సంస్థ రిక్వెస్ట్ లేఖ కాపీ",
        "alternativesEn": [
          "Self-declaration of destination country & purpose on Passport Seva form"
        ],
        "alternativesTe": [
          "పాస్‌పోర్ట్ సేవా ఫారమ్‌లో దేశం & కారణం వివరాలు"
        ],
        "tipEn": "Mention the exact destination country accurately—the country name is printed on your PCC.",
        "tipTe": "మీరు వెళ్లే దేశం పేరు సరిగ్గా రాయండి—అదే PCC సర్టిఫికేట్‌పై ప్రింట్ అవుతుంది."
      }
    ],
    "stepsJson": [
      {
        "order": 1,
        "titleEn": "Apply Online on Passport Seva (or Telangana Police / MeeSeva)",
        "titleTe": "పాస్‌పోర్ట్ సేవా (లేదా తెలంగాణ పోలీస్ / మీసేవ) లో ఆన్‌లైన్ దరఖాస్తు",
        "detailEn": "Log in to passportindia.gov.in → Apply for Police Clearance Certificate, fill destination country & current address, and pay the official fee.",
        "detailTe": "passportindia.gov.in లో PCC ఎంచుకుని, దేశం & ప్రస్తుత చిరునామా నింపి అధికారిక ఫీజు చెల్లించండి."
      },
      {
        "order": 2,
        "titleEn": "Attend PSK/POPSK Appointment & Local Police Verification",
        "titleTe": "PSK అపాయింట్‌మెంట్ & స్థానిక పోలీస్ వెరిఫికేషన్ పూర్తి చేయండి",
        "detailEn": "Present original passport & address proof at PSK, then cooperate with your local police station’s physical verification.",
        "detailTe": "PSK లో ఒరిజినల్ పత్రాలు చూపించి, స్థానిక పోలీస్ స్టేషన్ వెరిఫికేషన్ పూర్తి చేయండి."
      },
      {
        "order": 3,
        "titleEn": "Receive Signed & Stamped PCC by Speed Post / Download",
        "titleTe": "స్పీడ్ పోస్ట్ / ఆన్‌లైన్ ద్వారా అధికారిక PCC పొందండి",
        "detailEn": "Once Clear Police Verification is uploaded, RPO dispatches the stamped PCC booklet/certificate (valid typically 6 months for embassies).",
        "detailTe": "క్లియర్ పోలీస్ రిపోర్ట్ అప్‌లోడ్ అయ్యాక RPO స్టాంప్ చేసిన PCC పంపుతుంది (సాధారణంగా 6 నెలలు చెల్లుబాటు)."
      }
    ],
    "rejectionTrapsJson": [
      {
        "id": "pcc-trap-wrong-channel",
        "titleEn": "Submitting Local State Police PCC to a Foreign Embassy",
        "titleTe": "విదేశీ ఎంబసీకి పాస్‌పోర్ట్ సేవా బదులు స్థానిక పోలీస్ PCC ఇవ్వడం",
        "whyEn": "Most foreign embassies (Canada IRCC, Australia, UK, UAE) accept ONLY Regional Passport Office (Passport Seva) PCCs.",
        "whyTe": "కెనడా, ఆస్ట్రేలియా, UK, UAE వంటి విదేశీ ఎంబసీలు పాస్‌పోర్ట్ సేవా జారీ చేసిన PCC ని మాత్రమే ఆమోదిస్తాయి.",
        "fixEn": "Always choose Passport Seva (`passportindia.gov.in`) for any international visa or immigration requirement.",
        "fixTe": "విదేశీ వీసా/ఇమ్మిగ్రేషన్ కోసం ఎల్లప్పుడూ `passportindia.gov.in` ద్వారానే PCC తీసుకోండి.",
        "severity": "high"
      }
    ],
    "isActive": true
  },
  {
    "id": "offline-16",
    "slug": "digilocker-setup",
    "category": "identity",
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
      "డిజిలాకర్"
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
          "docNeed": ["education"]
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
          "docNeed": ["transportId"]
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
          "docNeed": ["meeseva"]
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
          "accountStage": ["new"]
        }
      },
      {
        "order": 2,
        "titleEn": "Verify Aadhaar via UIDAI OTP",
        "titleTe": "UIDAI OTP తో ఆధార్ ధృవీకరించండి",
        "detailEn": "Enter your 12-digit Aadhaar number and verify with the SMS OTP so your Aadhaar card appears in Issued Documents.",
        "detailTe": "12-అంకెల ఆధార్ నంబర్ ఇచ్చి SMS OTP తో ధృవీకరించండి; మీ ఆధార్ Issued Documents లోకి వస్తుంది.",
        "when": {
          "accountStage": ["new"]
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
    ],
    "isActive": true
  },
  {
    "id": "offline-17",
    "slug": "apaar-abc-student-id",
    "category": "identity",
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
      "అపార్ ఐడి"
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
          "studentLevel": ["school"]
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
          "studentLevel": ["school"]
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
          "studentLevel": ["college"]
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
          "aadhaarMatch": ["mismatch"]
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
          "studentLevel": ["school"]
        }
      },
      {
        "order": 2,
        "titleEn": "Sign In to DigiLocker or abc.gov.in",
        "titleTe": "డిజిలాకర్ లేదా abc.gov.in లో లాగిన్ అవ్వండి",
        "detailEn": "Visit https://www.abc.gov.in (My Account → Student) or open DigiLocker → Search 'APAAR / ABC ID Card', select your University/College, Identity Type (Roll No / Registration No), and Admission Year.",
        "detailTe": "https://www.abc.gov.in లేదా డిజిలాకర్‌లో 'APAAR / ABC ID Card' వెతికి మీ యూనివర్సిటీ, రోల్ నంబర్ మరియు అడ్మిషన్ సంవత్సరం ఇచ్చి Get Document నొక్కండి.",
        "when": {
          "studentLevel": ["college"]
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
    ],
    "isActive": true
  }
];
