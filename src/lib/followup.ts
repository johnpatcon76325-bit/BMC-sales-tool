import type { FollowUpPack } from '../types'
import { addDaysIso } from './helpers'

function firstLineMatch(notes: string, pattern: RegExp, fallback: string): string {
  const match = notes.match(pattern)
  return match?.[1]?.trim() || fallback
}

export function generateFollowUpPack(notes: string): FollowUpPack {
  const company = firstLineMatch(
    notes,
    /(?:call with|account:|company:)\s*([A-Z][A-Za-z0-9&.,' ]{2,60})/i,
    'the account',
  )
  const attendees = firstLineMatch(notes, /Attendees:\s*(.+)/i, 'the buying committee')
  const pain = firstLineMatch(notes, /Pain:\s*(.+)/i, 'overnight SLAs and operational risk')
  const nextStep = firstLineMatch(
    notes,
    /Next step:\s*(.+)/i,
    'an SE deep dive and a security review',
  )
  const productHint = /AMI|mainframe|Db2|z\/OS/i.test(notes)
    ? 'Control-M and BMC AMI'
    : 'Control-M'

  const seHandoff = `SE Handoff Summary (sample)
Account: ${company}
Attendees: ${attendees}
Primary pain: ${pain}
Recommended focus: ${productHint}
Discovery notes:
${notes.trim()}

SE asks:
1. Confirm current scheduler and mainframe tooling, including any split Control-M estates.
2. Map the critical path jobs that protect the stated SLA.
3. Identify security reviewers and required audit extracts.
4. Propose a workshop agenda for ${nextStep}.`

  const execEmail = `Subject: Follow-up from our discovery conversation

Hello,

Thank you for the time with ${attendees}. We heard that ${pain}.

BMC Software can help with ${productHint}: Control-M for cross-platform workflow SLAs, and BMC AMI when z/OS operations, Db2, or operator guidance are in scope. After the split, these remain BMC Software products, separate from BMC Helix.

Proposed next step: ${nextStep}.

I will send a short mutual action plan with owners and dates so both teams can track the evaluation.

Best regards
BMC Software Account Team
Sample follow-up for the interactive demo`

  return {
    seHandoff,
    execEmail,
    milestones: [
      {
        id: 'map-1',
        title: 'Confirm technical stakeholders and current tooling inventory',
        owner: 'Account Executive',
        targetDate: addDaysIso(3),
      },
      {
        id: 'map-2',
        title: 'SE deep dive on critical path jobs and SLA evidence',
        owner: 'Solution Engineer',
        targetDate: addDaysIso(7),
      },
      {
        id: 'map-3',
        title: 'Security and governance review packet',
        owner: 'Solution Engineer',
        targetDate: addDaysIso(12),
      },
      {
        id: 'map-4',
        title: 'Commercial options and procurement path',
        owner: 'Account Executive',
        targetDate: addDaysIso(18),
      },
      {
        id: 'map-5',
        title: 'Mutual close plan review with champion',
        owner: 'Champion',
        targetDate: addDaysIso(25),
      },
    ],
  }
}
