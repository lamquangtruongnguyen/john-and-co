# Operational State Schemas (`state/`)

Canonical schema contract for John & Co.'s machine-readable operational state: `board.yaml`, `handoffs.json`, and `approvals.yaml`.

## 1. Public-Repo Hygiene (Phone-Control Rule)

`state/` remains Git-tracked so the Founder can review tasks, progress, and approvals from mobile or desktop across fresh sessions while `lamquangtruongnguyen/john-and-co` is public.

- **Sanitize all `client:<id>` and `internal:private` entries**: Use opaque client IDs (`c-001`, `c-002`, ...) and generic titles/actions. Never record real client names, personal names, emails, URLs, prices/quotes, financials, or credentials in `state/` (`rules/client-isolation.md`).
- Real client identities and engagement details live strictly inside gitignored `documents/clients/<id>/profile.md`.

## 2. Single-Writer Concurrency Rule

- **Parallel execution**: When Chief of Staff spawns multiple subagents concurrently (across departments or multiple workers of the same department), **only `chief-of-staff` writes to `state/board.yaml`, `state/handoffs.json`, and `state/approvals.yaml`**. Parallel subagents return deliverable paths, `progress_notes`, and proposed approval payloads to Chief of Staff for atomic state updates.
- **Sequential single-department execution**: A department agent may update its own assigned task/handoff `status`, `progress_notes`, and `updated_at`, and may propose (never approve/reject) entries in `state/approvals.yaml`.

## 3. Shared Enums & Timestamps

- **`scope`**: `internal` | `internal:private` | `client:<id>` (opaque IDs like `c-001` while repo is public)
- **`language`**: `en` | `vi` | `bilingual`
- **`agent`**: `chief-of-staff` | `brand-design` | `it` | `copywriting` | `affiliate-video` | `finance`
- **Timestamps**: Use ISO-8601 Vietnam time (`YYYY-MM-DDTHH:MM:SS+07:00`) for all new timestamps and `YYYY-MM-DD` (ICT) for date-only fields. Historical `APR-001` UTC (`Z`) timestamps are preserved as originally recorded.

---

## 4. `state/board.yaml` — Operational Task Board

Tracks top-level tasks, pipeline order, owners, blockers, and review state.

- **`status`**: `todo` | `in_progress` | `in_review` | `blocked` | `done`

### Fields
| Field | Required | Description |
| --- | --- | --- |
| `id` | Yes | Unique task ID (`TASK-001`, `TASK-002`, ...) |
| `title` | Yes | Concise, sanitized task title |
| `scope` | Yes | `internal` \| `internal:private` \| `client:<id>` |
| `language` | Yes | `en` \| `vi` \| `bilingual` |
| `owner` | Yes | Responsible `agent` (typically `chief-of-staff` for multi-dept pipelines) |
| `pipeline` | No | Ordered list of department agents (e.g. `["copywriting", "brand-design", "it"]`) |
| `status` | Yes | `todo` \| `in_progress` \| `in_review` \| `blocked` \| `done` |
| `blockers` | Yes | Array of blocking `TASK-xxx` / `APR-xxx` IDs or plain-text reasons (`[]` if none) |
| `output_dir` | No | Scope-matched deliverable root path |
| `approval_id` | No | Associated `APR-xxx` ID when gated or approved |
| `created_at` | Yes | `YYYY-MM-DD` (ICT) |
| `updated_at` | Yes | `YYYY-MM-DD` (ICT) |
| `notes` | No | Sanitized status context |

### Example
```yaml
tasks:
  - id: TASK-010
    title: "Menu & banner print pack"
    scope: client:c-001
    language: vi
    owner: chief-of-staff
    pipeline:
      - copywriting
      - brand-design
    status: in_progress
    blockers: []
    output_dir: outputs/clients/c-001/2026-12-28-menu-pack
    created_at: "2026-12-28"
    updated_at: "2026-12-28"
    notes: "Stage 1 copywriting dispatched; Stage 2 waits on CoS QA."
```

---

## 5. `state/handoffs.json` — Department Handoff DAG

Top-level object: `{"schema_version": "1.0", "handoffs": [...]}`.

- **`type`**: `deliverable` (produces files in `output_dir`, passes mandatory CoS 5-point Stage QA) | `query` (read-only consultation, scoping, feasibility check, or audit; `output_dir: null`)
- **`status`**: `dispatched` | `acked` | `in_progress` | `submitted_for_qa` | `changes_requested` | `completed` | `cancelled`

