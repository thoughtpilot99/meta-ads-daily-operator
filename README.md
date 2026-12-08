# Meta Ads Daily Operator

<p align="center"><img src="public/brand/frontal-logo-on-light.svg#gh-light-mode-only" alt="Frontal" width="230"><img src="public/brand/frontal-logo-on-dark.svg#gh-dark-mode-only" alt="Frontal" width="230"></p>

<p align="center"><strong>A Frontal lead magnet for a safer, more useful Meta Ads daily review in Grok Bot.</strong><br>Spot lead-quality gaps, find a grounded next test, and send a concise approval brief. The Bot does not change campaigns.</p>

<p align="center"><a href="https://frontal.so">Frontal</a> | <a href="https://frontal.so/services/paid-media">Paid media</a> | <a href="IDEA.md">Product brief</a></p>

---

Meta Ads Daily Operator turns a daily media-buying review into a repeatable Grok Bot workflow. It checks fresh campaign and CRM data, separates Meta-reported leads from qualified outcomes, and recommends up to three reviewable next steps. A weekly routine looks for patterns across a longer window.

This repository contains the Bot setup prompts, three reusable skill instructions, two routine instructions, an account profile worksheet, a synthetic demo, and a validation checklist. It is a setup pack, not a hosted service or an automatic Meta integration.

## What works out of the box

