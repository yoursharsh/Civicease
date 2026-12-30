import { z } from 'zod';
import type {
  DecisionQuestion,
  FeeTier,
  RejectionTrap,
  ServiceDocument,
  ServiceStep,
} from '../types/service.js';

export const serviceCategoryEnum = z.enum([
  'IDENTITY',
  'TRANSPORT',
  'CERTIFICATES',
  'SCHOLARSHIPS',
  'WELFARE',
  'HEALTHCARE',
]);

const nonEmptyText = z.string().trim().min(1);

export const conditionMapSchema = z.record(
  z.string().trim().min(1),
  z.array(z.string().trim().min(1)).min(1),
);

export const decisionOptionSchema = z
  .object({
    value: nonEmptyText,
    labelEn: nonEmptyText,
    labelTe: nonEmptyText,
    hintEn: z.string().optional(),
    hintTe: z.string().optional(),
  })
  .strict();

export const decisionQuestionSchema = z
  .object({
    id: nonEmptyText,
    questionEn: nonEmptyText,
    questionTe: nonEmptyText,
    options: z.array(decisionOptionSchema).min(1),
  })
  .strict()
  .superRefine((question, ctx) => {
    const seenValues = new Set<string>();
    question.options.forEach((opt, idx) => {
      if (seenValues.has(opt.value)) {
        ctx.addIssue({
          code: 'custom',
          path: ['options', idx, 'value'],
          message: `Duplicate option value "${opt.value}" in question "${question.id}"`,
        });
      }
      seenValues.add(opt.value);
    });
  });

export const feeTierSchema = z
  .object({
    id: nonEmptyText,
    labelEn: nonEmptyText,
    labelTe: nonEmptyText,
    amountInr: z.number().finite().min(0),
    breakdownEn: nonEmptyText,
    breakdownTe: nonEmptyText,
    noteEn: z.string().optional(),
    noteTe: z.string().optional(),
    when: conditionMapSchema.optional(),
  })
  .strict();

export const serviceDocumentSchema = z
  .object({
    id: nonEmptyText,
    nameEn: nonEmptyText,
    nameTe: nonEmptyText,
    required: z.boolean(),
    originalsNeeded: z.boolean(),
    attestationEn: nonEmptyText,
    attestationTe: nonEmptyText,
    alternativesEn: z.array(z.string()),
    alternativesTe: z.array(z.string()),
    tipEn: nonEmptyText,
    tipTe: nonEmptyText,
    when: conditionMapSchema.optional(),
  })
  .strict();

export const serviceStepSchema = z
  .object({
    order: z.number().int().min(1),
    titleEn: nonEmptyText,
    titleTe: nonEmptyText,
    detailEn: nonEmptyText,
    detailTe: nonEmptyText,
    when: conditionMapSchema.optional(),
  })
  .strict();

export const rejectionTrapSchema = z
  .object({
    id: nonEmptyText,
    titleEn: nonEmptyText,
    titleTe: nonEmptyText,
    whyEn: nonEmptyText,
    whyTe: nonEmptyText,
    fixEn: nonEmptyText,
    fixTe: nonEmptyText,
    severity: z.enum(['high', 'medium']),
    when: conditionMapSchema.optional(),
  })
  .strict();

function enforceUniqueIds<T extends { id: string }>(
  items: T[],
  ctx: z.RefinementCtx,
  label: string,
): void {
  const seen = new Set<string>();
  items.forEach((item, idx) => {
    if (seen.has(item.id)) {
      ctx.addIssue({
        code: 'custom',
        path: [idx, 'id'],
        message: `Duplicate ${label} id "${item.id}"`,
      });
    }
    seen.add(item.id);
  });
}

export const decisionTreeSchema = z
  .array(decisionQuestionSchema)
  .min(1)
  .superRefine((items, ctx) => enforceUniqueIds(items, ctx, 'decision question'));

export const feesJsonSchema = z
  .array(feeTierSchema)
  .min(1)
  .superRefine((items, ctx) => enforceUniqueIds(items, ctx, 'fee tier'));

