import { describe, expect, it } from 'vitest';
import { loadServiceBySlug } from '../data/catalog';
import { evaluateServiceBlueprint } from '../lib/ruleEngine';

async function getService(slug: string) {
  const found = await loadServiceBySlug(slug);
  if (!found) throw new Error(`Missing service ${slug}`);
  return found;
}

describe('Decision Tree Rule Engine', () => {
  it('Indian Passport: filters Minor + Tatkaal + Renewal + ECR accurately', async () => {
    const passport = await getService('indian-passport');
    const result = evaluateServiceBlueprint(passport, {
      applicationType: 'renewal',
      ageGroup: 'minor',
      speed: 'tatkaal',
      education: 'ecr',
    });

    expect(result.totalOfficialFee).toBe(3000);
    const docIds = result.documents.map((d) => d.id);
    expect(docIds).toContain('pp-old-passport');
    expect(docIds).toContain('pp-minor-annexure-d');
    expect(docIds).toContain('pp-tatkaal-3docs');
    expect(docIds).not.toContain('pp-ecnr-10th');
  });

  it('Telangana RTA DL: calculates ₹1,000 fee and requires Form 1A for 40+ Permanent DL (2W + 4W)', async () => {
    const dl = await getService('telangana-driving-licence');
    const result = evaluateServiceBlueprint(dl, {
      stage: 'dl',
      vehicleClass: 'both',
      ageBracket: '40plus',
    });

    expect(result.totalOfficialFee).toBe(1000);
    const docIds = result.documents.map((d) => d.id);
    expect(docIds).toContain('rta-form1a');
    expect(docIds).toContain('rta-valid-llr');
    expect(docIds).toContain('rta-vehicle-papers');
  });

  it('Telangana Caste/EWS: requires Income Certificate prerequisite for EWS at ₹80 official fee', async () => {
    const caste = await getService('telangana-caste-certificate');
    const result = evaluateServiceBlueprint(caste, {
      communityType: 'ews',
      familyHistory: 'firstTime',
    });

    expect(result.totalOfficialFee).toBe(80);
    const docIds = result.documents.map((d) => d.id);
    expect(docIds).toContain('caste-ews-income');
    expect(docIds).not.toContain('caste-firsttime-proofs');
    expect(result.traps.some((tr) => tr.id === 'caste-trap-ews-prereq')).toBe(true);
  });

  it('Telangana ePASS: switches between Fresh CET docs and Renewal attendance docs at ₹0 fee', async () => {
    const epass = await getService('telangana-epass-scholarship');

    const fresh = evaluateServiceBlueprint(epass, {
      appType: 'fresh',
      admissionMode: 'cet',
      category: 'scst',
    });
    expect(fresh.totalOfficialFee).toBe(0);
    expect(fresh.documents.map((d) => d.id)).toContain('ep-cet-allotment');
    expect(fresh.documents.map((d) => d.id)).toContain('ep-bonafide-7yr');

    const renewal = evaluateServiceBlueprint(epass, {
      appType: 'renewal',
      admissionMode: 'cet',
      category: 'bcMinority',
    });
    expect(renewal.documents.map((d) => d.id)).toContain('ep-renewal-prev');
    expect(renewal.documents.map((d) => d.id)).not.toContain('ep-cet-allotment');
    expect(renewal.traps.some((tr) => tr.id === 'ep-trap-attendance')).toBe(true);
  });
});
