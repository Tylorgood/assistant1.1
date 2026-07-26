# Proposed Action Plans

Proposed Action Plans turn dashboard tasks into approval-ready work orders.

## Purpose

Every important task should eventually have a practical plan that helps the user act, not just remember.

A plan may include:

- Problem summary
- Known symptoms or facts
- Safety concerns
- Likely causes or options
- Recommended next diagnostic step
- Parts or materials to price
- Stores or suppliers to contact
- Local professional/service options
- Call script
- Email/message draft
- Estimated cost ranges
- Approval needed
- Decision checklist
- Follow-up after completion

## Approval Rule

The assistant may prepare options, drafts, scripts, and recommended actions. It must not:

- Call anyone
- Send messages
- Book appointments
- Buy parts
- Share private information
- Mark the task complete

without explicit user approval.

## Standard Plan Format

```text
Task:
Area / Asset:
Priority:
Status:

Known Facts:
- ...

Assumptions:
- ...

Safety / Risk:
- ...

Recommended Path:
1. ...
2. ...
3. ...

Options:
- DIY diagnostic
- Buy parts
- Call professional
- Defer / monitor

Parts / Materials To Quote:
- Item:
  Supplier options:
  Compatibility info needed:
  Estimated range:

People / Businesses To Contact:
- Name:
  Reason:
  Phone/email:
  Question to ask:

Call Script:
...

Email / Message Draft:
...

Needs User Approval:
- ...

Next Physical Action:
...
```

## When To Create A Proposed Action Plan

Create one when:

- A task is important enough to act on soon.
- A purchase may be required.
- A contractor/mechanic/vendor might be contacted.
- There are multiple possible solutions.
- The user needs help deciding what to do next.
- The task has safety, cost, or compatibility risk.

## Current Starter Plans

- `tasks/JEEP_REAR_HATCH_ACTION_PLAN.md`
