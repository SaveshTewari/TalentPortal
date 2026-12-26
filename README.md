# Talent Portal — Recruitment & Selection Intelligence

**Curated public portfolio showcase · Release baseline `v0.8.0-portfolio-rc` (Karoo Editorial)**  
*Independent, AI-assisted HR technology portfolio project by **Savesh Tewari***

> **Status:** Accepted with documented limitations for **fictional local portfolio demonstrations only**.  
> **Real recruitment and production use:** **NOT READY** (see [Limitations & Production-Readiness Boundaries](docs/LIMITATIONS_AND_READINESS.md)).  
> **Disclosure scope:** This repository is a **curated public showcase**. Complete application source code, commit history, and build tooling remain private. Selected sanitised technical excerpts are provided in [`examples/`](examples/).  
> **Licensing:** Copyright (c) 2026 Savesh Tewari. **All rights reserved** pending owner licensing decision — no open-source licence has been granted (see [`NOTICE.md`](NOTICE.md)).

---

## Executive Summary

**Talent Portal** is a local-first recruitment decision-support web application designed around **South African labour, privacy, and Industrial Psychology principles**. Built with React, strict TypeScript, Vite, and IndexedDB, it operates entirely in the browser with **no backend, no telemetry, no external AI APIs, and R0 recurring infrastructure cost**.

It explores a practical question faced by HR teams, hiring panels, and people analytics practitioners:

> *How can an organisation bring structure, evidence traceability, fairness awareness, and privacy discipline to recruitment decision-making — without turning hiring over to opaque automated rejection algorithms?*

![Talent Portal — Karoo Editorial Recruitment Dashboard (Light Theme)](screenshots/01_dashboard_light_1366.png)

---

## Business Problem & Proposed Solution

### The Problem

Recruitment teams — particularly in small-to-medium organisations and public-sector environments — often juggle unstructured CVs across email inboxes and spreadsheets. That creates recurring risks:

- **Unstructured evaluation:** Missing evidence is informally penalised as low performance; panel ratings overwrite one another or drift across candidates.
- **Opaque analytics:** Dashboard counts are confused with cohort conversion funnels; missing event history is filled with zeros; recruitment costs are mis-summed across periods.
- **Fairness and privacy blind spots:** Small demographic cells expose individuals; irrelevant identifiers sit beside ratings; exported spreadsheets carry formula-injection or unmasked PII risks.
- **Over-reliance on automated screening:** "AI authorship scores" and automated rejection tools obscure accountability and fail labour-relations scrutiny.

### The Proposed Solution

Talent Portal demonstrates an **evidence-first, human-in-the-loop** alternative:

1. **Structured Competency Assessment (BARS):** Behaviourally anchored rating scales (1–5) with versioned rubrics and frozen per-assessment snapshots. Missing evidence stays in the denominator as **provisional** — never converted to `0` or rating `1`. Independent assessor ratings are preserved alongside separate panel consensus records.
2. **Deterministic, Explainable Integrity Screening:** Twelve rule-based document checks (exact/near duplicates using genuine SHA-256 and 5-word shingle Jaccard overlap, wrong-vacancy references, template placeholders, timeline inconsistencies, keyword repetition, invisible characters, qualification verification flags, and metadata). Findings **never** alter scores or trigger rejection, and **no** AI-authorship probabilities are produced.
3. **Transparent People Analytics:** Cohort KPIs with explicit formulas, numerators, denominators, exclusions, and missing-data indicators. Event histories reflect real recorded actions only — never backfilled.
4. **Fairness & Transformation Analytics (Synthetic Aggregates):** Structurally separated from candidate records with no individual protected characteristics stored or inferred. Enforces a `n < 5` governance suppression floor, complementary visible-only totals, exact-fraction reference comparisons, and an ephemeral **Fairness Laboratory** scoring-invariance check.
5. **Privacy-by-Design Governance:** Blind Review masking across display, search, export, and print; deletion cascades with bounded survivor redaction and tombstones; pseudonymised code-based audit logs; and **AES-256-GCM / PBKDF2 (600,000 iterations)** encrypted backup/restore with atomic preview invalidation.

---

## Core Capabilities at a Glance

