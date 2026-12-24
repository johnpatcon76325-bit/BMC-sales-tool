import type { DemoState, LeadStatus } from '../types'
import { FEATURED_ACCOUNT, LEAD_BY_ID, pickDailyLeads } from '../data/leads'

export const STORAGE_KEY = 'bmc-sales-tool-demo-v2'

export function createInitialState(): DemoState {
  const today = pickDailyLeads(0)
  const leadStatus: Record<string, LeadStatus> = {}
  for (const lead of today) {
    leadStatus[lead.id] = 'New'
  }

  return {
    activeTab: 'leads',
    generationIndex: 0,
    todayLeadIds: today.map((lead) => lead.id),
    extraLeadIds: [],
    leadStatus,
    leadNotes: {},
    briefNotes: {},
    selectedBriefCompany: 'Lakeshore Financial Group',
    customBriefs: {},
    reviewedSignalIds: [],
    followUpNotes: '',
    followUpPack: null,
    mapChecks: {},
    customRfpAnswers: [],
    renewalChecks: {},
    renewalNextActions: {},
    emailDrafts: {},
    accountFilter: 'All Accounts',
  }
}

export function loadState(): DemoState {
  const fallback = createInitialState()
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return fallback
    const parsed = JSON.parse(raw) as Partial<DemoState>
    const storedIds =
      parsed.todayLeadIds && parsed.todayLeadIds.length > 0
        ? parsed.todayLeadIds
        : fallback.todayLeadIds
    const hasFeaturedAccount = storedIds.some(
      (id) => LEAD_BY_ID[id]?.company === FEATURED_ACCOUNT,
    )
    const todayLeadIds = hasFeaturedAccount
      ? storedIds
      : pickDailyLeads(parsed.generationIndex ?? 0).map((lead) => lead.id)

    return {
      ...fallback,
      ...parsed,
      todayLeadIds,
      leadStatus: { ...fallback.leadStatus, ...parsed.leadStatus },
      leadNotes: { ...fallback.leadNotes, ...parsed.leadNotes },
      briefNotes: { ...fallback.briefNotes, ...parsed.briefNotes },
      customBriefs: { ...fallback.customBriefs, ...parsed.customBriefs },
      mapChecks: { ...fallback.mapChecks, ...parsed.mapChecks },
      renewalChecks: { ...fallback.renewalChecks, ...parsed.renewalChecks },
      renewalNextActions: {
        ...fallback.renewalNextActions,
        ...parsed.renewalNextActions,
      },
      emailDrafts: { ...fallback.emailDrafts, ...parsed.emailDrafts },
      extraLeadIds: parsed.extraLeadIds ?? [],
      reviewedSignalIds: parsed.reviewedSignalIds ?? [],
      customRfpAnswers: parsed.customRfpAnswers ?? [],
      accountFilter: parsed.accountFilter || fallback.accountFilter,
    }
  } catch {
    return fallback
  }
}

export function saveState(state: DemoState): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
}
