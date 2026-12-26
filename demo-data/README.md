# Fictional Demonstration Data Samples

All records in this directory are **100% fictional and synthetic**, created solely to illustrate the input/output data contracts supported by Talent Portal (`v0.8.0-portfolio-rc`). Zero real candidate records or personal information appear here.

## Included Files

| File | Description | Key Schema Features |
|---|---|---|
| [`fictional-candidates-sample.csv`](fictional-candidates-sample.csv) | 5 illustrative fictional South African candidate rows matching Talent Portal's CSV import columns | Uses `@example.test` emails, fictional `+27 00` placeholder phone format, valid SA provinces, NQF levels (1–10), whole-year experience, ISO dates (`YYYY-MM-DD`), and allowed recruitment stages. |
| [`fictional-fairness-aggregates.json`](fictional-fairness-aggregates.json) | 4 synthetic group aggregate records illustrating the standalone fairness store contract | **No candidate IDs or individual linkage.** Includes one intentionally small group (`Synthetic Group D (small)`, `applications: 4`) demonstrating the `n < 5` governance suppression floor. |

## Important Notes

- Do **not** import real applicant personal data into a browser-local demo workspace.
- Synthetic fairness aggregates are structurally separated from candidate records in Talent Portal (`fairness` IndexedDB store) and are never joined to individual profiles.
- Group labels (`Synthetic Group A`–`D`) are deliberately abstract placeholders for demonstration purposes and do not represent any real demographic dataset or statutory report.
