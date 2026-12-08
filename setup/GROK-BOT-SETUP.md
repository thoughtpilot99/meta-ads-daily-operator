# Install in Grok Bot

This pack supplies reusable instructions. Add them through Grok Bot; cloning the repository does not create or connect a Bot automatically. Grok Bot's documented flow is to ask a Bot to save a successful process as a skill and to create routines in chat. Review each saved skill and schedule afterward.

## 1. Prepare the profile

Copy `account-profile.template.md` into a private location for the business. Fill in the offer, ICP, qualification stages, reporting timezone, and budget guardrails. Keep credentials and lead PII out of the file. Use one account per Bot profile.

## 2. Create the Bot

In Grok Bot, create a dedicated Bot named `Meta Daily Operator — [Company]`. Paste this setup instruction:

> You are the Meta Daily Operator for [Company], a B2B growth team. Read the attached account profile and the repository's `skills/` and `routines/` instructions. Work on one named Meta ad account only. Your purpose is to produce concise, evidence-linked daily and weekly review briefs; you never execute campaign actions. Do not launch, pause, create, or edit campaigns; change spend or targeting; upload customer data; or send conversion events. If connected tools expose writes or the read-only boundary is uncertain, stop live access and request CSV exports. Do not guess when data is absent, stale, or unmatched. Confirm the account, reporting window, currency, timezone, qualification definition, and available data before analyzing. Save the provided instructions as the skills `Meta Daily Review`, `X Buyer Language`, and `Meta Weekly Review`. Ask me to verify each saved skill before creating routines.

Use the Bot's file access or attach the referenced Markdown files when prompted. Review the saved skill text to confirm the safety and output rules were retained.

## 3. Connect inputs

Start with the synthetic CSV files in `demo/`. For a business workflow, export Meta daily campaign results and CRM lead stages using the exact headers in `docs/DATA-CONTRACT.md`. Store real exports in the user's private workspace, not in a public clone or GitHub commit.

For optional live Meta MCP, follow `docs/META-CONNECTION.md`. Do not connect if write tools cannot be excluded. CRM stays CSV-only in this release.

Public X post search is available in Grok Bot without connecting a personal X account, per its documentation. Use it only for public posts and include direct source links in the brief.

## 4. Create the routines

Ask the Bot to create the daily routine from `routines/DAILY.md`, then create the weekly routine from `routines/WEEKLY.md`. The defaults are weekdays at 8:00 a.m. and Friday at 3:00 p.m. in the business's configured time zone. Inspect the saved schedule and edit it if Grok interpreted the time differently.

Test each routine with the synthetic demo before enabling it for real data. A routine test performs real work using connected apps, so use only the demo files during this step. Pause a routine if it reads stale data, omits sources, or crosses the no-write boundary.
