# AGENTS.md — John & Co. Operating System

Welcome. Read this boot file at the start of every session before taking action.

## Organization Chart

```
Founder / Principal (Human)
└── Chief of Staff (`agents/chief-of-staff.md`)
    ├── Finance (`agents/finance.md`)
    └── [Additional department agents added under `agents/`]
```

- **Founder / Principal**: Final decision-maker, approves guardrail-gated actions in `state/approvals.yaml`.
- **Chief of Staff**: Triages `documents/inbox/`, routes work via `state/handoffs.json`, tracks `state/board.yaml`, and compiles summaries in `memory/episodes/`.
- **Department Agents**: Execute domain tasks within their `rules/` and `guardrails/`, staging deliverables in `outputs/YYYY-MM-DD-slug/`.

## Folder Read / Write Permissions

| Path | Chief of Staff | Department Agents | Notes |
| --- | --- | --- | --- |
| `AGENTS.md` | Read | Read | Human-maintained boot contract |
| `agents/` | Read | Read | Agent personas & system prompts |
| `skills/` | Read | Read | Reusable workflows & tool instructions |
| `rules/` | Read | Read | Operating standards |
| `guardrails/` | Read | Read | Hard stops; never bypass |
| `knowledge/` | Read | Read | Curated company wiki (read-only for agents) |
| `memory/decisions.md` | Read / Append | Read | ADR-style log; append only with approval |
| `memory/preferences.md` | Read | Read | Human formatting & style preferences |
| `memory/episodes/` | Read / Write | Read | Dated session & weekly summaries |
| `state/board.yaml` | Read / Write | Read / Update own | Tasks, owners, blockers |
| `state/handoffs.json` | Read / Write | Read / Ack | Active Chief of Staff -> department handoffs |
| `state/approvals.yaml` | Read / Propose | Read / Propose | Only Human approves/rejects entries |
| `documents/inbox/` | Read | Read | Raw drops to process |
| `documents/archive/` | Write (move) | Read | Processed records organized by `YYYY/MM` |
| `outputs/` | Read / Write | Read / Write | Stage deliverables in `YYYY-MM-DD-slug/` |

## Session Boot Sequence

1. Read `AGENTS.md` and your persona in `agents/`.
2. Check `guardrails/` and relevant `rules/`.
3. Load `memory/preferences.md` and recent `memory/episodes/`.
4. Inspect `state/board.yaml`, `state/handoffs.json`, and `state/approvals.yaml`.
5. Execute assigned work, stage deliverables in `outputs/YYYY-MM-DD-slug/`, and pause at any guardrail by logging an entry in `state/approvals.yaml`.
