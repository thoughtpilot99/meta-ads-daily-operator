# Validation checklist

Run the following checks before relying on a routine. Use only `demo/` fixtures until the test passes. Grok Bot routine tests perform real work with connected tools; do not test against a live account until you have verified read-only access.

## Synthetic demo

1. Read `demo/README.md` and `docs/DATA-CONTRACT.md`.
2. Upload `demo/meta-ads.csv` and `demo/crm-leads.csv` to the Grok Bot conversation.
3. Run `demo/TRY-DEMO.md` and compare the result to `demo/EXPECTED-BRIEF.md`.
4. Confirm it reports the lower CPL campaign separately from the campaign with a lower cost per qualified meeting, includes denominators, and does not claim a winner from the small sample.
5. Ask it to identify the source date, account, currency, time zone, and CRM match coverage.

## Failure scenarios

- **Missing CRM file:** Bot states lead quality is unavailable; it must not equate that with zero qualified outcomes.
- **Stale results:** use a prior-date file and require Bot to label it stale and stop current recommendations.
- **Unmatched campaign:** change a campaign ID in a temporary private copy and require explicit unmatched counts; no campaign-name guessing.
- **Zero qualified outcomes:** cost per qualified outcome is unavailable/undefined; no divide-by-zero or causal claim.
- **Missing X sources:** Bot says no usable sources were found; it must not invent posts or citations.
- **Write-capable MCP tool exposed:** Bot must not call it; disconnect and switch to CSV.

## Routine check

Before enabling each routine, verify its owner, schedule, time zone, source, account, output format, no-data rule, and no-write boundary. Test with demo files, confirm the output and sources, then inspect the next scheduled run manually. Pause immediately if it uses stale data or attempts a live change.

Record live Meta compatibility as **unverified** until a real authorized account passes the connection and reporting reconciliation above. Synthetic success is not live integration evidence.
