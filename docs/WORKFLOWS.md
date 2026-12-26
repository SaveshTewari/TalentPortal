# Recruitment & Governance Workflows

Talent Portal models an end-to-end, human-in-the-loop South African recruitment lifecycle. Every stage preserves evidence traceability and avoids automated rejection.

```mermaid
flowchart LR
    A["1. Vacancy &<br/>Rubric Setup"] --> B["2. Candidate &<br/>Document Intake"]
    B --> C["3. CV Intelligence &<br/>Integrity Screening"]
    C --> D["4. Structured BARS<br/>Assessment & Consensus"]
    D --> E["5. Analytics &<br/>Fairness Review"]
    E --> F["6. Privacy, Audit &<br/>Encrypted Backup"]
```

---

## 1. Vacancy & BARS Rubric Setup

1. Create or edit a vacancy with title, department, South African province, employment type, ZAR salary band, NQF level (1–10), experience expectations, and job-related required/desirable competencies.
2. Configure weighted assessment criteria and illustrative **Behaviourally Anchored Rating Scale (BARS)** descriptors for ratings 1–5 in **Assessment Studio**.
3. **Versioning rule:** Editing criteria or anchors always creates a **new rubric version**. Previously saved assessments keep their frozen criteria snapshot, ensuring historical comparability is never silently rewritten.
4. Optionally configure versioned **structured-interview question sets** linked to competencies and behavioural anchors.

---

## 2. Candidate & Document Intake

Three intake paths converge on the same transactional creation logic (fresh `CAND-###` reference allocation + initial application event + audit entry):

- **Manual entry:** Validated calendar dates, whole-year experience (0–100), NQF integer (1–10), email format, South African province, and stage.
- **CSV import (≤2 MB):** Quote-aware structural parsing rejects ragged rows or broken quoting. Field-level validation identifies invalid rows without dropping valid ones. Duplicate preview supports **Skip** (default) or **Flag** policy before atomic commit.
- **PDF / DOCX / TXT import (≤10 MB):** Lazy parsers extract text locally. Sparse/scanned PDFs (<12 Unicode letters) trigger OCR guidance instead of silent empty imports. Reviewers must explicitly confirm editable identity and vacancy details before commit (Blind Review hides identity confirmation until toggled off).

---

## 3. CV Intelligence & Integrity Screening

### CV Intelligence
- Local deterministic extraction identifies qualification mentions, skills, experience statements, and employment history — **always quoting the literal source passage**.
- **Missing-evidence ≠ deficiency rule:** If a requirement has no extracted passage, it is flagged as *missing evidence* for human review. Only a reviewer can explicitly confirm a deficiency.

### Application Integrity Screening (12 Deterministic Signals)

| Signal | What It Flags |
|---|---|
| `exact-duplicate` | Identical extracted text (genuine SHA-256 evidence) across documents |
| `near-duplicate` | ≥70% Jaccard overlap on 5-word shingles |
| `repeated-cover-letter` | ≥70% overlap on cover letters across different candidates |
| `mass-application` | ≥3 distinct vacancies applied to within a rolling 7-day (168 h) window |
| `incorrect-reference` | Cover letter naming a different role title or employer than the target vacancy |
| `template-placeholder` | Literal unfilled tokens (`[Insert Name]`, `{{company}}`, `Lorem ipsum`, `TBD`) |
| `ai-prompt-remnant` | Literal prompt text patterns (`As an AI language model`, `ignore previous instructions`) — **descriptive only; zero authorship probabilities** |
| `keyword-stuffing` | Repeated short keywords meeting run/density thresholds |
| `hidden-text` | Zero-width, directional, or control characters in extracted text |
| `timeline-inconsistency` | Reversed date ranges, future end dates, or overlapping employment spans |
| `qualification-verification` | Qualification claims lacking nearby institution or year clues (SA institution tokens are contextual clues only, not accreditation checks) |
| `metadata` | Informational document metadata (excluded from actionable pending counts) |

Every finding shows **Evidence**, **Explanation**, **Limitations**, and **Manual Review Status**. Re-screening preserves prior reviewer decisions when underlying evidence is unchanged and resets them when material evidence changes. **Findings never reduce scores or auto-reject candidates.**

---

## 4. Structured Competency Assessment & Panel Consensus

1. Assessors record independent ratings (`1–5`) against BARS anchors with supporting evidence.
2. Ratings `1` and `2` represent **confirmed low performance** and require documented evidence. Missing evidence must be recorded as `insufficient-evidence` or `not-assessed`, never `1` or `0`.
3. `not-applicable` requires a written reason and is the **only** status excluded from the scoring denominator.
4. Incomplete assessments display a **Provisional** label (coverage capped at `99.9%`).
5. Where ≥2 distinct local assessors rate the same candidate on the same rubric version with complete comparable assessments, reviewers can record a **separate Consensus assessment** — original independent ratings remain permanently preserved.
6. The **Assessor Agreement** panel highlights absolute rating differences (`diff ≥ 2`) as calibration discussion prompts (descriptive only — no inter-rater reliability coefficient claims on small samples).

---

## 5. Recruitment Analytics & Fairness Review

### Recruitment Analytics
- Filter cohorts by SAST-inclusive date range, vacancy, department, province, source channel, and employment type.
- Inspect KPI cards alongside the **Methodology Inspector** (exact formula, numerator, denominator, cohort, exclusions, missing data).
- Review ever-reached conversion funnel (separate from Dashboard current-stage occupancy), stage durations (median/mean days), monthly activity, source effectiveness, vacancy ageing, completion rates, and lifetime cost-per-hire attribution (never summed across periods).

### Fairness & Transformation (Synthetic Aggregates Only)
- **Selection Fairness:** Compare ever-reached stage selection ratios, percentage-point differences, and relative ratios against an explicitly selectable reference group. Small counts (`n < 5`) are suppressed; visible totals omit suppressed rows.
- **Representation:** Stage shares and synthetic workforce context (explicitly noting EE ≠ B-BBEE).
- **Assessor Consistency:** Matched same-candidate / same-rubric pairs only; never ranks assessors.
- **Fairness Laboratory:** Builds an ephemeral counterpart with altered irrelevant identifiers (label, email, province, assessor label) and runs it through the real production `weightedScore` engine. Includes a **negative control** (genuine rating perturbation) to prove the test detects real score changes; ineffective controls report `INDETERMINATE`.

---

## 6. Privacy, Reporting & Encrypted Backup/Restore

- **Blind Review:** Toggle masks candidate names, contacts, filenames (including surname-split filenames), and identifier tokens across displays, reference-only search, CSV exports, and print dossiers.
- **Reports & Exports:** Isolated single-candidate and up to 3-candidate comparison print dossiers plus formula-safe CSV exports for candidates, integrity findings, assessments, human decisions, and code-based audit history.
- **Retention & Deletion:** SAST calendar-ageing review queue (manual decisions only; zero automatic erasure). Confirmed deletion removes owned records, scrubs bounded survivor fields, records an ID tombstone, and retains the pseudonymised `CAND-###` audit code.
- **Encrypted Backup & Restore:** Creates an AES-256-GCM / PBKDF2 (600k iterations) container with pre-encryption validation. Restore runs a multi-step flow: **Authenticate → Preview Counts → Explicit Confirmation** inside an exclusive Web Lock. Cancelling or selecting a newer file immediately invalidates pending async authentication/hash work.
