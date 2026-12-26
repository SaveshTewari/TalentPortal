# Copyright, Usage Notice & Attributions

## 1. Copyright and Ownership

**Copyright (c) 2026 Savesh Tewari. All rights reserved.**

This repository is a **curated public portfolio showcase** for **Talent Portal — Recruitment & Selection Intelligence** (`v0.8.0-portfolio-rc`, Karoo Editorial design system).

**No open-source licence is currently granted** to the Talent Portal application, its documentation, its screenshots, its fictional demonstration assets, or the selected sanitised code excerpts in [`examples/`](examples/).

Until the owner explicitly selects and applies a licence:

- You may **view** this showcase repository for recruitment evaluation, portfolio review, and educational inspection.
- You may **not** copy, redistribute, sublicense, republish, sell, or use any material from this repository for commercial or production purposes without prior written permission from the copyright holder.
- The complete Talent Portal application source code, commit history, build pipeline, and operational modules are **not published** in this repository and remain private.

---

## 2. Recommended Licensing Strategy (Pending Owner Approval)

Because Talent Portal contains distinct categories of assets, a single blanket licence is **not** recommended. The table below outlines options for owner decision prior to formal licence assignment:

| Asset Category | Contents | Recommended Option | Rationale |
|---|---|---|---|
| **Documentation & Diagrams** (`README.md`, `docs/`) | Original product narratives, architecture overview, workflow explanations, verification summaries | **All Rights Reserved** (default) or **CC BY-NC-ND 4.0** | Allows recruiters and reviewers to read/evaluate while preventing unattributed commercial reuse or derivative republishing. |
| **Application Screenshots** (`screenshots/`) | Original captures of the Karoo Editorial interface using fictional data | **All Rights Reserved** | Preserves visual identity and prevents third parties from misrepresenting the UI as their own product. |
| **Selected Code Excerpts** (`examples/`) | Four curated, non-runnable TypeScript excerpts illustrating scoring, CSV safety, fairness suppression, and cancellation testing | **All Rights Reserved** (default) or **Source-Available Review-Only** (or **MIT** *only* if the owner elects to open-source specific isolated utilities) | Avoids unintentionally granting commercial/derivative rights to core domain logic while remaining transparent for technical reviewers. |
| **Fictional Demo Data** (`demo-data/`) | Synthetic sample CSV and aggregate JSON illustrating data contracts | **All Rights Reserved** or **CC0 1.0** (if intended as reusable public test fixtures) | Contains zero real personal data; licensing depends on whether the owner wishes others to reuse the sample shapes. |
| **Third-Party Runtime Dependencies** (private app only) | React, React DOM, `idb`, `mammoth`, `pdfjs-dist` | Governed by each upstream project's licence (see §4) | Upstream licences apply only to those libraries — **not** to Talent Portal's original work. |

> **Status:** No `LICENSE` file has been added to this showcase pending explicit owner approval.

---

## 3. AI-Assisted Development Disclosure

Talent Portal was developed by **Savesh Tewari** as an **independent, AI-assisted HR technology portfolio project**.

- **Author & owner responsibility:** Savesh Tewari defined the product concept, Industrial Psychology and South African recruitment context, functional scope, governance boundaries, design direction, acceptance criteria, and release approval.
- **AI assistance:** AI coding and review agents assisted with drafting code, tests, documentation, refactoring, and structured quality reviews across incremental milestones (`v0.1.0` through `v0.8.0-portfolio-rc`).
- **Verification discipline:** All reported test results, build metrics, visual reviews, and release gates were verified against actual repository executions and owner acceptance records, not unverified AI assertions.
- **No fabricated claims:** This showcase contains no invented user counts, customer deployments, revenue figures, hiring outcomes, legal certifications, or psychometric validity claims.

---

## 4. Third-Party Dependency Attributions (Private Application Stack)

The private Talent Portal application (`v0.8.0-portfolio-rc`) is not distributed here. For transparency, its runtime dependencies and their recorded licences are listed below:

| Package | Version (installed at release review) | Licence | Role in Application |
|---|---|---|---|
| `react` | `18.3.1` | MIT | UI component library |
| `react-dom` | `18.3.1` | MIT | Browser DOM rendering |
| `idb` | `8.0.4` | ISC | Typed IndexedDB persistence wrapper |
| `mammoth` | `1.13.1` | BSD-2-Clause | Lazy-loaded DOCX text extraction |
| `pdfjs-dist` | `4.10.38` | Apache-2.0 | Lazy-loaded PDF text extraction and worker |

Development-only tooling in the private application includes TypeScript (`^5.7.2`), Vite (`^6.0.2`), Vitest (`^2.1.8`), ESLint (`^9.17.0`), and `fake-indexeddb` (`^6.0.0`).

*Note: Version ranges in `package.json` specify compatible semver bounds (e.g. `mammoth: ^1.8.0`, `pdfjs-dist: ^4.7.76`, `idb: ^8.0.0`); the table above reflects the exact installed runtime versions verified in the release environment.*

---

## 5. Fictional Data & Non-Affiliation Notice

All candidate names, email addresses (`@example.co.za` / `@example.test`), CVs, cover letters, vacancy budgets, recruitment histories, and demographic/fairness aggregates depicted in this repository and its screenshots are **100% fictional / synthetic**.

Talent Portal is an independent portfolio project and is **not** affiliated with, endorsed by, or certified by the Information Regulator (South Africa), the Department of Employment and Labour, SAQA, or any B-BBEE verification agency.
