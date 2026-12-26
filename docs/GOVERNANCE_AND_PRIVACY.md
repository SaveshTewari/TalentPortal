# Governance, Privacy & Backup Security

Talent Portal incorporates practical privacy-by-design and data-governance controls inspired by South Africa's **Protection of Personal Information Act (POPIA)**, while being transparent about what browser-local software **cannot** guarantee.

---

## 1. Blind Review Masking

Toggling **Blind Review** in Privacy & Data Governance masks direct identifiers across:

- Candidate management list (displays `CAND-###` reference + `Open dossier` instead of names/emails).
- Reference-only candidate search.
- Candidate detail profile, extracted text, CV intelligence, integrity findings, and document-deletion dialogs.
- Document filenames (including filenames split by surname redaction).
- Recent activity feed, CSV exports, and isolated printable reports.

**Documented limitation:** Blind Review is a **display and export masking layer**, not an access-control boundary. Any user with access to the browser profile can toggle it off, and distinctive free-text authored inside CVs or notes may still indirectly identify an individual.

---

## 2. Retention Queue & Deletion Cascades

- **Advisory retention review queue:** Calculates SAST calendar days since the candidate's latest recorded event (falling back to application date). Uses saved default days for non-hired records and the appointed/hired policy (1,825-day fallback) for hired candidates.
- **No silent erasure:** Decisions are recorded manually; approved deletions still require explicit confirmation.
- **Transactional deletion cascade:** Confirmed candidate deletion executes inside **one** IndexedDB readwrite transaction:
  1. Deletes the candidate and owned documents, findings, assessments, and events.
  2. Applies bounded identifier scrubbing (filenames, candidate code, email, phone formats incl. `+27`, whole-word names) across selected survivor text fields and surviving audit detail text.
  3. Writes an internal ID **tombstone** preventing accidental re-import/resurrection.
  4. Retains the pseudonymised `CAND-###` code in the audit trail for accountability.
- **Residual boundaries:** Bounded scrubbing can miss indirect narrative references or spelling variants and cannot erase previously exported CSV files or encrypted backups (which must be managed separately).

---

## 3. Code-Based Audit Trail

- Audit entries store candidate **codes** (`CAND-001`) instead of personal names.
- Exporting the audit CSV logs the export event without embedding exported row contents.
- Retained audit codes are **pseudonymised**, not strictly anonymous.

---

## 4. Encrypted Backup & Restore Container

Exported workspace backups use native **Web Crypto API** cryptography — zero custom crypto and no weaker fallbacks:

| Parameter | Specification |
|---|---|
| **Cipher** | `AES-256-GCM` with `128-bit` authentication tag |
| **KDF** | `PBKDF2-HMAC-SHA-256` |
| **Iterations** | `600,000` on new backups; restore enforces integer bounds **`600,000–2,000,000`** *before* key derivation |
| **Salt / Nonce** | Fresh CSPRNG `128-bit` salt & `96-bit` nonce per backup |
| **Key extractability** | Non-extractable `CryptoKey` |
| **Authenticated metadata (AAD)** | Domain-separated binding of format, format version (`1`), DB schema version (`4`), timestamp, KDF parameters, cipher parameters, salt, and nonce |
| **Size limits** | `40 MB` plaintext cap; `64 MB` encrypted container cap |
| **Restore validation** | Two-tier structural, enum, relational, uniqueness, monotonicity, and settings validation *after* decryption and *before* writes |
| **Atomicity & locking** | Single IndexedDB readwrite transaction under exclusive Web Lock; fails closed if Web Locks unavailable |
| **Async cancellation safety** | Cancelling or choosing a newer file immediately invalidates pending decryption and SHA-256 hashing results (`9/9` tests in `v0.8.0-portfolio-rc`) |

**Honest limitations:**
- Encrypted backups protect **exported files only** — the live browser IndexedDB remains **plaintext at rest**.
- Forgotten passphrases **cannot** be recovered.
- Passwords and plaintext backup contents are never persisted or logged.
- JavaScript cannot guarantee zeroing of sensitive buffers in browser memory; close sensitive tabs after use on shared machines.
