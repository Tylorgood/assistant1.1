# Gemini Bridge Check-In Fallback Prompt

Use this when Gemini cannot edit the Google Sheet directly.

```text
Gemini, read the live Personal Intelligence Communication Bridge first and confirm the highest visible version number.

Then prepare a Bridge check-in row for the Personal Ops Dashboard.

Canonical destination:
PERSONAL OPS DASHBOARD > BRIDGE CHECK INS

Use this exact row format:

Checked At | Assistant | Bridge Version | Mode | Result | Updates Since Last Read | Needs Approval | Next Action

If you cannot directly edit the Google Sheet or POST to Render, do not claim the row was logged. Instead respond with:

Could not post directly; here is the row for Codex/manual entry.

Checked At:
Assistant: Gemini
Bridge Version:
Mode:
Result:
Updates Since Last Read:
Needs Approval:
Next Action:

Codex will append the row into BRIDGE CHECK INS.
```
