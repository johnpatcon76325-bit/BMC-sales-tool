import { useMemo, useState } from 'react'
import { generateBrief, getBriefForCompany, listBriefCompanies } from '../data/briefs'
import { productClass } from '../lib/helpers'
import type { AccountBrief } from '../types'
import { CopyButton } from './CopyButton'

interface BriefsProps {
  selectedCompany: string
  customBriefs: Record<string, AccountBrief>
  notes: Record<string, string>
  onSelectCompany: (company: string) => void
  onSaveCustomBrief: (brief: AccountBrief) => void
  onNoteChange: (company: string, note: string) => void
}

function briefToText(brief: AccountBrief, notes: string): string {
  return [
    `Account Brief: ${brief.company}`,
    `Product focus: ${brief.productFocus}`,
    '',
    'Company Snapshot',
    brief.snapshot,
    '',
    'Recent Earnings and News Highlights',
    ...brief.earningsNews.map((item) => `- ${item}`),
    '',
    'IT Leadership Changes',
    ...brief.leadership.map((item) => `- ${item}`),
    '',
    'Tech Stack Clues',
    brief.techStack.join(', '),
    '',
    '3 Custom Talking Points',
    ...brief.talkingPoints.map((item, index) => `${index + 1}. ${item}`),
    '',
    'Rep notes',
    notes || '(none)',
    '',
    'Sample data from the BMC Sales Tool interactive demo.',
  ].join('\n')
}

export function Briefs({
  selectedCompany,
  customBriefs,
  notes,
  onSelectCompany,
  onSaveCustomBrief,
  onNoteChange,
}: BriefsProps) {
  const [newAccount, setNewAccount] = useState('')
  const companies = useMemo(() => {
    const names = new Set([...listBriefCompanies(), ...Object.keys(customBriefs)])
    return Array.from(names).sort((a, b) => a.localeCompare(b))
  }, [customBriefs])

  const brief =
    customBriefs[selectedCompany] ?? getBriefForCompany(selectedCompany)
  const note = notes[brief.company] ?? ''

  return (
    <section className="panel">
      <div className="panel-head">
        <div>
          <p className="eyebrow">Pre-call prep</p>
          <h1>60-Second Briefs</h1>
          <p className="lede">
            Pick a watched sample account or generate a structured brief for any
            company name. Talking points stay tied to Control-M or BMC AMI.
          </p>
        </div>
      </div>

      <div className="brief-toolbar">
        <label className="field">
          <span>Account picker</span>
          <select
            value={selectedCompany}
            onChange={(event) => onSelectCompany(event.target.value)}
          >
            {companies.map((company) => (
              <option key={company} value={company}>
                {company}
              </option>
            ))}
          </select>
        </label>
        <form
          className="inline-form"
          onSubmit={(event) => {
            event.preventDefault()
            const name = newAccount.trim()
            if (!name) return
            const generated = generateBrief(name)
            onSaveCustomBrief(generated)
            onSelectCompany(generated.company)
            setNewAccount('')
          }}
        >
          <label className="field">
            <span>New Account Brief</span>
            <input
              value={newAccount}
              onChange={(event) => setNewAccount(event.target.value)}
              placeholder="Enter any company name"
            />
          </label>
          <button type="submit" className="btn btn-primary">
            Generate Brief
          </button>
        </form>
      </div>

      <article className="card brief-card">
        <div className="card-top">
          <div>
            <h2>{brief.company}</h2>
            <p className="muted">Sample account brief · figures and contacts are illustrative</p>
          </div>
          <span className={productClass(brief.productFocus)}>{brief.productFocus}</span>
        </div>

        <div className="brief-grid">
          <section>
            <h3>Company Snapshot</h3>
            <p>{brief.snapshot}</p>
          </section>
          <section>
            <h3>Recent Earnings and News Highlights</h3>
            <ul>
              {brief.earningsNews.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
          <section>
            <h3>IT Leadership Changes</h3>
            <ul>
              {brief.leadership.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
          <section>
            <h3>Tech Stack Clues</h3>
            <div className="chip-row">
              {brief.techStack.map((item) => (
                <span key={item} className="chip">
                  {item}
                </span>
              ))}
            </div>
          </section>
        </div>

        <section>
          <h3>3 Custom Talking Points</h3>
          <ol className="talking-points">
            {brief.talkingPoints.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ol>
        </section>

        <label className="field">
          <span>Personal rep notes</span>
          <textarea
            rows={4}
            value={note}
            onChange={(event) => onNoteChange(brief.company, event.target.value)}
            placeholder="Capture discovery angles, objections, or next steps"
          />
        </label>
        <CopyButton value={briefToText(brief, note)} label="Copy Brief" />
      </article>
    </section>
  )
}
