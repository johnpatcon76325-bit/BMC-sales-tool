import type { AccountBrief, ProductFit } from '../types'
import { LEAD_POOL } from './leads'

const BRIEF_LIBRARY: Record<string, AccountBrief> = {
  'Bank of America': {
    company: 'Bank of America',
    productFocus: 'Control-M',
    snapshot:
      'Sample snapshot: Global bank with payments, cards, markets, and consumer platforms. Overnight posting, ACH, and risk batch still depend on z/OS, with a growing AWS analytics estate beside the mainframe.',
    earningsNews: [
      'Sample: Operations commentary highlighted payments reliability and overnight processing resilience.',
      'Sample: Technology updates referenced hybrid cloud work that still consumes mainframe extracts before market open.',
    ],
    leadership: [
      'Sample: Michael Brennan, VP IT Operations, owns cross-platform batch calendars.',
      'Sample: Angela Ruiz, Director of Mainframe Operations, is sponsoring Db2 and IMS window stability.',
      'Sample: Priyanka Shah, Director of Batch Automation, owns restart and SLA recovery on the ACH path.',
      'Sample: Karen Holt, VP Infrastructure, is funding mainframe resilience ahead of the next exam cycle.',
    ],
    techStack: ['z/OS', 'Db2', 'IMS', 'Control-M', 'BMC AMI', 'AWS', 'ServiceNow'],
    talkingPoints: [
      'Ask Michael how many batch calendars still sit between payments, cards, and risk, and where the morning SLA slips.',
      'Show Priyanka Control-M restart-from-failure on the ACH critical path, with audit history attached to the business service.',
      'If Angela or Karen steer to Db2 utilities or exam evidence, bring BMC AMI Ops and recovery into the same conversation.',
    ],
  },
  'Lakeshore Financial Group': {
    company: 'Lakeshore Financial Group',
    productFocus: 'Control-M',
    snapshot:
      'Sample snapshot: Super-regional bank with core deposits, commercial lending, and a Chicago operations hub. Nightly batch still posts ACH, cards, and general ledger on z/OS.',
    earningsNews: [
      'Sample: Management cited digital channel growth and a core banking upgrade in the last earnings call.',
      'Sample: Operations commentary mentioned tighter overnight SLAs after two delayed posting mornings.',
    ],
    leadership: [
      'Sample: Priya Shah remains VP Infrastructure and owns batch operations.',
      'Sample: Marcus Chen, Director of Mainframe Operations, is sponsoring Db2 utility stability.',
    ],
    techStack: ['z/OS', 'Db2', 'IMS', 'Control-M (partial estate)', 'ServiceNow', 'AWS landing zone'],
    talkingPoints: [
      'Ask how Lakeshore will keep the 6 a.m. posting SLA while two Control-M calendars stay out of sync.',
      'Offer a Control-M consolidation view that shows core banking, cards, and cloud extracts on one SLA board.',
      'If the conversation shifts to Db2 utilities, bring BMC AMI Ops in as the mainframe health companion to Control-M.',
    ],
  },
  'Harborline Mutual': {
    company: 'Harborline Mutual',
    productFocus: 'Control-M',
    snapshot:
      'Sample snapshot: National P&C carrier modernizing claims on AWS while policy admin and actuarial extracts remain on the mainframe.',
    earningsNews: [
      'Sample: Combined ratio improved, and leadership flagged claims cycle time as a 2027 priority.',
      'Sample: A technology note described hybrid cloud as the target architecture, not a full mainframe exit.',
    ],
    leadership: [
      'Sample: Elena Vasquez is CIO and owns the claims cutover.',
      'Sample: Jonah Blake, VP Data Engineering, owns actuarial pipelines into Snowflake.',
    ],
    techStack: ['z/OS', 'Db2', 'AWS', 'Snowflake', 'Policy admin suite', 'ServiceNow'],
    talkingPoints: [
      'Lead with Control-M as the SLA layer between overnight mainframe extracts and the new claims platform.',
      'Ask Jonah where actuarial jobs fail today and whether restart requires a full pipeline rerun.',
      'Clarify that BMC Software, not BMC Helix, owns Control-M if procurement mixes vendor names after the split.',
    ],
  },
  'Meridian Health System': {
    company: 'Meridian Health System',
    productFocus: 'BMC AMI',
    snapshot:
      'Sample snapshot: Multi-state health system consolidating three hospital data centers. Clinical billing and eligibility still settle on z/OS.',
    earningsNews: [
      'Sample: Capital plan includes data center consolidation and a cyber resilience program.',
      'Sample: Internal audit raised change-control findings on clinical billing databases.',
    ],
    leadership: [
      'Sample: Amina Rahman is CIO and reports consolidation progress to the board.',
      'Sample: Chris Delgado, Director of Mainframe Operations, owns Db2 change and recovery.',
    ],
    techStack: ['z/OS', 'Db2', 'Epic interfaces', 'RACF', 'BMC AMI (partial)', 'ServiceNow'],
    talkingPoints: [
      'Open with BMC AMI as the stability plan while Meridian consolidates data centers.',
      'Tie Chris Delgado to AMI change and recovery evidence for the HIPAA audit findings.',
      'Offer BMC AMI Agentics as a way to shorten onboarding for newer mainframe operators.',
    ],
  },
  'Pacific Crest Airlines': {
    company: 'Pacific Crest Airlines',
    productFocus: 'Control-M',
    snapshot:
      'Sample snapshot: West Coast passenger and cargo carrier. Irregular operations expose weak handoffs between reservation, crew, and inventory jobs.',
    earningsNews: [
      'Sample: Unit revenue commentary highlighted operational reliability as a customer metric.',
      'Sample: IT disclosed a summer schedule load that depends on overnight inventory extracts.',
    ],
    leadership: [
      'Sample: Sofia Lindstrom is the new VP Infrastructure.',
      'Sample: David Okonkwo leads data engineering for revenue management.',
    ],
    techStack: ['z/OS', 'SAP', 'AWS', 'ServiceNow', 'Crew management suite'],
    talkingPoints: [
      'Show Control-M event-driven flows that open ServiceNow incidents when reservation handoffs fail.',
      'Ask David how inventory files reach the revenue lake today and where the summer load is at risk.',
      'Position BMC Software Control-M separately from any Helix service desk the airline may already run.',
    ],
  },
  'Summit Telecom': {
    company: 'Summit Telecom',
    productFocus: 'BMC AMI',
    snapshot:
      'Sample snapshot: National wireless and fiber operator. Mediation and prepaid billing still run on z/OS through traffic spikes.',
    earningsNews: [
      'Sample: New CIO Hannah Cho committed to modernization without a near-term mainframe exit.',
      'Sample: Prepaid traffic spikes caused mediation overruns in the last two quarters.',
    ],
    leadership: [
      'Sample: Hannah Cho started as CIO with a 100-day operations review.',
      'Sample: Luis Ortega, Director of Mainframe Operations, owns mediation batch.',
    ],
    techStack: ['z/OS', 'Db2', 'Mediation platform', 'AWS analytics', 'BMC AMI Ops'],
    talkingPoints: [
      'Congratulate Cho and ask what evidence she needs that z/OS can stay stable during modernization.',
      'Lead with BMC AMI Ops for mediation overruns, then introduce AMI Agentics for operator guidance.',
      'Keep Control-M in reserve if Summit also wants cross-platform job governance.',
    ],
  },
  'Oak and Vine Retail': {
    company: 'Oak and Vine Retail',
    productFocus: 'Control-M',
    snapshot:
      'Sample snapshot: National specialty retailer with SAP, warehouse systems, and store pricing. Holiday peak exposed brittle cron chains.',
    earningsNews: [
      'Sample: Holiday commentary mentioned a missed price-file window before a promotion.',
      'Sample: Management is funding supply chain visibility on AWS ahead of next peak.',
    ],
    leadership: [
      'Sample: Rebecca Flynn, VP Infrastructure, owns store and SAP operations.',
      'Sample: Nathan Brooks, VP Data Engineering, owns demand forecasting jobs.',
    ],
    techStack: ['SAP', 'AWS Glue', 'Store pricing engine', 'cron', 'ServiceNow'],
    talkingPoints: [
      'Ask Rebecca which holiday job chain failed first and how long recovery took.',
      'Position Control-M as the replacement for cron across SAP, warehouse, and pricing.',
      'Show Nathan dependency-aware starts so forecasting waits for POS close files.',
    ],
  },
}

