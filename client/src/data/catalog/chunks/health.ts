import type { ServiceBlueprint } from '../../../types/service';

export const CHUNK_SERVICES: readonly ServiceBlueprint[] = [
  {
    "id": "offline-15",
    "slug": "abha-aarogyasri-health-card",
    "category": "health",
    "titleEn": "Ayushman Bharat (ABHA) & Telangana Aarogyasri Card",
    "titleTe": "ఆయుష్మాన్ భారత్ (ABHA) & తెలంగాణ ఆరోగ్యశ్రీ కార్డ్",
    "summaryEn": "Two distinct government health tracks in one guide: (1) National ABHA 14-digit Digital Health ID (Central Govt — NHA / ABDM) for all citizens, and (2) Telangana Rajiv Aarogyasri ₹10 Lakh cashless card (State Govt — Aarogyasri Trust). For Central PM-JAY or universal 70+ Vay Vandana cover, see our dedicated Ayushman Bharat & Vay Vandana guide.",
    "summaryTe": "రెండు వేర్వేరు ప్రభుత్వ ఆరోగ్య సేవల స్పష్టమైన మార్గదర్శి: (1) అందరికీ ఉచిత 14-అంకెల జాతీయ ABHA హెల్త్ ఐడి (కేంద్ర NHA / ABDM), మరియు (2) ₹10 లక్షల నగదు రహిత తెలంగాణ రాజీవ్ ఆరోగ్యశ్రీ కార్డు (తెలంగాణ రాష్ట్ర ప్రభుత్వం). కేంద్ర PM-JAY & 70+ వయ వందన కోసం మా ప్రత్యేక ఆయుష్మాన్ భారత్ గైడ్ చూడండి.",
    "officialPortalUrl": "https://abha.abdm.gov.in",
    "estimatedTimeEn": "ABHA Health ID: 2 minutes (Instant) • Aarogyasri e-KYC: Same day at Hospital / MeeSeva",
    "estimatedTimeTe": "ABHA హెల్త్ ఐడి: 2 నిమిషాలు (తక్షణం) • ఆరోగ్యశ్రీ e-KYC: ఆసుపత్రి / మీసేవలో అదే రోజు",
    "searchAliases": [
      "abha",
      "ayushman",
      "ayushman bharat",
      "pmjay",
      "pm-jay",
      "aarogyasri",
      "arogyasri",
      "rajiv aarogyasri",
      "health card",
      "health id",
      "abdm",
      "cashless hospital",
      "ఆరోగ్యశ్రీ",
      "ఆయుష్మాన్ భారత్",
      "అభా",
      "హెల్త్ కార్డ్"
    ],
    "lastVerifiedAt": "2026-12-01T00:00:00.000Z",
    "decisionTreeJson": [
      {
        "id": "healthTrack",
        "questionEn": "Which health card service do you need?",
        "questionTe": "మీకు ఏ హెల్త్ కార్డ్ సేవ కావాలి?",
        "options": [
          {
            "value": "abhaId",
            "labelEn": "National ABHA 14-Digit Digital Health ID (Central Govt — NHA / ABDM)",
            "labelTe": "జాతీయ ABHA 14-అంకెల హెల్త్ ఐడి (కేంద్ర ప్రభుత్వం — NHA / ABDM)",
            "hintEn": "Free national digital health locker & hospital OPD quick scan (Helpline: 1800-11-4477)",
            "hintTe": "ఉచిత జాతీయ డిజిటల్ హెల్త్ రికార్డ్స్ & ఆసుపత్రి OPD స్కాన్ (హెల్ప్‌లైన్: 1800-11-4477)"
          },
          {
            "value": "aarogyasriPmjay",
            "labelEn": "Telangana Rajiv Aarogyasri Cashless Card (State Govt — ₹10 Lakh Cover)",
            "labelTe": "తెలంగాణ రాజీవ్ ఆరోగ్యశ్రీ నగదు రహిత కార్డు (రాష్ట్ర ప్రభుత్వం — ₹10 లక్షల కవరేజ్)",
            "hintEn": "State cashless hospital cover for Telangana White FSC holders (Helpline: 104)",
            "hintTe": "తెలంగాణ తెల్ల రేషన్ కార్డు కుటుంబాలకు ₹10 లక్షల నగదు రహిత చికిత్స (హెల్ప్‌లైన్: 104)"
          }
        ]
      }
    ],
    "feesJson": [
      {
        "id": "health-free",
        "labelEn": "Official Government Health Card Fee",
        "labelTe": "అధికారిక ప్రభుత్వ హెల్త్ కార్డ్ ఫీజు",
        "amountInr": 0,
        "breakdownEn": "₹0 — 100% Free to generate ABHA ID online and activate Aarogyasri / PM-JAY e-KYC",
        "breakdownTe": "₹0 — ABHA హెల్త్ ఐడి మరియు ఆరోగ్యశ్రీ / PM-JAY e-KYC పూర్తిగా ఉచితం",
        "noteEn": "At empaneled hospitals, contact the dedicated \"Aarogyamitra\" help desk for free cashless pre-authorization.",
        "noteTe": "నెట్‌వర్క్ ఆసుపత్రులలో ఉచిత నగదు రహిత చికిత్స కోసం \"ఆరోగ్యమిత్ర\" డెస్క్‌ను సంప్రదించండి."
      }
    ],
    "documentsJson": [
      {
        "id": "hlth-aadhaar",
        "nameEn": "Aadhaar Card & Aadhaar-Linked Mobile Number",
        "nameTe": "ఆధార్ కార్డ్ & ఆధార్‌కు లింక్ అయిన మొబైల్ నంబర్",
        "required": true,
        "originalsNeeded": true,
        "attestationEn": "Aadhaar OTP for instant online ABHA creation (or biometric e-KYC at hospital Aarogyamitra desk)",
        "attestationTe": "ఆన్‌లైన్ ABHA కోసం ఆధార్ OTP (లేదా ఆసుపత్రి ఆరోగ్యమిత్ర డెస్క్ వద్ద బయోమెట్రిక్ e-KYC)",
        "alternativesEn": [
          "Driving Licence (accepted for ABHA ID creation if Aadhaar mobile is unlinked)"
        ],
        "alternativesTe": [
          "ఆధార్ మొబైల్ లింక్ లేకపోతే ABHA ఐడి కోసం డ్రైవింగ్ లైసెన్స్"
        ],
        "tipEn": "Your 14-digit ABHA number lets you skip paper queues at AIIMS, NIMS, Gandhi, Osmania, and major private hospitals via Scan & Share QR.",
        "tipTe": "14-అంకెల ABHA నంబర్‌తో నిమ్స్, గాంధీ, ఉస్మానియా మరియు ప్రధాన ఆసుపత్రులలో OPD క్యూ లేకుండా త్వరగా రిజిస్టర్ అవ్వచ్చు."
      },
      {
        "id": "hlth-ration-fsc",
        "nameEn": "Telangana White Food Security / Ration Card (FSC)",
        "nameTe": "తెలంగాణ తెల్ల ఆహార భద్రత / రేషన్ కార్డు (FSC)",
        "required": true,
        "originalsNeeded": true,
        "attestationEn": "Active Telangana White Ration Card (FSC) listing the patient’s name for Aarogyasri / PM-JAY cashless eligibility",
        "attestationTe": "రోగి పేరు ఉన్న యాక్టివ్ తెలంగాణ తెల్ల రేషన్ కార్డు (FSC)",
        "alternativesEn": [
          "PM-JAY SECC Eligibility Letter / Senior Citizen 70+ Ayushman Vaya Vandana Card (Aadhaar-only, no income limit)"
        ],
        "alternativesTe": [
          "70+ ఏళ్ల సీనియర్ సిటిజన్లకు ఆయుష్మాన్ వయ వందన కార్డ్ (కేవలం ఆధార్ సరిపోతుంది, ఆదాయ పరిమితి లేదు)"
        ],
        "tipEn": "All Indian citizens aged 70+ are eligible for free ₹5 Lakh Ayushman Vaya Vandana coverage regardless of income—activate directly via Aadhaar on beneficiary.nha.gov.in!",
        "tipTe": "70 ఏళ్లు నిండిన అందరు సీనియర్ సిటిజన్లకు ఆదాయ పరిమితి లేకుండా ₹5 లక్షల ఉచిత ఆయుష్మాన్ వయ వందన కవరేజ్ లభిస్తుంది!",
        "when": {
          "healthTrack": [
            "aarogyasriPmjay"
          ]
        }
      }
    ],
    "stepsJson": [
      {
        "order": 1,
        "titleEn": "Central NHA Track: Generate Your 14-Digit ABHA ID on abha.abdm.gov.in",
        "titleTe": "కేంద్ర NHA విభాగం: abha.abdm.gov.in లో 14-అంకెల ABHA ఐడి సృష్టించండి",
        "detailEn": "Click \"Create ABHA Number\" → choose \"Using Aadhaar\" → enter OTP → customize your ABHA Address (name@abdm) and download the card PDF instantly (NHA Helpline: 1800-11-4477).",
        "detailTe": "\"Create ABHA Number\" → \"Using Aadhaar\" ఎంచుకుని OTP నమోదు చేసి, మీ ABHA కార్డ్ PDF తక్షణమే డౌన్‌లోడ్ చేసుకోండి (NHA హెల్ప్‌లైన్: 1800-11-4477).",
        "when": {
          "healthTrack": [
            "abhaId"
          ]
        }
      },
      {
        "order": 1,
        "titleEn": "Telangana State Track: Verify Rajiv Aarogyasri Eligibility on aarogyasri.telangana.gov.in",
        "titleTe": "తెలంగాణ రాష్ట్ర విభాగం: aarogyasri.telangana.gov.in లో ఆరోగ్యశ్రీ అర్హత తనిఖీ చేయండి",
        "detailEn": "Check your Telangana White FSC listing and verify that your chosen hospital is empaneled under Rajiv Aarogyasri (State Helpline: 104). For Central PM-JAY or 70+ Vay Vandana, open the dedicated Ayushman Bharat guide.",
        "detailTe": "మీ తెలంగాణ తెల్ల రేషన్ కార్డు అర్హత మరియు నెట్‌వర్క్ ఆసుపత్రి జాబితాను సరిచూసుకోండి (రాష్ట్ర హెల్ప్‌లైన్: 104). కేంద్ర PM-JAY లేదా 70+ వయ వందన కోసం ప్రత్యేక ఆయుష్మాన్ భారత్ గైడ్ చూడండి.",
        "when": {
          "healthTrack": [
            "aarogyasriPmjay"
          ]
        }
      },
      {
        "order": 2,
        "titleEn": "Visit Hospital Aarogyamitra Help Desk with Aadhaar & FSC",
        "titleTe": "ఆధార్ & రేషన్ కార్డుతో ఆసుపత్రి ఆరోగ్యమిత్ర డెస్క్‌ను కలవండి",
        "detailEn": "Complete biometric e-KYC at the Aarogyamitra desk upon admission so cashless pre-authorization is filed before surgery/treatment.",
        "detailTe": "అడ్మిషన్ సమయంలోనే ఆరోగ్యమిత్ర డెస్క్ వద్ద e-KYC పూర్తి చేసి నగదు రహిత ప్రీ-ఆథరైజేషన్ పొందండి.",
        "when": {
          "healthTrack": [
            "aarogyasriPmjay"
          ]
        }
      },
      {
        "order": 3,
        "titleEn": "Store Your Health Card in DigiLocker / ABHA App",
        "titleTe": "మీ హెల్త్ కార్డ్‌ను DigiLocker / ABHA యాప్‌లో భద్రపరుచుకోండి",
        "detailEn": "Keep the QR card on your phone so family members can access medical records or cashless treatment during emergencies.",
        "detailTe": "అత్యవసర సమయాల్లో ఉపయోగపడేలా QR కార్డ్‌ను మీ ఫోన్‌లో సేవ్ చేసి ఉంచుకోండి."
      }
    ],
    "rejectionTrapsJson": [
      {
        "id": "hlth-trap-abha-vs-pmjay",
        "titleEn": "Confusing ABHA Health ID with Cashless Insurance (Aarogyasri / PM-JAY)",
        "titleTe": "ABHA హెల్త్ ఐడిని నగదు రహిత బీమా (ఆరోగ్యశ్రీ / PM-JAY) గా పొరపడటం",
        "whyEn": "ABHA is a universal digital medical record ID for everyone—it does NOT automatically grant cashless surgery coverage unless you also hold Aarogyasri / PM-JAY eligibility.",
        "whyTe": "ABHA అనేది డిజిటల్ మెడికల్ రికార్డు ఐడి మాత్రమే; నగదు రహిత చికిత్సకు ఆరోగ్యశ్రీ / PM-JAY అర్హత (లేదా 70+ వయ వందన) ఉండాలి.",
        "fixEn": "Verify your Telangana White FSC / PM-JAY status or 70+ Senior Citizen enrollment BEFORE hospital admission.",
        "fixTe": "ఆసుపత్రిలో చేరే ముందే మీ ఆరోగ్యశ్రీ / PM-JAY లేదా 70+ సీనియర్ సిటిజన్ అర్హతను నిర్ధారించుకోండి.",
        "severity": "high"
      },
      {
        "id": "hlth-trap-late-desk",
        "titleEn": "Paying Hospital Advance Without Informing the Aarogyamitra Desk First",
        "titleTe": "ఆరోగ్యమిత్ర డెస్క్‌కు చెప్పకుండానే ఆసుపత్రిలో డబ్బు కట్టడం",
        "whyEn": "Cashless pre-authorization must be approved BEFORE or immediately on emergency admission; reimbursement after private billing is usually unavailable.",
        "whyTe": "చికిత్సకు ముందే ఆరోగ్యమిత్ర ద్వారా ప్రీ-ఆథరైజేషన్ తీసుకోవాలి; ప్రైవేట్ బిల్లు కట్టిన తర్వాత రీయింబర్స్‌మెంట్ రాదు.",
        "fixEn": "Go straight to the Aarogyamitra counter with Aadhaar & Ration Card before signing private billing forms.",
        "fixTe": "ప్రైవేట్ బిల్లింగ్ ఫారమ్‌లపై సంతకం చేసే ముందే నేరుగా ఆరోగ్యమిత్ర కౌంటర్‌కు వెళ్లండి.",
        "severity": "high",
        "when": {
          "healthTrack": [
            "aarogyasriPmjay"
          ]
        }
      }
    ],
    "isActive": true
  },
  {
    "id": "offline-39",
    "slug": "ayushman-bharat-vay-vandana",
    "category": "health",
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
      "ఆయుష్మాన్ కార్డు"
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
        "alternativesEn": ["Biometric fingerprint e-KYC at any empaneled hospital Ayushman Mitra desk or CSC"],
        "alternativesTe": ["ఆధార్ మొబైల్ లింక్ లేకపోతే నెట్‌వర్క్ ఆసుపత్రి ఆయుష్మాన్ మిత్ర డెస్క్ వద్ద వేలిముద్ర e-KYC"],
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
        "alternativesEn": ["PM-JAY SECC Letter / State Health Card Number"],
        "alternativesTe": ["PM-JAY SECC లెటర్ / రాష్ట్ర ఆరోగ్య కార్డు నంబర్"],
        "tipEn": "In Telangana, White Ration Card holders get ₹10 Lakh cover under converged Rajiv Aarogyasri + PM-JAY.",
        "tipTe": "తెలంగాణలో తెల్ల రేషన్ కార్డు కుటుంబాలకు రాజీవ్ ఆరోగ్యశ్రీ + PM-JAY కింద ₹10 లక్షల వరకు కవరేజ్ లభిస్తుంది.",
        "when": {
          "track": ["pmjayFamily"]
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
        "alternativesEn": ["No extra document needed for retirees with private or no health insurance"],
        "alternativesTe": ["ప్రైవేట్ బీమా ఉన్న లేదా బీమా లేని వృద్ధులకు అదనపు పత్రాలు అవసరం లేదు"],
        "tipEn": "If a family already holds PM-JAY, 70+ senior members receive an EXCLUSIVE additional ₹5 lakh top-up shared among 70+ seniors!",
        "tipTe": "ఇప్పటికే PM-JAY ఉన్న కుటుంబంలోని 70+ వృద్ధులకు అదనంగా ప్రత్యేక ₹5 లక్షల టాప్-అప్ కవరేజ్ లభిస్తుంది!",
        "when": {
          "track": ["vayVandana70"]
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
          "track": ["vayVandana70", "pmjayFamily"]
        }
      },
      {
        "order": 1,
        "titleEn": "Generate Your Voluntary 14-Digit ABHA ID on abha.abdm.gov.in",
        "titleTe": "abha.abdm.gov.in లో 14-అంకెల ABHA ఐడి సృష్టించండి",
        "detailEn": "Click 'Create ABHA Number' → 'Using Aadhaar' → enter OTP → download your digital ABHA QR card immediately.",
        "detailTe": "'Create ABHA Number' → 'Using Aadhaar' → OTP నమోదు చేసి తక్షణమే ABHA QR కార్డు డౌన్‌లోడ్ చేసుకోండి.",
        "when": {
          "track": ["abhaOnly"]
        }
      },
      {
        "order": 2,
        "titleEn": "Complete Aadhaar OTP / FaceRD e-KYC & Capture Live Photo",
        "titleTe": "ఆధార్ OTP / ఫేస్ e-KYC పూర్తి చేసి లైవ్ ఫోటో తీసుకోండి",
        "detailEn": "Confirm your Aadhaar details, capture a clear live selfie, declare existing public scheme status (if 70+), and submit.",
        "detailTe": "ఆధార్ వివరాలు సరిచూసుకుని, స్పష్టమైన లైవ్ సెల్ఫీ అప్‌లోడ్ చేసి సబ్మిట్ చేయండి.",
        "when": {
          "track": ["vayVandana70", "pmjayFamily"]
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
    ],
    "isActive": true
  },
  {
    "id": "offline-40",
    "slug": "telangana-sadarem-udid-card",
    "category": "health",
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
          "bookingChannel": ["onlineSwavlamban"]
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
          "bookingChannel": ["meesevaSlot"]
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
        "alternativesEn": ["Parent/Guardian Aadhaar + Birth Certificate for minors below age 18"],
        "alternativesTe": ["18 ఏళ్ల లోపు పిల్లలకు తల్లిదండ్రుల ఆధార్ & జనన ధృవీకరణ పత్రం"],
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
        "alternativesEn": ["Government Hospital OPD slip if first clinical evaluation is scheduled on-site"],
        "alternativesTe": ["అక్కడే పరీక్ష జరిగే సందర్భాలలో ప్రభుత్వ ఆసుపత్రి OPD స్లిప్"],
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
        "alternativesEn": ["Retrieve SADAREM ID via sadarem.telangana.gov.in using Aadhaar"],
        "alternativesTe": ["ఆధార్ నంబర్‌తో sadarem.telangana.gov.in లో పాత సదరం ఐడి తెలుసుకోవచ్చు"],
        "tipEn": "Permanent SADAREM certificates usually convert to UDID without full re-testing; temporary certificates require fresh evaluation upon expiry.",
        "tipTe": "శాశ్వత సదరం పత్రాలు సాధారణంగా మళ్లీ పరీక్ష లేకుండానే UDID గా మారతాయి; తాత్కాలిక పత్రాలకు గడువు తర్వాత మళ్లీ పరీక్ష అవసరం.",
        "when": {
          "applyMode": ["existingSadaremToUdid"]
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
    ],
    "isActive": true
  },
  {
    "id": "offline-41",
    "slug": "telangana-senior-citizen-card",
    "category": "health",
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
      "వృద్ధుల గుర్తింపు కార్డు"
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
        "alternativesEn": ["Voter ID + Utility Bill / Ration Card showing Telangana residence"],
        "alternativesTe": ["తెలంగాణ చిరునామా ఉన్న ఓటర్ ఐడి + కరెంట్ బిల్లు / రేషన్ కార్డు"],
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
        "alternativesEn": ["Hospital Discharge Summary / Driving Licence explicitly mentioning blood group"],
        "alternativesTe": ["రక్త వర్గం స్పష్టంగా ఉన్న ఆసుపత్రి డిశ్చార్జ్ సమ్మరీ లేదా డ్రైవింగ్ లైసెన్స్"],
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
        "alternativesEn": ["Live photo capture at MeeSeva center if available"],
        "alternativesTe": ["అందుబాటులో ఉంటే మీసేవ కేంద్రంలోనే లైవ్ ఫోటో"],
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
        "alternativesEn": ["Pension Payment Order (PPO) or Municipal Birth Certificate"],
        "alternativesTe": ["పెన్షన్ పేమెంట్ ఆర్డర్ (PPO) లేదా మున్సిపల్ జనన పత్రం"],
        "tipEn": "Keep the secondary age proof photocopy attached directly behind Aadhaar.",
        "tipTe": "అదనపు వయస్సు రుజువు జిరాక్స్‌ను ఆధార్ వెనుకే జతచేయండి.",
        "when": {
          "ageProofType": ["yearOnly"]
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
    ],
    "isActive": true
  }
];
