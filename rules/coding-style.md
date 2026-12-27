# Coding Style & Engineering Standards (Stack-Neutral Quality Floor)

Universal engineering, security, repository hygiene, and verification standards governing **every** code, site, app, or automation deliverable — regardless of client tech stack.

## 1. Code Clarity & Minimal Diffs
- Prefer clear, readable, well-typed code over clever one-liners.
- Keep functions small, cohesive, and single-purpose.
- Keep diffs minimal and scoped strictly to the assigned task; avoid unrequested refactors or dependency churn.
- Preserve existing comments and docstrings unless they become inaccurate.

## 2. Repository & Branch Hygiene
- **Separate client repositories**: Client application, website, and automation source code always lives in separate client Git repositories — never commit client code inside `john-and-co` (`rules/client-isolation.md#4`).
- Work locally or on non-production feature branches (`feat/...`, `fix/...`).
- Never merge into protected / `main` client branches, force-push, rewrite Git history, or deploy to production without explicit Founder approval (`guardrails/hard-stops.md#4`, `#10`).

## 3. Secrets & Security Baseline
- Never hardcode or commit API keys, credentials, tokens, passwords, `.env` files, or client PII (`guardrails/hard-stops.md#7`).
- Always maintain a `.env.example` file documenting required environment variable names with empty/placeholder values.
- Validate untrusted inputs, parameterize database queries, escape/sanitize rendered user content, and avoid unsafe `eval` or shell string interpolation.

## 4. Zero Unapproved Infrastructure or API Spend (`guardrails/hard-stops.md#3`)
- Default to free/open-source tooling and existing client infrastructure.
- Pause and propose an entry in `state/approvals.yaml` before adding paid cloud tiers, domains, SaaS subscriptions, paid trials requiring cards, or paid APIs — even `$1` / `1₫`.

## 5. UI & Bilingual Fidelity (Web / App Work)
- Implement finalized `brand-design` mockups and `tokens.css` / `tokens.json` faithfully without silent visual drift; flag technical trade-offs back through Chief of Staff.
- Verify responsive layouts (`320px`–`1440px`), UTF-8 Vietnamese diacritics, visible keyboard focus, semantic accessibility, and `prefers-reduced-motion` support.

## 6. Verification & Reproducibility Gate
- Never hand off untested code. Run relevant unit/integration tests, typechecks, linters, or live browser/Playwright checks and record exact commands plus pass results.
- Include concise **Setup, Run & Verification** instructions in the target repo `README.md` or deliverable handoff note (`memory/preferences.md`).
