# Verification & Release Reconciliation

This document reconciles the recorded accepted baseline (`v0.8.0-portfolio-rc`) against verified repository evidence, release documentation, and built artifacts.

---

## 1. Accepted Baseline Reconciliation

| Attribute | Recorded Value | Verified Status |
|---|---|---|
| **Release tag** | `v0.8.0-portfolio-rc` | Verified annotated tag (`1f0564354d58e7e14fdd46bf526bc8bcecfe8d4e`) |
| **Final commit (`HEAD`)** | `bb6e4564bbc0ef9095d7826c45f977506918329d` | Verified (`master` and `feature/karoo-editorial-ui-redesign` point here) |
| **Accepted implementation parent** | `03ed59c72033f7bd1c4901445320815fd30485a5` | Verified (`bb6e456` changes only version metadata, sidebar label, and release docs) |
| **Historical release tags** | `v0.6.0-rc`, `v0.7.0-rc`, `v0.7.1-portfolio-rc`, `v0.8.0-portfolio-rc` | All 4 annotated tags preserved |
| **Design system** | Karoo Editorial (light ivory + Warm Obsidian dark) | Verified in code, built bundle, and screenshots |
| **Regression suite** | 268 / 268 passed | Recorded in Private repo: `docs/v0.8.0-portfolio-rc.md` (22 test files exist in `src/`) |
| **Cancellation-safety tests** | 9 / 9 passed | Recorded in Private repo: `docs/v0.8.0-portfolio-rc.md`; private `src/restorePreview.test.ts` contains 8 test declarations (`it.each(['success', 'failure'])` expands to 2 = 9 cases) |
| **Visual review** | 88 rendered-view checks across Chromium & Firefox; 72 before-and-after pairs | Recorded in Private repo: `docs/v0.8.0-portfolio-rc.md` |
| **Independent lifecycle checks** | 2 additional checks (separate from 268 regression count) | Recorded in Private repo: `docs/v0.8.0-portfolio-rc.md` |
| **Original verified screenshots** | 6 / 6 PNG files (`1366×768`) | Verified present in accepted repo with zero embedded PNG metadata |
| **Confirmed in-scope blockers** | Zero | Recorded at closure for fictional portfolio scope |

*Note on private release archive:* The private release note (`docs/v0.8.0-portfolio-rc.md` in the private repository) references a separate private archive outside public access. Independent read-only verification confirmed **38 / 38** `SHA256SUMS` payload checks passed, `git bundle verify` passed across all 40 commits and 9 refs, `source.tar.gz` matched **74 / 74** `HEAD` files byte-for-byte, and `dist/` (`2,575,622` bytes, 14 files) matched the accepted build. Neither the private repository nor the release archive is publicly accessible.

---

## 2. Release Progression Summary

| Tag | Milestone | Key Outcomes |
|---|---|---|
| `v0.6.0-rc` | Consolidated RC QA (former name: TalentLens) | Five-agent review (D1–D17 defect register), shared lock/epoch, CSP, accessibility batch, 103 tests. |
| `v0.7.0-rc` | Remediation R1–R5C (rebrand to Talent Portal) | Rebrand with legacy compatibility IDs; transactional cascades & FIFO lock (R2); strict PDF/DOCX/CSV imports & 12 integrity signals (R3); Blind Review, Studio & fairness containment (R4A); event/analytics & form fixes (R4B); accessibility, backup export feedback, pagination & bundle naming (R5A–B); **50/50** live browser matrix across Chromium 159 & Firefox 162; 247 tests. |
| `v0.7.1-portfolio-rc` | Final acceptance fix (`TP-FA-01`) | Show candidate's existing archived vacancy when editing. |
| `v0.8.0-portfolio-rc` | **Karoo Editorial UI & Release Closure** | Complete Karoo Editorial redesign across all workspaces, 4-tab Studio & Privacy layouts, Warm Obsidian dark theme, readability & fairness table polish, async backup-preview cancellation safety (9 tests), **268/268** regression tests, **zero** in-scope blockers. |

