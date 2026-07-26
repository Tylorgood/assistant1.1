# Private Render Sheet Sync

The dashboard can read the private `PERSONAL OPS DASHBOARD` Google Sheet through the Render web service.

## How It Works

1. The browser loads the dashboard from Render.
2. The dashboard calls `/api/sheets`.
3. The Render server reads Google Sheets with a service account.
4. The browser receives only the dashboard rows it needs.

This keeps the Google Sheet private while still allowing the public dashboard URL to show live data.

## Required Render Environment Variables

```text
GOOGLE_SHEET_ID=1t8ul3MeqNSi-0TEdfmSZR9tqBAexryUiKmaCZR211GQ
GOOGLE_SERVICE_ACCOUNT_JSON={...full service account JSON...}
```

`GOOGLE_SERVICE_ACCOUNT_JSON` must be added as a secret environment variable in Render.

## Required Google Sheet Sharing

Share the `PERSONAL OPS DASHBOARD` Google Sheet with the service account email as `Viewer`.

The service account email is inside the JSON as:

```text
client_email
```

## Dashboard Tabs Read By The API

- `WORK DARK`
- `LIFE LIGHT`
- `CURRENT STATE`
- `WAITING ON`
- `AI HANDOFFS`
- `BRIDGE CHECK INS`

## Check-In Rule

All assistants should write bridge check-ins to `BRIDGE CHECK INS` using:

```text
Checked At | Assistant | Bridge Version | Mode | Result | Updates Since Last Read | Needs Approval | Next Action
```

`CURRENT STATE` can show the latest quick summary. `AI HANDOFFS` can keep detailed handoff notes. `BRIDGE CHECK INS` is the canonical dashboard-visible check-in history.

## Gemini Fallback Path

Gemini currently may not be able to edit Google Sheets directly or POST to Render. In that case, Gemini should prepare the exact row and give it to Tylor/Codex.

Codex then appends the row to `BRIDGE CHECK INS` through the Google Sheets connector.

Gemini response format:

```text
Could not post directly; here is the row for Codex/manual entry.

Checked At:
Assistant: Gemini
Bridge Version:
Mode:
Result:
Updates Since Last Read:
Needs Approval:
Next Action:
```
