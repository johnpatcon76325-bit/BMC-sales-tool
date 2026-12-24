import { useEffect, useMemo, useState } from 'react'
import { Briefs } from './components/Briefs'
import { BuyingSignals } from './components/BuyingSignals'
import { DailyLeads } from './components/DailyLeads'
import { EmailDrawer } from './components/EmailDrawer'
import { FollowUp } from './components/FollowUp'
import { Renewals } from './components/Renewals'
import { RfpDrafter } from './components/RfpDrafter'
import { LEAD_BY_ID, pickDailyLeads } from './data/leads'
import { SAMPLE_DISCOVERY_NOTES } from './data/briefs'
import { generateFollowUpPack } from './lib/followup'
import { buildOutreachDraft } from './lib/helpers'
import {
  applyTheme,
  loadState,
  resolveInitialTheme,
  saveState,
} from './lib/storage'
import type {
  AccountBrief,
  ChecklistKey,
  DemoState,
  Lead,
  LeadStatus,
  RfpAnswer,
  TabId,
  ThemeMode,
} from './types'
import './index.css'

const TABS: Array<{ id: TabId; label: string }> = [
  { id: 'leads', label: 'Daily 10 Leads' },
  { id: 'briefs', label: '60-Second Briefs' },
  { id: 'signals', label: 'Buying Signals' },
  { id: 'followup', label: 'Call-to-Follow-Up' },
  { id: 'rfp', label: 'RFP Speed-Drafter' },
  { id: 'renewals', label: 'Renewals' },
]

