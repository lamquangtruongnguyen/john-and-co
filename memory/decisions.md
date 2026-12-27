# Decision Log (ADR-Style)

Record significant architectural, operational, and business decisions here.

## Template
```markdown
## ADR-000: [Short Title]
- **Date**: YYYY-MM-DD
- **Status**: Proposed | Accepted | Superseded
- **Context**: Why is this decision needed?
- **Decision**: What was decided?
- **Consequences**: Trade-offs and follow-up actions.
```

---

## ADR-001: Initialize John & Co. Agentic Workspace
- **Date**: 2026-12-27
- **Status**: Accepted
- **Context**: Establish a structured, file-based operating system for multi-agent workflows with clear permissions, guardrails, and state tracking.
- **Decision**: Adopted the `AGENTS.md` + `agents/`, `skills/`, `rules/`, `guardrails/`, `knowledge/`, `memory/`, `state/`, `documents/`, `outputs/` layout.
- **Consequences**: All agents boot from `AGENTS.md`, respect `guardrails/`, and stage deliverables in `outputs/YYYY-MM-DD-slug/`.
