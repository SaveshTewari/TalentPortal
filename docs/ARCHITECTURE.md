# Business & Technical Architecture

Talent Portal (`v0.8.0-portfolio-rc`) follows a **local-first, single-user, browser-only** architecture. All document parsing, extraction, integrity screening, competency scoring, recruitment analytics, fairness calculations, and encrypted backups execute locally inside the browser — with zero backend infrastructure, zero telemetry, and R0 recurring hosting cost.

---

## 1. High-Level System Architecture

```mermaid
flowchart TD
    UI["Karoo Editorial UI<br/>(React 18 + Strict TypeScript + Lazy Route Views)"]
    STORE["Application Store<br/>(State Coordination, Import Orchestration, Refresh Guards)"]
    DOMAIN["Pure Domain Engines<br/>(Zero Side Effects, Unit Tested)"]
    PARSERS["Lazy Document Parsers<br/>(PDF.js + Worker, Mammoth DOCX, TXT, CSV)"]
    LOCK["Concurrency Layer<br/>(FIFO Queue + Web Locks + Epoch Guard)"]
    DB["IndexedDB v4 ('talentlens')<br/>15 Object Stores (Additive Migrations v1→v4)"]
    CRYPTO["Web Crypto Backup Engine<br/>(AES-256-GCM + PBKDF2-HMAC-SHA-256 600k)"]

    UI --> STORE
    STORE --> PARSERS
    STORE --> DOMAIN
    STORE --> LOCK
    LOCK --> DB
    STORE --> CRYPTO
    CRYPTO --> LOCK
```

### Architectural Principles

- **Pure domain logic:** Core scoring, extraction, integrity screening, CSV validation, analytics, fairness, BARS versioning, and backup validation are implemented as pure TypeScript modules independent of React UI state.
- **Parse and screen outside locks:** Heavy untrusted-document parsing (`pdfjs-dist`, `mammoth`) and integrity screening run *before* acquiring write locks, preventing long-held transactions.
- **Single source of truth:** Assessment UI inside a candidate record and inside Assessment Studio share one reusable component — zero duplicated scoring logic.
- **Local-first by design:** No accounts, no servers, no third-party APIs, and no external network calls. Content Security Policy (`connect-src 'self'`, `script-src 'self'`, `object-src 'none'`) reinforces isolation.

---

## 2. Technology Stack

| Layer | Technology | Role |
|---|---|---|
| Framework & Language | React 18.3.1, TypeScript (`strict`) | Component UI and compile-time safety |
| Build & Bundling | Vite 6 | Code splitting, lazy view chunks, separate parser/worker assets |
| Local Persistence | IndexedDB via `idb` 8.0.4 | Schema v4 client-side relational-style storage (15 stores) |
| Document Parsing | `pdfjs-dist` 4.10.38, `mammoth` 1.13.1 | Dynamically imported only when parsing PDF/DOCX files |
| Cryptography | Native Web Crypto API | SHA-256 hashing, AES-256-GCM, PBKDF2-HMAC-SHA-256, CSPRNG UUIDs |
| Testing | Vitest 2 + `fake-indexeddb` | 268 regression & domain tests (22 test files in `src/`) |
| Styling | Custom CSS (Karoo Editorial) | Warm ivory & Warm Obsidian themes, print isolation CSS |

*Runtime requirement: Node.js ≥20 (PDF.js requirement; release verification executed on Node.js 24.23.0).*

---

## 3. Data Model (IndexedDB Schema v4)

The database maintains **15 object stores** with additive migrations (`v1 → v2 → v3 → v4`). Key structural separation ensures synthetic fairness aggregates can never be joined to individual candidates.

