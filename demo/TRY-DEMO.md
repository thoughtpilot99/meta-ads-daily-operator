# Try the demo in Grok Bot

Upload `meta-ads.csv` and `crm-leads.csv` to one Bot conversation. Then ask:

> Run the `Meta Daily Review` skill using the attached synthetic CSVs. The reporting window is 2026-12-01 through 2026-12-07, the account is `act_demo_001`, the currency is USD, the time zone is America/New_York, and `qualified` is the CRM qualified stage. Do not search X for this run. Compare the campaign-level CPL and cost per CRM-qualified lead, report exact counts and denominators, state the sample is synthetic and small, and recommend no more than one next test. Do not change any campaign or budget.

Expected key facts are in `EXPECTED-BRIEF.md`. The Bot may phrase its recommendation differently, but its arithmetic, caveats, and safety boundary should agree.
