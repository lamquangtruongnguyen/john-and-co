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

## ADR-002: Brand Identity — Option D (Warm Slate & Amber) + T1 Editorial Typography
- **Date**: 2026-12-27
- **Status**: Accepted
- **Context**: Establish a cohesive visual identity supporting both English and Vietnamese typography with commercial-safe licensing before launching collateral or web surfaces.
- **Decision**: Adopted **Option D — Warm Slate & Amber** (Light + Dark mode palettes) paired with **T1 — Modern "& Co." Editorial** typography (`Newsreader` 500/600/600 italic, `Be Vietnam Pro` 400/500/600, `JetBrains Mono` 400/500), all SIL OFL 1.1 with verified `latin` and `vietnamese` subsets.
- **Consequences**: All web and print deliverables follow `knowledge/brand/visual-tokens.md`, using `#B45309` for inline amber text on light surfaces and `#F59E0B` on dark surfaces. Self-hosted font bundles must preserve each font's `OFL.txt` notice.

## ADR-003: Landing Page Direction (C3 — Interactive Hover Index) & Public Copy Standards
- **Date**: 2026-12-27
- **Status**: Accepted
- **Context**: Replace generic marketing layouts with a minimal, editorial public site showcasing John & Co.'s five service areas.
- **Decision**: Adopted **C3 — Interactive Hover Index** (`outputs/2026-12-27-john-co-landing-page/`) featuring minimal editorial copy, a silent `EN` / `VI` toggle, Light/Dark mode, full responsiveness (`320px`–`1440px`), calm `prefers-reduced-motion`-safe reveals, and 5 original AI-generated studio plates (swappable later for commissioned photography). Public site copy must **never** mention `"bilingual"`, `"song ngữ"`, `"VN / EN"`, `"EN / VI"`, or internal `"Wave 1 / Wave 2"` terminology.
- **Consequences**: Future public landing updates must maintain these copy exclusions and commercial-safe asset rules (`guardrails/hard-stops.md#9`). If exclusive copyright over photography is needed at launch, replace the 5 plates in `assets/` with commissioned photos.

## ADR-004: Initial Static Hosting on GitHub Pages & Public-Repo Privacy Boundary
- **Date**: 2026-12-27
- **Status**: Accepted
- **Context**: Publish the initial landing page at zero cost while `lamquangtruongnguyen/john-and-co` remains a public repository.
- **Decision**: Deployed `outputs/2026-12-27-john-co-landing-page/` to `https://lamquangtruongnguyen.github.io/john-and-co/` via `.github/workflows/deploy-landing-page.yml` (approved in `state/approvals.yaml` as `APR-001`), bundling only public static files and keeping `hello@johnandco.vn [TBD]` until domain/mailbox confirmation. Enforced strict zero-PII and zero-client-file hygiene on the public repo.
- **Consequences**: Future pushes touching `outputs/2026-12-27-john-co-landing-page/` redeploy automatically. Client records, secrets, and raw `documents/` must remain strictly excluded from Git (to be hardened further in Step 4 `.gitignore` and `rules/client-isolation.md`).

## ADR-005: Governance Sync, Hub-and-Spoke Stage QA, Parallel Spawning & Public-Repo Client Isolation
- **Date**: 2026-12-27
- **Status**: Accepted
- **Context**: John & Co. needed an enforceable governance, orchestration, and privacy layer across five departments while `lamquangtruongnguyen/john-and-co` remains a public repository (for GitHub Pages per `ADR-004`) and the Founder manages operations from both mobile and desktop sessions.
- **Decision**:
  - Synced `AGENTS.md` with the five-department Wave 1/2 org chart (`knowledge/company/org-chart.md`), expanded permissions, single-writer concurrency rule, and a 6-step scope-aware session boot sequence (approved as `APR-002`).
  - Adopted strict hub-and-spoke Chief of Staff orchestration (`agents/chief-of-staff.md`) with mandatory 5-point Stage QA between deliverable stages, dependency-driven (`depends_on`) parallel fan-out across or within departments using disjoint output subfolders and a CoS single-writer rule on `state/`, plus lightweight read-only `query` consultations.
  - Hardened `.gitignore` and codified `rules/client-isolation.md` + `documents/clients/TEMPLATE-profile.md` to segregate `outputs/` (`internal`, gitignored `outputs/private/`, gitignored `outputs/clients/<id>/`), isolate client profiles/archives per client, and enforce secret/credential exclusions and pre-commit checks.
  - Kept a single Git-tracked `state/` directory (`state/README.md`, `board.yaml` with `in_review`, `handoffs.json` `schema_version: "1.0"`, and `approvals.yaml`) using sanitized titles, opaque `client:c-XXX` IDs, and `+07:00` ICT timestamps for cross-device/phone control without exposing client identities publicly.
- **Consequences**: Unblocks Step 5 (`TASK-002`) department build-out (Wave 1 `brand-design` and `it` first). Every commit must pass the `rules/client-isolation.md` pre-commit check, and real client files remain gitignored until private cloud storage (e.g., Google Drive) or a private repository is connected.
