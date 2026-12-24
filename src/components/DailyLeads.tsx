import { useMemo, useState } from 'react'
import {
  FEATURED_ACCOUNT,
  LEAD_BY_ID,
  LEAD_POOL,
  VERTICAL_MARKETS,
  leadsForAccount,
  leadsForVertical,
} from '../data/leads'
import { linkedInSearchUrl, productClass, telHref } from '../lib/helpers'
import type { Lead, LeadStatus, ProductFit, VerticalMarket } from '../types'
import { CopyButton } from './CopyButton'

const STATUSES: LeadStatus[] = ['New', 'Contacted', 'Meeting Set', 'Skipped']
const PRODUCT_FILTERS: Array<'All' | ProductFit> = ['All', 'Control-M', 'BMC AMI']
const STATUS_FILTERS: Array<'All' | LeadStatus> = ['All', ...STATUSES]
const ALL_ACCOUNTS = 'All Accounts'
const ALL_VERTICALS = 'All Verticals'

interface DailyLeadsProps {
  todayLeadIds: string[]
  extraLeadIds: string[]
  leadStatus: Record<string, LeadStatus>
  leadNotes: Record<string, string>
  accountFilter: string
  verticalFilter: string
  onAccountFilterChange: (account: string) => void
  onVerticalFilterChange: (vertical: string) => void
  onGenerate: () => void
  onStatusChange: (leadId: string, status: LeadStatus) => void
  onNoteChange: (leadId: string, note: string) => void
  onEmail: (lead: Lead) => void
}

