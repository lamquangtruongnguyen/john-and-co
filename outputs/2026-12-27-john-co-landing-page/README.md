# John & Co. — Landing Page (`C3 — Interactive Hover Index`)

Staged static landing page for **John & Co.**, built from the approved **C3 — Interactive Hover Index** direction.

## Design System

- **Palette**: **Option D — Warm Slate & Amber**
  - Light: `#F9F8F6` canvas, `#F3F1ED` subtle surface, `#18181B` ink, `#57534E` muted text, `#E7E5E4` hairline border, `#D97706` amber accent, `#B45309` accessible inline accent text.
  - Dark: `#12100E` canvas, `#181513` subtle surface, `#FAF9F6` ink, `#A8A29E` muted text, `#292524` hairline border, `#D97706` amber accent, `#F59E0B` accessible inline accent text.
- **Typography**: **T1 — Modern "& Co." Editorial** loaded via Google Fonts (`latin` and `vietnamese` subsets):
  - Display & wordmark: `Newsreader` (500, 600, 600 italic)
  - Body & interface: `Be Vietnam Pro` (400, 500, 600)
  - Index numbers & metadata: `JetBrains Mono` (400, 500)
- **Interactions**:
  - 5-row typographic index cross-fading studio photography plates on hover, focus, click, or arrow-key navigation (`ArrowDown`, `ArrowUp`, `Home`, `End`).
  - Native Light / Dark mode toggle honoring `prefers-color-scheme` and persisting via `localStorage`.
  - Silent English and Vietnamese toggle with gentle cross-fade and `localStorage` persistence.
  - Calm entrance reveals honoring `prefers-reduced-motion: reduce`, with full visibility fallback if JavaScript is unavailable.

## File Structure

```text
outputs/2026-12-27-john-co-landing-page/
├── index.html
├── styles.css
├── app.js
├── README.md
└── assets/
    ├── plate-print.jpg         # 01 — Brand & Print
    ├── plate-digital.jpg       # 02 — Web & Software
    ├── plate-tactile.jpg       # 03 — Copywriting
    ├── plate-studio.jpg        # 04 — Video & Social
    └── plate-architecture.jpg  # 05 — Financial Research*
```

## Local Preview

```bash
python3 -m http.server 8080 --directory outputs/2026-12-27-john-co-landing-page
```

Open `http://localhost:8080` in a browser.

## Assets, Licensing & Status

- **Fonts**: `Newsreader`, `Be Vietnam Pro`, and `JetBrains Mono` are served under **SIL Open Font License (OFL) 1.1** via Google Fonts (commercial-safe). If self-hosting font binaries later, bundle each font's `OFL.txt` notice.
- **Photography**: The 5 progressive JPEGs in `assets/` are original AI-generated studio plates containing blank surfaces with no logos, text, watermarks, or people. They can be swapped in place with commissioned photography at any time by replacing the matching filenames.
- **Contact placeholder**: `hello@johnandco.vn [TBD]` is marked pending domain and mailbox confirmation.
- **Financial note**: All financial service copy explicitly notes analytical research only (`guardrails/finance-advisory.md`).
- **Deployment status**: Staged static deliverable only — **not yet deployed**. Production hosting, DNS, and publishing require Founder approval (`guardrails/hard-stops.md#4`).
