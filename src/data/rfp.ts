import type { RfpAnswer } from '../types'

export const SEED_RFP_ANSWERS: RfpAnswer[] = [
  {
    id: 'rfp-01',
    category: 'Control-M',
    question: 'What is Control-M and which problems does it solve for enterprise operations?',
    answer:
      'Control-M is BMC Software workload automation and orchestration. It schedules, monitors, and restarts application and data workflows across mainframe, distributed, and cloud platforms from one operational view. Teams use it to replace brittle cron and point schedulers, enforce SLAs, and give operators a single place to see what ran, what failed, and what is at risk.',
  },
  {
    id: 'rfp-02',
    category: 'Control-M',
    question: 'How does Control-M handle hybrid workflows that span z/OS, SAP, and AWS?',
    answer:
      'Control-M models jobs and file transfers as a single flow with dependencies, calendars, and SLA rules. A z/OS extract can gate an SAP load, which can gate an AWS data pipeline. Operators restart from the failed step, and audit history stays attached to the business service rather than to a single server.',
  },
  {
    id: 'rfp-03',
    category: 'Control-M',
    question: 'Can Control-M run as SaaS, self-hosted, or both?',
    answer:
      'BMC Software offers Control-M in deployment models that fit enterprise constraints, including SaaS and customer-managed options. The sample talk track is to confirm data residency, agent connectivity, and change-control requirements first, then map the preferred model. Exact packaging should be confirmed with the current BMC Software price list.',
  },
  {
    id: 'rfp-04',
    category: 'BMC AMI',
    question: 'What is BMC AMI and how is it different from Control-M?',
    answer:
      'BMC AMI is the BMC Software mainframe product line for intelligent automation of z/OS operations, data, and performance. Control-M orchestrates cross-platform workflows. BMC AMI focuses on making the mainframe itself easier to operate, tune, recover, and secure. Many accounts use both: Control-M for enterprise batch, AMI for Db2, IMS, and z/OS operations.',
  },
  {
    id: 'rfp-05',
    category: 'BMC AMI',
    question: 'Which BMC AMI capabilities matter most for Db2 operations?',
    answer:
      'Sample positioning: BMC AMI helps Db2 teams manage utilities, performance, change, and recovery with less specialist effort. Typical outcomes are shorter maintenance windows, fewer failed reorgs, and clearer evidence for auditors. Scope the conversation to the customer AMI products already installed versus net-new modules.',
  },
  {
    id: 'rfp-06',
    category: 'BMC AMI Agentics',
    question: 'What is BMC AMI Agentics?',
    answer:
      'BMC AMI Agentics is the BMC Software agentic AI capability for mainframe operations. It is designed to help operators and engineers investigate incidents, follow runbooks, and complete routine z/OS tasks with guided assistance. Position it as an operations copilot that works with BMC AMI data and controls, not as a replacement for the mainframe team.',
  },
  {
    id: 'rfp-07',
    category: 'BMC AMI Agentics',
    question: 'How should we answer an RFP question about AI governance on the mainframe?',
    answer:
      'State that BMC AMI Agentics is intended for operational assistance under customer policy. Access follows existing mainframe security roles, actions remain auditable, and the customer decides which tasks the assistant may suggest or execute. Avoid promising autonomous production changes unless the current product documentation and the deal desk confirm that scope.',
  },
  {
    id: 'rfp-08',
    category: 'Security and Governance',
    question: 'How do Control-M and BMC AMI support audit and segregation of duties?',
    answer:
      'Both product lines are built for regulated operations. Control-M keeps job definitions, run history, and operator actions in an auditable workflow record. BMC AMI products align with mainframe security managers such as RACF for privileged tasks. In an RFP, map each control to the customer framework, for example SOX, PCI, or HIPAA, and attach sample reports rather than generic claims.',
  },
  {
    id: 'rfp-09',
    category: 'Security and Governance',
    question: 'Where does customer data reside, and can we keep processing in region?',
    answer:
      'Residency depends on the deployment model. Customer-managed Control-M and BMC AMI deployments keep operational data in the customer environment. For SaaS, confirm the contracted region, subprocessors, and encryption standards from current BMC Software trust documentation. Do not invent region lists in the RFP response.',
  },
  {
    id: 'rfp-10',
    category: 'Post-Split Clarity',
    question: 'What is the difference between BMC Software and BMC Helix after the split?',
    answer:
      'After the split, BMC Software focuses on Control-M and BMC AMI, including BMC AMI Agentics. BMC Helix is a separate company focused on IT service management and the Helix platform. In BMC Software pursuits, keep the narrative on workload automation and mainframe intelligent automation. Do not position Helix ITSM as a BMC Software product.',
  },
  {
    id: 'rfp-11',
    category: 'Post-Split Clarity',
    question: 'A prospect asked whether Control-M is now a Helix product. How should we reply?',
    answer:
      'Control-M remains a BMC Software product. It is not a BMC Helix offering. If the account also uses Helix for service management, describe an integration conversation, for example incident creation from failed workflows, and keep commercial ownership with the correct vendor.',
  },
  {
    id: 'rfp-12',
    category: 'Control-M',
    question: 'How does Control-M integrate with ServiceNow for failed jobs?',
    answer:
      'Control-M can raise operational events that open or update ServiceNow incidents with job name, application, SLA impact, and run identifiers. The goal is faster triage without asking operators to retype failure context. Confirm the customer ServiceNow version and whether they want automatic incident creation or operator-approved tickets.',
  },
]
