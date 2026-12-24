import { useMemo, useState } from 'react'
import { LEAD_BY_ID, LEAD_POOL } from '../data/leads'
import { linkedInSearchUrl, productClass, telHref } from '../lib/helpers'
import type { Lead, LeadStatus, ProductFit } from '../types'
import { CopyButton } from './CopyButton'

const STATUSES: LeadStatus[] = ['New', 'Contacted', 'Meeting Set', 'Skipped']
const PRODUCT_FILTERS: Array<'All' | ProductFit> = ['All', 'Control-M', 'BMC AMI']
const STATUS_FILTERS: Array<'All' | LeadStatus> = ['All', ...STATUSES]

interface DailyLeadsProps {
  todayLeadIds: string[]
  extraLeadIds: string[]
  leadStatus: Record<string, LeadStatus>
  leadNotes: Record<string, string>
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

  const leads = visibleIds
    .map((id) => LEAD_BY_ID[id])
    .filter((lead): lead is Lead => Boolean(lead))

  const filtered = leads.filter((lead) => {
    const status = leadStatus[lead.id] ?? 'New'
    const productOk = productFilter === 'All' || lead.productFit === productFilter
    const statusOk = statusFilter === 'All' || status === statusFilter
    return productOk && statusOk
  })

  const contactedCount = leads.filter((lead) => {
    const status = leadStatus[lead.id] ?? 'New'
    return status === 'Contacted' || status === 'Meeting Set'
  }).length

  const progress = leads.length === 0 ? 0 : Math.round((contactedCount / leads.length) * 100)

  return (
    <section className="panel">
      <div className="panel-head">
        <div>
          <p className="eyebrow">Daily prospecting</p>
          <h1>Daily 10 Leads</h1>
          <p className="lede">
            Generate a fresh batch of 10 sample enterprise prospects from a pool of{' '}
            {LEAD_POOL.length} Control-M and BMC AMI accounts. Status, notes, and
            outreach drafts stay in this browser.
          </p>
        </div>
        <button type="button" className="btn btn-primary" onClick={onGenerate}>
          Generate Today&apos;s 10 Leads
        </button>
      </div>

      <div className="progress-card">
        <div className="progress-meta">
          <strong>
            {contactedCount} of {leads.length} contacted today
          </strong>
          <span className="muted">Contacted includes Meeting Set</span>
        </div>
        <div className="progress-track" aria-hidden="true">
          <div className="progress-fill" style={{ width: `${progress}%` }} />
        </div>
      </div>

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
                  <p className="tiny">{lead.industry} · Sample contact</p>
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
    </section>
  )
}
