export type CenterType = 'PSK' | 'RTA' | 'MEESEVA' | 'GHMC' | 'VOTER_ERO' | 'HOSPITAL_ABHA';

export interface OfficialCenter {
  id: string;
  nameEn: string;
  nameTe: string;
  centerType: CenterType;
  area: string;
  city: string;
  pincode: string;
  lat: number;
  lng: number;
  timingsEn: string;
  timingsTe: string;
  mapsQuery: string;
}

export interface CenterWithDistance extends OfficialCenter {
  distanceKm: number;
}

export const AREA_PRESETS = [
  'Madhapur / Kondapur',
  'Ameerpet / Begumpet',
  'Secunderabad',
  'Uppal / LB Nagar',
  'Kukatpally',
  'Attapur / Mehdipatnam',
  'Warangal / Karimnagar',
] as const;

const CENTER_TYPE_SEARCH_LABELS: Record<CenterType, string> = {
  PSK: 'Passport Seva Kendra',
  RTA: 'Telangana RTA Office',
  MEESEVA: 'Telangana MeeSeva Centre',
  GHMC: 'GHMC Circle Office',
  VOTER_ERO: 'Voter Registration ERO Office',
  HOSPITAL_ABHA: 'Telangana Aarogyasri Government Hospital',
};

const OFFICIAL_CENTERS: readonly OfficialCenter[] = [
  // Passport Seva Kendras (PSK)
  {
    id: 'psk-begumpet',
    nameEn: 'Passport Seva Kendra — Begumpet',
    nameTe: 'పాస్‌పోర్ట్ సేవా కేంద్రం — బేగంపేట్',
    centerType: 'PSK',
    area: 'Begumpet',
    city: 'Hyderabad',
    pincode: '500016',
    lat: 17.4435,
    lng: 78.4631,
    timingsEn: 'Mon–Fri, 9:00 AM – 4:30 PM',
    timingsTe: 'సోమ–శుక్ర, ఉదయం 9:00 – సా. 4:30',
    mapsQuery: 'Passport Seva Kendra Begumpet Hyderabad',
  },
  {
    id: 'psk-ameerpet',
    nameEn: 'Passport Seva Kendra — Ameerpet',
    nameTe: 'పాస్‌పోర్ట్ సేవా కేంద్రం — అమీర్‌పేట్',
    centerType: 'PSK',
    area: 'Ameerpet',
    city: 'Hyderabad',
    pincode: '500016',
    lat: 17.4375,
    lng: 78.4483,
    timingsEn: 'Mon–Fri, 9:00 AM – 4:30 PM',
    timingsTe: 'సోమ–శుక్ర, ఉదయం 9:00 – సా. 4:30',
    mapsQuery: 'Passport Seva Kendra Ameerpet Hyderabad',
  },
  {
    id: 'psk-tolichowki',
    nameEn: 'Passport Seva Kendra — Tolichowki',
    nameTe: 'పాస్‌పోర్ట్ సేవా కేంద్రం — టోలిచౌకి',
    centerType: 'PSK',
    area: 'Tolichowki / Mehdipatnam',
    city: 'Hyderabad',
    pincode: '500008',
    lat: 17.3998,
    lng: 78.4143,
    timingsEn: 'Mon–Fri, 9:00 AM – 4:30 PM',
    timingsTe: 'సోమ–శుక్ర, ఉదయం 9:00 – సా. 4:30',
    mapsQuery: 'Passport Seva Kendra Tolichowki Hyderabad',
  },
  {
    id: 'psk-karimnagar',
    nameEn: 'Passport Seva Kendra — Karimnagar',
    nameTe: 'పాస్‌పోర్ట్ సేవా కేంద్రం — కరీంనగర్',
    centerType: 'PSK',
    area: 'Karimnagar',
    city: 'Karimnagar',
    pincode: '505001',
    lat: 18.4386,
    lng: 79.1288,
    timingsEn: 'Mon–Fri, 9:00 AM – 4:30 PM',
    timingsTe: 'సోమ–శుక్ర, ఉదయం 9:00 – సా. 4:30',
    mapsQuery: 'Passport Seva Kendra Karimnagar Telangana',
  },
  {
    id: 'psk-nizamabad',
    nameEn: 'Passport Seva Kendra — Nizamabad',
    nameTe: 'పాస్‌పోర్ట్ సేవా కేంద్రం — నిజామాబాద్',
    centerType: 'PSK',
    area: 'Nizamabad',
    city: 'Nizamabad',
    pincode: '503001',
    lat: 18.6725,
    lng: 78.0941,
    timingsEn: 'Mon–Fri, 9:00 AM – 4:30 PM',
    timingsTe: 'సోమ–శుక్ర, ఉదయం 9:00 – సా. 4:30',
    mapsQuery: 'Passport Seva Kendra Nizamabad Telangana',
  },

  // Telangana RTA Offices
  {
    id: 'rta-khairatabad',
    nameEn: 'RTA Central Zone — Khairatabad',
    nameTe: 'RTA సెంట్రల్ జోన్ — ఖైరతాబాద్',
    centerType: 'RTA',
    area: 'Khairatabad / Ameerpet',
    city: 'Hyderabad',
    pincode: '500004',
    lat: 17.4114,
    lng: 78.4609,
    timingsEn: 'Mon–Sat, 10:00 AM – 5:00 PM',
    timingsTe: 'సోమ–శని, ఉదయం 10:00 – సా. 5:00',
    mapsQuery: 'RTA Office Khairatabad Hyderabad',
  },
  {
    id: 'rta-kondapur',
    nameEn: 'RTA West Zone — Kondapur',
    nameTe: 'RTA వెస్ట్ జోన్ — కొండాపూర్',
    centerType: 'RTA',
    area: 'Kondapur / Madhapur',
    city: 'Hyderabad',
    pincode: '500084',
    lat: 17.4622,
    lng: 78.3568,
    timingsEn: 'Mon–Sat, 10:00 AM – 5:00 PM',
    timingsTe: 'సోమ–శని, ఉదయం 10:00 – సా. 5:00',
    mapsQuery: 'RTA Office Kondapur Hyderabad',
  },
  {
    id: 'rta-uppal',
    nameEn: 'RTA East Zone — Uppal',
    nameTe: 'RTA ఈస్ట్ జోన్ — ఉప్పల్',
    centerType: 'RTA',
    area: 'Uppal / LB Nagar',
    city: 'Hyderabad',
    pincode: '500039',
    lat: 17.4058,
    lng: 78.5591,
    timingsEn: 'Mon–Sat, 10:00 AM – 5:00 PM',
    timingsTe: 'సోమ–శని, ఉదయం 10:00 – సా. 5:00',
    mapsQuery: 'RTA Office Uppal Hyderabad',
  },
  {
    id: 'rta-trimulgherry',
    nameEn: 'RTA North Zone — Trimulgherry',
    nameTe: 'RTA నార్త్ జోన్ — తిరుమలగిరి',
    centerType: 'RTA',
    area: 'Trimulgherry / Secunderabad',
    city: 'Secunderabad',
    pincode: '500015',
    lat: 17.4765,
    lng: 78.5015,
    timingsEn: 'Mon–Sat, 10:00 AM – 5:00 PM',
    timingsTe: 'సోమ–శని, ఉదయం 10:00 – సా. 5:00',
    mapsQuery: 'RTA Office Trimulgherry Secunderabad',
  },
  {
    id: 'rta-attapur',
    nameEn: 'RTA South Zone — Attapur / Bahadurpura',
    nameTe: 'RTA సౌత్ జోన్ — అత్తాపూర్ / బహదూర్‌పురా',
    centerType: 'RTA',
    area: 'Attapur / Mehdipatnam',
    city: 'Hyderabad',
    pincode: '500048',
    lat: 17.3667,
    lng: 78.4316,
    timingsEn: 'Mon–Sat, 10:00 AM – 5:00 PM',
    timingsTe: 'సోమ–శని, ఉదయం 10:00 – సా. 5:00',
    mapsQuery: 'RTA Office Attapur Hyderabad',
  },
  {
    id: 'rta-warangal',
    nameEn: 'RTA Office — Warangal',
    nameTe: 'RTA కార్యాలయం — వరంగల్',
    centerType: 'RTA',
    area: 'Hanamkonda / Warangal',
    city: 'Warangal',
    pincode: '506001',
    lat: 18.0001,
    lng: 79.5882,
    timingsEn: 'Mon–Sat, 10:00 AM – 5:00 PM',
    timingsTe: 'సోమ–శని, ఉదయం 10:00 – సా. 5:00',
    mapsQuery: 'RTA Office Warangal Telangana',
  },

  // MeeSeva & Citizen Service Hubs
  {
    id: 'meeseva-madhapur',
    nameEn: 'MeeSeva Centre — Madhapur / Hitech City',
    nameTe: 'మీసేవ కేంద్రం — మాదాపూర్ / హైటెక్ సిటీ',
    centerType: 'MEESEVA',
    area: 'Madhapur / Kondapur',
    city: 'Hyderabad',
    pincode: '500081',
    lat: 17.4483,
    lng: 78.3915,
    timingsEn: 'Mon–Sat, 9:30 AM – 7:00 PM',
    timingsTe: 'సోమ–శని, ఉదయం 9:30 – రాత్రి 7:00',
    mapsQuery: 'MeeSeva Centre Madhapur Hyderabad 500081',
  },
  {
    id: 'meeseva-ameerpet',
    nameEn: 'MeeSeva & eSeva Hub — Ameerpet',
    nameTe: 'మీసేవ & ఈ-సేవ కేంద్రం — అమీర్‌పేట్',
    centerType: 'MEESEVA',
    area: 'Ameerpet / Begumpet',
    city: 'Hyderabad',
    pincode: '500016',
    lat: 17.4357,
    lng: 78.4446,
    timingsEn: 'Mon–Sat, 9:30 AM – 7:00 PM',
    timingsTe: 'సోమ–శని, ఉదయం 9:30 – రాత్రి 7:00',
    mapsQuery: 'MeeSeva eSeva Centre Ameerpet Hyderabad',
  },
  {
    id: 'meeseva-secunderabad',
    nameEn: 'MeeSeva Citizen Centre — Secunderabad',
    nameTe: 'మీసేవ పౌర కేంద్రం — సికింద్రాబాద్',
    centerType: 'MEESEVA',
    area: 'Secunderabad',
    city: 'Secunderabad',
    pincode: '500003',
    lat: 17.4399,
    lng: 78.4983,
    timingsEn: 'Mon–Sat, 9:30 AM – 7:00 PM',
    timingsTe: 'సోమ–శని, ఉదయం 9:30 – రాత్రి 7:00',
    mapsQuery: 'MeeSeva Centre Secunderabad 500003',
  },
  {
    id: 'meeseva-lbnagar',
    nameEn: 'MeeSeva Centre — LB Nagar / Uppal',
    nameTe: 'మీసేవ కేంద్రం — ఎల్బీ నగర్ / ఉప్పల్',
    centerType: 'MEESEVA',
    area: 'LB Nagar / Uppal',
    city: 'Hyderabad',
    pincode: '500074',
    lat: 17.3457,
    lng: 78.5522,
    timingsEn: 'Mon–Sat, 9:30 AM – 7:00 PM',
    timingsTe: 'సోమ–శని, ఉదయం 9:30 – రాత్రి 7:00',
    mapsQuery: 'MeeSeva Centre LB Nagar Hyderabad',
  },
  {
    id: 'meeseva-kukatpally',
    nameEn: 'MeeSeva Centre — Kukatpally (KPHB)',
    nameTe: 'మీసేవ కేంద్రం — కూకట్‌పల్లి (KPHB)',
    centerType: 'MEESEVA',
    area: 'Kukatpally',
    city: 'Hyderabad',
    pincode: '500072',
    lat: 17.4948,
    lng: 78.3996,
    timingsEn: 'Mon–Sat, 9:30 AM – 7:00 PM',
    timingsTe: 'సోమ–శని, ఉదయం 9:30 – రాత్రి 7:00',
    mapsQuery: 'MeeSeva Centre Kukatpally KPHB Hyderabad',
  },
  {
    id: 'meeseva-warangal',
    nameEn: 'MeeSeva District Hub — Hanamkonda / Warangal',
    nameTe: 'మీసేవ జిల్లా కేంద్రం — హన్మకొండ / వరంగల్',
    centerType: 'MEESEVA',
    area: 'Warangal / Hanamkonda',
    city: 'Warangal',
    pincode: '506001',
    lat: 18.0074,
    lng: 79.5584,
    timingsEn: 'Mon–Sat, 9:30 AM – 7:00 PM',
    timingsTe: 'సోమ–శని, ఉదయం 9:30 – రాత్రి 7:00',
    mapsQuery: 'MeeSeva Centre Hanamkonda Warangal',
  },

  // GHMC Circle Citizen Service Centers (Birth & Death)
  {
    id: 'ghmc-khairatabad',
    nameEn: 'GHMC Citizen Service Centre — Khairatabad',
    nameTe: 'GHMC పౌర సేవా కేంద్రం — ఖైరతాబాద్',
    centerType: 'GHMC',
    area: 'Khairatabad / Ameerpet',
    city: 'Hyderabad',
    pincode: '500004',
    lat: 17.4106,
    lng: 78.4614,
    timingsEn: 'Mon–Sat, 10:00 AM – 5:00 PM',
    timingsTe: 'సోమ–శని, ఉదయం 10:00 – సా. 5:00',
    mapsQuery: 'GHMC Zonal Office Khairatabad Hyderabad',
  },
  {
    id: 'ghmc-serilingampally',
    nameEn: 'GHMC Circle Office — Serilingampally / Kondapur',
    nameTe: 'GHMC సర్కిల్ ఆఫీస్ — శేరిలింగంపల్లి / కొండాపూర్',
    centerType: 'GHMC',
    area: 'Madhapur / Kondapur',
    city: 'Hyderabad',
    pincode: '500019',
    lat: 17.4841,
    lng: 78.3168,
    timingsEn: 'Mon–Sat, 10:00 AM – 5:00 PM',
    timingsTe: 'సోమ–శని, ఉదయం 10:00 – సా. 5:00',
    mapsQuery: 'GHMC Zonal Office Serilingampally Hyderabad',
  },
  {
    id: 'ghmc-kukatpally',
    nameEn: 'GHMC Zonal Office — Kukatpally',
    nameTe: 'GHMC జోనల్ ఆఫీస్ — కూకట్‌పల్లి',
    centerType: 'GHMC',
    area: 'Kukatpally',
    city: 'Hyderabad',
    pincode: '500072',
    lat: 17.4852,
    lng: 78.4093,
    timingsEn: 'Mon–Sat, 10:00 AM – 5:00 PM',
    timingsTe: 'సోమ–శని, ఉదయం 10:00 – సా. 5:00',
    mapsQuery: 'GHMC Zonal Office Kukatpally Hyderabad',
  },
  {
    id: 'ghmc-lbnagar',
    nameEn: 'GHMC Zonal Office — LB Nagar',
    nameTe: 'GHMC జోనల్ ఆఫీస్ — ఎల్బీ నగర్',
    centerType: 'GHMC',
    area: 'LB Nagar / Uppal',
    city: 'Hyderabad',
    pincode: '500074',
    lat: 17.3496,
    lng: 78.5495,
    timingsEn: 'Mon–Sat, 10:00 AM – 5:00 PM',
    timingsTe: 'సోమ–శని, ఉదయం 10:00 – సా. 5:00',
    mapsQuery: 'GHMC Zonal Office LB Nagar Hyderabad',
  },

  // Voter Registration (ERO) Offices
  {
    id: 'ero-ghmc-hq',
    nameEn: 'District Election Office (ERO) — GHMC Tank Bund',
    nameTe: 'జిల్లా ఎన్నికల కార్యాలయం (ERO) — GHMC ట్యాంక్ బండ్',
    centerType: 'VOTER_ERO',
    area: 'Begumpet / Khairatabad',
    city: 'Hyderabad',
    pincode: '500063',
    lat: 17.4052,
    lng: 78.4742,
    timingsEn: 'Mon–Sat, 10:30 AM – 5:00 PM',
    timingsTe: 'సోమ–శని, ఉదయం 10:30 – సా. 5:00',
    mapsQuery: 'GHMC Head Office Election Cell Tank Bund Hyderabad',
  },
  {
    id: 'ero-secunderabad',
    nameEn: 'Voter Facilitation Centre (ERO) — Secunderabad',
    nameTe: 'ఓటర్ ఫెసిలిటేషన్ సెంటర్ (ERO) — సికింద్రాబాద్',
    centerType: 'VOTER_ERO',
    area: 'Secunderabad',
    city: 'Secunderabad',
    pincode: '500003',
    lat: 17.4418,
    lng: 78.5011,
    timingsEn: 'Mon–Sat, 10:30 AM – 5:00 PM',
    timingsTe: 'సోమ–శని, ఉదయం 10:30 – సా. 5:00',
    mapsQuery: 'GHMC Secunderabad Zonal Office Election ERO',
  },
  {
    id: 'ero-serilingampally',
    nameEn: 'Voter Facilitation Centre (ERO) — Serilingampally',
    nameTe: 'ఓటర్ ఫెసిలిటేషన్ సెంటర్ (ERO) — శేరిలింగంపల్లి',
    centerType: 'VOTER_ERO',
    area: 'Madhapur / Kondapur',
    city: 'Hyderabad',
    pincode: '500019',
    lat: 17.4841,
    lng: 78.3168,
    timingsEn: 'Mon–Sat, 10:30 AM – 5:00 PM',
    timingsTe: 'సోమ–శని, ఉదయం 10:30 – సా. 5:00',
    mapsQuery: 'ERO Office Serilingampally Hyderabad',
  },

  // Ayushman Bharat (ABHA) & Telangana Aarogyasri Hospitals
  {
    id: 'hosp-nims',
    nameEn: 'NIMS Hospital — Aarogyamitra & ABHA Desk',
    nameTe: 'నిమ్స్ ఆసుపత్రి (NIMS) — ఆరోగ్యమిత్ర & ABHA డెస్క్',
    centerType: 'HOSPITAL_ABHA',
    area: 'Panjagutta / Ameerpet',
    city: 'Hyderabad',
    pincode: '500082',
    lat: 17.4227,
    lng: 78.4519,
    timingsEn: '24×7 Emergency • OPD Desk 8:30 AM – 4:00 PM',
    timingsTe: '24×7 ఎమర్జెన్సీ • OPD డెస్క్ ఉదయం 8:30 – సా. 4:00',
    mapsQuery: 'NIMS Hospital Panjagutta Hyderabad',
  },
  {
    id: 'hosp-gandhi',
    nameEn: 'Gandhi Government Hospital — Aarogyamitra Desk',
    nameTe: 'గాంధీ ప్రభుత్వ ఆసుపత్రి — ఆరోగ్యమిత్ర డెస్క్',
    centerType: 'HOSPITAL_ABHA',
    area: 'Secunderabad',
    city: 'Secunderabad',
    pincode: '500003',
    lat: 17.4244,
    lng: 78.5042,
    timingsEn: '24×7 Emergency • OPD Desk 8:30 AM – 4:00 PM',
    timingsTe: '24×7 ఎమర్జెన్సీ • OPD డెస్క్ ఉదయం 8:30 – సా. 4:00',
    mapsQuery: 'Gandhi Hospital Secunderabad',
  },
  {
    id: 'hosp-osmania',
    nameEn: 'Osmania General Hospital — Aarogyamitra Desk',
    nameTe: 'ఉస్మానియా జనరల్ ఆసుపత్రి — ఆరోగ్యమిత్ర డెస్క్',
    centerType: 'HOSPITAL_ABHA',
    area: 'Afzalgunj / Attapur',
    city: 'Hyderabad',
    pincode: '500012',
    lat: 17.3752,
    lng: 78.4747,
    timingsEn: '24×7 Emergency • OPD Desk 8:30 AM – 4:00 PM',
    timingsTe: '24×7 ఎమర్జెన్సీ • OPD డెస్క్ ఉదయం 8:30 – సా. 4:00',
    mapsQuery: 'Osmania General Hospital Hyderabad',
  },
  {
    id: 'hosp-mgm-warangal',
    nameEn: 'MGM Hospital — Aarogyamitra & ABHA Desk',
    nameTe: 'MGM ప్రభుత్వ ఆసుపత్రి — ఆరోగ్యమిత్ర & ABHA డెస్క్',
    centerType: 'HOSPITAL_ABHA',
    area: 'Warangal',
    city: 'Warangal',
    pincode: '506007',
    lat: 17.9784,
    lng: 79.6012,
    timingsEn: '24×7 Emergency • OPD Desk 8:30 AM – 4:00 PM',
    timingsTe: '24×7 ఎమర్జెన్సీ • OPD డెస్క్ ఉదయం 8:30 – సా. 4:00',
    mapsQuery: 'MGM Hospital Warangal Telangana',
  },
];

