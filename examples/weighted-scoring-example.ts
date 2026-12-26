/**
 * Selected portfolio excerpt — Talent Portal (v0.8.0-portfolio-rc)
 * Derived from: src/domain/assessment.ts (domain invariants only)
 * Status: Curated, sanitised read-only excerpt. Not a standalone runnable package.
 * Copyright (c) 2026 Savesh Tewari. All rights reserved pending owner licensing approval.
 *
 * Key invariant illustrated:
 *   score = Σ(weight × rating/5) ÷ denominator × 100
 *   - Denominator excludes ONLY criteria explicitly marked 'not-applicable'.
 *   - 'not-assessed' and 'insufficient-evidence' stay in the denominator, are NEVER
 *     converted to 0 or rating 1, and mark the resulting score as provisional.
 *   - Includes rawWeightedScore() for unrounded score access.
 *
 * Omitted from this excerpt (retained in private src/domain/assessment.ts):
 *   - Cross-assessment comparability guardrails (vacancy, rubric version,
 *     snapshot, N/A set, effective denominator, and completeness checks).
 */

export type CoverageStatus = 'assessed' | 'not-assessed' | 'insufficient-evidence' | 'not-applicable';

export interface Rating {
  criterionId: string;
  criterionName: string;
  weight: number;
  rating: number; // 1–5 when assessed; 0 sentinel otherwise
  coverageStatus?: CoverageStatus;
  evidence?: string;
  note?: string;
}

export interface ScoreResult {
  score: number | null;
  assessedOnlyScore: number | null;
  ratedWeight: number;
  totalWeight: number;
  denominator: number;
  naWeight: number;
  coverage: number;
  complete: boolean;
  label: string;
}

export function coverageStatusOf(r: Rating): CoverageStatus {
  if (r.coverageStatus !== undefined) return r.coverageStatus;
  return r.rating >= 1 ? 'assessed' : 'not-assessed';
}

export const validRating = (n: number): boolean =>
  Number.isInteger(n) && n >= 1 && n <= 5;

function validValue(r: Rating): boolean {
  const status = coverageStatusOf(r);
  return status === 'assessed'
    ? validRating(r.rating)
    : ['not-assessed', 'not-applicable', 'insufficient-evidence'].includes(status) && r.rating === 0;
}

export function weightedScore(ratings: Rating[]): ScoreResult {
  if (ratings.some(r => !validValue(r) || !Number.isFinite(r.weight) || r.weight <= 0)) {
    return {
      score: null, assessedOnlyScore: null, ratedWeight: 0, totalWeight: 0,
      denominator: 0, naWeight: 0, coverage: 0, complete: false,
      label: 'Invalid rating or weight — no score',
    };
  }

  const applicable = ratings.filter(r => coverageStatusOf(r) !== 'not-applicable');
  const naWeight = ratings
    .filter(r => coverageStatusOf(r) === 'not-applicable')
    .reduce((sum, r) => sum + r.weight, 0);
  const denominator = applicable.reduce((sum, r) => sum + r.weight, 0);
  const rated = applicable.filter(r => coverageStatusOf(r) === 'assessed');
  const ratedWeight = rated.reduce((sum, r) => sum + r.weight, 0);
  const complete = denominator > 0 && rated.length === applicable.length;

  if (!rated.length || denominator <= 0) {
    return {
      score: null, assessedOnlyScore: null, ratedWeight,
      totalWeight: denominator + naWeight, denominator, naWeight,
      coverage: 0, complete: false, label: 'Not assessed — no score',
    };
  }

  const raw = rated.reduce((sum, r) => sum + r.weight * (r.rating / 5), 0);
  const score = Math.round((raw / denominator) * 1000) / 10;
  // Cap displayed provisional coverage at 99.9% so rounding never implies completeness.
  const coverage = complete ? 100 : Math.min(99.9, Math.round((ratedWeight / denominator) * 1000) / 10);
  const assessedOnlyScore = ratedWeight > 0 ? Math.round((raw / ratedWeight) * 1000) / 10 : null;

  return {
    score,
    assessedOnlyScore,
    ratedWeight,
    totalWeight: denominator + naWeight,
    denominator,
    naWeight,
    coverage,
    complete,
    label: complete
      ? 'Complete assessment'
      : 'Provisional — incomplete coverage (not a final suitability score)',
  };
}

/**
 * Unrounded weighted score used by the Fairness Laboratory invariance test
 * so rounding cannot mask small genuine score perturbations.
 */
export function rawWeightedScore(ratings: Rating[]): number | null {
  const s = weightedScore(ratings);
  if (s.score === null || s.denominator <= 0) return null;
  const rated = ratings.filter(r => coverageStatusOf(r) === 'assessed');
  return (rated.reduce((sum, r) => sum + r.weight * (r.rating / 5), 0) / s.denominator) * 100;
}
