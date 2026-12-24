# BMC Sales Tool

Interactive clickable demo for BMC Software sellers covering the post-split core lines: **Control-M** and **BMC AMI** / **BMC AMI Agentics**.

All companies, contacts, phone numbers, ARR figures, news items, and outreach drafts in this app are **sample data**. The header badge reads `Interactive Demo · Sample Data`.

## What you can click through

1. **Daily 10 Leads**: generate a fresh batch of 10 prospects from a larger sample pool, filter by vertical market (Banks, Airlines, Healthcare, Insurance, Telecom, Retail, Manufacturing and Energy), account, product fit, and status, update lead status, keep notes, and use LinkedIn, Call, and Email actions.
2. **60-Second Briefs**: pick a watched account or generate a structured brief for any company name, then edit and copy rep notes.
3. **Buying Signals**: filter sample triggers, mark them reviewed, add the related lead to today, or draft outreach.
4. **Call-to-Follow-Up**: load sample discovery notes and generate an SE handoff, executive email, and mutual action plan checklist.
5. **RFP Speed-Drafter**: search a sample answer library, match an RFP question, copy answers, and add new Q&As.
6. **Renewals (90-120 Days)**: review sample ARR, health, objections, next actions, and an internal alignment checklist.

Lead statuses, notes, checklist toggles, added RFP answers, theme choice, and other click-through state persist in `localStorage`. The header includes a Light / Dark toggle.

## Run locally

```bash
npm install
npm run dev
```

Then open the local Vite URL shown in the terminal.

## Build

```bash
npm run build
npm run preview
```

## Stack

- React 19
- TypeScript
- Vite

This repository is a front-end demo. It does not connect to CRM, LinkedIn, or BMC production systems.