export function getCenterTypeForService(slug: string): CenterType {
  if (slug.includes('passport') || slug.includes('police-clearance')) return 'PSK';
  if (
    slug.includes('driving-licence') ||
    slug.includes('vehicle-rc') ||
    slug.includes('learners-licence') ||
    slug.includes('hypothecation') ||
    slug.includes('hsrp')
  ) {
    return 'RTA';
  }
  if (
    slug.includes('birth') ||
    slug.includes('death') ||
    slug.includes('svanidhi') ||
    slug.includes('hmwssb')
  ) {
    return 'GHMC';
  }
  if (slug.includes('voter')) return 'VOTER_ERO';
  if (
    slug.includes('abha') ||
    slug.includes('aarogyasri') ||
    slug.includes('ayushman') ||
    slug.includes('sadarem')
  ) {
    return 'HOSPITAL_ABHA';
  }
  return 'MEESEVA';
}

function getCenterTypeSearchLabel(centerType: CenterType): string {
  return CENTER_TYPE_SEARCH_LABELS[centerType];
}

function getCentersByType(centerType: CenterType): OfficialCenter[] {
  return OFFICIAL_CENTERS.filter((c) => c.centerType === centerType);
}

export function haversineKm(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const earthRadiusKm = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return earthRadiusKm * c;
}

