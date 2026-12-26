# Limitations & Production-Readiness Boundaries

Talent Portal (`v0.8.0-portfolio-rc`) is **ACCEPTED WITH DOCUMENTED LIMITATIONS** for **local fictional portfolio demonstrations only**.

> **Real recruitment and production deployment remain NOT READY.**

This page explicitly records what Talent Portal does **not** do, claim, or certify.

---

## 1. Technical & Operational Limitations

| Area | Current Limitation |
|---|---|
| **Live storage security** | Browser IndexedDB has **no encryption at rest**, no login/authentication, and no multi-user access control. Never store real applicant data in a demo browser profile or shared machine. |
| **Backup vs live data** | AES-256-GCM encrypted backups protect exported files only. Forgotten passphrases are unrecoverable. |
| **Web Locks requirement** | Without browser Web Locks, use a single tab only; backup and restore fail closed and are unavailable. |
| **Invalid frozen records** | Strict backup export/restore validation remains active; recovery from invalid frozen legacy records depends on a previously verified backup. |
| **Offline installation** | No service worker is included; Talent Portal cannot be relied on as a fully installable offline PWA. |
| **Document parsing** | Scanned/image-only PDFs require OCR (not included; sparse text is rejected with guidance). DOCX/PDF raw text extraction drops layout, headers/footers, and images. |
| **Blind Review & redaction** | Masking operates at display/export/print level only — not access control. Bounded survivor scrubbing can miss indirect narrative references; retained audit codes are pseudonymised, not anonymous. |
| **Hosting security headers** | Meta CSP cannot enforce `frame-ancestors`; any future web deployment must supply HTTP hosting security headers. |
| **Assessor identities** | Local assessor names are unauthenticated labels; multi-user accountability requires external governance and future backend authentication. |

---

## 2. Psychometric & Analytical Non-Claims

- **Illustrative BARS only:** Demonstration rubrics and behavioural anchors have **no psychometric validation**. Operational use requires job analysis, local adaptation, and validation studies.
- **Descriptive statistics only:** Recruitment analytics, assessor agreement counts, and fairness comparisons are descriptive indicators — they do **not** establish causation, statistical inter-rater reliability, discrimination, or legal compliance.
- **Invariance ≠ fairness proof:** Passing the Fairness Laboratory confirms the scoring function ignores irrelevant identifier labels; it does **not** prove unbiased human ratings or valid selection instruments.
- **No automated decisions:** Talent Portal never calculates AI-authorship probabilities, never scores protected characteristics, and never automatically shortlists or rejects applicants.

---

## 3. South African Statutory & Regulatory Posture

An internal, non-UI reference register informs product safeguards across nine South African statutory and regulatory entries, summarised across **eight table rows** below (with the Employment Equity Act and Regulations combined into one row). The register **confers no legal certification or compliance verdict**:

| Instrument | Safeguard Informed | Status / Boundary |
|---|---|---|
| **POPIA (Act 4 of 2013)** | Purpose records, retention queue, Blind Review, code-based audit, deletion cascades | POPIA-aware design only — **not POPIA compliance certification** |
| **Employment Equity Act (55 of 1998) & EE Regulations (2025)** | No demographic scoring/quotas; synthetic aggregate monitoring only | **EE sector targets marked unverified** (Gazette tables not reproduced or calculated) |
| **B-BBEE Act (53 of 2003) & Codes** | Explicitly distinguished from EE (`EE ≠ B-BBEE`) | **No scorecard, level calculator, or verification claims** |
| **Labour Relations Act (66 of 1995)** | Job-related configurable criteria, evidence-based human decisions | No automated rejection; does not replace fair-process HR advice |
| **BCEA (75 of 1997)** | Employment type & ZAR salary bands | No contract generation; statutory thresholds not verified |
| **Employment Services Act (4 of 2014)** | Internal tool concept; no candidate charging | Agency registration obligations outside scope |
| **Constitution ss. 9 / 23** | No scoring/inference on protected characteristics | Design principle only — not legal assurance |
| **SAQA / NQF Act (67 of 2008)** | NQF levels on vacancies; unverifiable claims flagged for review | **Marked unverified**; no credential verification integration |

---

## 4. Pre-Production Obligations (Outside Portfolio Scope)

Before any real-world operational consideration, an organisation would require:

1. Independent legal and POPIA privacy review (Information Officer governance, breach procedures, operator agreements, counsel-approved retention periods).
2. Current Gazette re-verification for Employment Equity sector targets, BCEA thresholds, and SAQA qualification verification workflows.
3. Authenticated backend infrastructure, encryption at rest, role-based access control, and hosting HTTP security headers.
4. Job-analysis and local psychometric validation of competency rubrics and structured interviews.
5. Legal/privacy gating prior to collecting any voluntary real-world self-identification data.
