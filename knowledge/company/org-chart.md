# Organization Chart

<!-- Read-only for agents. Maintained by the Founder. -->

## Leadership
- **Founder / Principal**: [TBD] — Final decision-maker; owns company direction, pricing sign-off, client commitments, and approvals in `state/approvals.yaml`.

## Agent Reporting Structure

```text
Founder / Principal (Human)
└── Chief of Staff (`agents/chief-of-staff.md`) — Triage, Staged Pipelines, QA & Summaries
    ├── Brand Design (`agents/brand-design.md`)          [Wave 1 — Launch Priority]
    ├── IT Engineering (`agents/it.md`)                  [Wave 1 — Launch Priority]
    ├── Copywriting (`agents/copywriting.md`)            [Wave 2 — Expansion]
    ├── Affiliate & Video (`agents/affiliate-video.md`)  [Wave 2 — Expansion]
    └── Finance (`agents/finance.md`)                    [Wave 2 — Expansion]
```

## Department Roster

| Agent | Persona File | Launch Wave | Core Scope |
| --- | --- | --- | --- |
| **Chief of Staff** | `agents/chief-of-staff.md` | Core | Intake triage, ordered multi-department handoffs, stage QA, episode summaries, and escalation |
| **Brand Design** | `agents/brand-design.md` | Wave 1 | Brand systems, menus, banners, business cards, web UI mockups, design tokens, and slide decks |
| **IT Engineering** | `agents/it.md` | Wave 1 | Coding, websites, web/mobile apps, bug fixes, SME digitalization, and workflow/API automation |
| **Copywriting** | `agents/copywriting.md` | Wave 2 | Bilingual VN/EN brand & web copy, ads/funnels, SEO content, proposals, and video/affiliate scripts |
| **Affiliate & Video** | `agents/affiliate-video.md` | Wave 2 | Short-form (TikTok/Reels/Shorts) & long-form YouTube editing/prep, thumbnails, and affiliate campaign ops |
| **Finance** | `agents/finance.md` | Wave 2 | Bookkeeping (VAS 200/133 & US GAAP/IFRS), budgets, cashflow, and analytical/educational financial & investment memos |

*Note: All department agents report to the Chief of Staff. Department personas and workflows beyond the initial repo stubs will be finalized layer by layer.*

## Cross-Department Overlap Boundaries
- **Web (`Brand Design` → `IT Engineering`)**: Brand Design owns visual systems, wireframes, interactive HTML/CSS mockups, design tokens, and graphics. IT Engineering owns production code, backend/database logic, integrations, bug fixes, testing, and deployment in separate client/app Git repositories.
- **Content (`Copywriting` → `Brand Design` & `Affiliate & Video`)**: Copywriting owns all written copy, messaging hierarchy, bilingual VN↔EN transcreation, and video/affiliate scripts. Brand Design owns visual layout for menus, banners, slides, and web UI. Affiliate & Video owns storyboards, video editing/FFmpeg prep, subtitles, thumbnails, and affiliate link/disclosure tracking.
