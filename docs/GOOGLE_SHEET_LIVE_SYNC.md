# Google Sheet Live Sync

The Render dashboard is a static website. It can read live Google Sheet data only if the data is exposed through one of these paths.

## Option A: Publish Selected Tabs To Web

Fastest path for v1.

1. Open the `PERSONAL OPS DASHBOARD` Google Sheet.
2. Go to `File > Share > Publish to web`.
3. Publish the needed tabs:
   - `WORK DARK`
   - `LIFE LIGHT`
   - `CURRENT STATE`
   - `WAITING ON`
   - `AI HANDOFFS`
   - `BRIDGE CHECK INS`
4. The dashboard reads CSV from Google Sheets using the published tab names.

Tradeoff: published tabs are accessible to anyone who has or discovers the published URL. Do not publish private/sensitive rows.

## Option B: Private API Layer

Best long-term path.

Use the included Node backend on Render with server-side Google credentials. The browser calls `/api/sheets`, and the backend reads the private Google Sheet.

Benefits:

- Keeps the Sheet private.
- Can add write-back with approval rules.
- Can centralize sync logs and validation.

Cost:

- More setup.
- Requires a Google Cloud service account JSON secret in Render.

See `docs/PRIVATE_RENDER_SYNC.md`.

## Current Dashboard Behavior

The dashboard now includes a `Sync Sheet` button and a five-minute auto-refresh. It tries to read:

- `LIFE LIGHT`
- `WORK DARK`
- `CURRENT STATE`
- `WAITING ON`
- `AI HANDOFFS`
- `BRIDGE CHECK INS`

## Bridge Check-In Row Format

Each assistant should append one row after it reads the live Bridge Doc:

```text
Checked At | Assistant | Bridge Version | Mode | Result | Updates Since Last Read | Needs Approval | Next Action
```

Codex heartbeat checks write to the `BRIDGE CHECK INS` tab. Gemini and ChatGPT should use the same columns so the AI Communication Dashboard can show everyone in one shared check-in trail.

`CURRENT STATE` may show the latest quick Bridge snapshot, and `AI HANDOFFS` may hold a detailed handoff log, but `BRIDGE CHECK INS` is the canonical dashboard-visible check-in history.

If the Sheet is not published or accessible, the dashboard keeps using local browser state and clearly reports that sync is unavailable.

If the Render dashboard says `Live sync could not read the Sheet from this browser`, the Sheet is still private from the browser's point of view. Codex may still be able to write through its authorized Google Drive connector, but the static browser page cannot read private Google data without either published tabs or a private API layer.

## Source Of Truth Rule

The Google Sheet remains the live dashboard source of truth. The static dashboard is the phone-friendly visual cockpit.
