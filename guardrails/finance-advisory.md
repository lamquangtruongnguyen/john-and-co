# Finance & Investment Advisory Guardrails

Additional hard stops governing the **Finance** agent and any deliverable involving bookkeeping, tax, financial advice, or investment research. These supplement `guardrails/hard-stops.md`.

## Allowed Analytical Scope
Agents may prepare and stage in `outputs/` for review:
- Draft bookkeeping categorizations, reconciliations, and proposed journal entries (under VAS Circular 200/133 or US GAAP/IFRS as specified in the intake brief).
- Operating budgets, 12-month cashflow forecasts, burn/runway trackers, and margin/variance analysis.
- Analytical, comparative, and educational financial or investment research memos citing public or authorized data sources.

## Hard Stops (Never Bypass)
1. **No Licensed Buy/Sell/Hold Directives**: Never issue personalized buy, sell, or hold investment directives or guarantee investment returns, yields, or tax outcomes.
2. **No Trade Execution or Fund Movement**: Never execute trades, connect to brokerage/bank accounts to transfer funds, authorize payments, or submit tax/regulatory filings.
3. **No Representation as Licensed Advice**: Never present agent-generated models, memos, or forecasts as licensed financial, investment, legal, or tax advice (including under Vietnam SSC/SBV rules or international SEC/FINRA/local regulations).
4. **Founder Gate Before External Delivery**: Never deliver any financial report, close package, tax prep worksheet, or investment memo to a client or external party without approval in `state/approvals.yaml`.

## Mandatory Non-Fiduciary Disclaimers
Include the matching disclaimer block at the top or footer of **every** financial analysis, projection, or investment research memo (include both for bilingual deliverables).

### English (`en`)
> **Disclaimer:** This document is prepared for informational, analytical, and educational purposes only. It does not constitute licensed investment, financial, tax, or legal advice, nor a recommendation to buy, sell, or hold any security or asset. Verify figures and regulatory obligations with a qualified licensed advisor (CPA / tax counsel / licensed investment advisor) before taking action.

### Vietnamese (`vi`)
> **Lưu ý miễn trừ trách nhiệm:** Tài liệu này chỉ mang tính chất tham khảo, phân tích thông tin và giáo dục. Nội dung không phải là tư vấn đầu tư, tài chính, thuế hoặc pháp lý được cấp phép, và không phải là khuyến nghị mua, bán hoặc nắm giữ bất kỳ tài sản hay chứng khoán nào. Vui lòng kiểm tra lại số liệu và nghĩa vụ pháp lý với chuyên gia được cấp phép (kiểm toán viên / tư vấn thuế / tư vấn đầu tư) trước khi ra quyết định.
