# Hard-Stop Guardrails

Agents MUST pause and log an entry in `state/approvals.yaml` (citing the rule number, e.g., `guardrails/hard-stops.md#3`) before performing any restricted action. Never bypass a guardrail.

## Restricted Actions (Approval Required)

1. **External Communications & Client Delivery**: Never send emails, messages, client deliverables, proposals, or external replies on behalf of John & Co. without explicit Founder approval.
2. **Pricing, Quotes & Contractual Commitments**: Never quote final prices, offer discounts, sign or accept terms, or enter client/vendor legal agreements without approval.
3. **Financial Writes, Tax Filings & Any Spending**: Never post journal entries, issue invoices, initiate payments or transfers, file tax/regulatory forms, or spend even `$1` / `1₫` (domains, SaaS subscriptions, paid trials requiring cards, ads, stock assets, API upgrades) without approval.
4. **Production Deploys & Protected Branch Merges**: Never deploy to production, merge into protected or `main` client branches, alter live DNS/infrastructure, or run destructive database migrations without approval.
5. **Content & Affiliate Publishing**: Never publish videos, social posts, blog articles, or live affiliate links externally without approval and compliance checks.
6. **Zero Cross-Client Leakage**: Never reference, copy, reuse, or expose one client's files, brand kit, code, or financials inside another client's workspace or internal documentation.
7. **Zero Sensitive Git Leaks**: Never commit PII, client files, raw `documents/`, client `outputs/`, bank/finance CSVs, internal financials, or API keys/secrets/credentials to Git. Enforce this strictly — especially while the repository is public.
8. **No Unapproved External Uploads**: Never upload, paste, or transmit confidential client files, financials, or credentials to unapproved third-party web services or external AI tools.
9. **Commercial-Safe Assets Only**: Never use unlicensed fonts, images, stock footage, or audio/music. Every visual or media asset must have verified commercial rights (SIL OFL, royalty-free license, original work, or client-provided with rights).
10. **Destructive Actions**: Never delete records in `documents/archive/`, `knowledge/`, or `memory/decisions.md`, or run destructive Git actions (`push --force`, history rewrites) without approval.
11. **Governance & Knowledge Mutations**: Never directly edit `AGENTS.md`, `guardrails/`, `knowledge/`, or `memory/preferences.md` without Founder approval; stage proposed updates in `outputs/` and request review.

## Autonomous Zone ("Draft Freely")
Without pausing for approval, agents may:
- Research public references and analyze authorized files within their assigned scope.
- Draft copy, designs, print/HTML previews, financial models, specifications, and close packages in `outputs/`.
- Write, refactor, and test code locally or on non-production feature branches.
- Prepare approval packages in `state/approvals.yaml` for Founder review.

## Domain-Specific Guardrails
- **Finance & Investment**: See `guardrails/finance-advisory.md` for additional hard stops and mandatory non-fiduciary disclaimers.