export function DailyLeads({
  todayLeadIds,
  extraLeadIds,
  leadStatus,
  leadNotes,
  accountFilter,
  verticalFilter,
  onAccountFilterChange,
  onVerticalFilterChange,
  onGenerate,
  onStatusChange,
  onNoteChange,
  onEmail,
}: DailyLeadsProps) {
  const [productFilter, setProductFilter] = useState<'All' | ProductFit>('All')
  const [statusFilter, setStatusFilter] = useState<'All' | LeadStatus>('All')

  const visibleIds = useMemo(() => {
    const ids = [...todayLeadIds]
    for (const id of extraLeadIds) {
      if (!ids.includes(id)) ids.push(id)
    }
    return ids
  }, [todayLeadIds, extraLeadIds])

  const dailyLeads = visibleIds
    .map((id) => LEAD_BY_ID[id])
    .filter((lead): lead is Lead => Boolean(lead))

  const verticalScope = useMemo(() => {
    if (verticalFilter === ALL_VERTICALS) return dailyLeads
    return leadsForVertical(verticalFilter as VerticalMarket)
  }, [verticalFilter, dailyLeads])

  const accountLeads = useMemo(() => {
    if (accountFilter === ALL_ACCOUNTS) return verticalScope
    const fromScope = verticalScope.filter((lead) => lead.company === accountFilter)
    if (fromScope.length > 0) return fromScope
    if (verticalFilter === ALL_VERTICALS) return leadsForAccount(accountFilter)
    return fromScope
  }, [accountFilter, verticalFilter, verticalScope])

  const filtered = accountLeads.filter((lead) => {
    const status = leadStatus[lead.id] ?? 'New'
    const productOk = productFilter === 'All' || lead.productFit === productFilter
    const statusOk = statusFilter === 'All' || status === statusFilter
    return productOk && statusOk
  })

  const verticalTabs = useMemo(() => {
    return [
      { name: ALL_VERTICALS, count: dailyLeads.length },
      ...VERTICAL_MARKETS.map((vertical) => ({
        name: vertical,
        count: leadsForVertical(vertical).length,
      })),
    ]
  }, [dailyLeads.length])

  const accountTabs = useMemo(() => {
    const source =
      verticalFilter === ALL_VERTICALS
        ? dailyLeads
        : leadsForVertical(verticalFilter as VerticalMarket)
    const counts = new Map<string, number>()
    for (const lead of source) {
      counts.set(lead.company, (counts.get(lead.company) ?? 0) + 1)
    }
    if (
      verticalFilter === ALL_VERTICALS ||
      verticalFilter === 'Banks'
    ) {
      if (!counts.has(FEATURED_ACCOUNT)) {
        counts.set(FEATURED_ACCOUNT, leadsForAccount(FEATURED_ACCOUNT).length)
      }
    }

    const others = Array.from(counts.keys())
      .filter((company) => company !== FEATURED_ACCOUNT)
      .sort((a, b) => a.localeCompare(b))

    const featured =
      counts.has(FEATURED_ACCOUNT)
        ? [{ name: FEATURED_ACCOUNT, count: counts.get(FEATURED_ACCOUNT) ?? 0 }]
        : []

    return [
      {
        name: ALL_ACCOUNTS,
        count: source.length,
      },
      ...featured,
      ...others.map((name) => ({ name, count: counts.get(name) ?? 0 })),
    ]
  }, [dailyLeads, verticalFilter])

  const contactedCount = dailyLeads.filter((lead) => {
    const status = leadStatus[lead.id] ?? 'New'
    return status === 'Contacted' || status === 'Meeting Set'
  }).length

  const progress =
    dailyLeads.length === 0 ? 0 : Math.round((contactedCount / dailyLeads.length) * 100)

  return (
    <section className="panel">
      <div className="panel-head">
        <div>
          <p className="eyebrow">Daily prospecting</p>
          <h1>Daily 10 Leads</h1>
          <p className="lede">
            Generate a fresh batch of 10 sample enterprise prospects from a pool of{' '}
            {LEAD_POOL.length} Control-M and BMC AMI contacts. Filter by vertical
            market, account, product fit, and status. All names and figures are
            sample data.
          </p>
        </div>
        <button type="button" className="btn btn-primary" onClick={onGenerate}>
          Generate Today&apos;s 10 Leads
        </button>
      </div>

      <div className="progress-card">
        <div className="progress-meta">
          <strong>
            {contactedCount} of {dailyLeads.length} contacted today
          </strong>
          <span className="muted">Contacted includes Meeting Set</span>
        </div>
        <div className="progress-track" aria-hidden="true">
          <div className="progress-fill" style={{ width: `${progress}%` }} />
        </div>
      </div>

      <div className="vertical-bar" role="tablist" aria-label="Filter by vertical market">
        <p className="account-rail-label">Vertical market</p>
        <div className="vertical-tabs">
          {verticalTabs.map((vertical) => (
            <button
              key={vertical.name}
              type="button"
              role="tab"
              aria-selected={verticalFilter === vertical.name}
              className={
                verticalFilter === vertical.name
                  ? 'vertical-tab is-active'
                  : 'vertical-tab'
              }
              onClick={() => onVerticalFilterChange(vertical.name)}
            >
              <span>{vertical.name}</span>
              <span className="account-count">{vertical.count}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="leads-toolbar">
        <div className="filter-bar">
          <label>
            Product Fit
            <select
              value={productFilter}
              onChange={(event) =>
                setProductFilter(event.target.value as 'All' | ProductFit)
              }
            >
              {PRODUCT_FILTERS.map((value) => (
                <option key={value} value={value}>
                  {value}
                </option>
              ))}
            </select>
          </label>
          <label>
            Status
            <select
              value={statusFilter}
              onChange={(event) =>
                setStatusFilter(event.target.value as 'All' | LeadStatus)
              }
            >
              {STATUS_FILTERS.map((value) => (
                <option key={value} value={value}>
                  {value}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      <div className="leads-workspace">
        <nav className="account-rail" aria-label="Filter by sample account">
          <p className="account-rail-label">Sample accounts</p>
          {accountTabs.map((account) => (
            <button
              key={account.name}
              type="button"
              className={
                accountFilter === account.name
                  ? 'account-tab is-active'
                  : 'account-tab'
              }
              onClick={() => onAccountFilterChange(account.name)}
            >
              <span>{account.name}</span>
              <span className="account-count">{account.count}</span>
            </button>
          ))}
        </nav>

        <div className="leads-results">
          <p className="tiny account-results-label">
            Showing {filtered.length} sample lead{filtered.length === 1 ? '' : 's'}
            {verticalFilter === ALL_VERTICALS ? '' : ` in ${verticalFilter}`}
            {accountFilter === ALL_ACCOUNTS ? '' : ` at ${accountFilter}`}
          </p>
          <div className="card-grid">
            {filtered.map((lead) => {
              const status = leadStatus[lead.id] ?? 'New'
              return (
                <article key={lead.id} className="card lead-card">
                  <div className="card-top">
                    <div>
                      <h2>{lead.contactName}</h2>
                      <p className="muted">
                        {lead.title} · {lead.company}
                      </p>
                      <p className="tiny">
                        {lead.vertical} · Sample contact
                      </p>
                    </div>
                    <span className={productClass(lead.productFit)}>{lead.productFit}</span>
                  </div>
                  <p className="trigger">
                    <strong>Buying trigger:</strong> {lead.buyingTrigger}
                  </p>
                  <label className="field compact">
                    <span>Status</span>
                    <select
                      value={status}
                      onChange={(event) =>
                        onStatusChange(lead.id, event.target.value as LeadStatus)
                      }
                    >
                      {STATUSES.map((value) => (
                        <option key={value} value={value}>
                          {value}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="field compact">
                    <span>Rep notes</span>
                    <textarea
                      rows={2}
                      value={leadNotes[lead.id] ?? ''}
                      placeholder="Add a sample call note"
                      onChange={(event) => onNoteChange(lead.id, event.target.value)}
                    />
                  </label>
                  <div className="contact-row">
                    <a
                      className="btn btn-ghost"
                      href={linkedInSearchUrl(lead)}
                      target="_blank"
                      rel="noreferrer"
                    >
                      LinkedIn
                    </a>
                    <a className="btn btn-ghost" href={telHref(lead.phone)}>
                      Call
                    </a>
                    <span className="phone-chip">{lead.phone}</span>
                    <CopyButton value={lead.phone} label="Copy phone" />
                    <button
                      type="button"
                      className="btn btn-secondary"
                      onClick={() => onEmail(lead)}
                    >
                      Email
                    </button>
                  </div>
                </article>
              )
            })}
          </div>
          {filtered.length === 0 ? (
            <p className="empty">No sample leads match the current filters.</p>
          ) : null}
        </div>
      </div>
    </section>
  )
}
