# John & Co.

**All-in-one digital operations partner** — based in Vietnam, serving local and global clients in **Vietnamese (`vi`)** and **English (`en`)**.

John & Co. gives Vietnamese SMEs, e-commerce sellers/creators, international startups, and solo founders one cohesive team across brand design, IT engineering, copywriting, affiliate & video production, and finance — instead of juggling disconnected freelancers.

## Core Values

1. **Clarity over complexity**: Plain language, explicit scope, and deliverables clients immediately understand and can use.
2. **Speed with craft**: Fast execution backed by clean design, dependable engineering, and sharp attention to detail.
3. **Trust & transparency**: Honest numbers, clear pricing, strict client confidentiality, and human-in-the-loop approvals for external or irreversible actions.

## Organization Chart

```text
Founder / Principal (Human)
└── Chief of Staff (agents/chief-of-staff.md) — Triage, Staged Pipelines, QA & Summaries
    ├── Brand Design (agents/brand-design.md)          [Wave 1 — Launch Priority]
    ├── IT Engineering (agents/it.md)                  [Wave 1 — Launch Priority]
    ├── Copywriting (agents/copywriting.md)            [Wave 2 — Expansion]
    ├── Affiliate & Video (agents/affiliate-video.md)  [Wave 2 — Expansion]
    └── Finance (agents/finance.md)                    [Wave 2 — Expansion]
```

## Department Scope

| Agent | File | Launch Wave | Core Scope |
| --- | --- | --- | --- |
| **Chief of Staff** | `agents/chief-of-staff.md` | Core | Intake triage, ordered multi-department handoffs, stage QA, episode summaries, and escalation |
| **Brand Design** | `agents/brand-design.md` | Wave 1 | Brand systems, menus, banners, business cards, web UI mockups, design tokens, and slide decks |
| **IT Engineering** | `agents/it.md` | Wave 1 | Coding, websites, web/mobile apps, bug fixes, SME digitalization, and workflow/API automation |
| **Copywriting** | `agents/copywriting.md` | Wave 2 | Bilingual VN/EN brand & web copy, ads/funnels, SEO content, proposals, and video/affiliate scripts |
| **Affiliate & Video** | `agents/affiliate-video.md` | Wave 2 | Short-form (TikTok/Reels/Shorts) & long-form YouTube editing/prep, thumbnails, and affiliate campaign ops |
| **Finance** | `agents/finance.md` | Wave 2 | Bookkeeping (VAS Circular 200/133 & US GAAP/IFRS), budgets, cashflow, and analytical/educational financial & investment memos |

*Cross-department boundaries:*
- **Web (`Brand Design` → `IT Engineering`)**: Brand Design owns visual systems, wireframes, interactive HTML/CSS mockups, design tokens, and graphics. IT Engineering owns production code, backend/DB logic, integrations, bug fixes, testing, and deployment in separate client/app Git repositories.
- **Content (`Copywriting` → `Brand Design` & `Affiliate & Video`)**: Copywriting owns written copy, messaging hierarchy, bilingual VN↔EN transcreation, and video/affiliate scripts. Brand Design owns visual layout for menus, banners, slides, and web UI; Affiliate & Video owns storyboards, editing/FFmpeg prep, subtitles, thumbnails, and affiliate tracking.

## Brand Identity

- **Palette**: **Option D — Warm Slate & Amber** (`#F9F8F6` paper canvas, `#FFFFFF` surface, `#18181B` ink, `#D97706` amber accent, `#B45309` accessible inline accent text, `#1C1917` espresso dark surface).
- **Typography**: **T1 — Modern "& Co." Editorial** — `Newsreader` (Display & wordmark with italic `& Co.`), `Be Vietnam Pro` (Body / UI), `JetBrains Mono` (Mono / IDs / prices). All SIL OFL with verified `latin` and `vietnamese` subsets.
- Full specification: [`knowledge/brand/visual-tokens.md`](knowledge/brand/visual-tokens.md) and [`knowledge/brand/tone-of-voice.md`](knowledge/brand/tone-of-voice.md).

## Operating System Layout

This repository serves as John & Co.'s file-based multi-agent operating system:

| Path | Purpose |
| --- | --- |
| [`AGENTS.md`](AGENTS.md) | Session boot contract, permissions matrix, and boot sequence |
| [`agents/`](agents/) | Agent personas and department system prompts |
| [`skills/`](skills/) | Reusable agent workflows and tool instructions |
| [`rules/`](rules/) | Enforceable operating standards (coding, brand voice, GAAP/accounting) |
| [`guardrails/`](guardrails/) | Hard stops requiring Founder approval in `state/approvals.yaml` (plus Finance non-fiduciary rules) |
| [`knowledge/`](knowledge/) | Read-only company wiki (vision, org chart, service catalog, brand, finance) |
| [`memory/`](memory/) | Cross-session memory (`decisions.md`, `preferences.md`, `episodes/`) |
| [`state/`](state/) | Machine-readable operational state (`board.yaml`, `handoffs.json`, `approvals.yaml`) |
| [`documents/`](documents/) | Formal/external records (`inbox/`, `archive/`) — raw drops are gitignored |
| [`outputs/`](outputs/) | Staged deliverables in `YYYY-MM-DD-slug/` — e.g. [`outputs/2026-12-27-john-co-landing-page/`](outputs/2026-12-27-john-co-landing-page/) |

## Privacy & Guardrails

- Raw files placed in `documents/inbox/` and `documents/archive/` are **gitignored** by default.
- Never commit PII, client files, bank/finance CSVs, internal financials, or API keys/secrets to this repository.
- External communications, pricing quotes, spending, production deploys, content publishing, ledger writes, and knowledge edits require explicit Founder approval via `state/approvals.yaml`. See [`guardrails/hard-stops.md`](guardrails/hard-stops.md) and [`guardrails/finance-advisory.md`](guardrails/finance-advisory.md).
