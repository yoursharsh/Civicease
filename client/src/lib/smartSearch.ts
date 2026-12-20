export interface SearchableService {
  slug: string;
  category: string;
  titleEn: string;
  titleTe: string;
  taglineEn: string;
  taglineTe: string;
  keywords: readonly string[];
}

const SPELLING_REPLACEMENTS: Array<[RegExp, string]> = [
  [/\blicenses?\b/g, 'licence'],
  [/\bcenters?\b/g, 'centre'],
  [/\bchecks?\b/g, 'cheque'],
  [/\baadh?ars?\b/g, 'aadhaar'],
  [/\bpass\s+port\b/g, 'passport'],
  [/\brationcard\b/g, 'ration card'],
  [/\bvoterid\b/g, 'voter id'],
  [/\bpancard\b/g, 'pan card'],
  [/\bdrivinglicence\b/g, 'driving licence'],
  [/\barogyasri\b/g, 'aarogyasri'],
];

function normalizeSearchText(input: string): string {
  let normalized = input
    .toLowerCase()
    .replace(/[^\p{L}\p{M}\p{N}\s]+/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  for (const [pattern, replacement] of SPELLING_REPLACEMENTS) {
    normalized = normalized.replace(pattern, replacement);
  }

  return normalized.replace(/\s+/g, ' ').trim();
}

function levenshteinWithin(a: string, b: string, maxDist: number): number {
  if (Math.abs(a.length - b.length) > maxDist) return maxDist + 1;
  if (a === b) return 0;

  let prev = new Array<number>(b.length + 1);
  let curr = new Array<number>(b.length + 1);
  for (let j = 0; j <= b.length; j++) prev[j] = j;

  for (let i = 1; i <= a.length; i++) {
    curr[0] = i;
    let rowMin = curr[0];
    const ca = a.charCodeAt(i - 1);

    for (let j = 1; j <= b.length; j++) {
      const cost = ca === b.charCodeAt(j - 1) ? 0 : 1;
      const val = Math.min(prev[j] + 1, curr[j - 1] + 1, prev[j - 1] + cost);
      curr[j] = val;
      if (val < rowMin) rowMin = val;
    }

    if (rowMin > maxDist) return maxDist + 1;
    [prev, curr] = [curr, prev];
  }

  return prev[b.length];
}

function scoreServiceMatch(
  svc: SearchableService,
  normalizedQuery: string,
  queryTokens: string[],
): number {
  const titleNorm = normalizeSearchText(`${svc.titleEn} ${svc.titleTe}`);
  const keywordNormList = svc.keywords.map(normalizeSearchText).filter(Boolean);
  const fullHaystack = normalizeSearchText(
    `${svc.titleEn} ${svc.titleTe} ${svc.taglineEn} ${svc.taglineTe} ${svc.category.replace(/-/g, ' ')} ${svc.slug.replace(/-/g, ' ')} ${keywordNormList.join(' ')}`,
  );

  const keywordTokens = keywordNormList.flatMap((k) => k.split(' ')).filter(Boolean);
  const haystackTokens = Array.from(new Set(fullHaystack.split(' ').filter(Boolean)));

  let score = 0;

  if (keywordNormList.includes(normalizedQuery)) score += 120;
  else if (titleNorm.includes(normalizedQuery)) score += 90;
  else if (fullHaystack.includes(normalizedQuery)) score += 45;

  for (const token of queryTokens) {
    let tokenBest = 0;

    if (keywordTokens.includes(token)) {
      tokenBest = Math.max(tokenBest, 50);
    }
    if (haystackTokens.includes(token)) {
      tokenBest = Math.max(tokenBest, 40);
    }
    if (tokenBest === 0) {
      if (haystackTokens.some((word) => word.startsWith(token))) {
        tokenBest = 28;
      } else if (token.length >= 4 && fullHaystack.includes(token)) {
        tokenBest = 20;
      } else if (token.length >= 5) {
        const maxDist = token.length >= 7 ? 2 : 1;
        for (const word of haystackTokens) {
          if (word.length < 4) continue;
          const dist = levenshteinWithin(token, word, maxDist);
          if (dist <= maxDist) {
            tokenBest = Math.max(tokenBest, dist === 1 ? 22 : 14);
            if (dist === 1) break;
          }
        }
      }
    }

    if (tokenBest === 0) return 0;
    score += tokenBest;
  }

  return score;
}

export function filterAndRankServices<T extends SearchableService>(
  services: readonly T[],
  rawQuery: string,
): T[] {
  const normalizedQuery = normalizeSearchText(rawQuery);
  if (!normalizedQuery) return [...services];

  const queryTokens = Array.from(new Set(normalizedQuery.split(' ').filter(Boolean)));
  if (queryTokens.length === 0) return [...services];

  return services
    .map((svc) => ({ svc, score: scoreServiceMatch(svc, normalizedQuery, queryTokens) }))
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((entry) => entry.svc);
}
