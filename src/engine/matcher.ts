import type {
  MatchOutput,
  NormalizedDimensionScore,
  QuizAnswerMap,
  ResultProfile,
  ThemeConfig,
} from './types';

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

/**
 * Computes raw & normalized dimension scores from the user's selected options.
 */
export function computeDimensionScores(
  theme: ThemeConfig,
  answers: QuizAnswerMap
): NormalizedDimensionScore[] {
  const rawTotals: Record<string, number> = {};
  const maxPossibleAbs: Record<string, number> = {};

  for (const dim of theme.dimensions) {
    rawTotals[dim.id] = 0;
    maxPossibleAbs[dim.id] = 0;
  }

  for (const question of theme.questions) {
    // Track theoretical max magnitude per dimension for clean normalization
    for (const dim of theme.dimensions) {
      let maxAbsInQuestion = 0;
      for (const opt of question.options) {
        const val = Math.abs(opt.scores[dim.id] ?? 0);
        if (val > maxAbsInQuestion) maxAbsInQuestion = val;
      }
      maxPossibleAbs[dim.id] += maxAbsInQuestion;
    }

    const chosenOptionId = answers[question.id];
    if (!chosenOptionId) continue;
    const chosen = question.options.find((o) => o.id === chosenOptionId);
    if (!chosen) continue;

    for (const dim of theme.dimensions) {
      rawTotals[dim.id] += chosen.scores[dim.id] ?? 0;
    }
  }

  return theme.dimensions.map((dim) => {
    const raw = rawTotals[dim.id] ?? 0;
    const scale = Math.max(maxPossibleAbs[dim.id] || 1, 1);
    // Stretch slightly so typical answers reach [-2, +2] cleanly
    const normalized = clamp((raw / (scale * 0.65)) * 2, dim.min, dim.max);
    const percent = Math.round(((normalized - dim.min) / (dim.max - dim.min)) * 100);
    const dominantLabel = normalized >= 0 ? dim.highLabel : dim.lowLabel;

    return {
      dimension: dim,
      raw,
      normalized: Number(normalized.toFixed(2)),
      percent: clamp(percent, 8, 96),
      dominantLabel,
    };
  });
}

/**
 * Computes hybrid similarity between a user's normalized 6D vector and a ResultProfile's vector.
 * Uses a blend of weighted Euclidean distance and Manhattan distance for balanced, intuitive matching.
 */
function scoreProfileAffinity(
  theme: ThemeConfig,
  userVector: Record<string, number>,
  profile: ResultProfile
): number {
  let weightedSqSum = 0;
  let weightedAbsSum = 0;
  let totalWeight = 0;

  for (const dim of theme.dimensions) {
    const w = dim.weight ?? 1;
    const u = userVector[dim.id] ?? 0;
    const p = profile.vector[dim.id] ?? 0;
    const diff = u - p;
    weightedSqSum += w * diff * diff;
    weightedAbsSum += w * Math.abs(diff);
    totalWeight += w;
  }

  const rmse = Math.sqrt(weightedSqSum / Math.max(totalWeight, 1));
  const mae = weightedAbsSum / Math.max(totalWeight, 1);

  // Lower distance = higher affinity; max realistic distance on [-2, 2] scale is ~4
  const combinedDistance = rmse * 0.6 + mae * 0.4;
  const similarity = clamp(1 - combinedDistance / 3.6, 0.35, 0.99);
  return similarity;
}

/**
 * Evaluates answers against a ThemeConfig and returns the best matching ResultProfile,
 * match percentage, normalized 6D attribute scores, and top runner-ups.
 */
export function evaluateQuiz(theme: ThemeConfig, answers: QuizAnswerMap): MatchOutput {
  const dimensionScores = computeDimensionScores(theme, answers);
  const userVector: Record<string, number> = {};
  for (const item of dimensionScores) {
    userVector[item.dimension.id] = item.normalized;
  }

  const ranked = theme.results
    .map((profile) => {
      const similarity = scoreProfileAffinity(theme, userVector, profile);
      // Map similarity into a pleasing 72% - 99% social-card range
      const matchPercent = Math.round(clamp(68 + similarity * 31, 72, 99));
      return { profile, similarity, matchPercent };
    })
    .sort((a, b) => b.similarity - a.similarity);

  const top = ranked[0];
  const runnerUps = ranked.slice(1, 4).map(({ profile, matchPercent }) => ({
    profile,
    matchPercent,
  }));

  return {
    profile: top.profile,
    matchPercent: top.matchPercent,
    dimensionScores,
    runnerUps,
    timestamp: Date.now(),
  };
}
