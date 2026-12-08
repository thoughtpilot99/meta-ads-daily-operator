# CSV data contract

Use exports without names, email addresses, phone numbers, or other direct identifiers. Keep actual files in a private workspace. The headers intentionally match the Meta Ads Operating System to make exports reusable.

## Meta daily results

Required header:

```csv
account_id,campaign_id,campaign_name,date,currency,timezone,spend,leads,impressions,clicks
```

Use one row per account, campaign, and calendar day. Dates use `YYYY-MM-DD`; spend and counts are numeric and non-negative. Use a single currency and IANA time zone for a comparison window. Aggregate breakdowns before export; do not mix campaign, ad set, and ad levels in one file. A missing date is not a zero-spend day.

## CRM lead stages

Required header:

```csv
lead_id,campaign_id,stage,created_date
```

Use an opaque lead ID, explicit campaign ID, one current stage, and ISO date. The CRM export must cover the same lead-creation cohort as the Meta reporting window. The stage values must match the private account profile. Each row is one lead; do not duplicate one lead for several CRM activities. Do not include deal dollars unless the data model and definition have been separately agreed.

## Interpretation and failure rules

- Join only on explicit campaign IDs. Never infer a match from campaign names.
- Report total CRM rows and matched/unmatched rows. Missing CRM rows mean unknown outcome, not zero qualified leads.
- Current CRM stage is not the same as Meta's attribution-window conversion count. State the cohort rule and conversion lag.
- Compare windows only when account, currency, time zone, qualification stages, and date coverage match.
- State the latest date found in each file. If input is older than the reviewed period or the source failed, label it stale/unavailable and do not issue a current performance recommendation.
- Use cost per qualified lead/meeting only when the matched count is known and greater than zero. Never divide by zero or imply a value when the denominator is absent.
- Small samples are directional. Do not call winners or promise a result from this workflow.

The checked-in CSVs are synthetic fixtures. They are not Frontal or client account data.
