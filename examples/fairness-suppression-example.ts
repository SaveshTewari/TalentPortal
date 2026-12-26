/**
 * Selected portfolio excerpt — Talent Portal (v0.8.0-portfolio-rc)
 * Derived from: src/domain/fairness.ts (aggregate suppression & invariance excerpt)
 * Status: Curated, sanitised read-only excerpt. Not a standalone runnable package.
 * Copyright (c) 2026 Savesh Tewari. All rights reserved pending owner licensing approval.
 *
 * Key safeguards illustrated in this excerpt:
 *   1. Governance floor suppression (n < 5) enforced in calculation helpers via
 *      DEFAULT_MIN_CELL and minimumCell().
 *   2. Monotonic aggregate row validation (validAggregate) to reject non-integer,
 *      negative, or non-monotonic stage counts before downstream use.
 *   3. Exact-fraction percentage-point differences and relative ratios rounded
 *      once (compareStageToReference — a standalone distillation of inline logic
 *      from computeSelectionFairness, not a verbatim production function).
 *
 * Omitted from this excerpt (retained in private src/domain/fairness.ts):
 *   - UI-level suppression rendering and reference-group selection filtering.
 *   - Complementary visible-only totals (e.g. stage representation and workforce shares).
 *   - Ephemeral invariance check and negative-control ('INDETERMINATE') logic.
 *
 * Note: Descriptive signals only — never a legal finding or compliance verdict.
 */

export const DEFAULT_MIN_CELL = 5;

export const minimumCell = (n?: number): number =>
  Number.isFinite(n) ? Math.max(DEFAULT_MIN_CELL, Math.floor(n!)) : DEFAULT_MIN_CELL;

export interface FairnessAggregate {
  group: string;
  applications: number;
  reachedScreening: number;
  reachedAssessment: number;
  reachedInterview: number;
  reachedShortlisted: number;
  offers: number;
  offerAccepted: number;
  hired: number;
  withdrawn: number;
}

export function validAggregate(r: FairnessAggregate): boolean {
  const stages = [
    r.applications,
    r.reachedScreening,
    r.reachedAssessment,
    r.reachedInterview,
    r.reachedShortlisted,
    r.offers,
    r.hired,
  ];
  return (
    typeof r.group === 'string' &&
    Boolean(r.group.trim()) &&
    [...stages, r.offerAccepted, r.withdrawn].every(n => Number.isSafeInteger(n) && n >= 0) &&
    stages.every((n, i) => i === 0 || n <= stages[i - 1]!) &&
    r.offerAccepted <= r.offers &&
    r.withdrawn <= r.applications
  );
}

/**
 * Standalone distillation of inline exact-fraction comparison logic from
 * computeSelectionFairness in src/domain/fairness.ts (not a verbatim exported
 * production function).
 * Returns null if either cell is below the governance suppression floor.
 */
export function compareStageToReference(
  groupCount: number,
  groupApps: number,
  refCount: number,
  refApps: number,
  threshold?: number,
): { ratePct: number | null; ppDiff: number | null; ratio: number | null } {
  const minCell = minimumCell(threshold);
  if (groupApps < minCell || groupCount < minCell || groupApps === 0) {
    return { ratePct: null, ppDiff: null, ratio: null };
  }
  const mineExact = (groupCount / groupApps) * 100;
  const ratePct = Math.round(mineExact * 10) / 10;

  if (refApps < minCell || refCount < minCell || refApps === 0) {
    return { ratePct, ppDiff: null, ratio: null };
  }
  const theirsExact = (refCount / refApps) * 100;
  return {
    ratePct,
    ppDiff: Math.round((mineExact - theirsExact) * 10) / 10,
    ratio: theirsExact === 0 ? null : Math.round((mineExact / theirsExact) * 100) / 100,
  };
}
