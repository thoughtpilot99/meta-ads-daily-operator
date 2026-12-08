# Optional Meta MCP compatibility check

The dependable v1 path is CSV. A live connection is optional and must be verified in the user's own Grok Bot and Meta account. Grok Bot documents remote MCP support, but Meta's public Ads MCP page names ChatGPT, Claude, and Perplexity as supported clients. Do not state that Grok-to-Meta is supported until the exact account connection works.

## Check safely

1. Use a test or low-risk ad account for the first connection attempt. Start from Grok Bot's supported custom connector flow and Meta's published remote endpoint, `https://mcp.facebook.com/ads`.
2. Authenticate with Meta's own sign-in flow. Do not create or paste a Meta developer token for this pack.
3. Ask Grok to list available tools without calling any campaign mutation tool. Confirm the selected business/ad account, currency, time zone, and a recent reporting result using a clearly read-only tool.
4. If the connector offers permission controls, restrict them to read-only. If write tools remain callable, tool annotations are unclear, or account identity cannot be verified, disconnect and use CSV exports instead.
5. Compare a known reporting window with Ads Manager and the CRM CSV. Record the account, dates, and discrepancies in a private verification note.

Do not create a paused draft as a connectivity test. Do not launch, edit, pause, change budgets, upload customer data, or send events from this Bot. Meta documents campaigns created by agents as drafts/paused by default, but this pack's contract remains read-only.

## No credentials in Git

Meta sign-in belongs to the user's connector account. This repo has no `.env` or token field. Never commit browser exports, `mcp_credentials.json`, access tokens, or account data. When the compatibility check fails, keep using the CSV workflow; do not add a third-party Meta bridge in v1.