function hashName(value: string): number {
  let hash = 0
  for (let i = 0; i < value.length; i += 1) {
    hash = (hash * 31 + value.charCodeAt(i)) >>> 0
  }
  return hash
}

export function listBriefCompanies(): string[] {
  const names = new Set(LEAD_POOL.map((lead) => lead.company))
  return Array.from(names).sort((a, b) => a.localeCompare(b))
}

export function getBriefForCompany(company: string): AccountBrief {
  const trimmed = company.trim()
  if (BRIEF_LIBRARY[trimmed]) {
    return BRIEF_LIBRARY[trimmed]
  }

  const match = LEAD_POOL.find(
    (lead) => lead.company.toLowerCase() === trimmed.toLowerCase(),
  )
  if (match && BRIEF_LIBRARY[match.company]) {
    return BRIEF_LIBRARY[match.company]
  }

  return generateBrief(trimmed || 'Sample Account')
}

export function generateBrief(company: string): AccountBrief {
  const hash = hashName(company.toLowerCase())
  const productFocus: ProductFit = hash % 2 === 0 ? 'Control-M' : 'BMC AMI'
  const stacks = [
    ['z/OS', 'Db2', 'AWS', 'ServiceNow'],
    ['SAP', 'z/OS', 'Azure', 'Control-M agents'],
    ['Db2', 'IMS', 'RACF', 'BMC AMI Ops'],
    ['AWS', 'Snowflake', 'ServiceNow', 'Mainframe extracts'],
  ]
  const techStack = stacks[hash % stacks.length]

  return {
    company,
    productFocus,
    snapshot: `Sample snapshot: ${company} is treated as an enterprise account with hybrid operations. Core systems of record still depend on overnight batch, and leadership is under pressure to publish a modernization plan without disrupting close, claims, or customer channels.`,
    earningsNews: [
      `Sample: ${company} last discussed operating efficiency and platform resilience with investors.`,
      `Sample: A technology update referenced cloud migration work that still depends on mainframe or ERP extracts.`,
    ],
    leadership: [
      `Sample: A new or recently expanded infrastructure leader at ${company} owns the 2027 operations roadmap.`,
      'Sample: Mainframe and data engineering directors remain the day-to-day technical buyers.',
    ],
    techStack,
    talkingPoints:
      productFocus === 'Control-M'
        ? [
            `Ask ${company} where overnight SLAs slip today across ERP, mainframe, and cloud jobs.`,
            'Position Control-M as one orchestration layer with restart, audit, and SLA prediction.',
            'If the buyer mentions Helix, clarify that Control-M is a BMC Software product after the split.',
          ]
        : [
            `Ask ${company} how mainframe skills and Db2 windows are holding up during modernization.`,
            'Position BMC AMI for operations, recovery, and performance on z/OS.',
            'Introduce BMC AMI Agentics as guided assistance for operators, with customer-controlled governance.',
          ],
  }
}

export const SAMPLE_DISCOVERY_NOTES = `Discovery call with Lakeshore Financial Group.
Attendees: Priya Shah, VP Infrastructure, and Marcus Chen, Director of Mainframe Operations.
Pain: batch windows are slipping past the 6 a.m. SLA on z/OS after the core banking upgrade.
Current state: Control-M is live in two data centers with inconsistent calendars. Db2 utilities are consuming more CPU after the z/OS refresh.
Interest: Control-M calendar consolidation plus AMI Ops coverage before peak tax season.
Security: they will need RACF alignment and an audit extract for internal exam prep.
Next step: SE deep dive on workload automation and a security review.
Target: Q1 production cutover for the consolidated calendars.
Risk: procurement will ask for a 3-year commercial flatten.`
