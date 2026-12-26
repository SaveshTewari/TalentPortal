# Screenshot Inventory & Provenance

All **12 screenshots** depict the accepted **Karoo Editorial** interface at `1366×768` using **100% fictional South African demonstration data** (`en-ZA`, ZAR currency, `Africa/Johannesburg` timestamps). Zero real candidate records or personal data appear in any image.

All PNG files were inspected at the binary chunk level — **zero embedded metadata chunks** (`tEXt`, `iTXt`, `zTXt`, `eXIf`, `tIME`) are present.

## A. Primary Showcase Gallery (`01`–`06`)

Recaptured directly from the **unchanged `v0.8.0-portfolio-rc` production build (`bb6e4564bbc0ef9095d7826c45f977506918329d`)** in an isolated headless Chromium profile serving local static assets only, so all 12 public screenshots consistently display the final release sidebar label (`Portfolio release candidate / v0.8.0-portfolio-rc`). No application code or UI changes were made. The original historical captures (`03ed59c72033f7bd1c4901445320815fd30485a5`) remain preserved unmodified in the private repository (`artifacts/final-polish/gallery/`, referenced in `docs/v0.8.0-portfolio-rc.md`) and the private permanent release archive.

| File | Workspace / State | Theme | Bytes |
|---|---|---|---:|
| [`01_dashboard_light_1366.png`](01_dashboard_light_1366.png) | Recruitment dashboard — KPIs, pipeline occupancy, applications per vacancy, manual queue | Light (ivory) | 161,223 |
| [`02_candidates_light_1366.png`](02_candidates_light_1366.png) | Candidate management list — filters, pagination (page 1 of 2), stage/integrity badges | Light (ivory) | 217,328 |
| [`03_cand001_assessment_1366.png`](03_cand001_assessment_1366.png) | `CAND-001` Competency Assessment — consensus `78/100`, assessor agreement, calibration flag (`diff 3`) | Light (ivory) | 213,735 |
| [`04_candidates_blind_review_1366.png`](04_candidates_blind_review_1366.png) | Candidate management with **Blind Review ON** — names/emails masked to `Open dossier` + ref search | Light (ivory) | 218,074 |
| [`05_fairness_selection_1366.png`](05_fairness_selection_1366.png) | Fairness & Transformation — Selection Fairness table, reference group, `n < 5` suppression floor | Light (ivory) | 188,632 |
| [`06_dashboard_warm_obsidian_dark_1366.png`](06_dashboard_warm_obsidian_dark_1366.png) | Recruitment dashboard — Warm Obsidian dark theme | Dark | 164,716 |

## B. Supplemental Showcase Captures (`07`–`12`)

Captured directly from the **unchanged `v0.8.0-portfolio-rc` production build (`bb6e456`)** in an isolated headless Chromium 159 profile serving local static assets only. No UI or code changes were made. These captures display the final release sidebar label (`Portfolio release candidate / v0.8.0-portfolio-rc`).

| File | Workspace / State | Theme | Bytes |
|---|---|---|---:|
| [`07_analytics_light_1366.png`](07_analytics_light_1366.png) | Recruitment Analytics — cohort filters, KPI cards, verification completion, lifetime cost-per-hire | Light (ivory) | 172,810 |
| [`08_studio_rubrics_light_1366.png`](08_studio_rubrics_light_1366.png) | Assessment Studio — 4-tab layout, versioned BARS Rubrics with illustrative 1–5 anchors | Light (ivory) | 191,337 |
| [`09_fairness_lab_light_1366.png`](09_fairness_lab_light_1366.png) | Fairness Laboratory — ephemeral counterpart invariance check (`81 = 81`, diff `0`, `PASS`) + negative control | Light (ivory) | 186,456 |
| [`10_privacy_backup_light_1366.png`](10_privacy_backup_light_1366.png) | Privacy & Data Governance — 4-tab layout, storage warnings, AES-256-GCM / 600k backup & restore | Light (ivory) | 179,154 |
| [`11_reports_audit_light_1366.png`](11_reports_audit_light_1366.png) | Reports & Audit History — formula-safe CSV exports, printable assessment & comparison dossiers | Light (ivory) | 151,948 |
| [`12_cand005_integrity_light_1366.png`](12_cand005_integrity_light_1366.png) | `CAND-005` Integrity tab — exact duplicate (SHA-256) & near-duplicate (`75.47%`) non-scoring findings | Light (ivory) | 172,671 |
