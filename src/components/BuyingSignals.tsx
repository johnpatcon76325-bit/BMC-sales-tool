import { useMemo, useState } from 'react'
import { BUYING_SIGNALS } from '../data/signals'
import { productClass } from '../lib/helpers'
import type { BuyingSignal, Lead, SignalType } from '../types'

const SIGNAL_FILTERS: Array<'All' | SignalType> = [
  'All',
  'New CIO/VP Infra Hires',
  'M&A Activity',
  'Cloud/AI Migrations',
  'Competitor Job Postings',
]

interface BuyingSignalsProps {
  reviewedSignalIds: string[]
  onMarkReviewed: (signalId: string) => void
  onAddToLeads: (leadId: string) => void
  onDraftOutreach: (lead: Lead) => void
  leadLookup: (leadId: string) => Lead | undefined
}

export function BuyingSignals({
  reviewedSignalIds,
  onMarkReviewed,
  onAddToLeads,
  onDraftOutreach,
  leadLookup,
}: BuyingSignalsProps) {
  const [filter, setFilter] = useState<'All' | SignalType>('All')
  const [hideReviewed, setHideReviewed] = useState(false)

  const signals = useMemo(() => {
    return BUYING_SIGNALS.filter((signal) => {
      const typeOk = filter === 'All' || signal.type === filter
      const reviewedOk = !hideReviewed || !reviewedSignalIds.includes(signal.id)
      return typeOk && reviewedOk
    })
  }, [filter, hideReviewed, reviewedSignalIds])

  return (
    <section className="panel">
      <div className="panel-head">
        <div>
          <p className="eyebrow">Watched accounts</p>
          <h1>Buying Signals</h1>
          <p className="lede">
            Sample trigger feed across enterprise accounts: leadership hires, M&A,
            cloud and AI migrations, and competitor job postings.
          </p>
        </div>
      </div>

      <div className="filter-bar">
        <label>
          Signal type
          <select
            value={filter}
            onChange={(event) => setFilter(event.target.value as 'All' | SignalType)}
          >
            {SIGNAL_FILTERS.map((value) => (
              <option key={value} value={value}>
                {value}
              </option>
            ))}
          </select>
        </label>
        <label className="check-inline">
          <input
            type="checkbox"
            checked={hideReviewed}
            onChange={(event) => setHideReviewed(event.target.checked)}
          />
          Hide reviewed
        </label>
      </div>

      <div className="stack">
        {signals.map((signal) => (
          <SignalCard
            key={signal.id}
            signal={signal}
            reviewed={reviewedSignalIds.includes(signal.id)}
            onMarkReviewed={onMarkReviewed}
            onAddToLeads={onAddToLeads}
            onDraftOutreach={onDraftOutreach}
            leadLookup={leadLookup}
          />
        ))}
      </div>
    </section>
  )
}

function SignalCard({
  signal,
  reviewed,
  onMarkReviewed,
  onAddToLeads,
  onDraftOutreach,
  leadLookup,
}: {
  signal: BuyingSignal
  reviewed: boolean
  onMarkReviewed: (signalId: string) => void
  onAddToLeads: (leadId: string) => void
  onDraftOutreach: (lead: Lead) => void
  leadLookup: (leadId: string) => Lead | undefined
}) {
  const lead = leadLookup(signal.leadId)

  return (
    <article className={`card signal-card ${reviewed ? 'is-reviewed' : ''}`}>
      <div className="card-top">
        <div>
          <p className="tiny">
            {signal.type} · {signal.dateLabel} · Sample signal
          </p>
          <h2>{signal.headline}</h2>
          <p className="muted">{signal.company}</p>
        </div>
        <span className={productClass(signal.productFit)}>{signal.productFit}</span>
      </div>
      <p>{signal.detail}</p>
      <div className="row-actions">
        <button
          type="button"
          className="btn btn-ghost"
          onClick={() => onMarkReviewed(signal.id)}
        >
          {reviewed ? 'Reviewed' : 'Mark Reviewed'}
        </button>
        <button
          type="button"
          className="btn btn-secondary"
          onClick={() => onAddToLeads(signal.leadId)}
        >
          Add to Today&apos;s Leads
        </button>
        <button
          type="button"
          className="btn btn-primary"
          disabled={!lead}
          onClick={() => {
            if (lead) onDraftOutreach(lead)
          }}
        >
          Draft Outreach
        </button>
      </div>
    </article>
  )
}