| Store | Schema Version | Index | Purpose |
|---|---:|---|---|
| `vacancies` | v1 | — | Role profiles, SA province, ZAR salary band, NQF level, criteria |
| `candidates` | v1 | — | Fictional/local candidate records, stage, source, verification status |
| `documents` | v1 | — | Extracted text, genuine SHA-256 (or legacy FNV-1a label), metadata |
| `findings` | v1 | `by-candidate` | Deterministic integrity findings with evidence and manual review state |
| `assessments` | v1 | `by-candidate` | Frozen rubric snapshots, independent ratings, separate consensus records |
| `audit` | v1 | — | Code-based (`CAND-###`) pseudonymised audit history |
| `purposes` | v1 | — | Processing-purpose governance records |
| `retentions` | v1 | — | Advisory retention policies |
| `workforce` | v1 | — | Synthetic workforce context aggregates |
| `settings` | v1 | — | Singleton workspace settings, Blind Review flag, tombstones, high-water ref |
| `assessors` | v2 | — | Local assessor labels (explicitly not authenticated accounts) |
| `rubrics` | v2 | — | Versioned BARS rubrics with 5 behavioural anchors per criterion |
| `questionSets` | v2 | — | Versioned structured-interview question sets |
| `events` | v3 | `by-candidate` | Real-action recruitment event history (no backfilled events) |
| `fairness` | v4 | — | **Synthetic group aggregates only — zero candidate linkage** |

### Why Historical `talentlens` Internal Identifiers Remain

Releases up to `v0.6.0-rc` were developed under the project's former name, **TalentLens**. Internal persistence keys (database name, backup format marker, lock/channel names) were intentionally preserved during the rename to **Talent Portal** so existing local workspaces and previously exported encrypted backups remain readable and verifiable without destructive migration.

---

## 4. Concurrency & Consistency Model

Multi-tab browser environments risk stale tabs overwriting restores or concurrent writes allocating duplicate candidate reference codes (`CAND-###`). Talent Portal enforces:

1. **FIFO in-tab mutation queue:** Every write action enters a single serialised queue.
2. **Scoped transactional writers:** Nested operations use scoped transaction helpers inside their queue entry; expired writers reject.
3. **Cross-tab Web Locks:** Browser Web Locks coordinate concurrent tabs. Without Web Locks, the shell displays a single-tab warning and backup/restore fail closed.
4. **Destructive epoch guard:** Only committed workspace wipes and restores advance the stored epoch; stale tabs reload via `BroadcastChannel`.
5. **High-water reference allocation:** Deleted candidate reference numbers (`CAND-###`) are never reused across live records, audit references, and the persisted high-water mark.
6. **Transactional cascades:** Candidate deletion, survivor scrubbing, tombstone recording, and audit entry commit inside **one** IndexedDB readwrite transaction. Failed audit writes roll back the entire cascade.

---

## 5. Performance & Asset Graph (`v0.8.0-portfolio-rc`)

Built for modest hardware (including 4 GB RAM Linux laptops), heavy document parsers load only on demand:

| Asset Group | Raw Bytes | Loading Strategy |
|---|---:|---|
| Core shell (`index.html`, entry JS, vendor JS, CSS) | 337,980 | Initial load (preloaded vendor) |
| Lazy workspace view chunks (`Candidates`, `Other`, `assessment-ui`, `Fairness`, `Studio`, `Analytics`, `analytics`) | 185,505 | On navigation |
| Lazy `mammoth` DOCX parser | 311,178 | Dynamic import on DOCX upload |
| Lazy `pdfjs-dist` parser | 365,121 | Dynamic import on PDF upload |
| PDF.js worker asset | 1,375,838 | Worker URL resolved on demand |
| **Total `dist/` output** | **2,575,622** | **Well below 10 MB budget** |

---

## 6. Security Posture (Honest Assessment)

**Controls implemented:**
- Extension and size allow-lists (≤10 MB documents, ≤2 MB CSV, ≤64 MB encrypted backup container).
- Extracted document text rendered exclusively as React text nodes (no HTML injection / script execution).
- CSV formula-injection neutralisation across all six formula prefixes plus tab/CR/LF and semicolon quoting.
- Meta Content Security Policy (`default-src 'self'`, `script-src 'self'`, `object-src 'none'`, `base-uri 'self'`, `form-action 'self'`).
- Native Web Crypto AES-256-GCM encrypted backup containers with AAD-bound headers and strict pre-derivation bounds.

**Known boundaries (not enterprise security):**
- Live IndexedDB storage is **plaintext at rest** with no account login or multi-user access control.
- Meta CSP cannot enforce `frame-ancestors`; hosting HTTP headers are required for any deployed environment.
- Local assessor identities are labels, not authenticated accounts.
