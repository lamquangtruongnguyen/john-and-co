# Design Standards (Taste-Neutral Quality Floor)

Universal craft, accessibility, licensing, print, and handoff standards governing **every** visual deliverable — regardless of client industry or aesthetic direction. These rules intentionally define **quality**, never a fixed house style.

## 1. Brand Source & Scope Separation
- **`scope: internal`** (or when explicitly instructed): Follow `knowledge/brand/visual-tokens.md` (Option D Light/Dark + T1 typography) and `rules/brand-voice.md`.
- **`scope: client:<id>`**: Follow `documents/clients/<id>/profile.md` (Section 3 current active brand truth), `documents/clients/<id>/assets/`, and `documents/clients/<id>/references/` (`rules/client-isolation.md`).
- **Individual tokens vs. house identity**: Individual hex colors (e.g., `#FFFFFF`, `#18181B`, amber) and commercial-safe open-source fonts (e.g., `Be Vietnam Pro`) are always reusable for any client when intentionally chosen for their brief. Only John & Co.'s wordmark (`John & Co.`), logo mark, internal templates, and full combined Option D + T1 identity as a default stay exclusive to John & Co.

## 2. Universal Legibility & Contrast Floor
- Maintain **≥ 4.5:1** contrast for body text and **≥ 3:1** for large display headings and key UI controls.
- Enforce readable minimum type sizes:
  - Web / app UI body: **≥ 14–16 px**
  - Slide / pitch deck body: **≥ 14–16 pt**
  - Print body copy: **≥ 8–9 pt**
- Preserve clear visual hierarchy with zero clipped, overlapping, truncated, or off-canvas elements across target viewports or pages.

## 3. Vietnamese & Bilingual Typography Integrity
- Verify native `vietnamese` glyph coverage and stacked diacritic rendering (`ệ`, `ổ`, `ữ`, `ắ`) on **every** chosen typeface — no fallback font mismatches and no clipped ascenders/descenders at tight line-heights.
- Format currencies and dates per `memory/preferences.md` (or client profile override): `1.000.000₫`, `$1,000.00`, and `YYYY-MM-DD` (ICT).
- Design layouts, buttons, menus, and slides resilient to Vietnamese copy running roughly **15–25% longer** than English equivalents.

## 4. Commercial-Safe Licensing (`guardrails/hard-stops.md#9`)
- Use only **SIL OFL**, **Apache 2.0**, verified royalty-free licenses, original artwork/SVG, or client-provided assets with confirmed rights.
- Never use unlicensed fonts, watermarked stock, or scraped third-party imagery.
- Document every font and visual asset license inside the deliverable `README.md` (and flag newly locked fonts/assets for `documents/clients/<id>/profile.md`).

## 5. Print Production Physics
- Build print files to exact real-world dimensions (common VN formats: business card `90×54 mm`, `A4` `210×297 mm`, `A3` `297×420 mm`, X-banner / roll-up standee `60×160 cm` or `80×180 cm`, or custom printer spec).
- Include **3 mm bleed** and **≥ 5 mm safe margin** inside trim edges (adjust upward for large-format banners per print-shop spec).
- Export print rasters at **300 DPI** (or vector PDF with embedded/outlined fonts) and include a **CMYK proofing reminder** for vivid RGB accents before final press runs.

## 6. Interactive Previews & Editable Tool Bridges
- Render interactive HTML previews whenever comparing visual, brand, typography, layout, or UI options (`memory/preferences.md`) — never ask the Founder or client to pick visuals from plain text alone.
- Package deliverables in open, editable handoff formats matched to the target tool:
  - **Slide / pitch decks**: Interactive HTML preview + editable **`.pptx`** (opens natively in Google Slides, PowerPoint, and Canva).
  - **Logos / icons / graphic marks**: Clean vector **`.svg`** + transparent **`.png`** (imports into Canva, Adobe Express, and Figma).
  - **Print collateral**: 300 DPI print-ready **PDF / PNG** + optional **`.pptx` / `.svg`** + hex/font spec sheet for Canva or Adobe Express edits.
  - **Web / app UI**: Responsive HTML/CSS mockup + **`tokens.css` / `tokens.json`** for `it` handoff.

## 7. Mandatory Self-Critique & Visual Verification Gate
- Render and visually inspect real screenshots or exported PDF pages across target sizes before returning to Chief of Staff:
  - Web/UI: responsive sweep (e.g., `320px`–`1440px`, plus Light/Dark if applicable).
  - Decks: inspect every rendered slide for overflow, balance, and alignment.
  - Print: inspect front/back or full pages including bleed/safe margins.
- For **logo SVGs**, verify legibility at **16 px**, **one-color (monochrome)**, and **light/dark reversed** treatments.
- Run a brief self-critique pass before submission and remove unnecessary decoration that does not serve the brief.