- Try the complete brief workflow with the synthetic campaign and CRM CSVs in `demo/`.
- Use the same CSV column names as the [Meta Ads Operating System](https://github.com/thoughtpilot99/meta-ads-operating-system).
- Ask Grok Bot to research public X posts for buyer objections and link the source posts.
- Follow the connection check before using a live Meta account. CSV is the supported fallback.

## Requirements and credentials

- A Grok Bot account that can create a Bot, save skills, attach files, and schedule routines.
- For optional live Meta access: a Meta ad account and Facebook login with permission to access it. Authentication happens through Meta; never paste access tokens into this repo.
- For the dependable CSV path: Meta and CRM exports using the headers below. No API key is required.
- Grok Bot can search public X posts without a connected X account. Private X data is out of scope.
- This pack does not connect directly to a CRM. Export CRM stages to CSV.

Grok Bot supports remote MCP, but Meta's Ads MCP page names ChatGPT, Claude, and Perplexity as supported clients and does not name Grok. Treat Grok-to-Meta as unverified until the user's own connection check succeeds. If it fails or write tools cannot be excluded, use CSV. [Grok Bot MCP support](https://docs.grok.com/grok-bot/mcp) | [Meta Ads MCP](https://secure.facebook.com/business/tools/ads-mcp-server)

## Connect and install this pack in Grok Bot

**The GitHub repository does not install itself into Grok Bot.** Download/clone the project to your computer, then attach the Markdown and CSV files in Grok Bot or copy their instructions into a Bot chat. The Bot saves skills and routines through its UI/chat; there is no one-click importer in this repository. Grok Bot supports attaching Markdown, CSV, and source files to a message. [Files and results](https://docs.grok.com/grok-bot/files-and-results) | [Skills and routines](https://docs.grok.com/grok-bot/skills-routines-and-automations)

### 1. Get the files and prepare private business details

Download the repository ZIP from GitHub or clone it locally. Open `setup/GROK-BOT-SETUP.md` and `setup/account-profile.template.md`. Fill a private copy of the profile with the company's offer, ICP, Meta account ID, timezone, qualification stages, and guardrails. Keep that private copy, credentials, and real lead data out of the public repository.

### 2. Create a dedicated Bot and save the skills

In Grok Bot, create a new Bot named `Meta Daily Operator — [Company]`. Attach `setup/GROK-BOT-SETUP.md`, the filled private account profile, and the three files in `skills/`. Ask:

> Read the attached setup guide, private account profile, and three skill files. Configure yourself as the read-only Meta Daily Operator. Save the attached instructions as three separate skills named `Meta Daily Review`, `X Buyer Language`, and `Meta Weekly Review`. Preserve every required input, output field, stop condition, and prohibition on campaign changes. Do not connect to Meta or create routines yet. Show me the saved skill summaries so I can review them.

Review the summaries and saved skill contents. If a skill is missing its stop conditions or no-write rules, attach that file again and ask the Bot to correct the saved skill. Skills can also be enabled for a Bot from **Connect apps** if they were saved to the account's private skill library.

### 3. Run the synthetic demo first

Attach `demo/meta-ads.csv`, `demo/crm-leads.csv`, and `demo/TRY-DEMO.md`. Ask the Bot to follow the demo instructions with the `Meta Daily Review` skill. Compare its calculations and caveats with `demo/EXPECTED-BRIEF.md`. The files are fictional and make no Meta or CRM calls. Do not use a real account for the first test.

### 4. Choose how the Bot receives current data

**CSV is the supported path:** export fresh Meta daily results and a CRM lead-stage CSV for the same date window, then attach both before each review. For scheduled routines, the current files must already be accessible to the Bot in its shared workspace and refreshed before the run. This pack does not fetch or sync files from Meta/CRM automatically. If you cannot guarantee fresh files at run time, run the skill manually after attaching new exports.

**Optional Meta MCP check:** in Grok Bot open **Connect apps** → **Add a custom connector** → choose **Remote HTTPS** and enter `https://mcp.facebook.com/ads`. Add the connector and complete Meta's own sign-in if offered. Ask the Bot to list available tools, confirm the exact account/currency/timezone, and read one recent report. Do not call any mutation tool. If write-capable tools remain callable or account identity/read-only access is unclear, remove/disable the connector and use CSV. See [the full connection checklist](docs/META-CONNECTION.md).

CRM remains CSV-only. No HubSpot key or X API key is needed for this pack.

### 5. Add the daily and weekly routines

Attach `routines/DAILY.md` and ask the Bot:

> Create the weekday routine from the attached file for this Bot. Use the account profile's time zone and the specified account. Show me the saved schedule, inputs, and safety instructions for review before enabling it.

Repeat with `routines/WEEKLY.md` for the weekly review. Defaults are weekdays at 8:00 a.m. and Friday at 3:00 p.m. in the configured time zone. Open each routine and check **When to run**; edit if Grok saved a different time. Test routines only with the synthetic demo first. Routine tests can use connected tools and perform real work, so do not test against live ad accounts.

### 6. Use it each day

Before a CSV-based run, export current files and attach both or refresh the private workspace copies the Bot can read. Ask: “Run `Meta Daily Review` for [account] using only these current files. State the date range and data freshness. Do not use other files or cached results.” For the weekly review, include the two comparable weekly exports and prior test notes. The Bot returns a concise brief; a human decides whether to investigate or act. It never changes the campaigns.

For public X research, ask the Bot to use `X Buyer Language` for a specific ICP and date range. It must link each source post. X posts are qualitative research, not proof an ad will perform.

Keep customer data in the user's approved CRM/Grok environment. Never commit real CSV exports, credentials, or personal lead information.

## CSV format

Meta CSV headers: `account_id,campaign_id,campaign_name,date,currency,timezone,spend,leads,impressions,clicks`.

CRM CSV headers: `lead_id,campaign_id,stage,created_date`.

Use one aggregate Meta row per campaign per day and one current CRM stage per lead. Export comparable date windows; map leads with explicit campaign IDs. See [data contract](docs/DATA-CONTRACT.md) for interpretation and failure rules.

## Safety and limits

- The Bot is a read-only analyst. It must not launch, pause, create, or edit campaigns; change budgets; upload customer data; or send conversion events.
- If Grok exposes write-capable Meta tools or the read-only boundary cannot be confirmed, do not use the live connection. Use CSV instead.
- Missing, stale, or unmatched records are disclosed, never silently treated as zero. Small samples are not winners.
- X posts are qualitative research, not evidence that a creative will perform. Link every post used and distinguish its publication date from the analysis date.
- A daily and a weekly routine consume Grok Bot usage. Keep schedules narrow and check the usage limits on the user's plan.
- Meta attribution and CRM stages are different measures. A cohort comparison does not prove that ads caused pipeline.

See [validation checklist](docs/VALIDATION.md) before relying on the Bot for recurring reviews. Live Meta compatibility is not certified by the synthetic demo.
