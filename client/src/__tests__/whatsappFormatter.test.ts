import { describe, expect, it } from 'vitest';
import { loadServiceBySlug } from '../data/catalog';
import { evaluateServiceBlueprint } from '../lib/ruleEngine';
import { formatWhatsAppChecklist } from '../lib/whatsappFormatter';

describe('WhatsApp Checklist Formatter', () => {
  it('lists only remaining/missing documents in English with official fee and portal URL', async () => {
    const passport = (await loadServiceBySlug('indian-passport'))!;
    const evaluated = evaluateServiceBlueprint(passport, {
      applicationType: 'fresh',
      ageGroup: 'adult',
      speed: 'normal',
      education: 'ecnr',
    });

    const firstDocId = evaluated.documents[0].id;
    const output = formatWhatsAppChecklist({
      service: passport,
      lang: 'en',
      answers: evaluated.answers,
      documents: evaluated.documents,
      checkedDocIds: [firstDocId],
      fees: evaluated.fees,
    });

    expect(output).toContain('*Indian Passport*');
    expect(output).not.toMatch(/civicease/i);
    expect(output).toContain('₹1,500');
    expect(output).toContain('Remaining / Missing Documents');
    expect(output).not.toContain(evaluated.documents[0].nameEn);
    expect(output).toContain(evaluated.documents[1].nameEn);
    expect(output).toContain('https://www.passportindia.gov.in');
  });

  it('formats Telugu completion message when all documents are checked', async () => {
    const passport = (await loadServiceBySlug('indian-passport'))!;
    const evaluated = evaluateServiceBlueprint(passport, {
      applicationType: 'fresh',
      ageGroup: 'adult',
      speed: 'normal',
      education: 'ecnr',
    });

    const allIds = evaluated.documents.map((d) => d.id);
    const output = formatWhatsAppChecklist({
      service: passport,
      lang: 'te',
      answers: evaluated.answers,
      documents: evaluated.documents,
      checkedDocIds: allIds,
      fees: evaluated.fees,
    });

    expect(output).toContain('భారతీయ పాస్‌పోర్ట్');
    expect(output).toContain('అన్ని అవసరమైన పత్రాలు సిద్ధంగా ఉన్నాయి');
  });
});