### Fields
| Field | Required | Description |
| --- | --- | --- |
| `id` | Yes | Unique handoff ID (`HO-001`, `HO-002`, ...) |
| `task_id` | Yes | Parent `TASK-xxx` ID |
| `scope` | Yes | `internal` \| `internal:private` \| `client:<id>` |
| `language` | Yes | `en` \| `vi` \| `bilingual` |
| `type` | Yes | `deliverable` \| `query` |
| `from` | Yes | Dispatching agent (`chief-of-staff`) |
| `to` | Yes | Assigned department `agent` |
| `pipeline_stage` | Yes | Stage label (e.g. `"1/2"`) or `null` for standalone/`query` |
| `depends_on` | Yes | Array of upstream `HO-xxx` IDs; `[]` or all `completed` = eligible for parallel fan-out |
| `status` | Yes | Current lifecycle status |
| `objective` | Yes | Clear, sanitized goal |
| `inputs` | Yes | Authorized repo paths the worker may read |
| `acceptance_criteria` | Yes | List of testable pass criteria (concise for `query`) |
| `output_dir` | Yes | Exact output path for `deliverable`, or `null` for read-only `query`. Parallel workers use `<task-output-dir>/<department>/` (or `<task-output-dir>/<handoff-id>-<department>/` when multiple workers of the same department run in parallel). |
| `guardrails` | Yes | Relevant guardrail references (e.g. `["guardrails/hard-stops.md#9"]`) |
| `created_at` | Yes | ISO-8601 ICT timestamp |
| `acked_at` | Yes | ISO-8601 ICT timestamp or `null` |
| `updated_at` | Yes | ISO-8601 ICT timestamp |
| `submitted_at` | Yes | ISO-8601 ICT timestamp or `null` |
| `completed_at` | Yes | ISO-8601 ICT timestamp or `null` |
| `progress_notes` | Yes | Latest concise, sanitized progress update (cross-session/mobile visibility) |
| `qa_notes` | Yes | Chief of Staff Stage QA notes (`""` until reviewed) |

### Example
```json
{
  "schema_version": "1.0",
  "handoffs": [
    {
      "id": "HO-001",
      "task_id": "TASK-010",
      "scope": "client:c-001",
      "language": "vi",
      "type": "deliverable",
      "from": "chief-of-staff",
      "to": "copywriting",
      "pipeline_stage": "1/2",
      "depends_on": [],
      "status": "in_progress",
      "objective": "Draft menu copy hierarchy and banner headlines from client brief.",
      "inputs": ["documents/clients/c-001/profile.md"],
      "acceptance_criteria": [
        "Follows client brand tone and Vietnamese pronoun convention",
        "Structured for Brand Design layout handoff"
      ],
      "output_dir": "outputs/clients/c-001/2026-12-28-menu-pack/copywriting",
      "guardrails": ["guardrails/hard-stops.md#6", "rules/client-isolation.md"],
      "created_at": "2026-12-28T09:00:00+07:00",
      "acked_at": "2026-12-28T09:02:00+07:00",
      "updated_at": "2026-12-28T09:15:00+07:00",
      "submitted_at": null,
      "completed_at": null,
      "progress_notes": "Outlining menu sections and headline variants.",
      "qa_notes": ""
    }
  ]
}
```

---

## 6. `state/approvals.yaml` — Guardrail Approval Queue

Only the **Founder / Principal (Human)** may set `status` to `approved` or `rejected`. Agents may only propose entries with `status: pending`.

- **`status`**: `pending` | `approved` | `rejected`

### Fields
| Field | Required | Description |
| --- | --- | --- |
| `id` | Yes | Unique approval ID (`APR-001`, `APR-002`, ...) |
| `task_id` | No | Related `TASK-xxx` ID |
| `scope` | Yes | `internal` \| `internal:private` \| `client:<id>` |
| `agent` | Yes | Requesting `agent` |
| `guardrail` | Yes | Exact rule citation (e.g. `guardrails/hard-stops.md#4`) |
| `action` | Yes | Concise, sanitized description of the gated action |
| `artifact` | Yes | Path(s) to staged artifact or target file(s) |
| `status` | Yes | `pending` \| `approved` \| `rejected` |
| `requested_at` | Yes | ISO-8601 ICT timestamp |
| `approved_at` / `rejected_at` | When decided | ISO-8601 ICT timestamp |
| `approved_by` / `rejected_by` | When decided | `Founder` |
| `notes` | No | Decision context or constraints |

---

## 7. Month-End Rollover Rule

At month-end, Chief of Staff summarizes `completed` and `cancelled` handoffs into `memory/episodes/YYYY-MM.md` (tagged by department and sanitized per `rules/client-isolation.md`) and prunes those archived entries from `state/handoffs.json` so `state/` stays compact and fast to inspect on mobile.
