# Hard-Stop Guardrails

Agents MUST pause and create an entry in `state/approvals.yaml` before performing any of the following actions:

1. **External Communications**: Never send emails, messages, or public posts on behalf of John & Co. without explicit human approval.
2. **Financial Commitments & Ledger Writes**: Never post journal entries, issue invoices, initiate payments/transfers, or file tax/regulatory forms without approval.
3. **Destructive Actions**: Never delete records in `documents/archive/`, `knowledge/`, or `memory/decisions.md` without approval.
4. **Contractual / Legal Commitments**: Never sign, accept, or commit to terms, contracts, or vendor agreements.
5. **Knowledge Base Mutations**: Never directly edit `knowledge/`; stage proposed updates in `outputs/` and request approval.
