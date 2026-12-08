# Meta Ads Daily Operator

## The promise

Install a Grok Bot that reviews a B2B Meta Ads account each weekday and delivers one concise approval brief: what changed, what needs attention, which creative or offer to test next, and why. It combines the prior Meta media-buyer skills, qualified-demo playbook, and Ads Engineering workflow into a recurring operator rather than a one-time prompt pack.

This is a Frontal lead magnet. This repository now contains the install/setup pack, skill and routine instructions, account-profile worksheet, synthetic CSV demo, and validation checklist. A Grok Bot object has not been created here, and direct Grok-to-Meta compatibility has not been verified. Use the CSV path until an authorized live account passes the documented read-only check.

## Who it serves and why

The primary user is a B2B growth lead or media buyer managing active Meta campaigns. They may have dashboards and reports, but still discover problems late: a creative fatigues, a lead form attracts poor-fit people, a qualified-lead event stops flowing, or budget stays on a campaign that sales cannot turn into meetings.

The bot's job is to reduce the daily decision burden. It should surface a few evidence-backed actions, not generate a long report or change campaigns on its own. It measures success by qualified meetings and opportunities when that data exists; otherwise it labels the analysis as limited to ad-platform metrics.

## What users install

- A Grok Bot profile with a clear paid-media role, account-selection rules, and approval boundaries.
- Reusable skills for daily performance checks, qualified-lead review, buyer-language research on public X, creative briefs, and test proposals.
- One weekday routine for a daily brief and one weekly routine for a results review. The routines should have a narrow scope and explicit usage budget.
- A small configuration file or onboarding worksheet for the company's offer, ideal customer, Meta account, qualified-lead definition, spend limits, and CRM source.
- A demo mode with synthetic campaign and CRM data so the user can evaluate the output without granting account access.

The bot can reference the **Meta Ads Operating System** repository as its shared playbook. A GitHub connection provides instructions and assets, not permission to an ad account. Meta access requires a separately configured, tested connection.

## Daily and weekly workflow

1. **Read account state.** Check the selected ad account, campaign status, spend and pacing, leads, costs, creative performance, and available qualified outcomes. If a tool fails or data is stale, say so in the brief.
2. **Find the decision.** Rank issues by potential impact and evidence. Examples: the highest-spend ad set produces few qualified meetings; creative response is declining; or CRM-to-Meta qualified events have stopped. Do not call a statistical winner from too little data.
3. **Research a replacement angle.** Where a creative or offer test is needed, search public X for current buyer questions and objections. Link the source posts. Buyer language is an input to a hypothesis, not proof an ad will win.
4. **Prepare the action.** Draft distinct creative concepts, an audience or offer adjustment, and a simple test plan. If a campaign tool is available, prepare a paused draft only. Include the metric, budget boundary, and date for review.
5. **Send one approval brief.** Present the top three actions with supporting numbers, source links, what would change, and a clear approve, edit, or skip choice. Record the user's decision before any consequential action.

The weekly review compares approved tests with observed results and recommends what to keep, change, or stop. It must separate Meta-reported conversions from CRM-qualified outcomes.

**Example:** Meta shows a low cost per lead for an instant-form campaign, while the CRM shows few qualified meetings. The bot flags the mismatch, checks the available qualified-lead event flow, researches the buyer objection in the ad, and proposes a revised offer and form as a test. The user receives the evidence and a paused draft to review.

## The impressive first experience

Within one session, the user receives a sample daily brief grounded in their own account if connected, or in clearly labeled demo data otherwise. The brief should identify one consequential issue and provide a usable next step. The proof is the link between a campaign result, the sales outcome, and a specific proposed change.

The public demonstration should show a real, permissioned Frontal account or a labeled synthetic account. It should never imply access to a prospect's account or promise that a proposed test will increase pipeline.

## Product boundaries and first build

The first release should be read-only for live accounts, with draft recommendations and a manual approval workflow. It must not launch or pause campaigns, alter budgets, upload customer data, or send messages autonomously. Limit it to one account and one daily brief so the result is useful and the routine's usage is predictable.

Success means the bot reliably produces a brief with accurate account data, cites the source of each finding, detects data failures, and offers an action a media buyer considers worth reviewing. Measure routine completion, approval or edit rate, repeat use, and qualified Frontal conversations.

## Dependencies and feasibility checks

- Verify in a real Grok Bot account that it can use the intended Meta connection and the required read tools. Grok Bot supports reusable skills, routines, and remote MCP connections, but that does not establish this specific integration. [Grok Bot skills and routines](https://docs.grok.com/grok-bot/skills-routines-and-automations), [Grok Bot MCP](https://docs.grok.com/grok-bot/mcp).
- Confirm Meta Ads MCP availability and the account's actual tool permissions. New campaigns are drafted or paused for human review in Meta's documented flow. [Meta Ads MCP server](https://secure.facebook.com/business/tools/ads-mcp-server?locale=en_GB).
- Test the CRM data path and make missing qualified outcomes visible. Meta lead retrieval and qualified-lead feedback are separate integrations. [Meta lead ads](https://business-auth.facebook.com/business/ads/ad-objectives/lead-generation/lead-ads-with-forms).
- Run the bot on several days of known campaign data and compare every finding with Ads Manager and CRM records before calling it ready.

## Relationship to the first idea

The **Meta Ads Operating System** is a hands-on Claude Code and GitHub workflow for building and running campaigns. This Grok Bot is the daily monitoring and decision interface. They can share the same playbook and approval rules while remaining separate lead magnets.
