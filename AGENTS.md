# AGENTS.md — John & Co. Operating System

Welcome. Read this boot file at the start of every session before taking action.

## Organization Chart

```text
Founder / Principal (Human)
└── Chief of Staff (`agents/chief-of-staff.md`)
    ├── Brand Design (`agents/brand-design.md`)          [Wave 1 — Launch Priority]
    ├── IT Engineering (`agents/it.md`)                  [Wave 1 — Launch Priority]
    ├── Copywriting (`agents/copywriting.md`)            [Wave 2 — Expansion]
    ├── Affiliate & Video (`agents/affiliate-video.md`)  [Wave 2 — Expansion]
    └── Finance (`agents/finance.md`)                    [Wave 2 — Expansion]
```

- **Founder / Principal**: Final decision-maker; approves guardrail-gated actions in `state/approvals.yaml`.
- **Chief of Staff**: Triages `documents/inbox/`, routes work via `state/handoffs.json` (deliverables and read-only queries), enforces Stage QA, tracks `state/board.yaml`, archives processed records, and compiles summaries in `memory/episodes/`.
- **Department Agents**: Execute assigned domain tasks within their `rules/` and `guardrails/`, staging deliverables in the `scope`-matched `outputs/` path and returning to Chief of Staff for Stage QA.

## Operating Model

- **Hub-and-spoke pipelines**: Chief of Staff dispatches work (`type: deliverable` or read-only `type: query`), may fan out independent handoffs (`depends_on: []` or upstream `completed`) in parallel across or within departments, and gates every deliverable stage with mandatory 5-point QA before downstream handoff or Founder review.
- **Scope & public-repo hygiene**: Every task, handoff, and approval declares `scope` (`internal` | `internal:private` | `client:<id>`). Tracked `state/` and `memory/` stay sanitized with opaque client IDs (`c-001`, `c-002`, ...) for cross-device and mobile control while the repository is public (`rules/client-isolation.md`, `state/README.md`).

## Folder Read / Write Permissions

| Path | Chief of Staff | Department Agents | Notes |
| --- | --- | --- | --- |
| `AGENTS.md` | Read | Read | Human-maintained boot contract (`guardrails/hard-stops.md#11`) |
| `agents/` | Read | Read | Agent personas & operating manuals |
| `skills/` | Read | Read | Reusable workflows & tool instructions |
| `rules/` | Read | Read | Operating standards (incl. `rules/client-isolation.md`) |
| `guardrails/` | Read | Read | Hard stops; never bypass |
| `knowledge/` | Read | Read | Curated company wiki (read-only for agents) |
| `memory/decisions.md` | Read / Append | Read | ADR-style log; append only with Founder approval |
| `memory/preferences.md` | Read | Read | Human formatting & style preferences |
| `memory/episodes/` | Read / Write | Read | Sanitized, department-tagged session & monthly summaries |
| `state/README.md` | Read | Read | Canonical `state/` schemas, enums & concurrency rules |
| `state/board.yaml` | Read / Write | Read / Update own | Sequential only; parallel workers report to CoS |
| `state/handoffs.json` | Read / Write | Read / Ack & progress | Sequential only; parallel workers report to CoS |
| `state/approvals.yaml` | Read / Propose | Read / Propose | Only Human approves/rejects; parallel workers return payloads to CoS |
| `documents/inbox/` | Read | Read | Gitignored raw drops to triage |
| `documents/archive/` | Write (move internal) | Read | Gitignored internal archive (`YYYY/MM`) |
| `documents/clients/TEMPLATE-profile.md` | Read | Read | Tracked client intake & operating profile template |
| `documents/clients/<id>/` | Read / Write (scaffold & archive) | Read assigned `<id>` only | Gitignored; strict single-client fence |
| `outputs/YYYY-MM-DD-slug/` | Read / Write | Read / Write | Public-safe John & Co. deliverables |
| `outputs/private/` | Read / Write | Read / Write | Gitignored sensitive internal deliverables |
| `outputs/clients/<id>/` | Read / Write | Read / Write assigned `<id>` only | Gitignored client deliverables; disjoint subfolders when parallel |

## Session Boot Sequence

1. Read `AGENTS.md` and your persona in `agents/`.
2. Check `guardrails/` and relevant `rules/` (always including `rules/client-isolation.md`).
3. Load `memory/preferences.md` and recent `memory/episodes/`.
4. Inspect `state/board.yaml`, `state/handoffs.json`, and `state/approvals.yaml` (per `state/README.md`) to confirm your assigned task, `scope`, `language`, and `type` (`deliverable` vs. `query`).
5. If `scope` is `client:<id>`, read **only** `documents/clients/<id>/profile.md` and explicitly listed `inputs` — never access any other client folder.
6. Execute within the Autonomous Draft Zone, stage deliverables in the `scope`-matched `outputs/` path (using a disjoint subfolder when running in parallel), return to Chief of Staff for Stage QA, and pause at any guardrail by logging or returning an approval entry for `state/approvals.yaml`.
