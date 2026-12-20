import { describe, expect, it } from 'vitest';
import { CATALOG_INDEX } from '../data/catalog';
import { filterAndRankServices } from '../lib/smartSearch';

describe('Smart Search Engine (Bilingual Catalog)', () => {
  it('bundles all lightweight catalog summaries with bilingual keywords', () => {
    expect(CATALOG_INDEX).toHaveLength(50);
    for (const svc of CATALOG_INDEX) {
      expect(svc.keywords.length).toBeGreaterThan(2);
    }
  });

  it('matches US/UK spelling variants and typos ("Driving License", "driving licsense", "DL")', () => {
    for (const q of ['Driving License', 'driving licsense', 'DL', 'LLR']) {
      const results = filterAndRankServices(CATALOG_INDEX, q);
      expect(results.length, `Expected match for "${q}"`).toBeGreaterThan(0);
      expect(results[0].slug).toBe('telangana-driving-licence');
    }
  });

  it('matches abbreviations, taglines & synonyms ("PAN", "ration card", "voter", "aadhar", "aarogyasri", "pcc")', () => {
    expect(filterAndRankServices(CATALOG_INDEX, 'PAN')[0]?.slug).toBe('pan-card');
    expect(filterAndRankServices(CATALOG_INDEX, 'ration card')[0]?.slug).toBe(
      'telangana-ration-card',
    );
    expect(filterAndRankServices(CATALOG_INDEX, 'voter')[0]?.slug).toBe('voter-id-card');
    expect(filterAndRankServices(CATALOG_INDEX, 'aadhar')[0]?.slug).toBe('aadhaar-card-update');
    expect(filterAndRankServices(CATALOG_INDEX, 'aarogyasri')[0]?.slug).toBe(
      'abha-aarogyasri-health-card',
    );
    expect(filterAndRankServices(CATALOG_INDEX, 'pcc')[0]?.slug).toBe(
      'police-clearance-certificate',
    );
  });

  it('matches Telugu script queries accurately', () => {
    expect(filterAndRankServices(CATALOG_INDEX, 'రేషన్ కార్డు')[0]?.slug).toBe(
      'telangana-ration-card',
    );
    expect(filterAndRankServices(CATALOG_INDEX, 'పాస్‌పోర్ట్')[0]?.slug).toBe('indian-passport');
    expect(filterAndRankServices(CATALOG_INDEX, 'డ్రైవింగ్ లైసెన్స్')[0]?.slug).toBe(
      'telangana-driving-licence',
    );
    expect(filterAndRankServices(CATALOG_INDEX, 'ఆరోగ్యశ్రీ')[0]?.slug).toBe(
      'abha-aarogyasri-health-card',
    );
  });
});