---

## 3. Cross-Browser Functional Matrix Summary (R5C Baseline)

At `v0.7.0-rc` (R5C), **50 / 50 scoped checks passed** (0 fail, 0 partial, 0 static-only, 0 not-verified) across isolated **Chromium 159** and **Firefox 162** profiles with fictional fixtures, covering:

- **Vacancies & Candidates (#1–8):** Create/edit/archive/reopen/unlink deletion, manual create/edit, cascade delete with tombstone, stage transition event append, search/filter/sort before pagination.
- **Imports & Integrity (#9–19):** Real file-picker TXT/PDF/DOCX imports, scanned-PDF rejection, CSV validation/duplicate policies, literal passage extraction, skill boundary matching, missing ≠ deficiency, all 12 integrity finding types, re-screen decision preservation.
- **Blind Review & Deletion Scrubbing (#20–24):** Candidate list/detail masking, reference-only search, surname-split filename masking, masked CSV/PDF exports, survivor scrubbing with retained audit codes.
- **BARS Assessment Studio (#25–29):** Weighted-score math, N/A comparability guard, independent ratings + separate consensus, rubric versioning with frozen snapshots, agreement distributions.
- **Analytics & Fairness (#30–38):** Cohort KPIs, funnel/durations/ageing/monthly/source reconciliation, event capture across all creation paths, exact-fraction `ppDiff`/ratio, governance floor suppression (`5`), corrupt-row containment, representation/workforce shares, Fairness Laboratory invariance (`PASS` + negative control), matched assessor pairs.
- **Persistence, Crypto & Quality (#39–50):** IndexedDB v4 persistence, v1→v4 migration, retention/purposes/audit, AES-256-GCM backup creation & UI restore (both filenames), tamper/wrong-password/bounds rejection, Web Lock tab coordination, Chromium & Firefox full journeys, keyboard skip/tab/focus, contrast spot checks, isolated PDF print overlap checks, and CSV formula-injection neutralisation.

Subsequent `v0.8.0-portfolio-rc` work added Karoo Editorial UI redesign, 4-tab layouts, readability polish, and restore-preview cancellation safety — verified by **268/268** regression tests, **88** rendered-view checks, **72** before-and-after screenshot pairs, **2** independent lifecycle checks, and **6** owner-verified screenshots.

---

## 4. Production Build Metrics (`v0.8.0-portfolio-rc`)

Measured directly on the unchanged `dist/` output of `bb6e456`:

- **Total build size:** **2,575,622 bytes** (2.46 MiB)
- **Entry HTML / CSS / JS / preloaded vendor:** 1,241 + 36,176 + 158,199 + 142,364 = **337,980 bytes**
- **Lazy workspace view chunks:** **185,505 bytes** (across 7 chunks)
- **Lazy `mammoth` DOCX parser:** **311,178 bytes**
- **Lazy `pdfjs-dist` PDF parser:** **365,121 bytes**
- **PDF.js worker asset:** **1,375,838 bytes**

*Note: For historical comparison, the earlier `v0.7.0-rc` (R5C) build measured 2,518,838 bytes before the Karoo Editorial design system and UI refinement commits.*

---

## 5. Showcase-Specific Checks

This public showcase package was prepared **without modifying the accepted application repository** or repeating exhaustive application regression testing. Publication-specific verification covered:

- Git branch, `HEAD`, tag, working tree, and remote status reconciliation.
- Secret, credential, API-key, email, and local filesystem path scanning across all published assets.
- PNG chunk inspection across all 12 screenshots (zero embedded metadata chunks).
- Runtime dependency licence verification (`react`, `react-dom`, `idb`, `mammoth`, `pdfjs-dist`).
- Verification that the accepted repository's `.git` directory and complete source tree are **excluded** from the showcase.
