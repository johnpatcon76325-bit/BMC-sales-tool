export type TabId =
  | 'leads'
  | 'briefs'
  | 'signals'
  | 'followup'
  | 'rfp'
  | 'renewals'

export type ProductFit = 'Control-M' | 'BMC AMI'

export type VerticalMarket =
  | 'Banks'
  | 'Airlines'
  | 'Healthcare'
  | 'Insurance'
  | 'Telecom'
  | 'Retail'
  | 'Manufacturing & Energy'

export type ThemeMode = 'light' | 'dark'

export type LeadStatus = 'New' | 'Contacted' | 'Meeting Set' | 'Skipped'

export type SignalType =
  | 'New CIO/VP Infra Hires'
  | 'M&A Activity'
  | 'Cloud/AI Migrations'
  | 'Competitor Job Postings'

export type RenewalHealth = 'On Track' | 'Watch' | 'At Risk'

export type ChecklistKey =
  | 'Solution Engineer'
  | 'Legal'
  | 'Rev Rec'
  | 'Procurement'
  | 'Champion Touched'

export type RfpCategory =
  | 'Control-M'
  | 'BMC AMI'
  | 'BMC AMI Agentics'
  | 'Security and Governance'
  | 'Post-Split Clarity'

export interface Lead {
  id: string
  contactName: string
  title: string
  company: string
  industry: string
  vertical: VerticalMarket
  productFit: ProductFit
  buyingTrigger: string
  phone: string
  email: string
}

export interface AccountBrief {
  company: string
  snapshot: string
  earningsNews: string[]
  leadership: string[]
  techStack: string[]
  talkingPoints: string[]
  productFocus: ProductFit
}

export interface BuyingSignal {
  id: string
  type: SignalType
  company: string
  headline: string
  detail: string
  productFit: ProductFit
  leadId: string
  dateLabel: string
}

export interface RfpAnswer {
  id: string
  category: RfpCategory
  question: string
  answer: string
  custom?: boolean
}

export interface RenewalDeal {
  id: string
  account: string
  arr: number
  renewalDate: string
  health: RenewalHealth
  objections: string
  nextAction: string
  productFit: ProductFit
}

export interface MapMilestone {
  id: string
  title: string
  owner: string
  targetDate: string
}

export interface FollowUpPack {
  seHandoff: string
  execEmail: string
  milestones: MapMilestone[]
}

export interface DemoState {
  activeTab: TabId
  generationIndex: number
  todayLeadIds: string[]
  extraLeadIds: string[]
  leadStatus: Record<string, LeadStatus>
  leadNotes: Record<string, string>
  briefNotes: Record<string, string>
  selectedBriefCompany: string
  customBriefs: Record<string, AccountBrief>
  reviewedSignalIds: string[]
  followUpNotes: string
  followUpPack: FollowUpPack | null
  mapChecks: Record<string, boolean>
  customRfpAnswers: RfpAnswer[]
  renewalChecks: Record<string, Partial<Record<ChecklistKey, boolean>>>
  renewalNextActions: Record<string, string>
  emailDrafts: Record<string, string>
  accountFilter: string
  verticalFilter: string
}
