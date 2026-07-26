# Personal Ops Platform

This repository hosts the Personal Ops dashboard system.

## Live Artifacts

- Bridge Doc: https://docs.google.com/document/d/1B-sUw4dEeQMGfEjL4k6zZZDCeFBjGarkffOCO-qe5fE/edit
- Google Sheet Dashboard: https://docs.google.com/spreadsheets/d/1t8ul3MeqNSi-0TEdfmSZR9tqBAexryUiKmaCZR211GQ/edit

## Dashboards

- `dashboard/index.html` - AI communication dashboard.
- `dashboard/visual-ops.html` - user-facing Home/Shop visual ops dashboard.
- `dashboard/visual-ops.html` includes a `Sync Sheet` button for published Google Sheet tab reads.
- `tasks/` contains approval-ready proposed action plans linked from dashboard tasks.

For Render Static Site deployment:

- Runtime: Node
- Build command: `npm install`
- Start command: `npm start`
- Required secret env var: `GOOGLE_SERVICE_ACCOUNT_JSON`

After deployment, open:

```text
/visual-ops.html
```

## Source Of Truth

- Google Doc owns operating rules and bridge version.
- Google Sheet owns live dashboard state.
- This repo owns the deployable HTML dashboard and assistant instruction files.

See `docs/GOOGLE_SHEET_LIVE_SYNC.md` for live sync options.
See `docs/PRIVATE_RENDER_SYNC.md` for private Render-to-Google-Sheets sync.
See `docs/PROPOSED_ACTION_PLANS.md` for the task-to-solution workflow.

## Current Operating Rule

Before bridge-related work, every assistant must read the live Bridge Doc and use the highest visible version number as the active operating standard. If live access is unavailable, the assistant must say so clearly and request connection or a current excerpt.
