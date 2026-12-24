import type { BuyingSignal } from '../types'

export const BUYING_SIGNALS: BuyingSignal[] = [
  {
    id: 'sig-01',
    type: 'New CIO/VP Infra Hires',
    company: 'Summit Telecom',
    headline: 'Hannah Cho named CIO with a mainframe modernization mandate',
    detail:
      'Sample signal: Cho joined from a national carrier and told investors Summit will modernize operations without exiting z/OS in the next planning cycle.',
    productFit: 'BMC AMI',
    leadId: 'lead-09',
    dateLabel: '2 days ago',
  },
  {
    id: 'sig-02',
    type: 'New CIO/VP Infra Hires',
    company: 'Pacific Crest Airlines',
    headline: 'Sofia Lindstrom appointed VP Infrastructure',
    detail:
      'Sample signal: Lindstrom owns reservation, crew, and airport systems. Her first 100-day plan cites fewer overnight handoff failures.',
    productFit: 'Control-M',
    leadId: 'lead-07',
    dateLabel: '4 days ago',
  },
  {
    id: 'sig-03',
    type: 'M&A Activity',
    company: 'Cascade Care Network',
    headline: 'Cascade closes two regional lab acquisitions',
    detail:
      'Sample signal: Result feeds and billing extracts now run on three calendars. Integration PMO asked for a 90-day operational control plan.',
    productFit: 'Control-M',
    leadId: 'lead-16',
    dateLabel: '1 day ago',
  },
  {
    id: 'sig-04',
    type: 'M&A Activity',
    company: 'Beacon Fiber Networks',
    headline: 'Beacon agrees to acquire a regional ISP',
    detail:
      'Sample signal: Duplicate provisioning and billing jobs will overlap for two quarters. Infrastructure is mapping a single orchestration estate.',
    productFit: 'Control-M',
    leadId: 'lead-26',
    dateLabel: '6 days ago',
  },
  {
    id: 'sig-05',
    type: 'Cloud/AI Migrations',
    company: 'Harborline Mutual',
    headline: 'Claims platform cutover to AWS begins in Q1',
    detail:
      'Sample signal: Overnight mainframe extracts remain on the critical path. Architecture wants SLA-aware workflow across z/OS and AWS.',
    productFit: 'Control-M',
    leadId: 'lead-03',
    dateLabel: '3 days ago',
  },
  {
    id: 'sig-06',
    type: 'Cloud/AI Migrations',
    company: 'Apex Clearing Bank',
    headline: 'Risk reporting migration to AWS enters build phase',
    detail:
      'Sample signal: Settlement files must land before market open. Data engineering asked for restartable, audited file movement.',
    productFit: 'Control-M',
    leadId: 'lead-28',
    dateLabel: '5 days ago',
  },
  {
    id: 'sig-07',
    type: 'Cloud/AI Migrations',
    company: 'Horizon Wireless',
    headline: 'Mainframe ops team pilots an AI assistant for incident triage',
    detail:
      'Sample signal: After-hours pages rose after two senior operators left. Horizon is evaluating BMC AMI Agentics for guided operations.',
    productFit: 'BMC AMI',
    leadId: 'lead-20',
    dateLabel: 'Today',
  },
  {
    id: 'sig-08',
    type: 'Competitor Job Postings',
    company: 'Oak and Vine Retail',
    headline: 'Job post seeks enterprise scheduler replacement lead',
    detail:
      'Sample signal: The posting names cron, Autosys, and SAP job chains as current tools and asks for hybrid cloud orchestration experience.',
    productFit: 'Control-M',
    leadId: 'lead-11',
    dateLabel: '2 days ago',
  },
  {
    id: 'sig-09',
    type: 'Competitor Job Postings',
    company: 'Northbridge National Bank',
    headline: 'Hiring Db2 performance engineer with AMI or equivalent skills',
    detail:
      'Sample signal: The role owns utility windows, reorgs, and exam evidence. The posting mentions intelligent mainframe automation.',
    productFit: 'BMC AMI',
    leadId: 'lead-14',
    dateLabel: '7 days ago',
  },
  {
    id: 'sig-10',
    type: 'New CIO/VP Infra Hires',
    company: 'Continental Skyways',
    headline: 'Julia Moreau starts as CIO after holiday disruption',
    detail:
      'Sample signal: Moreau was hired to replace a legacy scheduler and publish a hybrid operations roadmap in the first quarter.',
    productFit: 'Control-M',
    leadId: 'lead-25',
    dateLabel: '8 days ago',
  },
  {
    id: 'sig-11',
    type: 'M&A Activity',
    company: 'Meridian Health System',
    headline: 'Meridian consolidates three hospital data centers',
    detail:
      'Sample signal: Clinical billing stays on z/OS during the consolidation. The board requested a resilience and cost plan.',
    productFit: 'BMC AMI',
    leadId: 'lead-05',
    dateLabel: '3 days ago',
  },
  {
    id: 'sig-12',
    type: 'Competitor Job Postings',
    company: 'Lakeshore Financial Group',
    headline: 'Workload automation architect role opened in Chicago',
    detail:
      'Sample signal: The posting asks for Control-M or equivalent, multi-calendar governance, and core banking batch SLAs.',
    productFit: 'Control-M',
    leadId: 'lead-01',
    dateLabel: 'Yesterday',
  },
]