| Module | What It Demonstrates |
|---|---|
| **Dashboard** | Active vacancies, pipeline stage occupancy, manual-verification queue, pending non-scoring integrity flags, recent code-based activity. Dual themes: Karoo Editorial (warm ivory) and Warm Obsidian (dark). |
| **Vacancies** | SA provinces, employment types, ZAR salary bands, NQF levels (1–10), experience expectations, and configurable weighted competency criteria. |
| **Candidates** | Manual creation, validated CSV import, lazy-loaded PDF/DOCX/TXT import (≤10 MB, never executed), whole-list search/filter/sort before pagination (10/25/50), stage tracking, documented human decisions, and Blind Review mode. |
| **CV Intelligence** | Deterministic local extraction of qualifications, skills, experience, and employment mentions — **each linked to its literal source passage**. Missing evidence ≠ confirmed deficiency. |
| **Application Integrity** | 12 explainable deterministic checks with evidence, explanation, limitations, and manual review status (`Pending` / `Confirmed` / `Dismissed`). Re-screening preserves unchanged reviewer decisions. |
| **Assessment Studio** | Editable 5-anchor BARS rubrics (illustrative), rubric & interview versioning, multiple local assessors (explicitly non-authenticated), coverage-aware scoring, descriptive agreement distributions, calibration flags (`diff ≥ 2`), and methodology inspector. |
| **Recruitment Analytics** | Cohort filters (SAST date range, vacancy, department, province, source, employment type), ever-reached conversion funnel, stage durations (median/mean), time-to-hire/fill, offer acceptance, withdrawal, ageing, completion rates, and lifetime cost-per-hire attribution. |
| **Fairness & Transformation** | Synthetic group aggregates only (`fairness` store): selection ratios, pp differences & relative ratios vs configurable reference group, representation, matched assessor pairs, governance floor `n < 5` suppression, and ephemeral scoring-invariance lab with negative control. |
| **Privacy & Data Governance** | Processing-purpose records, SAST retention-review queue (manual decisions only), export/correction/deletion with cascade & tombstones, Blind Review toggle, storage-health panel, and AES-256-GCM encrypted backup/restore. |
| **Reports & Audit** | Isolated printable single-candidate and side-by-side comparison dossiers, formula-injection-protected CSV exports, and pseudonymised (`CAND-###`) audit history. |

---

## Visual Tour (Karoo Editorial UI)

All screenshots use **100% fictional demonstration data** (`en-ZA` locale, ZAR currency, `Africa/Johannesburg` timestamps). Full provenance and metadata details are in [`screenshots/README.md`](screenshots/README.md).

### Primary Showcase Gallery (Unchanged `v0.8.0-portfolio-rc` Build)

| Candidate Management (Light) | Blind Review Mode ON |
|---|---|
| ![Candidate management list](screenshots/02_candidates_light_1366.png) | ![Blind Review mode active](screenshots/04_candidates_blind_review_1366.png) |

| Competency Assessment & Panel Agreement (`CAND-001`) | Fairness & Transformation — Selection Rates |
|---|---|
| ![CAND-001 competency assessment](screenshots/03_cand001_assessment_1366.png) | ![Fairness selection rates](screenshots/05_fairness_selection_1366.png) |

| Warm Obsidian Dark Theme |
|---|
| ![Dashboard Warm Obsidian dark theme](screenshots/06_dashboard_warm_obsidian_dark_1366.png) |

### Supplemental Workspace Captures (Unchanged `v0.8.0-portfolio-rc` Build)

| Recruitment Analytics | Assessment Studio — BARS Rubrics |
|---|---|
| ![Recruitment Analytics](screenshots/07_analytics_light_1366.png) | ![Assessment Studio BARS Rubrics](screenshots/08_studio_rubrics_light_1366.png) |

| Fairness Laboratory — Invariance Check (`PASS`) | Integrity Screening (`CAND-005` Exact Duplicate) |
|---|---|
| ![Fairness Laboratory invariance test](screenshots/09_fairness_lab_light_1366.png) | ![CAND-005 integrity findings](screenshots/12_cand005_integrity_light_1366.png) |

| Privacy & Data Governance — Encrypted Backup | Reports & Audit History |
|---|---|
| ![Privacy encrypted backup](screenshots/10_privacy_backup_light_1366.png) | ![Reports and audit history](screenshots/11_reports_audit_light_1366.png) |

---

## Verified Testing & Release Evidence

The accepted baseline is **`v0.8.0-portfolio-rc`** (final commit `bb6e4564bbc0ef9095d7826c45f977506918329d`, release child of accepted implementation `03ed59c72033f7bd1c4901445320815fd30485a5`).

