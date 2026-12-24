import { CHECKLIST_KEYS, RENEWAL_DEALS } from '../data/renewals'
import { daysUntil, formatCurrency, formatDate, productClass } from '../lib/helpers'
import type { ChecklistKey } from '../types'

interface RenewalsProps {
  checks: Record<string, Partial<Record<ChecklistKey, boolean>>>
  nextActions: Record<string, string>
  onToggle: (dealId: string, key: ChecklistKey) => void
  onNextActionChange: (dealId: string, value: string) => void
}

export function Renewals({
  checks,
  nextActions,
  onToggle,
  onNextActionChange,
}: RenewalsProps) {
  const windowDeals = RENEWAL_DEALS.filter((deal) => {
    const days = daysUntil(deal.renewalDate)
    return days >= 0 && days <= 120
  })
  const totalArr = windowDeals.reduce((sum, deal) => sum + deal.arr, 0)
  const atRisk = windowDeals.filter((deal) => deal.health === 'At Risk').length
  const ready = windowDeals.filter((deal) => {
    const dealChecks = checks[deal.id] ?? {}
    const done = CHECKLIST_KEYS.every((key) => dealChecks[key])
    return deal.health === 'On Track' && done
  }).length

  return (
    <section className="panel">
      <div className="panel-head">
        <div>
          <p className="eyebrow">Installed base</p>
          <h1>Renewals (90-120 Days)</h1>
          <p className="lede">
            Sample enterprise renewal tracker for Control-M and BMC AMI. ARR,
            health, and contacts are illustrative demo figures.
          </p>
        </div>
      </div>

      <div className="kpi-strip">
        <article>
          <p className="tiny">Total Sample ARR in 120-day window</p>
          <strong>{formatCurrency(totalArr)}</strong>
        </article>
        <article>
          <p className="tiny">Deals At Risk</p>
          <strong>{atRisk}</strong>
        </article>
        <article>
          <p className="tiny">Deals Ready to Close</p>
          <strong>{ready}</strong>
        </article>
      </div>

      <div className="stack">
        {RENEWAL_DEALS.map((deal) => {
          const days = daysUntil(deal.renewalDate)
          const dealChecks = checks[deal.id] ?? {}
          return (
            <article key={deal.id} className="card renewal-card">
              <div className="card-top">
                <div>
                  <h2>{deal.account}</h2>
                  <p className="muted">
                    Sample ARR {formatCurrency(deal.arr)} · Renewal{' '}
                    {formatDate(deal.renewalDate)} · {days} days remaining
                  </p>
                </div>
                <div className="badge-stack">
                  <span className={productClass(deal.productFit)}>{deal.productFit}</span>
                  <span className={`badge health-${deal.health.replace(' ', '-').toLowerCase()}`}>
                    {deal.health}
                  </span>
                </div>
              </div>
              <p>
                <strong>Open objections:</strong> {deal.objections}
              </p>
              <fieldset className="checklist">
                <legend>Internal alignment checklist</legend>
                {CHECKLIST_KEYS.map((key) => (
                  <label key={key}>
                    <input
                      type="checkbox"
                      checked={Boolean(dealChecks[key])}
                      onChange={() => onToggle(deal.id, key)}
                    />
                    {key}
                  </label>
                ))}
              </fieldset>
              <label className="field compact">
                <span>Next Action</span>
                <input
                  value={nextActions[deal.id] ?? deal.nextAction}
                  onChange={(event) => onNextActionChange(deal.id, event.target.value)}
                />
              </label>
            </article>
          )
        })}
      </div>
    </section>
  )
}
