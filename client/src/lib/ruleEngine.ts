import type {
  ConditionMap,
  DecisionQuestion,
  FeeTier,
  RejectionTrap,
  ServiceBlueprint,
  ServiceDocument,
  ServiceStep,
} from '../types/service';

function matchesCondition(
  when: ConditionMap | undefined,
  answers: Record<string, string>,
): boolean {
  if (!when) return true;
  const entries = Object.entries(when);
  if (entries.length === 0) return true;

  return entries.every(([questionId, allowedValues]) => {
    const selected = answers[questionId];
    return typeof selected === 'string' && allowedValues.includes(selected);
  });
}

export function getDefaultAnswers(questions: DecisionQuestion[]): Record<string, string> {
  const defaults: Record<string, string> = {};
  for (const q of questions) {
    if (q.options[0]) {
      defaults[q.id] = q.options[0].value;
    }
  }
  return defaults;
}

function resolveAnswers(
  questions: DecisionQuestion[],
  saved: Record<string, string> | undefined,
): Record<string, string> {
  const defaults = getDefaultAnswers(questions);
  if (!saved) return defaults;

  const resolved = { ...defaults };
  for (const q of questions) {
    const candidate = saved[q.id];
    if (candidate && q.options.some((opt) => opt.value === candidate)) {
      resolved[q.id] = candidate;
    }
  }
  return resolved;
}

export interface EvaluatedBlueprint {
  answers: Record<string, string>;
  documents: ServiceDocument[];
  fees: FeeTier[];
  steps: ServiceStep[];
  traps: RejectionTrap[];
  totalOfficialFee: number;
}

export function evaluateServiceBlueprint(
  service: ServiceBlueprint,
  rawAnswers?: Record<string, string>,
): EvaluatedBlueprint {
  const answers = resolveAnswers(service.decisionTreeJson, rawAnswers);
  const documents = service.documentsJson.filter((d) => matchesCondition(d.when, answers));
  const fees = service.feesJson.filter((f) => matchesCondition(f.when, answers));
  const steps = service.stepsJson
    .filter((s) => matchesCondition(s.when, answers))
    .sort((a, b) => a.order - b.order);
  const traps = service.rejectionTrapsJson.filter((t) => matchesCondition(t.when, answers));
  const totalOfficialFee = fees.reduce((sum, f) => sum + f.amountInr, 0);

  return { answers, documents, fees, steps, traps, totalOfficialFee };
}
