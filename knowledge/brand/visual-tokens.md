# Visual Tokens

<!-- Read-only for agents. Maintained by the Founder. -->

## Selected Direction
- **Palette**: **Option D — Warm Slate & Amber**
- **Typography**: **T1 — Modern "& Co." Editorial**
- **Aesthetic**: Warm off-white minimal canvas, deep carbon ink, restrained amber accents, and refined editorial serif headings paired with Vietnamese-native sans body copy.

## Color Tokens

| Token | Hex | Role | Contrast / Usage Note |
| --- | --- | --- | --- |
| `--jc-bg` | `#F9F8F6` | Background | Warm studio paper canvas; default page & print background |
| `--jc-surface` | `#FFFFFF` | Surface | Elevated cards, inputs, panels, and clean contrast blocks |
| `--jc-ink` | `#18181B` | Primary Ink | Headings, primary body copy (~16:1 contrast on `#F9F8F6`) |
| `--jc-muted` | `#57534E` | Muted Text | Captions, metadata, secondary descriptions |
| `--jc-border` | `#E7E5E4` | Border | Hairline dividers, card edges, table rules |
| `--jc-accent` | `#D97706` | Brand Accent | Primary CTAs, accent rules, signature logo mark background |
| `--jc-accent-text` | `#B45309` | Inline Accent Text | Darkened amber for accessible inline links/labels on light surfaces |
| `--jc-accent-soft` | `#FEF3C7` | Accent Tint | Badges, subtle highlight chips, callout backgrounds |
| `--jc-dark-card` | `#1C1917` | Dark Card / Surface | Espresso-dark card backs, slide covers, proposal covers, dark headers |
| `--jc-dark-text` | `#FAF9F6` | Text on Dark | Primary text over `#1C1917` |
| `--jc-dark-muted` | `#A8A29E` | Muted Text on Dark | Secondary text and captions over `#1C1917` |

### Web CSS Variables Reference
```css
:root {
  --jc-bg: #F9F8F6;
  --jc-surface: #FFFFFF;
  --jc-ink: #18181B;
  --jc-muted: #57534E;
  --jc-border: #E7E5E4;
  --jc-accent: #D97706;
  --jc-accent-text: #B45309;
  --jc-accent-soft: #FEF3C7;
  --jc-dark-card: #1C1917;
  --jc-dark-text: #FAF9F6;
  --jc-dark-muted: #A8A29E;
}
```

### Dark Mode Tokens (Option D Dark)

Finalized on the live C3 landing page (`outputs/2026-12-27-john-co-landing-page/styles.css`).

| Token | Hex | Role | Contrast / Usage Note |
| --- | --- | --- | --- |
| `--jc-bg` | `#12100E` | Background | Dark warm espresso canvas |
| `--jc-bg-alt` | `#181513` | Subtle Surface | Media frame backing and subtle dark bands |
| `--jc-surface` | `#1C1917` | Surface | Elevated dark surface, cards, panels |
| `--jc-ink` | `#FAF9F6` | Primary Ink | Primary text and headings on dark |
| `--jc-muted` | `#A8A29E` | Muted Text | Secondary descriptions, captions, metadata on dark |
| `--jc-border` | `#292524` | Border | Hairline dividers on dark |
| `--jc-border-strong` | `#38322E` | Strong Border | Interactive and hover borders on dark |
| `--jc-accent` | `#D97706` | Brand Accent | Primary CTAs, accent rules, signature logo mark |
| `--jc-accent-text` | `#F59E0B` | Inline Accent Text | Accessible inline amber text on dark — never use `#B45309` on dark surfaces |

```css
html[data-theme="dark"] {
  --jc-bg: #12100E;
  --jc-bg-alt: #181513;
  --jc-surface: #1C1917;
  --jc-ink: #FAF9F6;
  --jc-muted: #A8A29E;
  --jc-border: #292524;
  --jc-border-strong: #38322E;
  --jc-accent: #D97706;
  --jc-accent-text: #F59E0B;
}
```

## Typography (T1 — Modern "& Co." Editorial)

All three families are **SIL OFL** (free for commercial use) and verified to include native `latin` and `vietnamese` subsets on Google Fonts.

| Role | Family | Weights & Styles | Tracking / Line-Height | Usage |
| --- | --- | --- | --- | --- |
| **Display / Headings** | `Newsreader` | `500`, `600`, `600 italic` | `-0.02em` / `1.12` | H1–H3 headlines, wordmark, deck/proposal titles, menu headers |
| **Body / UI** | `Be Vietnam Pro` | `400`, `500`, `600` | normal / `1.6` | Paragraphs, navigation, buttons, forms, bilingual tables |
| **Monospace / Meta** | `JetBrains Mono` | `400`, `500` | tabular numerals | Task IDs, prices (`49.000₫` / `$1,250.00`), timestamps, code, SLAs |

*Fallback stacks*:
- Display: `'Newsreader', Georgia, serif`
- Body: `'Be Vietnam Pro', ui-sans-serif, system-ui, sans-serif`
- Mono: `'JetBrains Mono', ui-monospace, SFMono-Regular, monospace`

## Wordmark & Collateral Conventions
- **Wordmark**: Render `John & Co.` in `Newsreader` weight `600`, setting `& Co.` in italic (`John ` + *`& Co.`*) for the signature editorial touch.
- **Logo Mark**: Minimal geometric `J` + dot badge `[TBD — finalize SVG vector assets during Brand Design setup]`; use `#18181B` on light surfaces or `#D97706` on `#1C1917` dark surfaces.
- **Card & Cover Pairing**: Light front (`#FFFFFF` with thin `#D97706` top accent bar and `#18181B` ink) paired with dark espresso back/cover (`#1C1917` with `#FAF9F6` text and `#D97706` accent).
- **Print Handoff Reminder**: Export print collateral at **300 DPI** with **3 mm bleed**; proof CMYK conversion of `#D97706` amber before final print runs.
