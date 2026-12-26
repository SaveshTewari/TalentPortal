# Selected Technical Excerpts — Disclosure Inventory

This directory contains **four curated, sanitised, non-runnable TypeScript excerpts** selected from Talent Portal (`v0.8.0-portfolio-rc`) to illustrate engineering rigour, domain modelling, and Industrial Psychology methodological safeguards.

**Important:** This is **not** a complete or runnable copy of the Talent Portal application. Full proprietary source code remains private. All excerpts are **All Rights Reserved** pending owner licensing approval (see [`../NOTICE.md`](../NOTICE.md)).

## Included Excerpts

| File | Derived From (Private Repo) | Concept Demonstrated | Why Disclosed |
|---|---|---|---|
| [`weighted-scoring-example.ts`](weighted-scoring-example.ts) | `src/domain/assessment.ts` | Coverage-aware BARS weighted scoring, explicit N/A exclusion, missing-evidence protection, and unrounded raw score helper | Demonstrates psychometric fairness discipline in code: missing evidence is **never** converted to `0` or rating `1`. Cross-assessment comparability guardrails remain in the private repository. |
| [`csv-formula-safety-example.ts`](csv-formula-safety-example.ts) | `src/domain/csv.ts` | Spreadsheet formula-injection neutralisation and semicolon quoting | Demonstrates defensive data engineering for HR CSV exports opened in Excel/LibreOffice. |
| [`fairness-suppression-example.ts`](fairness-suppression-example.ts) | `src/domain/fairness.ts` | Governance floor small-cell suppression (`n < 5`), monotonic aggregate validation, and exact-fraction stage-to-reference comparison | Demonstrates core aggregate validation and exact-fraction calculation rules. Complementary visible-only totals, UI suppression, and the ephemeral invariance check remain in the private repository. |
| [`restore-cancellation-example.test.ts`](restore-cancellation-example.test.ts) | `src/restorePreview.test.ts` | Async race-condition & cancellation-safety test suite pattern | Demonstrates verification rigour from the final `v0.8.0-portfolio-rc` hardening commit: ensuring cancelled or superseded backup restore previews can never publish late results. |

## Intentionally Withheld (Not Published)

The following components remain in the private authoritative repository:

- Complete application shell, routing, state store, and Karoo Editorial CSS/UI views (`src/App.tsx`, `src/store.tsx`, `src/styles.css`, `src/views/*`, `src/components/*`).
- IndexedDB schema, FIFO mutation lock, epoch guard, and transactional cascade/scrubbing layer (`src/db/db.ts`, `src/db/mutations.ts`, `src/db/storeUpdates.ts`).
- Full CV parsing, extraction heuristics, and 12-signal deterministic integrity-screening ruleset (`src/domain/docparse.ts`, `src/domain/extract.ts`, `src/domain/integrity.ts`).
- Complete Web Crypto AES-256-GCM / PBKDF2 backup container and two-tier restore validator (`src/domain/backup.ts`).
- Full recruitment analytics engine and BARS rubric versioning manager (`src/domain/analytics.ts`, `src/domain/bars.ts`).
- Complete fictional seed generator (`src/domain/seed.ts`) and internal legislative reference register (`src/domain/compliance.ts`).
- Build/tooling configuration, dependency lockfiles, full test suite (22 files / 268 tests), and Git commit history.

## Sanitisation Applied

- Replaced internal relative module imports with minimal local interface stubs so each excerpt reads clearly on its own.
- Excluded any local filesystem paths, build scripts, or legacy internal identifier strings.
- Preserved exact algorithmic logic and methodological rules so technical claims remain traceable to the accepted implementation.
- In `fairness-suppression-example.ts`, `compareStageToReference` is a **standalone distillation** of inline exact-fraction comparison logic from `computeSelectionFairness` in `src/domain/fairness.ts`, rather than a verbatim exported production function.
