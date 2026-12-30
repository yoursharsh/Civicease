import { describe, expect, it } from 'vitest';
import { SEED_SERVICES } from '../prisma/seedData.js';
import {
  createServiceSchema,
  findBlueprintConditionErrors,
  updateServiceSchema,
} from '../src/validation/serviceBlueprint.schema.js';

function toApiPayload(svc: (typeof SEED_SERVICES)[number]) {
  return {
    slug: svc.slug,
    category: svc.category,
    titleEn: svc.titleEn,
    titleTe: svc.titleTe,
    summaryEn: svc.summaryEn,
    summaryTe: svc.summaryTe,
    officialPortalUrl: svc.officialPortalUrl,
    estimatedTimeEn: svc.estimatedTimeEn,
    estimatedTimeTe: svc.estimatedTimeTe,
    feesJson: svc.feesJson,
    decisionTreeJson: svc.decisionTreeJson,
    stepsJson: svc.stepsJson,
    documentsJson: svc.documentsJson,
    rejectionTrapsJson: svc.rejectionTrapsJson,
    searchAliases: svc.searchAliases,
    lastVerifiedAt: svc.lastVerifiedAt.toISOString(),
    isActive: true,
  };
}

describe('BE-05 — Typed Nested Service Blueprint Validation', () => {
  it('validates all 50 existing canonical seed blueprints cleanly', () => {
    expect(SEED_SERVICES).toHaveLength(50);

    for (const svc of SEED_SERVICES) {
      const result = createServiceSchema.safeParse(toApiPayload(svc));
      expect(
        result.success,
        `Seed blueprint "${svc.slug}" failed validation: ${
          result.success ? '' : JSON.stringify(result.error.issues)
        }`,
      ).toBe(true);
    }
  });

  it('accepts zero fees, finite decimal fees, empty alternative arrays, and valid conditional rules', () => {
    const base = toApiPayload(SEED_SERVICES[0]);
    const modified = {
      ...base,
      feesJson: [
        {
          ...base.feesJson[0],
          id: 'zero-fee',
          amountInr: 0,
        },
        {
          ...base.feesJson[1],
          id: 'decimal-fee',
          amountInr: 45.5,
        },
      ],
      documentsJson: [
        {
          ...base.documentsJson[0],
          alternativesEn: [],
          alternativesTe: [],
        },
      ],
    };

    const result = createServiceSchema.safeParse(modified);
    expect(result.success).toBe(true);
  });

  it('rejects missing required bilingual fields, invalid options, duplicate IDs, negative fees, bad steps, and invalid severity', () => {
    const base = toApiPayload(SEED_SERVICES[0]);

    // Missing bilingual labelTe on decision option
    const missingBilingual = structuredClone(base);
    (missingBilingual.decisionTreeJson[0].options[0] as unknown as Record<string, unknown>).labelTe = '';
    expect(createServiceSchema.safeParse(missingBilingual).success).toBe(false);

    // Duplicate option value in a decision question
    const dupOption = structuredClone(base);
    dupOption.decisionTreeJson[0].options.push({ ...dupOption.decisionTreeJson[0].options[0] });
    expect(createServiceSchema.safeParse(dupOption).success).toBe(false);

    // Negative fee amount
    const negativeFee = structuredClone(base);
    negativeFee.feesJson[0].amountInr = -10;
    expect(createServiceSchema.safeParse(negativeFee).success).toBe(false);

    // Duplicate fee ID
    const dupFee = structuredClone(base);
    dupFee.feesJson.push({ ...dupFee.feesJson[0] });
    expect(createServiceSchema.safeParse(dupFee).success).toBe(false);

    // Malformed step order (0 or non-integer)
    const badStep = structuredClone(base);
    badStep.stepsJson[0].order = 0;
    expect(createServiceSchema.safeParse(badStep).success).toBe(false);

    // Unsupported rejection trap severity
    const badSeverity = structuredClone(base);
    (badSeverity.rejectionTrapsJson[0] as unknown as Record<string, unknown>).severity = 'low';
    expect(createServiceSchema.safeParse(badSeverity).success).toBe(false);
  });

  it('rejects broken conditional references in create payloads and merged partial updates', () => {
    const base = toApiPayload(SEED_SERVICES[0]);

    // Unknown question ID in when condition
    const badQuestionRef = structuredClone(base);
    badQuestionRef.feesJson[0].when = { nonexistentQuestion: ['fresh'] };
    expect(createServiceSchema.safeParse(badQuestionRef).success).toBe(false);

    // Unknown option value for existing question
    const badOptionRef = structuredClone(base);
    badOptionRef.documentsJson[0].when = { speed: ['super-express-invalid'] };
    expect(createServiceSchema.safeParse(badOptionRef).success).toBe(false);

    // Merged partial-update validation catches dangling condition against existing decision tree
    const issues = findBlueprintConditionErrors({
      decisionTreeJson: base.decisionTreeJson,
      feesJson: badQuestionRef.feesJson,
      documentsJson: base.documentsJson,
      stepsJson: base.stepsJson,
      rejectionTrapsJson: base.rejectionTrapsJson,
    });
    expect(issues.length).toBeGreaterThan(0);
    expect(issues[0]?.message).toContain('nonexistentQuestion');
  });

  it('supports valid partial administrator PATCH payloads while rejecting empty or malformed partial updates', () => {
    expect(
      updateServiceSchema.safeParse({ lastVerifiedAt: '2026-12-29T00:00:00.000Z' }).success,
    ).toBe(true);
    expect(updateServiceSchema.safeParse({ isActive: false }).success).toBe(true);
    expect(updateServiceSchema.safeParse({ feesJson: SEED_SERVICES[0].feesJson }).success).toBe(true);

    // Empty patch rejected
    expect(updateServiceSchema.safeParse({}).success).toBe(false);

    // Partial patch with invalid fee object rejected
    expect(
      updateServiceSchema.safeParse({
        feesJson: [{ id: 'broken', amountInr: 'not-a-number' }],
      }).success,
    ).toBe(false);
  });
});
