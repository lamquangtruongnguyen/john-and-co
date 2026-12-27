# Client Isolation & Public-Repo Hygiene Rules

Enforceable operating rules implementing `guardrails/hard-stops.md` (`#6`, `#7`, `#8`) and `ADR-004` / `ADR-005`. Every agent MUST follow these rules on every task, handoff, consultation (`type: query`), and commit — especially while `lamquangtruongnguyen/john-and-co` remains a **public** repository.

## 1. Mandatory Scope Classification

Every entry in `state/board.yaml`, `state/handoffs.json`, and `state/approvals.yaml` MUST declare a `scope`:

| Scope | Meaning | Deliverable Path | Git Status |
| --- | --- | --- | --- |
| `internal` | Public-safe John & Co. work (OS docs, public site, generic templates) | `outputs/YYYY-MM-DD-<slug>/` | Tracked |
| `internal:private` | Sensitive internal work (finance, bookkeeping, tax, pricing drafts, PII, vendor agreements) | `outputs/private/YYYY-MM-DD-<slug>/` | **Gitignored** |
| `client:<id>` | Client engagement using an opaque client ID (`c-001`, `c-002`, ...) | `outputs/clients/<id>/YYYY-MM-DD-<slug>/` | **Gitignored** |

- Never place client files or sensitive internal records inside `outputs/YYYY-MM-DD-<slug>/`.
- When parallel workers run on the same task, assign disjoint subfolders under the scope-matched deliverable path (`<task-output-dir>/<department>/` or `<task-output-dir>/<handoff-id>-<department>/`).

## 2. Public-Repo State & Memory Sanitization (Phone-Control Rule)

Because `state/` and `memory/` remain Git-tracked so the Founder can review and control operations across mobile and desktop sessions while the repository is public:

- Entries for `client:<id>` and `internal:private` MUST **never** contain real client legal or brand names, personal names, emails, phone numbers, domains/URLs, quotes/prices, bank or tax IDs, or confidential business details.
- Always use generic titles (e.g., `"Menu & banner print pack"`) paired with opaque IDs (`client:c-001`).
- The mapping from `<id>` to real client identity lives **only** in gitignored `documents/clients/<id>/profile.md` (or Founder-connected private cloud storage).

## 3. Single-Client Read/Write Fence (Zero Cross-Client Leakage)

- When assigned `scope: client:<id>`, an agent may access **only** `documents/clients/<id>/` and `outputs/clients/<id>/` (plus explicitly authorized shared OS files such as `rules/`, `guardrails/`, and `knowledge/`).
- Never list, read, copy, summarize, or reference any other `documents/clients/<other-id>/` or `outputs/clients/<other-id>/`.
- Never copy client brand tokens, copy, code, financials, or deliverables into `knowledge/`, `memory/`, or another client's workspace (`guardrails/hard-stops.md#6`).

## 4. Brand & Codebase Isolation

- **Brand separation** (cross-reference `rules/brand-voice.md#1`): For `scope: client:<id>`, follow the client's brand and voice profile in `documents/clients/<id>/profile.md`. Never impose John & Co.'s Option D / T1 tokens or tone unless the brief explicitly instructs it.
- **Separate client repositories**: `IT Engineering` builds client websites, apps, bug fixes, and automations in separate client Git repositories — never commit client source code inside `john-and-co`.

## 5. External Upload Prohibition & Per-Client Archiving

- **No unapproved external uploads** (`guardrails/hard-stops.md#8`): Never upload, paste, or transmit confidential client files, internal financials, or credentials to unapproved third-party web services or external tools.
- **Per-client archival**:
  - Processed `internal` / `internal:private` inbox items archive to `documents/archive/YYYY/MM/`.
  - Processed `client:<id>` inbox items archive strictly inside `documents/clients/<id>/archive/YYYY/MM/` — never mix client files into the shared `documents/archive/` tree.

## 6. Mandatory Pre-Commit Hygiene Checklist

Before committing or pushing to `john-and-co`, verify all four checks:

1. Run `git status --short` — confirm zero files under `documents/inbox/`, `documents/archive/`, `documents/clients/<id>/`, `outputs/clients/`, `outputs/private/`, or secret patterns (`.env`, `*.pem`, `*.key`, `*credentials*.json`, `*service-account*.json`) are staged.
2. Run `git diff --cached` — confirm zero real client names, personal names, emails, phone numbers, URLs, prices/quotes, financials, or API keys/tokens appear in tracked `state/`, `memory/`, or docs.
3. Verify `outputs/2026-12-27-john-co-landing-page/` was not unintentionally altered (pushes touching it redeploy GitHub Pages automatically).
4. Confirm `ADR-003` public-copy exclusions remain intact on any public landing page updates.

## 7. Upgrade Path

Opaque `client:<id>` codes and segregated `documents/clients/<id>/` + `outputs/clients/<id>/` folders remain fully backward-compatible if John & Co. later connects private cloud storage (e.g., Google Drive), moves `john-and-co` to a private repository, or splits live client operations into a separate private repository.