export function findNearestCenters(
  centerType: CenterType,
  userLat: number,
  userLng: number,
  limit = 3,
): CenterWithDistance[] {
  return getCentersByType(centerType)
    .map((center) => ({
      ...center,
      distanceKm: haversineKm(userLat, userLng, center.lat, center.lng),
    }))
    .sort((a, b) => a.distanceKm - b.distanceKm)
    .slice(0, limit);
}

export function filterCentersByAreaOrPincode(
  centerType: CenterType,
  rawQuery: string,
): { centers: OfficialCenter[]; exactMatchFound: boolean } {
  const all = getCentersByType(centerType);
  const query = rawQuery.trim().toLowerCase();
  if (!query) return { centers: all.slice(0, 3), exactMatchFound: true };

  const tokens = query
    .split(/[\s/,]+/)
    .map((t) => t.trim())
    .filter((t) => t.length >= 2);

  const matched = all.filter((center) => {
    const haystack = `${center.nameEn} ${center.area} ${center.city} ${center.pincode}`.toLowerCase();
    return tokens.some((token) => haystack.includes(token));
  });

  if (matched.length > 0) {
    return { centers: matched.slice(0, 3), exactMatchFound: true };
  }
  if (isValidIndianPincode(query)) {
    return { centers: [], exactMatchFound: false };
  }
  return { centers: all.slice(0, 3), exactMatchFound: false };
}

export function isValidIndianPincode(input: string): boolean {
  return /^[1-9]\d{5}$/.test(input.trim());
}

export function buildDirectionsUrl(
  userLat: number,
  userLng: number,
  destLat: number,
  destLng: number,
): string {
  return `https://www.google.com/maps/dir/?api=1&origin=${userLat.toFixed(5)},${userLng.toFixed(5)}&destination=${destLat.toFixed(5)},${destLng.toFixed(5)}`;
}

export function buildNearbyMapsSearchUrl(
  centerType: CenterType,
  userLat: number,
  userLng: number,
): string {
  const label = getCenterTypeSearchLabel(centerType);
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(label)}/@${userLat.toFixed(5)},${userLng.toFixed(5)},14z`;
}

export function buildAreaMapsSearchUrl(centerType: CenterType, areaOrPincode: string): string {
  const label = getCenterTypeSearchLabel(centerType);
  const cleanArea = areaOrPincode.trim();
  const query = cleanArea ? `${label} near ${cleanArea}` : `${label} Telangana`;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}