export const documentsJsonSchema = z
  .array(serviceDocumentSchema)
  .min(1)
  .superRefine((items, ctx) => enforceUniqueIds(items, ctx, 'document'));

export const stepsJsonSchema = z.array(serviceStepSchema).min(1);

export const rejectionTrapsJsonSchema = z
  .array(rejectionTrapSchema)
  .min(1)
  .superRefine((items, ctx) => enforceUniqueIds(items, ctx, 'rejection trap'));

export interface BlueprintRuleCollections {
  decisionTreeJson: DecisionQuestion[];
  feesJson: FeeTier[];
  documentsJson: ServiceDocument[];
  stepsJson: ServiceStep[];
  rejectionTrapsJson: RejectionTrap[];
}

export function findBlueprintConditionErrors(blueprint: BlueprintRuleCollections): Array<{
  path: Array<string | number>;
  message: string;
}> {
  const errors: Array<{ path: Array<string | number>; message: string }> = [];
  const optionsByQuestion = new Map<string, Set<string>>();

  for (const question of blueprint.decisionTreeJson) {
    optionsByQuestion.set(
      question.id,
      new Set(question.options.map((opt) => opt.value)),
    );
  }

  const checkCollection = (
    fieldName: 'feesJson' | 'documentsJson' | 'stepsJson' | 'rejectionTrapsJson',
    items: Array<{ when?: Record<string, string[]> }>,
  ) => {
    items.forEach((item, idx) => {
      if (!item.when) return;
      for (const [questionId, allowedValues] of Object.entries(item.when)) {
        const validOptions = optionsByQuestion.get(questionId);
        if (!validOptions) {
          errors.push({
            path: [fieldName, idx, 'when', questionId],
            message: `Condition references unknown decision question "${questionId}"`,
          });
          continue;
        }
        for (const val of allowedValues) {
          if (!validOptions.has(val)) {
            errors.push({
              path: [fieldName, idx, 'when', questionId],
              message: `Condition references unknown option "${val}" for question "${questionId}"`,
            });
          }
        }
      }
    });
  };

  checkCollection('feesJson', blueprint.feesJson);
  checkCollection('documentsJson', blueprint.documentsJson);
  checkCollection('stepsJson', blueprint.stepsJson);
  checkCollection('rejectionTrapsJson', blueprint.rejectionTrapsJson);

  return errors;
}

const baseServiceObjectSchema = z
  .object({
    slug: z.string().min(2).max(100).regex(/^[a-z0-9-]+$/),
    category: serviceCategoryEnum,
    titleEn: z.string().trim().min(2).max(160),
    titleTe: z.string().trim().min(2).max(160),
    summaryEn: z.string().trim().min(10).max(500),
    summaryTe: z.string().trim().min(10).max(500),
    officialPortalUrl: z.string().url(),
    estimatedTimeEn: z.string().trim().min(2).max(160),
    estimatedTimeTe: z.string().trim().min(2).max(160),
    feesJson: feesJsonSchema,
    decisionTreeJson: decisionTreeSchema,
    stepsJson: stepsJsonSchema,
    documentsJson: documentsJsonSchema,
    rejectionTrapsJson: rejectionTrapsJsonSchema,
    searchAliases: z.array(z.string().trim().min(1).max(80)).max(50).optional(),
    lastVerifiedAt: z.string().datetime().optional(),
    isActive: z.boolean().optional(),
  })
  .strict();

export const createServiceSchema = baseServiceObjectSchema.superRefine((data, ctx) => {
  const issues = findBlueprintConditionErrors({
    decisionTreeJson: data.decisionTreeJson,
    feesJson: data.feesJson,
    documentsJson: data.documentsJson,
    stepsJson: data.stepsJson,
    rejectionTrapsJson: data.rejectionTrapsJson,
  });
  for (const issue of issues) {
    ctx.addIssue({
      code: 'custom',
      path: issue.path,
      message: issue.message,
    });
  }
});

export const updateServiceSchema = baseServiceObjectSchema
  .omit({ slug: true })
  .partial()
  .strict()
  .refine((data) => Object.keys(data).length > 0, {
    message: 'At least one field must be provided for update',
  });
