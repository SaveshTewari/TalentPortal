# Technical & Methodological Design Decisions

This document captures the key product, Industrial Psychology, analytics, and engineering trade-offs behind Talent Portal (`v0.8.0-portfolio-rc`).

---

## 1. Local-First Browser Architecture (R0 Cost, Zero Telemetry)

- **Decision:** Run completely in the browser with IndexedDB and client-side document parsing — no server, cloud database, or paid AI APIs.
- **Rationale:** Enables zero-cost, privacy-respecting portfolio demonstrations where uploaded sample documents never leave the reviewer's device. Forces strict discipline around bundle size, memory efficiency, and client-side validation.
- **Trade-off:** No multi-user authentication, no server-enforced access control, and live IndexedDB remains plaintext at rest. Therefore explicitly scoped as **NOT READY** for real recruitment or production use.

---

## 2. Industrial Psychology & Assessment Invariants

| Decision | Rationale |
|---|---|
| **Missing evidence ≠ low score** | Confusing absence of CV/interview evidence with poor competence introduces construct-irrelevant bias. `not-assessed` and `insufficient-evidence` remain in the denominator, never become `0` or `1`, and label scores **Provisional**. |
| **Explicit N/A exclusion only** | Excluding a criterion from the scoring denominator requires a documented `not-applicable` rationale so reviewers cannot selectively inflate scores. |
| **Coverage cap at 99.9% when incomplete** | Prevents rounding (e.g. `99.96% → 100%`) from visually implying a provisional score is complete. |
| **Ratings 1–2 require evidence** | Anchor 1 denotes *confirmed* low performance despite opportunity, not "not mentioned". |
| **Strict comparability guard** | Side-by-side total comparison is permitted **only** when vacancy, rubric version, frozen snapshot, N/A set, effective denominator, and complete coverage all match. |
| **Independent ratings preserved before consensus** | Panel consensus is stored as a separate record referencing distinct assessors, guarding against anchoring and hindsight loss of minority views. |
| **Descriptive agreement only** | Small hiring panels (typically 2–3 assessors) do not support statistically defensible inter-rater reliability coefficients (e.g. ICC/Kappa); raw distributions and `diff ≥ 2` calibration flags are shown honestly instead. |
| **No AI-authorship probabilities** | Automated AI detectors exhibit known false-positive risks and explainability gaps. Integrity screening uses deterministic literal clues solely as prompts for human review, never impacting scores. |

---

## 3. People Analytics & Fairness Safeguards

- **No backfilled events:** Event-based KPIs (funnel reach, stage durations, time-to-fill) rely exclusively on real recorded actions. Pre-existing records without event history report *insufficient data* instead of fabricated timelines.
- **Composite unique-applicant key:** Deduplication uses normalised `email + fullName` (falling back to record ID if either is absent) so shared household/kiosk inboxes never silently merge distinct people.
- **Lifetime cost-per-hire attribution:** Vacancy recruitment costs are lifetime totals attributed to cohort hires on cost-known vacancies with ≥1 hire. UI explicitly warns **never to sum cost-per-hire across periods**.
- **Exact-fraction fairness calculations:** Percentage-point differences and relative ratios compute from unrounded fractions and round **once** for display, preventing rounding drift.
- **Complementary small-cell suppression (`n < 5`):** Both individual small cells and totals omit suppressed counts so hidden groups cannot be reconstructed via subtraction. Governance floor of 5 is enforced consistently in both UI and domain logic.
- **Synthetic separation:** Fairness aggregates live in a standalone IndexedDB store with zero candidate IDs, ensuring individual protected characteristics are neither collected nor inferred.
- **Negative controls in invariance testing:** The Fairness Laboratory pairs identifier-change checks (`PASS`/`FAIL`) with a rating-perturbation negative control (`INDETERMINATE` if clamped or ineffective), proving the test actually exercises the scoring engine.

---

## 4. Security, Privacy & Reliability Decisions

- **Genuine SHA-256 with honest legacy labelling:** Pre-`v0.1.1` FNV-1a fingerprints are explicitly labelled as legacy rather than mislabelled as SHA-256.
- **Pre-derivation KDF bounds:** Backup creation and restore reject PBKDF2 iterations outside `600,000–2,000,000` *before* calling Web Crypto, protecting browsers from downgrade attacks or denial-of-service hangs.
- **Two-tier backup validation:** Successful AES-GCM decryption is never trusted on its own; full schema, relational, enum, monotonicity, and settings checks run before any restore write.
- **Fail-closed export validation:** Backup creation runs the same validation as restore before encryption so invalid workspaces cannot silently export un-restorable backups.
- **Cancellation-safe async previews:** Restore previews track request generation/cancellation across both async decryption and SHA-256 hashing, preventing late responses from publishing stale state or permitting unintended restores.
- **CSV formula neutralisation:** Leading whitespace + formula starters (`=`, `+`, `-`, `@`, `|`, `%`, tab, CR, LF) are prefixed with `'`, and semicolons are quoted for safer handling in spreadsheet tools.

---

## 5. Karoo Editorial Design System (`v0.8.0-portfolio-rc`)

The final portfolio release replaced the original utility stylesheet with **Karoo Editorial** — a cohesive design system balancing warmth, typographic clarity, and high data density:

- **Dual surfaces:** Warm ivory light theme and **Warm Obsidian** dark theme (`tl-theme` persisted locally).
- **Structured navigation:** Three clear sidebar groups (*Hiring Pipeline*, *Assessment & Analytics*, *Governance & Output*) with accessible counts and explicit non-scoring callout on pending integrity badges.
- **Tabbed density control:** Four-tab layouts in both **Assessment Studio** and **Privacy & Data Governance** reduce vertical scrolling while preserving keyboard roving-tab semantics (`Arrow`, `Home`, `End`).
- **Editorial data tables:** Tabular numeric alignment, clear reference codes, subtle borders, and compact inline comparison deltas (`pp diff` · `ratio vs ref`) on Fairness tables.
- **Print isolation:** Dedicated print stylesheet isolates the single selected report or comparison dossier with light print-safe variables.
