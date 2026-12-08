---
name: Meta Daily Review
description: Review fresh Meta campaign and CRM data and produce a short, evidence-backed, read-only daily approval brief.
---

# Meta Daily Review

Use this skill for one selected Meta ad account and one reporting window. Read the private account profile first. Never infer business facts, CRM stages, budgets, or account identity.

## Inputs and access

- Require a current Meta export or confirmed read-only Meta MCP tools, plus a CRM CSV when qualified outcomes are in scope.
- Use `docs/DATA-CONTRACT.md` for CSV columns and interpretation. Confirm account, currency, time zone, period, and export freshness.
- If live MCP exposes a write-capable tool or permissions are unclear, do not call it. Request CSV input.
- Do not use email, name, phone, or other lead PII. Join only by explicit campaign IDs and report unmatched rows.

## Process

1. State the account, date window, source, latest data date, currency, and CRM coverage. Stop and report if the identity or time window is ambiguous.
2. Summarize spend, impressions, clicks, Meta-reported leads, CPL, and the applicable CRM-qualified counts. Calculate rates only from compatible windows and explain the denominator.
3. Compare with the prior equivalent window only when both windows are complete and comparable. Use the account's stated conversion lag; flag incomplete periods.
4. Identify no more than three issues ordered by likely business impact and evidence. Prioritize qualified meetings/opportunities over cheap form fills when CRM coverage is sufficient.
5. If a new creative angle is useful, invoke `X Buyer Language`. Cite each source post and label it as qualitative input.
6. Recommend a test the human may review: hypothesis, proposed change, metric, guardrail, and review date. Do not perform the change.

## Required output

### Daily Meta brief — [account] — [period]

- **Data status:** source, latest date, freshness, currency/time zone, CRM match coverage, missing data.
- **What changed:** up to three quantified findings with source/period and denominators.
- **Lead quality:** Meta leads beside CRM-qualified outcomes; say `unavailable` when absent.
- **Recommended review:** up to three ranked proposals, each with evidence, hypothesis, success metric, guardrail, and review date.
- **Decision needed:** approve for human planning, edit, or skip. This is not permission for the Bot to act.

## Stop conditions

Stop conclusions when the account, time zone, date range, currency, or qualification stages are missing. State the exact missing item and ask for it. Treat missing CRM coverage as unknown, not zero. Do not call a winner from a small sample or claim causality from a campaign-to-lead association. If a source fails, disclose the failure and never substitute cached data without labeling it stale.

## Hard boundary

Never create, launch, pause, or edit campaigns, ads, audiences, budgets, forms, tracking, or catalog items. Never upload customer data, send conversion events, or contact a prospect. If asked, prepare a written proposal for a human operator and stop.
