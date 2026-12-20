import { describe, expect, it } from 'vitest';
import { evaluateBrokerQuote, formatFeeAuditForWhatsApp } from '../lib/brokerAudit';
import {
  buildAreaMapsSearchUrl,
  buildDirectionsUrl,
  buildNearbyMapsSearchUrl,
  filterCentersByAreaOrPincode,
  findNearestCenters,
  getCenterTypeForService,
  haversineKm,
  isValidIndianPincode,
} from '../lib/officialCenters';

describe('Broker vs. Official Fee Comparator', () => {
  it('flags heavy overcharges on paid services with exact extra INR and percentage', () => {
    const res = evaluateBrokerQuote(80, 1200);
    expect(res.kind).toBe('OVERCHARGE');
    expect(res.extraInr).toBe(1120);
    expect(res.extraPercent).toBe(1400);
    expect(res.officialBarPct + res.markupBarPct).toBe(100);
  });

  it('flags 100% unnecessary agent fees on free (₹0) government services', () => {
    const res = evaluateBrokerQuote(0, 500);
    expect(res.kind).toBe('FREE_UNNECESSARY');
    expect(res.extraInr).toBe(500);
    expect(res.extraPercent).toBeNull();
    expect(res.officialBarPct).toBe(0);
    expect(res.markupBarPct).toBe(100);
  });

  it('identifies fair quotes and minor convenience margins cleanly', () => {
    expect(evaluateBrokerQuote(1500, 1500).kind).toBe('FAIR');
    expect(evaluateBrokerQuote(1500, 1400).kind).toBe('FAIR');
    expect(evaluateBrokerQuote(80, 150).kind).toBe('MINOR_MARGIN');
    expect(evaluateBrokerQuote(1500, 1750).kind).toBe('MINOR_MARGIN');
  });

  it('formats bilingual WhatsApp fee proof breakdowns accurately', () => {
    const audit = evaluateBrokerQuote(80, 1200);
    const enMsg = formatFeeAuditForWhatsApp({
      serviceTitle: 'Income Certificate',
      audit,
      officialPortalUrl: 'https://ts.meeseva.telangana.gov.in',
      lang: 'en',
    });
    expect(enMsg).toContain('₹80');
    expect(enMsg).toContain('1400% extra');
    expect(enMsg).toContain('https://ts.meeseva.telangana.gov.in');

    const freeAudit = evaluateBrokerQuote(0, 500);
    const teMsg = formatFeeAuditForWhatsApp({
      serviceTitle: 'ఓటర్ ఐడి కార్డ్',
      audit: freeAudit,
      officialPortalUrl: 'https://voters.eci.gov.in',
      lang: 'te',
    });
    expect(teMsg).toContain('₹0 (ఉచితం)');
    expect(teMsg).toContain('₹500');
  });
});

describe('Smart Nearest Official Center Locator (Haversine & Maps URLs)', () => {
  it('maps services to the right official center type', () => {
    expect(getCenterTypeForService('indian-passport')).toBe('PSK');
    expect(getCenterTypeForService('telangana-driving-licence')).toBe('RTA');
    expect(getCenterTypeForService('telangana-income-certificate')).toBe('MEESEVA');
    expect(getCenterTypeForService('telangana-birth-death-certificate')).toBe('GHMC');
    expect(getCenterTypeForService('voter-id-card')).toBe('VOTER_ERO');
    expect(getCenterTypeForService('abha-aarogyasri-health-card')).toBe('HOSPITAL_ABHA');
  });

  it('computes accurate Haversine distance and sorts nearest centers first', () => {
    // Distance from Kondapur coords to Kondapur RTA should be < 1 km and beat Uppal RTA (~22 km)
    const distSame = haversineKm(17.4622, 78.3568, 17.4622, 78.3568);
    expect(distSame).toBeCloseTo(0, 5);

    const nearestRta = findNearestCenters('RTA', 17.458, 78.362, 3);
    expect(nearestRta).toHaveLength(3);
    expect(nearestRta[0].id).toBe('rta-kondapur');
    expect(nearestRta[0].distanceKm).toBeLessThan(2);
    expect(nearestRta[0].distanceKm).toBeLessThan(nearestRta[1].distanceKm);

    const nearestPsk = findNearestCenters('PSK', 17.444, 78.464, 3);
    expect(nearestPsk[0].id).toBe('psk-begumpet');
  });

  it('filters local hubs by area/pincode and builds valid universal Google Maps URLs', () => {
    expect(isValidIndianPincode('500081')).toBe(true);
    expect(isValidIndianPincode('000123')).toBe(false);
    expect(isValidIndianPincode('50008')).toBe(false);

    const pinMatch = filterCentersByAreaOrPincode('MEESEVA', '500081');
    expect(pinMatch.exactMatchFound).toBe(true);
    expect(pinMatch.centers[0].id).toBe('meeseva-madhapur');

    // Unmatched valid 6-digit pincode must NOT return unrelated centers
    const pinMiss = filterCentersByAreaOrPincode('MEESEVA', '509102');
    expect(pinMiss.exactMatchFound).toBe(false);
    expect(pinMiss.centers).toEqual([]);

    const dirUrl = buildDirectionsUrl(17.45, 78.39, 17.4622, 78.3568);
    expect(dirUrl).toBe(
      'https://www.google.com/maps/dir/?api=1&origin=17.45000,78.39000&destination=17.46220,78.35680',
    );

    const nearbyUrl = buildNearbyMapsSearchUrl('RTA', 17.45, 78.39);
    expect(nearbyUrl).toContain('https://www.google.com/maps/search/?api=1&query=');
    expect(nearbyUrl).toContain('@17.45000,78.39000,14z');

    const pincodeUrl = buildAreaMapsSearchUrl('MEESEVA', '500081');
    expect(pincodeUrl).toBe(
      'https://www.google.com/maps/search/?api=1&query=Telangana%20MeeSeva%20Centre%20near%20500081',
    );
  });
});