export default function App() {
  const [state, setState] = useState<DemoState>(() => loadState())
  const [emailLead, setEmailLead] = useState<Lead | null>(null)
  const [theme, setTheme] = useState<ThemeMode>(() => resolveInitialTheme())

  useEffect(() => {
    saveState(state)
  }, [state])

  useEffect(() => {
    applyTheme(theme)
  }, [theme])

  const emailDraft = useMemo(() => {
    if (!emailLead) return ''
    return state.emailDrafts[emailLead.id] ?? buildOutreachDraft(emailLead)
  }, [emailLead, state.emailDrafts])

  function update(patch: Partial<DemoState> | ((current: DemoState) => DemoState)) {
    setState((current) =>
      typeof patch === 'function' ? patch(current) : { ...current, ...patch },
    )
  }

  function generateToday() {
    update((current) => {
      const nextIndex = current.generationIndex + 1
      const leads = pickDailyLeads(nextIndex)
      const leadStatus = { ...current.leadStatus }
      for (const lead of leads) {
        if (!leadStatus[lead.id]) leadStatus[lead.id] = 'New'
      }
      return {
        ...current,
        generationIndex: nextIndex,
        todayLeadIds: leads.map((lead) => lead.id),
        extraLeadIds: [],
        leadStatus,
        accountFilter: 'All Accounts',
        verticalFilter: 'All Verticals',
        activeTab: 'leads',
      }
    })
  }

  function openEmail(lead: Lead) {
    setEmailLead(lead)
    update((current) => {
      if (current.emailDrafts[lead.id]) return current
      return {
        ...current,
        emailDrafts: {
          ...current.emailDrafts,
          [lead.id]: buildOutreachDraft(lead),
        },
      }
    })
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand-row">
          <div className="brand">
            <span className="brand-mark" aria-hidden="true">
              BMC
            </span>
            <div>
              <p className="brand-kicker">BMC Software</p>
              <h1>BMC Sales Tool</h1>
            </div>
          </div>
          <div className="header-actions">
            <span className="demo-badge">Interactive Demo · Sample Data</span>
            <div className="theme-toggle" role="group" aria-label="Color theme">
              <button
                type="button"
                className={theme === 'light' ? 'theme-btn is-active' : 'theme-btn'}
                onClick={() => setTheme('light')}
              >
                Light
              </button>
              <button
                type="button"
                className={theme === 'dark' ? 'theme-btn is-active' : 'theme-btn'}
                onClick={() => setTheme('dark')}
              >
                Dark
              </button>
            </div>
          </div>
        </div>
        <nav className="tabs" aria-label="Primary">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              className={state.activeTab === tab.id ? 'tab is-active' : 'tab'}
              onClick={() => update({ activeTab: tab.id })}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </header>

      <main className="workspace">
        {state.activeTab === 'leads' ? (
          <DailyLeads
            todayLeadIds={state.todayLeadIds}
            extraLeadIds={state.extraLeadIds}
            leadStatus={state.leadStatus}
            leadNotes={state.leadNotes}
            accountFilter={state.accountFilter}
            verticalFilter={state.verticalFilter}
            onAccountFilterChange={(account) => update({ accountFilter: account })}
            onVerticalFilterChange={(vertical) =>
              update({ verticalFilter: vertical, accountFilter: 'All Accounts' })
            }
            onGenerate={generateToday}
            onStatusChange={(leadId: string, status: LeadStatus) =>
              update((current) => ({
                ...current,
                leadStatus: { ...current.leadStatus, [leadId]: status },
              }))
            }
            onNoteChange={(leadId, note) =>
              update((current) => ({
                ...current,
                leadNotes: { ...current.leadNotes, [leadId]: note },
              }))
            }
            onEmail={openEmail}
          />
        ) : null}

        {state.activeTab === 'briefs' ? (
          <Briefs
            selectedCompany={state.selectedBriefCompany}
            customBriefs={state.customBriefs}
            notes={state.briefNotes}
            onSelectCompany={(company) => update({ selectedBriefCompany: company })}
            onSaveCustomBrief={(brief: AccountBrief) =>
              update((current) => ({
                ...current,
                customBriefs: { ...current.customBriefs, [brief.company]: brief },
                selectedBriefCompany: brief.company,
              }))
            }
            onNoteChange={(company, note) =>
              update((current) => ({
                ...current,
                briefNotes: { ...current.briefNotes, [company]: note },
              }))
            }
          />
        ) : null}

        {state.activeTab === 'signals' ? (
          <BuyingSignals
            reviewedSignalIds={state.reviewedSignalIds}
            onMarkReviewed={(signalId) =>
              update((current) => ({
                ...current,
                reviewedSignalIds: current.reviewedSignalIds.includes(signalId)
                  ? current.reviewedSignalIds
                  : [...current.reviewedSignalIds, signalId],
              }))
            }
            onAddToLeads={(leadId) =>
              update((current) => {
                const already =
                  current.todayLeadIds.includes(leadId) ||
                  current.extraLeadIds.includes(leadId)
                return {
                  ...current,
                  extraLeadIds: already
                    ? current.extraLeadIds
                    : [...current.extraLeadIds, leadId],
                  leadStatus: {
                    ...current.leadStatus,
                    [leadId]: current.leadStatus[leadId] ?? 'New',
                  },
                  activeTab: 'leads',
                }
              })
            }
            onDraftOutreach={openEmail}
            leadLookup={(leadId) => LEAD_BY_ID[leadId]}
          />
        ) : null}

        {state.activeTab === 'followup' ? (
          <FollowUp
            notes={state.followUpNotes}
            pack={state.followUpPack}
            mapChecks={state.mapChecks}
            onNotesChange={(value) => update({ followUpNotes: value })}
            onLoadSample={() => update({ followUpNotes: SAMPLE_DISCOVERY_NOTES })}
            onGenerate={() =>
              update((current) => ({
                ...current,
                followUpPack: generateFollowUpPack(current.followUpNotes),
                mapChecks: {},
              }))
            }
            onPackChange={(pack) => update({ followUpPack: pack })}
            onToggleMilestone={(id) =>
              update((current) => ({
                ...current,
                mapChecks: { ...current.mapChecks, [id]: !current.mapChecks[id] },
              }))
            }
          />
        ) : null}

        {state.activeTab === 'rfp' ? (
          <RfpDrafter
            customAnswers={state.customRfpAnswers}
            onAddAnswer={(answer: RfpAnswer) =>
              update((current) => ({
                ...current,
                customRfpAnswers: [...current.customRfpAnswers, answer],
              }))
            }
          />
        ) : null}

        {state.activeTab === 'renewals' ? (
          <Renewals
            checks={state.renewalChecks}
            nextActions={state.renewalNextActions}
            onToggle={(dealId: string, key: ChecklistKey) =>
              update((current) => {
                const existing = current.renewalChecks[dealId] ?? {}
                return {
                  ...current,
                  renewalChecks: {
                    ...current.renewalChecks,
                    [dealId]: { ...existing, [key]: !existing[key] },
                  },
                }
              })
            }
            onNextActionChange={(dealId, value) =>
              update((current) => ({
                ...current,
                renewalNextActions: {
                  ...current.renewalNextActions,
                  [dealId]: value,
                },
              }))
            }
          />
        ) : null}
      </main>

      <footer className="footer">
        BMC Sales Tool interactive demo. All companies, contacts, phone numbers,
        ARR figures, and news items are sample data for click-through training.
      </footer>

      {emailLead ? (
        <EmailDrawer
          lead={emailLead}
          draft={emailDraft}
          onDraftChange={(value) =>
            update((current) => ({
              ...current,
              emailDrafts: { ...current.emailDrafts, [emailLead.id]: value },
            }))
          }
          onClose={() => setEmailLead(null)}
        />
      ) : null}
    </div>
  )
}
