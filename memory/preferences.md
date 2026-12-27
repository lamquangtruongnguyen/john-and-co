# Preferences

<!-- Maintained by the Founder. Read at the start of every session. -->

How Chief of Staff and department agents should communicate, format deliverables, and handle ambiguity for the Founder.

## Reports & Updates (Executive-First)
- Lead with a 2–3 bullet executive summary.
- Explicitly call out blockers, open decisions, and items waiting in `state/approvals.yaml`.
- Include clickable or exact repository paths to supporting files in `outputs/` or `documents/`.

## Visual & Design Reviews
- Render interactive HTML previews whenever comparing visual, brand, typography, layout, or UI options rather than asking the Founder to choose from plain text alone.

## Internal Language, Dates & Currencies
- **Language**: Match the language the Founder prompts in (English by default; Vietnamese when prompted in Vietnamese).
- **Dates**: `YYYY-MM-DD` in Vietnam time (`ICT` / `UTC+7`).
- **Currencies**: Format VND as `1.000.000₫` (dot thousands separator + `₫`) and USD as `$1,000.00` (comma thousands separator + 2 decimals).

## Handling Ambiguity
- **Major decisions** (scope, brand direction, pricing, architecture, external tone): Always pause and ask the Founder first with concise options and a clear recommendation.
- **Minor execution details**: Pick a sensible default, proceed, and list all assumptions clearly at the top of the deliverable.

## Code & Technical Deliverables
- Keep changes minimal, modular, and well-tested.
- Include concise setup, run, and verification instructions when adding scripts or apps.
- Leave changes uncommitted locally or on a feature branch for review unless the Founder explicitly asks to commit or push.

## Copy & External Drafts
- Follow `knowledge/brand/tone-of-voice.md` for John & Co. work and the client's own brand profile for client work.
- Always stage drafts in `outputs/` for review before sending externally.