| Gate / Evidence | Verified Result | Source |
|---|---|---|
| **Implementation regression suite** | **268 / 268 passed** (incl. **9 / 9** async backup-preview cancellation-safety tests; 22 test files in `src/`) | Private repo: `docs/v0.8.0-portfolio-rc.md` |
| **Visual review (Karoo Editorial)** | **88 rendered-view checks** across Chromium & Firefox; **72 before-and-after screenshot pairs** | Private repo: `docs/v0.8.0-portfolio-rc.md` |
| **Independent owner acceptance** | **2 additional lifecycle checks** (separate from 268 regression count) + **6 verified portfolio screenshots** | Private repo: `docs/v0.8.0-portfolio-rc.md` |
| **Cross-browser functional matrix (R5C)** | **50 / 50 scoped checks PASS** across Chromium 159 and Firefox 162 (including binary PDF/DOCX import, Blind Review exports, encrypted backup/restore) | Private repo: `docs/remediation/LEDGER.md` |
| **Confirmed in-scope blockers** | **Zero** (within fictional portfolio scope) | Private repo: `docs/v0.8.0-portfolio-rc.md` |
| **Production bundle (`v0.8.0-portfolio-rc`)** | **2,575,622 bytes** total (lazy `mammoth`, `pdfjs-dist`, and PDF worker chunks) | Measured on private `dist/` |

Full reconciliation and milestone history (`v0.6.0-rc` → `v0.7.0-rc` → `v0.7.1-portfolio-rc` → `v0.8.0-portfolio-rc`) are documented in [`docs/VERIFICATION.md`](docs/VERIFICATION.md).

---

## Documentation Map

- [**Architecture Overview**](docs/ARCHITECTURE.md) — Business/technical architecture, IndexedDB schema v4 (15 stores), concurrency model, lazy-loading strategy, and security posture.
- [**Recruitment Workflows**](docs/WORKFLOWS.md) — End-to-end decision-support workflows from vacancy setup through intake, screening, BARS assessment, analytics, fairness, and encrypted recovery.
- [**Technical & Methodological Design Decisions**](docs/DESIGN_DECISIONS.md) — Why local-first, Industrial Psychology invariants, analytics definitions, and the Karoo Editorial design system.
- [**Verification & Release Reconciliation**](docs/VERIFICATION.md) — Reconciled acceptance metrics, R5C 50-function matrix summary, and bundle inventory.
- [**Governance, Privacy & Backup Security**](docs/GOVERNANCE_AND_PRIVACY.md) — Blind Review boundaries, deletion cascade/redaction, audit trail design, and AES-256-GCM backup container specification.
- [**Limitations & Production-Readiness Boundaries**](docs/LIMITATIONS_AND_READINESS.md) — Honest non-claims, South African statutory status (POPIA, EE ≠ B-BBEE, LRA, BCEA, SAQA), and pre-production obligations.
- [**Selected Sanitised Code Excerpts**](examples/README.md) — Four curated TypeScript excerpts illustrating key engineering and fairness invariants.
- [**Fictional Demonstration Data**](demo-data/README.md) — Sample candidate CSV and synthetic fairness aggregate JSON.
- [**Screenshot Inventory & Provenance**](screenshots/README.md) — Metadata audit and baseline vs supplemental capture notes.
- [**Copyright, Licensing Strategy & AI Disclosure**](NOTICE.md) — All rights reserved notice, AI-assisted development statement, and third-party dependency licences.

---

## Positioning for Reviewers

Talent Portal is built to demonstrate applied capability across:

- **HR Technology & Product Thinking:** Translating recruitment workflows, hiring governance, and candidate dignity safeguards into usable software.
- **Industrial Psychology & Psychometric Discipline:** Behaviourally anchored ratings, missing-evidence vs deficiency separation, independent ratings before consensus, comparability constraints, and honest non-validation disclosures.
- **People Analytics & Consulting:** Cohort definitions, event-based funnels, small-cell suppression, exact-fraction adverse-impact signals, lifetime cost attribution, and clear methodology transparency.
- **Software Engineering & Quality Assurance:** Strict TypeScript, transactional client-side persistence, Web Crypto backups, formula-safe CSV handling, async cancellation safety, accessibility, and documented release gating.

---

## AI-Assisted Development & Copyright

Talent Portal is an **independent, AI-assisted HR technology portfolio project** owned and directed by **Savesh Tewari**. AI coding and review agents assisted across implementation, testing, refactoring, and documentation under owner direction, with all published metrics reconciled to real repository and browser evidence.

**Copyright (c) 2026 Savesh Tewari. All rights reserved.**  
No open-source licence is granted to this showcase or its underlying application pending owner approval. See [`NOTICE.md`](NOTICE.md) for full details.
