<!--
TRACKED TEMPLATE — DO NOT FILL IN REAL CLIENT DATA HERE.
To onboard a new client:
1. Assign the next opaque ID (c-001, c-002, ...).
2. Copy this file to gitignored `documents/clients/<client-id>/profile.md`.
3. Create `documents/clients/<client-id>/archive/`, `documents/clients/<client-id>/assets/`, `documents/clients/<client-id>/references/`, and `outputs/clients/<client-id>/`.
4. Never commit filled client profiles or assets to the public repository (`rules/client-isolation.md`).
-->

# Client Profile — `<client-id>`

## 1. Identity & Scope
- **Client ID**: `c-001` *(opaque ID used in tracked `state/`)*
- **Legal / Brand Name**: `[TBD — keep inside this gitignored profile only]`
- **Segment**: `Vietnamese SME` | `E-Commerce / Creator` | `International Startup` | `Solo Founder`
- **Primary Language**: `vi` | `en` | `bilingual`
- **Timezone**: `Asia/Ho_Chi_Minh (UTC+7)` / `[Other]`
- **Currency**: `VND` | `USD` | `[Other]`
- **Confidentiality / NDA Tier**: `Standard` | `NDA`
- **Private Storage / Drive Pointer**: `[Optional URL/folder ID — no credentials]`

## 2. Contacts & Delivery Rules
- **Primary Stakeholder**: `[Name / Role]`
- **Preferred Channel**: `[Email / Zalo / Slack — Founder-delivered only per guardrails/hard-stops.md#1]`
- **Revision Policy**: `[e.g., 2 structured rounds per deliverable]`
- **Active Package / Retainer Summary**: `[Scope summary — no bank/card numbers]`

## 3. Brand & Voice Profile *(Brand Design + Copywriting)*
<!-- Maintain as CURRENT ACTIVE TRUTH only. When brand direction changes, overwrite here and archive superseded specs in documents/clients/<client-id>/archive/. -->
- **Color Palette**: `[Primary, secondary, accent, background, text hex codes]`
- **Typography & Commercial Licenses**: `[Font families, weights, subset check, license type per guardrails/hard-stops.md#9]`
- **Logo & Asset Paths**: `documents/clients/<client-id>/assets/`
- **Aesthetic Sliders**: `Minimal <-> Bold/Expressive` | `Calm/Editorial <-> High-Energy/Promo` | `Airy <-> Compact/Dense` | `Warm/Friendly <-> Sharp/Corporate`
- **Visual References**: `documents/clients/<client-id>/references/` *(2–3 liked examples + 1-line note on why)*
- **Explicit Dislikes ("Never Do")**: `[Hard client vetoes — colors, fonts, layouts, or styles to avoid]`
- **Saved Design Patterns & Approved Feedback**: `[Reusable layouts, slide/menu/card patterns, and preferences learned across completed jobs — merged by Chief of Staff at task close]`
- **Tone of Voice**: `[Personality traits & reading level]`
- **Vietnamese Addressing Convention**: `anh/chị` | `bạn` | `Quý khách` | `[N/A]`
- **Visual & Copy Do's / Don'ts**:
  - Do: `[TBD]`
  - Don't: `[TBD]`

## 4. Tech & Repositories *(IT Engineering)*
<!-- Maintain as CURRENT ACTIVE TRUTH only. Update via Chief of Staff at task close; archive superseded architecture specs in documents/clients/<client-id>/archive/. -->
- **Client Git Repository URL(s)**: `[Separate client repo — never commit client code to john-and-co]`
- **Hosting / Domain**: `[Provider & domain]`
- **Tech Stack**: `[Languages, frameworks, database, integrations]`
- **Build, Run & Test Commands**: `[Exact local dev, lint, typecheck, and test commands]`
- **Saved Architecture Patterns & Known Quirks**: `[Key conventions, integrations, and recurring pitfalls learned across completed jobs — merged by Chief of Staff at task close]`
- **Protected Branch & Deployment Rules**: `[e.g., PR required to main; Founder approval per guardrails/hard-stops.md#4]`
- **Secret Storage Pointer**: `[Reference to secret manager / env location ONLY — NEVER paste API keys, passwords, or .env values]`

## 5. Content & Affiliate Profile *(Wave 2 — Copywriting & Affiliate/Video)*
- **Target Platforms**: `[TikTok, TikTok Shop, Reels, Shorts, YouTube, Website]`
- **Required Ad Disclosures**: `[FTC / Vietnam advertising law checklist notes]`
- **Affiliate Programs / UTM Conventions**: `[Naming pattern & tracking sheet pointer]`

## 6. Finance & Accounting Profile *(Wave 2 — Finance)*
- **Accounting Standard**: `VAS Circular 200` | `VAS Circular 133` | `US GAAP` | `IFRS` | `[N/A]`
- **Fiscal Year**: `[e.g., Jan 1 – Dec 31]`
- **Chart of Accounts & Tax Jurisdiction Notes**: `[VN / US / Other — keep raw records out of Git]`
- **Non-Fiduciary Acknowledgment**: Confirmed that Finance outputs are analytical/educational only and require licensed advisor verification (`guardrails/finance-advisory.md`). `[Yes / Pending / N/A]`

## 7. Deliverables, Engagement Log & Offboarding
- **Deliverables Path**: `outputs/clients/<client-id>/`
- **Archive Path**: `documents/clients/<client-id>/archive/YYYY/MM/`

### Engagement Log
| Date (ICT) | Task / Handoff ID | Department | Summary | Deliverable Path | Status |
| --- | --- | --- | --- | --- | --- |
| `YYYY-MM-DD` | `TASK-000` / `HO-000` | `brand-design` | `[Brief summary]` | `outputs/clients/<client-id>/YYYY-MM-DD-slug/` | `completed` |

### Offboarding & Data Retention
- **Retention Window**: `[TBD]`
- **Purge / Handover Steps**: Confirm final client handover via Founder (`guardrails/hard-stops.md#1`), export deliverables to agreed private storage, and obtain Founder approval before deleting any archived records (`guardrails/hard-stops.md#10`).
