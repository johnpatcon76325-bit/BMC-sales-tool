import type { DemoState, LeadStatus, ThemeMode } from '../types'
import { pickDailyLeads } from '../data/leads'

export const STORAGE_KEY = 'bmc-sales-tool-demo-v3'
export const THEME_KEY = 'bmc-sales-tool-theme'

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
    selectedBriefCompany: 'Bank of America',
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
    verticalFilter: 'All Verticals',
  }
}

export function loadState(): DemoState {
  const fallback = createInitialState()
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return fallback
    const parsed = JSON.parse(raw) as Partial<DemoState>
    return {
      ...fallback,
      ...parsed,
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
      todayLeadIds:
        parsed.todayLeadIds && parsed.todayLeadIds.length > 0
          ? parsed.todayLeadIds
          : fallback.todayLeadIds,
      extraLeadIds: parsed.extraLeadIds ?? [],
      reviewedSignalIds: parsed.reviewedSignalIds ?? [],
      customRfpAnswers: parsed.customRfpAnswers ?? [],
      accountFilter: parsed.accountFilter || fallback.accountFilter,
      verticalFilter: parsed.verticalFilter || fallback.verticalFilter,
    }
  } catch {
    return fallback
  }
}

export function saveState(state: DemoState): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
}

export function readStoredTheme(): ThemeMode | null {
  const saved = localStorage.getItem(THEME_KEY)
  return saved === 'light' || saved === 'dark' ? saved : null
}

export function resolveInitialTheme(): ThemeMode {
  const saved = readStoredTheme()
  if (saved) return saved
  if (window.matchMedia('(prefers-color-scheme: dark)').matches) return 'dark'
  return 'light'
}

export function applyTheme(theme: ThemeMode): void {
  document.documentElement.setAttribute('data-theme', theme)
  localStorage.setItem(THEME_KEY, theme)
}
