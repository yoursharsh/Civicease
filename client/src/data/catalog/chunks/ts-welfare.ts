import type { ServiceBlueprint } from '../../../types/service';

export const CHUNK_SERVICES: readonly ServiceBlueprint[] = [
  {
    "id": "offline-9",
    "slug": "telangana-ration-card",
    "category": "ts-welfare",
    "titleEn": "Telangana Food Security / Ration Card (FSC)",
    "titleTe": "తెలంగాణ ఆహార భద్రత / రేషన్ కార్డు (FSC)",
    "summaryEn": "Apply for a new Telangana White Ration Card (FSC), add a new family member (spouse/child), or correct details via MeeSeva & Civil Supplies.",
    "summaryTe": "కొత్త తెలంగాణ తెల్ల రేషన్ కార్డు (FSC), కుటుంబ సభ్యుల చేర్పు లేదా సవరణ కోసం మీసేవ & పౌర సరఫరాల శాఖ పూర్తి మార్గదర్శి.",
    "officialPortalUrl": "https://epds.telangana.gov.in",
    "estimatedTimeEn": "15–45 days (Civil Supplies / MRO field enquiry)",
    "estimatedTimeTe": "15–45 రోజులు (పౌర సరఫరాలు / MRO క్షేత్ర స్థాయి పరిశీలన)",
    "searchAliases": [
      "ration",
      "ration card",
      "rationcard",
      "fsc",
      "food security card",
      "white ration card",
      "epds",
      "civil supplies",
      "add member ration",
      "meeseva",
      "రేషన్ కార్డు",
      "రేషన్",
      "ఆహార భద్రత కార్డు",
      "తెల్ల రేషన్ కార్డు"
    ],
    "lastVerifiedAt": "2026-12-01T00:00:00.000Z",
    "decisionTreeJson": [
      {
        "id": "fscService",
        "questionEn": "What Ration Card (FSC) service do you need?",
        "questionTe": "మీకు ఏ రేషన్ కార్డు (FSC) సేవ కావాలి?",
        "options": [
          {
            "value": "newCard",
            "labelEn": "New Food Security Card (FSC)",
            "labelTe": "కొత్త ఆహార భద్రత కార్డు (FSC)",
            "hintEn": "Newly formed eligible household in Telangana",
            "hintTe": "తెలంగాణలో అర్హత గల కొత్త కుటుంబం కోసం"
          },
          {
            "value": "addMember",
            "labelEn": "Add Family Member (Child / Spouse)",
            "labelTe": "కొత్త సభ్యుడిని చేర్చడం (పిల్లలు / భార్య)",
            "hintEn": "Add member to an existing active FSC number",
            "hintTe": "ఇప్పటికే ఉన్న FSC కార్డులో సభ్యుడి చేర్పు"
          },
          {
            "value": "correction",
            "labelEn": "Correction / Member Deletion",
            "labelTe": "వివరాల సవరణ / సభ్యుడి తొలగింపు",
            "hintEn": "Fix spelling, head of family, or delete member",
            "hintTe": "పేరు సవరణ లేదా మరణించిన/వివాహమైన సభ్యుడి తొలగింపు"
          }
        ]
      }
    ],
    "feesJson": [
      {
        "id": "fsc-meeseva-fee",
        "labelEn": "Telangana MeeSeva Category B Service Charge",
        "labelTe": "తెలంగాణ మీసేవ కేటగిరీ B సర్వీస్ చార్జీ",
        "amountInr": 80,
        "breakdownEn": "₹0 government card fee + ₹80 authorized Telangana MeeSeva Category B user charge (incl. GST)",
        "breakdownTe": "₹0 ప్రభుత్వ కార్డు ఫీజు + ₹80 అధికారిక తెలంగాణ మీసేవ కేటగిరీ B రుసుము (GST కలిపి)",
        "noteEn": "Extra scanning costs ₹2.50/page if needed. Praja Palana / Gram Sabha special drives are ₹0.",
        "noteTe": "అదనపు స్కానింగ్‌కు ₹2.50/పేజీ. ప్రజా పాలన / గ్రామ సభ ప్రత్యేక డ్రైవ్‌లలో ₹0."
      }
    ],
    "documentsJson": [
      {
        "id": "fsc-aadhaar-family",
        "nameEn": "Aadhaar Cards of All Family Members",
        "nameTe": "కుటుంబ సభ్యులందరి ఆధార్ కార్డులు",
        "required": true,
        "originalsNeeded": true,
        "attestationEn": "Originals for verification + 1 photocopy of every listed member",
        "attestationTe": "పరిశీలనకు ఒరిజినల్స్ + ప్రతి సభ్యుడి 1 జిరాక్స్ కాపీ",
        "alternativesEn": [
          "Birth Certificate for infants under 5 without Aadhaar yet"
        ],
        "alternativesTe": [
          "5 ఏళ్ల లోపు పిల్లలకు ఆధార్ లేకపోతే బర్త్ సర్టిఫికేట్"
        ],
        "tipEn": "No member can simultaneously appear on two ration cards—delete from parents’ card before adding to a new household card.",
        "tipTe": "ఒక వ్యక్తి పేరు రెండు రేషన్ కార్డులలో ఉండకూడదు—కొత్త కార్డులో చేర్చే ముందే పాత కార్డు నుండి తొలగించాలి."
      },
      {
        "id": "fsc-residence-proof",
        "nameEn": "Telangana Residence Proof (Electricity Bill / Gas Book / House Tax)",
        "nameTe": "తెలంగాణ నివాస రుజువు (కరెంట్ బిల్లు / గ్యాస్ బుక్ / ఇంటి పన్ను)",
        "required": true,
        "originalsNeeded": false,
        "attestationEn": "Latest electricity bill or municipal/panchayat residence proof",
        "attestationTe": "తాజా కరెంట్ బిల్లు లేదా మున్సిపల్/పంచాయతీ నివాస రుజువు",
        "alternativesEn": [
          "Registered Rent Agreement + Owner Electricity Bill"
        ],
        "alternativesTe": [
          "రిజిస్టర్డ్ అద్దె ఒప్పందం + ఇంటి యజమాని కరెంట్ బిల్లు"
        ],
        "tipEn": "Address must clearly match your Mandal / GHMC Circle for Civil Supplies verification.",
        "tipTe": "పౌర సరఫరాల అధికారి పరిశీలన కోసం చిరునామా మీ మండలం / GHMC సర్కిల్‌తో సరిపోవాలి."
      },
      {
        "id": "fsc-income",
        "nameEn": "Valid Telangana Income Certificate / Eligibility Declaration",
        "nameTe": "చెల్లుబాటు అయ్యే ఆదాయ పత్రం / అర్హత డిక్లరేషన్",
        "required": true,
        "originalsNeeded": false,
        "attestationEn": "MeeSeva Income Certificate confirming annual family income within FSC limit (Rural ≤ ₹1.5 Lakh / Urban ≤ ₹2 Lakh)",
        "attestationTe": "గ్రామీణ ≤ ₹1.5 లక్షలు / పట్టణ ≤ ₹2 లక్షల వార్షిక ఆదాయ పరిమితి ఉన్న ఆదాయ పత్రం",
        "alternativesEn": [
          "Self-declaration during official Telangana Praja Palana verification"
        ],
        "alternativesTe": [
          "ప్రభుత్వ ప్రజా పాలన డ్రైవ్‌లో స్వీయ ధృవీకరణ"
        ],
        "tipEn": "Families owning four-wheelers or paying income tax are generally ineligible for White FSC.",
        "tipTe": "నాలుగు చక్రాల వాహనం లేదా ఆదాయపు పన్ను చెల్లించే కుటుంబాలు తెల్ల రేషన్ కార్డుకు అర్హులు కారు.",
        "when": {
          "fscService": [
            "newCard"
          ]
        }
      },
      {
        "id": "fsc-existing-card",
        "nameEn": "Existing 12-Digit FSC Number & Proof for Added/Edited Member",
        "nameTe": "పాత 12-అంకెల FSC నంబర్ & కొత్త సభ్యుడి ఆధార పత్రం",
        "required": true,
        "originalsNeeded": false,
        "attestationEn": "FSC copy + Birth Certificate (new child) or Marriage Certificate + Deletion Proof (newlywed spouse)",
        "attestationTe": "FSC కాపీ + బర్త్ సర్టిఫికేట్ (బిడ్డకు) లేదా మ్యారేజ్ సర్టిఫికేట్ + పాత కార్డు తొలగింపు పత్రం (భార్యకు)",
        "alternativesEn": [
          "EPDS Telangana portal printout of existing FSC"
        ],
        "alternativesTe": [
          "EPDS పోర్టల్ నుండి తీసిన ప్రస్తుత FSC ప్రింట్ కాపీ"
        ],
        "tipEn": "Always check EPDS FSC Search before visiting MeeSeva to confirm your card status is \"Active\".",
        "tipTe": "మీసేవకు వెళ్లే ముందే epds.telangana.gov.in లో మీ కార్డు \"Active\" గా ఉందో చూసుకోండి.",
        "when": {
          "fscService": [
            "addMember",
            "correction"
          ]
        }
      }
    ],
    "stepsJson": [
      {
        "order": 1,
        "titleEn": "Verify Existing Card Status on epds.telangana.gov.in",
        "titleTe": "epds.telangana.gov.in లో ప్రస్తుత కార్డు స్టేటస్ చూసుకోండి",
        "detailEn": "Check FSC Search to verify whether any member is already linked to another ration card.",
        "detailTe": "కుటుంబ సభ్యుల పేర్లు మరే ఇతర రేషన్ కార్డులో లేవని FSC సెర్చ్ ద్వారా నిర్ధారించుకోండి."
      },
      {
        "order": 2,
        "titleEn": "Submit FSC Application at MeeSeva Centre (₹80 Fee)",
        "titleTe": "మీసేవ కేంద్రంలో FSC దరఖాస్తు సమర్పించండి (₹80 ఫీజు)",
        "detailEn": "Request \"Civil Supplies — Food Security Card\" service, verify Aadhaar numbers and spellings, pay ₹80, and collect the MeeSeva receipt.",
        "detailTe": "మీసేవలో సివిల్ సప్లైస్ — FSC సేవ ఎంచుకుని, ఆధార్ నంబర్లు సరిచూసి ₹80 చెల్లించి రసీదు తీసుకోండి."
      },
      {
        "order": 3,
        "titleEn": "Complete Field Verification & Check EPDS Approval",
        "titleTe": "ఫీల్డ్ వెరిఫికేషన్ పూర్తి చేసి EPDS లో ఆమోదం తనిఖీ చేయండి",
        "detailEn": "Revenue / Assistant Supply Officer (ASO) verifies household eligibility. Track status on epds.telangana.gov.in using your Application ID.",
        "detailTe": "ASO / రెవెన్యూ అధికారి పరిశీలన తర్వాత epds.telangana.gov.in లో అప్లికేషన్ నంబర్‌తో ఆమోదం చూసుకోండి."
      }
    ],
    "rejectionTrapsJson": [
      {
        "id": "fsc-trap-duplicate-aadhaar",
        "titleEn": "Adding a Member Still Active on Parents’ Ration Card",
        "titleTe": "తల్లిదండ్రుల రేషన్ కార్డులో పేరు తొలగించకుండానే కొత్త కార్డులో చేర్చడం",
        "whyEn": "EPDS performs strict Aadhaar deduplication across Telangana and automatically rejects duplicate member additions.",
        "whyTe": "EPDS రాష్ట్రవ్యాప్తంగా ఆధార్ తనిఖీ చేస్తుంది; పాత కార్డులో పేరు అలాగే ఉంటే కొత్త దరఖాస్తు ఆటోమేటిక్‌గా తిరస్కరించబడుతుంది.",
        "fixEn": "Submit a member deletion request on the parent card first, wait for EPDS update, then apply for addition.",
        "fixTe": "ముందుగా పాత కార్డు నుండి పేరు తొలగించి, EPDS లో అప్‌డేట్ అయ్యాక కొత్త కార్డులో చేర్చండి.",
        "severity": "high"
      },
      {
        "id": "fsc-trap-ekyc",
        "titleEn": "Pending Ration Card e-KYC at Fair Price Shop",
        "titleTe": "రేషన్ షాప్‌లో కుటుంబ సభ్యుల e-KYC పూర్తి చేయకపోవడం",
        "whyEn": "Cards with incomplete biometric e-KYC risk temporary suspension during Civil Supplies audits.",
        "whyTe": "బయోమెట్రిక్ e-KYC పూర్తి చేయకపోతే సివిల్ సప్లైస్ తనిఖీల్లో కార్డు తాత్కాలికంగా నిలిపివేయబడవచ్చు.",
        "fixEn": "Ensure every active member completes thumbprint e-KYC at the nearest Telangana Fair Price Shop.",
        "fixTe": "సమీప రేషన్ దుకాణంలో కుటుంబ సభ్యులందరూ వేలిముద్ర e-KYC పూర్తి చేయండి.",
        "severity": "medium"
      }
    ],
    "isActive": true
  },
  {
    "id": "offline-21",
    "slug": "telangana-gruha-jyothi",
    "category": "ts-welfare",
    "titleEn": "Gruha Jyothi (200 Units Free Electricity)",
    "titleTe": "గృహ జ్యోతి (200 యూనిట్ల ఉచిత విద్యుత్)",
    "summaryEn": "Get a zero-rupee monthly electricity bill for domestic consumption up to 200 units under Telangana's Gruha Jyothi guarantee—open to eligible White Ration Card (FSC) owners and tenants (1 domestic meter per family).",
    "summaryTe": "తెలంగాణ గృహ జ్యోతి పథకం కింద అర్హులైన తెల్ల రేషన్ కార్డు (FSC) కుటుంబాలు & అద్దెదారులకు నెలకు 200 యూనిట్ల వరకు సున్నా కరెంట్ బిల్లు పొందే పూర్తి మార్గదర్శి.",
    "officialPortalUrl": "https://prajapalana.telangana.gov.in",
    "estimatedTimeEn": "15–30 days (reflected from next TGSPDCL/TGNPDCL billing cycle)",
    "estimatedTimeTe": "15–30 రోజులు (తదుపరి TGSPDCL/TGNPDCL బిల్లింగ్ సైకిల్ నుండి వర్తిస్తుంది)",
    "searchAliases": ["gruha jyothi", "200 units free", "zero bill", "tgspdcl", "tgnpdcl", "గృహ జ్యోతి"],
    "lastVerifiedAt": "2026-12-01T00:00:00.000Z",
    "decisionTreeJson": [
      {
        "id": "residenceType",
        "questionEn": "Do you live in your own house or a rented house?",
        "questionTe": "మీరు సొంత ఇంట్లో ఉంటున్నారా లేక అద్దె ఇంట్లోనా?",
        "options": [
          { "value": "owner", "labelEn": "Own House (Domestic Meter)", "labelTe": "సొంత ఇల్లు (డొమెస్టిక్ మీటర్)" },
          { "value": "tenant", "labelEn": "Rented House (Tenant with Domestic Meter)", "labelTe": "అద్దె ఇల్లు (డొమెస్టిక్ మీటర్ ఉన్న అద్దెదారు)" }
        ]
      },
      {
        "id": "appStatus",
        "questionEn": "Have you already submitted the Praja Palana application?",
        "questionTe": "మీరు ఇప్పటికే ప్రజా పాలన దరఖాస్తు సమర్పించారా?",
        "options": [
          { "value": "newOrFix", "labelEn": "Need to Apply / Link Meter USC No.", "labelTe": "కొత్త దరఖాస్తు / మీటర్ USC నంబర్ లింక్ చేయాలి" },
          { "value": "billNotZero", "labelEn": "Applied — Still Getting Non-Zero Bill", "labelTe": "దరఖాస్తు చేశాను — ఇంకా సున్నా బిల్లు రావడం లేదు" }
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
        "alternativesEn": ["EPDS FSC printout downloaded from epds.telangana.gov.in"],
        "alternativesTe": ["epds.telangana.gov.in నుండి డౌన్‌లోడ్ చేసిన FSC ప్రింటవుట్"],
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
        "alternativesEn": ["e-Aadhaar PDF printout"],
        "alternativesTe": ["e-Aadhaar PDF ప్రింటవుట్"],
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
        "alternativesEn": ["Meter Service Number / Unique Service Connection (USC) Number slip"],
        "alternativesTe": ["మీటర్ సర్వీస్ నంబర్ / USC నంబర్ స్లిప్"],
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
        "alternativesEn": ["Latest electricity bill of the rented portion (must have separate domestic meter)"],
        "alternativesTe": ["అద్దె ఇంటి విడి డొమెస్టిక్ మీటర్ కరెంట్ బిల్లు"],
        "tipEn": "Tenants are eligible even if the meter is in the landlord's name, provided the tenant has a Telangana FSC and a dedicated domestic meter.",
        "tipTe": "మీటర్ ఇంటి యజమాని పేరుమీద ఉన్నా, అద్దెదారుకు తెల్ల రేషన్ కార్డు & విడి మీటర్ ఉంటే గృహ జ్యోతి వర్తిస్తుంది.",
        "when": { "residenceType": ["tenant"] }
      },
      {
        "id": "gj-praja-receipt",
        "nameEn": "Praja Palana Acknowledgement Receipt (for Correction / Re-Linking)",
        "nameTe": "ప్రజా పాలన రసీదు (సవరణ / రీ-లింకింగ్ కోసం)",
        "required": true,
        "originalsNeeded": false,
        "attestationEn": "Original or photo of Praja Palana token number",
        "attestationTe": "ప్రజా పాలన టోకెన్ నంబర్ రసీదు",
        "alternativesEn": ["Mobile number used during Praja Palana entry"],
        "alternativesTe": ["ప్రజా పాలన నమోదులో ఇచ్చిన మొబైల్ నంబర్"],
        "tipEn": "Carry this to the Praja Palana Helpdesk at your MPDO / GHMC Circle / Municipal Office to fix wrong USC entries.",
        "tipTe": "తప్పు USC నంబర్ సవరించడానికి మీ MPDO / GHMC / మున్సిపల్ ప్రజా పాలన హెల్ప్‌డెస్క్‌కు ఈ రసీదు తీసుకెళ్లండి.",
        "when": { "appStatus": ["billNotZero"] }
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
    ],
    "isActive": true
  },
  {
    "id": "offline-22",
    "slug": "telangana-mahalakshmi-scheme",
    "category": "ts-welfare",
    "titleEn": "Mahalakshmi Scheme (₹500 LPG & Free Bus)",
    "titleTe": "మహాలక్ష్మి పథకం (₹500 గ్యాస్ & ఉచిత బస్సు)",
    "summaryEn": "Complete guide to both active Mahalakshmi benefits in Telangana: (1) instant zero-ticket TGSRTC bus travel for women, girls & transgenders with Telangana ID, and (2) ₹500 LPG cylinder subsidy for eligible White Ration Card families.",
    "summaryTe": "తెలంగాణ మహాలక్ష్మి పథకం రెండు ప్రయోజనాల పూర్తి మార్గదర్శి: (1) తెలంగాణ మహిళలు, బాలికలు & ట్రాన్స్‌జెండర్లకు ఉచిత TGSRTC బస్సు ప్రయాణం, (2) తెల్ల రేషన్ కార్డు కుటుంబాలకు ₹500 గ్యాస్ సబ్సిడీ.",
    "officialPortalUrl": "https://prajapalana.telangana.gov.in",
    "estimatedTimeEn": "Free Bus: Instant • ₹500 LPG Subsidy: 15–30 days after Praja Palana linking",
    "estimatedTimeTe": "ఉచిత బస్సు: తక్షణం • ₹500 గ్యాస్ సబ్సిడీ: ప్రజా పాలన లింకింగ్ తర్వాత 15–30 రోజులు",
    "searchAliases": ["mahalakshmi", "500 gas", "free bus", "tgsrtc", "lpg subsidy", "మహాలక్ష్మి"],
    "lastVerifiedAt": "2026-12-01T00:00:00.000Z",
    "decisionTreeJson": [
      {
        "id": "benefitTrack",
        "questionEn": "Which Mahalakshmi benefit do you need?",
        "questionTe": "మీకు ఏ మహాలక్ష్మి ప్రయోజనం కావాలి?",
        "options": [
          { "value": "lpg", "labelEn": "₹500 LPG Gas Cylinder Subsidy", "labelTe": "₹500 గ్యాస్ సిలిండర్ సబ్సిడీ" },
          { "value": "bus", "labelEn": "Free TGSRTC Bus Travel (Zero Ticket)", "labelTe": "ఉచిత TGSRTC బస్సు ప్రయాణం (జీరో టికెట్)" }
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
        "alternativesEn": ["School/College ID + Aadhaar copy for young girls"],
        "alternativesTe": ["చిన్న బాలికలకు స్కూల్/కాలేజీ ఐడి + ఆధార్"],
        "tipEn": "Valid on TGSRTC Palle Velugu, Express, City Ordinary, and Metro Express buses within Telangana borders.",
        "tipTe": "తెలంగాణ పరిధిలోని పల్లె వెలుగు, ఎక్స్‌ప్రెస్, సిటీ ఆర్డినరీ & మెట్రో ఎక్స్‌ప్రెస్ బస్సుల్లో వర్తిస్తుంది.",
        "when": { "benefitTrack": ["bus"] }
      },
      {
        "id": "maha-lpg-fsc",
        "nameEn": "Telangana White Ration Card / Food Security Card (FSC)",
        "nameTe": "తెలంగాణ తెల్ల రేషన్ కార్డు (FSC)",
        "required": true,
        "originalsNeeded": false,
        "attestationEn": "Active FSC card with applicant listed as family member",
        "attestationTe": "దరఖాస్తుదారు పేరు ఉన్న యాక్టివ్ FSC కార్డు",
        "alternativesEn": ["EPDS FSC printout from epds.telangana.gov.in"],
        "alternativesTe": ["epds.telangana.gov.in ప్రింటవుట్"],
        "tipEn": "Annual eligible cylinder quota is based on the household's average past 3-year LPG refill consumption.",
        "tipTe": "కుటుంబ గత 3 ఏళ్ల సగటు గ్యాస్ వినియోగం ప్రకారం సబ్సిడీ సిలిండర్ల సంఖ్య నిర్ణయిస్తారు.",
        "when": { "benefitTrack": ["lpg"] }
      },
      {
        "id": "maha-lpg-book",
        "nameEn": "Active Domestic LPG Consumer Number / Gas Passbook (Indane / HP / BharatGas)",
        "nameTe": "యాక్టివ్ డొమెస్టిక్ LPG కన్స్యూమర్ నంబర్ / గ్యాస్ పాస్‌బుక్",
        "required": true,
        "originalsNeeded": false,
        "attestationEn": "Must have Aadhaar e-KYC completed at your gas agency",
        "attestationTe": "మీ గ్యాస్ ఏజెన్సీలో ఆధార్ e-KYC పూర్తయి ఉండాలి",
        "alternativesEn": ["Latest LPG cash memo showing 17-digit LPG ID"],
        "alternativesTe": ["17-అంకెల LPG ఐడి ఉన్న తాజా గ్యాస్ బిల్లు"],
        "tipEn": "Complete biometric e-KYC at your Indane/HP/BharatGas agency so DBT subsidy never bounces.",
        "tipTe": "సబ్సిడీ ఆగిపోకుండా ఉండటానికి మీ గ్యాస్ ఏజెన్సీలో బయోమెట్రిక్ e-KYC పూర్తి చేయండి.",
        "when": { "benefitTrack": ["lpg"] }
      },
      {
        "id": "maha-lpg-bank",
        "nameEn": "Aadhaar-Seeded (NPCI DBT) Bank Account of the LPG Connection Holder",
        "nameTe": "LPG కనెక్షన్ దారుని ఆధార్-సీడెడ్ (NPCI DBT) బ్యాంక్ ఖాతా",
        "required": true,
        "originalsNeeded": false,
        "attestationEn": "Must be active for PAHAL / DBTL LPG subsidy credit",
        "attestationTe": "PAHAL / DBTL సబ్సిడీ జమకు యాక్టివ్‌గా ఉండాలి",
        "alternativesEn": ["India Post Payments Bank (IPPB) Aadhaar-linked account"],
        "alternativesTe": ["ఇండియా పోస్ట్ పేమెంట్స్ బ్యాంక్ (IPPB) ఖాతా"],
        "tipEn": "The subsidy difference between the market refill price and ₹500 is credited directly via DBT after cylinder delivery.",
        "tipTe": "సిలిండర్ డెలివరీ అయ్యాక ₹500 పోను మిగిలిన సబ్సిడీ మొత్తం నేరుగా బ్యాంక్ ఖాతాలో జమ అవుతుంది.",
        "when": { "benefitTrack": ["lpg"] }
      }
    ],
    "stepsJson": [
      {
        "order": 1,
        "titleEn": "Board Any Eligible TGSRTC Bus & Show Telangana Photo ID",
        "titleTe": "అర్హమైన TGSRTC బస్సు ఎక్కి తెలంగాణ ఐడి చూపండి",
        "detailEn": "Show your original Telangana Aadhaar / Voter ID / DL to the conductor and collect your ₹0 Zero Ticket (keep it until you alight).",
        "detailTe": "కండక్టర్‌కు ఒరిజినల్ తెలంగాణ ఆధార్/ఓటర్ ఐడి చూపి ₹0 జీరో టికెట్ తీసుకోండి (దిగే వరకు జాగ్రత్తగా ఉంచుకోండి).",
        "when": { "benefitTrack": ["bus"] }
      },
      {
        "order": 1,
        "titleEn": "Complete LPG Biometric e-KYC & Verify Praja Palana Entry",
        "titleTe": "గ్యాస్ ఏజెన్సీలో e-KYC పూర్తి చేసి ప్రజా పాలన స్టేటస్ చూడండి",
        "detailEn": "Ensure your LPG connection has active Aadhaar e-KYC at your distributor and verify your Praja Palana application on prajapalana.telangana.gov.in.",
        "detailTe": "మీ గ్యాస్ ఏజెన్సీలో e-KYC పూర్తి చేసి prajapalana.telangana.gov.in లో మీ దరఖాస్తు స్టేటస్ సరిచూసుకోండి.",
        "when": { "benefitTrack": ["lpg"] }
      },
      {
        "order": 2,
        "titleEn": "Update Missing LPG Consumer ID at MPDO / Municipal Praja Palana Desk",
        "titleTe": "MPDO / మున్సిపల్ ప్రజా పాలన కేంద్రంలో LPG నంబర్ అప్‌డేట్ చేయండి",
        "detailEn": "If your LPG subsidy hasn't credited, visit your local MPDO / GHMC Circle Praja Palana desk with your White Ration Card, Aadhaar, and LPG passbook to link the exact 17-digit LPG ID.",
        "detailTe": "సబ్సిడీ రాకపోతే తెల్ల రేషన్ కార్డు, ఆధార్, గ్యాస్ పాస్‌బుక్‌తో MPDO / GHMC ప్రజా పాలన డెస్క్‌లో 17-అంకెల LPG ఐడి లింక్ చేయించండి.",
        "when": { "benefitTrack": ["lpg"] }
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
    ],
    "isActive": true
  },
  {
    "id": "offline-23",
    "slug": "telangana-indiramma-indlu",
    "category": "ts-welfare",
    "titleEn": "Indiramma Indlu Housing Scheme",
    "titleTe": "ఇందిరమ్మ ఇండ్లు గృహ నిర్మాణ పథకం",
    "summaryEn": "Apply and track ₹5 lakh staged housing construction assistance across 4 milestones (foundation, walls/plinth, roof slab, completion) for eligible Telangana own-plot (L1) and landless (L2) homeless families.",
    "summaryTe": "అర్హులైన సొంత స్థలం (L1) మరియు భూమి లేని (L2) తెలంగాణ కుటుంబాలకు 4 దశల్లో ₹5 లక్షల ఇందిరమ్మ ఇండ్ల నిర్మాణ సాయం పొందే పూర్తి మార్గదర్శి.",
    "officialPortalUrl": "https://indirammaindlu.telangana.gov.in",
    "estimatedTimeEn": "30–60 days (Gram Sabha / Ward verification & sanction)",
    "estimatedTimeTe": "30–60 రోజులు (గ్రామ సభ / వార్డ్ పరిశీలన & మంజూరు)",
    "searchAliases": ["indiramma indlu", "indiramma housing", "5 lakh house", "ఇందిరమ్మ ఇండ్లు"],
    "lastVerifiedAt": "2026-12-01T00:00:00.000Z",
    "decisionTreeJson": [
      {
        "id": "plotStatus",
        "questionEn": "Which beneficiary category applies to your family?",
        "questionTe": "మీ కుటుంబం ఏ కేటగిరీలోకి వస్తుంది?",
        "options": [
          { "value": "l1_own_plot", "labelEn": "L1 — Own Residential Plot (Need ₹5L Build Grant)", "labelTe": "L1 — సొంత స్థలం ఉంది (₹5 లక్షల నిర్మాణ సాయం)" },
          { "value": "l2_landless", "labelEn": "L2 — Landless / Homeless (Need House Site + ₹5L)", "labelTe": "L2 — స్థలం లేని నిరుపేదలు (స్థలం + ₹5 లక్షలు)" }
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
        "alternativesEn": ["Aadhaar-linked mobile number used during Praja Palana"],
        "alternativesTe": ["ప్రజా పాలన నమోదులో ఇచ్చిన మొబైల్ నంబర్"],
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
        "alternativesEn": ["Post Office Savings / IPPB Aadhaar-linked account"],
        "alternativesTe": ["పోస్టాఫీసు / IPPB ఆధార్ లింక్ ఖాతా"],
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
        "alternativesEn": ["Registered Sale Deed, Gift Deed, or Municipal Assessment"],
        "alternativesTe": ["సేల్ డీడ్, గిఫ్ట్ డీడ్ లేదా మున్సిపల్ అసెస్‌మెంట్"],
        "tipEn": "Sanctioned plinth area must be at least 400 sq ft (and within prescribed scheme norms) with kitchen and toilet.",
        "tipTe": "ఇంటి నిర్మాణం కనీసం 400 చ.అ. (వంటగది & మరుగుదొడ్డితో) నిబంధనల ప్రకారం ఉండాలి.",
        "when": { "plotStatus": ["l1_own_plot"] }
      },
      {
        "id": "ind-landless-proof",
        "nameEn": "Current Residence Proof & Homeless Self-Declaration (for L2 List)",
        "nameTe": "ప్రస్తుత నివాస రుజువు & స్థలం లేని స్వీయ ధృవీకరణ (L2 జాబితా కోసం)",
        "required": true,
        "originalsNeeded": false,
        "attestationEn": "Verified during Gram Sabha / Ward Sabha Indiramma Committee scrutiny",
        "attestationTe": "గ్రామ సభ / వార్డ్ సభ ఇందిరమ్మ కమిటీ పరిశీలనలో ధృవీకరించబడుతుంది",
        "alternativesEn": ["Rental receipt / thatched hut verification photo taken by official surveyor"],
        "alternativesTe": ["అద్దె రసీదు / అధికారుల సర్వే ఫోటో"],
        "tipEn": "Do not pay any third party promising L2 house site allotment—lists are finalized only in public Gram/Ward Sabhas.",
        "tipTe": "L2 స్థలం ఇప్పిస్తామని డబ్బులు అడిగే ఏజెంట్లను నమ్మకండి—జాబితాలు గ్రామ/వార్డ్ సభల్లోనే ఖరారు అవుతాయి.",
        "when": { "plotStatus": ["l2_landless"] }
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
    ],
    "isActive": true
  },
  {
    "id": "offline-24",
    "slug": "telangana-kalyana-lakshmi",
    "category": "ts-welfare",
    "titleEn": "Kalyana Lakshmi / Shaadi Mubarak",
    "titleTe": "కల్యాణ లక్ష్మి / షాదీ ముబారక్",
    "summaryEn": "Apply online on Telangana ePASS for ₹1,00,116 one-time marriage financial assistance for eligible Telangana brides aged 18+ from SC, ST, BC, EBC, and Minority families with annual income ≤ ₹2 lakh.",
    "summaryTe": "వార్షిక ఆదాయం ₹2 లక్షల లోపు ఉన్న SC, ST, BC, EBC & మైనారిటీ కుటుంబాల 18+ తెలంగాణ వధువులకు ePASS ద్వారా ₹1,00,116 వివాహ సాయం పొందే పూర్తి మార్గదర్శి.",
    "officialPortalUrl": "https://telanganaepass.cgg.gov.in",
    "estimatedTimeEn": "30–60 days (Mandal Tahsildar verification & bank DBT)",
    "estimatedTimeTe": "30–60 రోజులు (తహసీల్దార్ విచారణ & బ్యాంక్ DBT)",
    "searchAliases": ["kalyana lakshmi", "shaadi mubarak", "100116", "కల్యాణ లక్ష్మి", "షాదీ ముబారక్"],
    "lastVerifiedAt": "2026-12-01T00:00:00.000Z",
    "decisionTreeJson": [
      {
        "id": "community",
        "questionEn": "Which scheme track applies to the bride?",
        "questionTe": "వధువుకు ఏ పథకం విభాగం వర్తిస్తుంది?",
        "options": [
          { "value": "kalyanaLakshmi", "labelEn": "Kalyana Lakshmi (SC / ST / BC / EBC)", "labelTe": "కల్యాణ లక్ష్మి (SC / ST / BC / EBC)" },
          { "value": "shaadiMubarak", "labelEn": "Shaadi Mubarak (Minority Communities)", "labelTe": "షాదీ ముబారక్ (మైనారిటీ వర్గాలు)" }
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
        "alternativesEn": ["MeeSeva Birth Certificate or Government Hospital Age Certificate if illiterate"],
        "alternativesTe": ["చదువుకోని వారికి మీసేవ జనన పత్రం లేదా ప్రభుత్వ ఆసుపత్రి వయస్సు పత్రం"],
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
        "alternativesEn": ["MeeSeva EBC Certificate for General/EBC applicants"],
        "alternativesTe": ["EBC అభ్యర్థులకు మీసేవ EBC ధృవీకరణ పత్రం"],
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
        "alternativesEn": ["Sub-Registrar Marriage Registration Certificate or Nikahnama"],
        "alternativesTe": ["సబ్-రిజిస్ట్రార్ మ్యారేజ్ సర్టిఫికేట్ లేదా నిఖానామా"],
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
        "alternativesEn": ["Bride's own bank passbook with mother's Death Certificate if mother is not alive"],
        "alternativesTe": ["తల్లి లేని పక్షంలో తల్లి మరణ పత్రంతో పాటు వధువు బ్యాంక్ పాస్‌బుక్"],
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
    ],
    "isActive": true
  },
  {
    "id": "offline-25",
    "slug": "telangana-cheyutha-pension",
    "category": "ts-welfare",
    "titleEn": "Cheyutha (Aasara) Social Security Pensions",
    "titleTe": "చేయూత (ఆసరా) సామాజిక భద్రతా పింఛన్లు",
    "summaryEn": "Monthly Telangana social security pensions via SERP / Cheyutha: ₹2,016/month for senior citizens (57+), widows, single women, weavers, toddy tappers & beedi workers, and ₹4,016/month for Persons with Disabilities (SADAREM/UDID).",
    "summaryTe": "తెలంగాణ చేయూత (ఆసరా) కింద వృద్ధులు (57+), వితంతువులు, ఒంటరి మహిళలు, చేనేత, గీత, బీడీ కార్మికులకు నెలకు ₹2,016 & దివ్యాంగులకు (SADAREM/UDID) ₹4,016 పింఛన్ మార్గదర్శి.",
    "officialPortalUrl": "https://cheyutha.telangana.gov.in",
    "estimatedTimeEn": "30 days (Gram Panchayat / Ward & MPDO verification)",
    "estimatedTimeTe": "30 రోజులు (గ్రామ పంచాయతీ / వార్డ్ & MPDO విచారణ)",
    "searchAliases": ["cheyutha", "aasara", "old age pension", "widow pension", "sadarem", "చేయూత", "ఆసరా"],
    "lastVerifiedAt": "2026-12-01T00:00:00.000Z",
    "decisionTreeJson": [
      {
        "id": "pensionType",
        "questionEn": "Which Cheyutha (Aasara) pension category applies?",
        "questionTe": "ఏ చేయూత (ఆసరా) పింఛన్ కేటగిరీ వర్తిస్తుంది?",
        "options": [
          { "value": "oldAge", "labelEn": "Old Age (57+ Years — ₹2,016/mo)", "labelTe": "వృద్ధాప్య పింఛన్ (57+ ఏళ్లు — ₹2,016/నెల)" },
          { "value": "widowSingle", "labelEn": "Widow / Single Woman (₹2,016/mo)", "labelTe": "వితంతువు / ఒంటరి మహిళ (₹2,016/నెల)" },
          { "value": "pwd", "labelEn": "Persons with Disabilities — Divyangjan (₹4,016/mo)", "labelTe": "దివ్యాంగుల పింఛన్ (₹4,016/నెల)" },
          { "value": "artisan", "labelEn": "Weaver / Toddy Tapper / Beedi / Dialysis (₹2,016/mo)", "labelTe": "చేనేత / గీత / బీడీ / డయాలసిస్ (₹2,016/నెల)" }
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
        "alternativesEn": ["Voter ID + Income Certificate (≤ ₹1.5L rural / ₹2L urban) if FSC pending"],
        "alternativesTe": ["FSC లేకపోతే ఓటర్ ఐడి + ఆదాయ పత్రం (గ్రామీణ ≤ ₹1.5L / పట్టణ ≤ ₹2L)"],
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
        "alternativesEn": ["India Post Payments Bank (IPPB) biometric doorstep account"],
        "alternativesTe": ["ఇండియా పోస్ట్ పేమెంట్స్ బ్యాంక్ (IPPB) ఖాతా"],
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
        "alternativesEn": ["Court Divorce / Separation order for single women (aged 18+ rural / 30+ unmarried)"],
        "alternativesTe": ["ఒంటరి మహిళలకు కోర్టు విడాకుల/వేరుపడిన పత్రం"],
        "tipEn": "Widows of any age (18+) are eligible without waiting for age 57.",
        "tipTe": "వితంతువులకు 57 ఏళ్ల నిబంధన లేదు—18 ఏళ్లు నిండిన వారందరూ అర్హులు.",
        "when": { "pensionType": ["widowSingle"] }
      },
      {
        "id": "chy-sadarem",
        "nameEn": "SADAREM / UDID Disability Certificate (≥ 40% Disability)",
        "nameTe": "సదరం (SADAREM) / UDID దివ్యాంగ ధృవీకరణ పత్రం (≥ 40%)",
        "required": true,
        "originalsNeeded": true,
        "attestationEn": "Government Medical Board issued SADAREM certificate (no age limit)",
        "attestationTe": "ప్రభుత్వ మెడికల్ బోర్డ్ జారీ చేసిన సదరం (SADAREM) సర్టిఫికేట్",
        "alternativesEn": ["UDID card downloaded from swavlambancard.gov.in"],
        "alternativesTe": ["swavlambancard.gov.in నుండి డౌన్‌లోడ్ చేసిన UDID కార్డు"],
        "tipEn": "Eligible Divyangjan beneficiaries receive ₹4,016/month with no lower age limit.",
        "tipTe": "అర్హులైన దివ్యాంగులకు వయస్సు పరిమితి లేకుండా నెలకు ₹4,016 పింఛన్ అందుతుంది.",
        "when": { "pensionType": ["pwd"] }
      },
      {
        "id": "chy-artisan-proof",
        "nameEn": "Cooperative Society / PF / Govt Hospital Dialysis Certificate",
        "nameTe": "సహకార సంఘం / PF / ప్రభుత్వ ఆసుపత్రి డయాలసిస్ ధృవీకరణ పత్రం",
        "required": true,
        "originalsNeeded": true,
        "attestationEn": "Issued by Handloom/Excise/Labour Dept or Aarogyasri Dialysis Centre",
        "attestationTe": "చేనేత/ఎక్సైజ్/లేబర్ శాఖ లేదా ఆరోగ్యశ్రీ డయాలసిస్ కేంద్రం జారీ చేసిన పత్రం",
        "alternativesEn": ["Beedi Worker PF Account Slip / Weaver ID Card"],
        "alternativesTe": ["బీడీ కార్మికుల PF స్లిప్ / చేనేత ఐడి కార్డు"],
        "tipEn": "Age eligibility is 50+ for weavers and toddy tappers; no age limit for dialysis patients.",
        "tipTe": "చేనేత & గీత కార్మికులకు 50+ ఏళ్లు; డయాలసిస్ రోగులకు వయస్సు పరిమితి లేదు.",
        "when": { "pensionType": ["artisan"] }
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
    ],
    "isActive": true
  },
  {
    "id": "offline-26",
    "slug": "telangana-rythu-bharosa",
    "category": "ts-welfare",
    "titleEn": "Rythu Bharosa (Farmer Investment Support)",
    "titleTe": "రైతు భరోసా (వ్యవసాయ పెట్టుబడి సాయం)",
    "summaryEn": "₹12,000/acre/year (₹6,000 Vanakalam + ₹6,000 Yasangi, ₹150/gunta) automatic DBT for Telangana cultivable agricultural landholders on Bhu Bharati and ROFR patta holders—no separate application needed.",
    "summaryTe": "భూ భారతి పోర్టల్‌లో ఉన్న తెలంగాణ సాగు భూమి రైతులు & ROFR పట్టాదారులకు ఎకరాకు ఏటా ₹12,000 (వానాకాలం ₹6,000 + యాసంగి ₹6,000) ఆటోమేటిక్ DBT మార్గదర్శి.",
    "officialPortalUrl": "https://rythubharosa.telangana.gov.in",
    "estimatedTimeEn": "Seasonal DBT (Vanakalam & Yasangi cycles)",
    "estimatedTimeTe": "సీజనల్ DBT (వానాకాలం & యాసంగి సీజన్లలో)",
    "searchAliases": ["rythu bharosa", "rythu bandhu", "bhu bharati", "rofr patta", "రైతు భరోసా"],
    "lastVerifiedAt": "2026-12-01T00:00:00.000Z",
    "decisionTreeJson": [
      {
        "id": "farmerType",
        "questionEn": "Which farmer / agricultural category applies to you?",
        "questionTe": "మీరు ఏ వ్యవసాయ కేటగిరీలోకి వస్తారు?",
        "options": [
          { "value": "pattadar", "labelEn": "Cultivable Landholder (Bhu Bharati Passbook)", "labelTe": "సాగు భూమి పట్టాదారు (భూ భారతి పాస్‌బుక్)" },
          { "value": "rofr", "labelEn": "ROFR Forest Patta Holder", "labelTe": "ROFR పోడు భూమి పట్టాదారు" },
          { "value": "landlessLabour", "labelEn": "Landless Agri-Labourer (Indiramma Aatmeeya Bharosa)", "labelTe": "భూమి లేని వ్యవసాయ కూలీ (ఇందిరమ్మ ఆత్మీయ భరోసా)" }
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
        "alternativesEn": ["ROFR Forest Rights Patta issued by Tribal Welfare / ITDA"],
        "alternativesTe": ["గిరిజన సంక్షేమ శాఖ / ITDA జారీ చేసిన ROFR పట్టా"],
        "tipEn": "No separate application is required—eligible acres are pulled directly from Bhu Bharati revenue records each season.",
        "tipTe": "ప్రత్యేక దరఖాస్తు అవసరం లేదు—భూ భారతి రికార్డుల నుండి అర్హత గల ఎకరాలకు ఆటోమేటిక్‌గా జమ అవుతుంది.",
        "when": { "farmerType": ["pattadar", "rofr"] }
      },
      {
        "id": "rb-aadhaar-npci",
        "nameEn": "Aadhaar Card & Active NPCI-Seeded Bank Account",
        "nameTe": "ఆధార్ కార్డు & యాక్టివ్ NPCI-సీడెడ్ బ్యాంక్ ఖాతా",
        "required": true,
        "originalsNeeded": false,
        "attestationEn": "Aadhaar number must match Pattadar Passbook & active bank DBT seeding",
        "attestationTe": "పాస్‌బుక్‌లోని ఆధార్ & బ్యాంక్ NPCI సీడింగ్ ఒకేలా ఉండాలి",
        "alternativesEn": ["Submit updated bank passbook to Village Agriculture Extension Officer (AEO)"],
        "alternativesTe": ["బ్యాంక్ ఖాతా మారితే గ్రామ వ్యవసాయ విస్తరణ అధికారి (AEO) కు పాస్‌బుక్ ఇవ్వండి"],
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
        "alternativesEn": ["Check rural landless labourer eligibility with Panchayat Secretary / MPDO"],
        "alternativesTe": ["గ్రామ పంచాయతీ సెక్రటరీ / MPDO వద్ద జాబితా తనిఖీ చేసుకోండి"],
        "tipEn": "Landless rural agricultural labourer families receive ₹12,000/year under the companion Indiramma Aatmeeya Bharosa scheme.",
        "tipTe": "భూమి లేని గ్రామీణ వ్యవసాయ కూలీలకు ఇందిరమ్మ ఆత్మీయ భరోసా కింద ఏటా ₹12,000 అందుతుంది.",
        "when": { "farmerType": ["landlessLabour"] }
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
    ],
    "isActive": true
  },
  {
    "id": "offline-27",
    "slug": "telangana-rajiv-yuva-vikasam",
    "category": "ts-welfare",
    "titleEn": "Rajiv Yuva Vikasam (Self-Employment Loan)",
    "titleTe": "రాజీవ్ యువ వికాసం (స్వయం ఉపాధి రుణం)",
    "summaryEn": "Apply via Telangana OBMMS for subsidized self-employment loans up to ₹4 lakh (60%–100% subsidy tiers) for unemployed SC, ST, BC, Minority, and EBC/EWS youth aged 21–55 (non-agri) / 21–60 (agri).",
    "summaryTe": "SC, ST, BC, మైనారిటీ & EBC/EWS నిరుద్యోగ యువత (21–55 ఏళ్లు నాన్-అగ్రి / 21–60 అగ్రి) కోసం OBMMS ద్వారా ₹4 లక్షల వరకు రాయితీ స్వయం ఉపాధి రుణ మార్గదర్శి.",
    "officialPortalUrl": "https://tgobmmsnew.cgg.gov.in",
    "estimatedTimeEn": "30–60 days (Mandal/Municipal screening & bank sanction)",
    "estimatedTimeTe": "30–60 రోజులు (మండల/మున్సిపల్ పరిశీలన & బ్యాంక్ మంజూరు)",
    "searchAliases": ["rajiv yuva vikasam", "obmms", "tgobmms", "youth loan", "రాజీవ్ యువ వికాసం"],
    "lastVerifiedAt": "2026-12-01T00:00:00.000Z",
    "decisionTreeJson": [
      {
        "id": "loanTier",
        "questionEn": "Which unit cost / subsidy loan category are you targeting?",
        "questionTe": "మీరు ఏ యూనిట్ వ్యయం / రాయితీ రుణ కేటగిరీకి దరఖాస్తు చేస్తున్నారు?",
        "options": [
          { "value": "cat1", "labelEn": "Category I (Up to ₹1 Lakh — 80%–100% Subsidy)", "labelTe": "కేటగిరీ I (₹1 లక్ష వరకు — 80%–100% రాయితీ)" },
          { "value": "cat2", "labelEn": "Category II (₹1L – ₹2 Lakh — 70% Subsidy)", "labelTe": "కేటగిరీ II (₹1L – ₹2 లక్షలు — 70% రాయితీ)" },
          { "value": "cat3", "labelEn": "Category III (₹2L – ₹4 Lakh — 60% Subsidy)", "labelTe": "కేటగిరీ III (₹2L – ₹4 లక్షలు — 60% రాయితీ)" }
        ]
      },
      {
        "id": "sector",
        "questionEn": "Is your proposed unit Non-Agricultural or Agricultural?",
        "questionTe": "మీరు పెట్టబోయే యూనిట్ నాన్-అగ్రికల్చర్ లేక వ్యవసాయ అనుబంధమా?",
        "options": [
          { "value": "nonAgri", "labelEn": "Non-Agri Shop / Service / Transport (Age 21–55)", "labelTe": "నాన్-అగ్రి షాప్ / సర్వీస్ / రవాణా (21–55 ఏళ్లు)" },
          { "value": "agri", "labelEn": "Agri-Allied / Dairy / Minor Irrigation (Age 21–60)", "labelTe": "వ్యవసాయ అనుబంధ / డెయిరీ (21–60 ఏళ్లు)" }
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
        "alternativesEn": ["MeeSeva Income Certificate (≤ ₹1.5L rural / ₹2L urban) if Ration Card unavailable"],
        "alternativesTe": ["రేషన్ కార్డు లేకపోతే మీసేవ ఆదాయ పత్రం (గ్రామీణ ≤ ₹1.5L / పట్టణ ≤ ₹2L)"],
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
        "alternativesEn": ["Integrated Community Certificate from Telangana MeeSeva"],
        "alternativesTe": ["తెలంగాణ మీసేవ ఇంటిగ్రేటెడ్ కుల ధృవీకరణ పత్రం"],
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
        "alternativesEn": ["Driving Licence copy if applying for transport/auto/cab unit"],
        "alternativesTe": ["రవాణా/ఆటో యూనిట్‌కు డ్రైవింగ్ లైసెన్స్ కాపీ జతచేయాలి"],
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
        "alternativesEn": ["Gram Panchayat endorsement for allied animal husbandry unit"],
        "alternativesTe": ["పశుపోషణ యూనిట్‌కు గ్రామ పంచాయతీ ధృవీకరణ"],
        "tipEn": "Age limit is relaxed up to 60 years for agricultural allied units (vs. 55 for non-agri).",
        "tipTe": "వ్యవసాయ అనుబంధ యూనిట్లకు గరిష్ట వయస్సు 60 ఏళ్లు (నాన్-అగ్రికి 55 ఏళ్లు).",
        "when": { "sector": ["agri"] }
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
    ],
    "isActive": true
  }
];
