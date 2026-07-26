# Source Of Truth Rules

## Primary Sources

1. The Google Doc is the operating manual and version authority.
2. The Google Sheet is the live operational dashboard.
3. The local Excel workbook is a portable snapshot/export of the dashboard.
4. The local HTML file is a front-end view and command cockpit.

## Update Order

For operating-rule changes:

1. Update the Bridge Doc.
2. Update the Version Log tab in the dashboard.
3. Export a fresh Excel snapshot if needed.
4. Update local docs only if the rule affects local workflow.

For daily status changes:

1. Update the Google Sheet dashboard.
2. Capture important decisions or system changes in the Bridge Doc.
3. Use handoff files only when another assistant needs context.

## Conflict Rule

If sources disagree:

1. The latest direct user instruction wins for the current conversation.
2. The Bridge Doc wins for operating rules.
3. The Google Sheet wins for current dashboard state.
4. The newest verified update wins when two dashboard entries conflict.
5. If uncertainty remains, ask the user instead of inventing facts.

