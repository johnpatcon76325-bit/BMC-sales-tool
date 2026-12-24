import { useMemo, useState } from 'react'
import { SEED_RFP_ANSWERS } from '../data/rfp'
import { matchRfpQuestion } from '../lib/helpers'
import type { RfpAnswer, RfpCategory } from '../types'
import { CopyButton } from './CopyButton'

const CATEGORIES: Array<'All' | RfpCategory> = [
  'All',
  'Control-M',
  'BMC AMI',
  'BMC AMI Agentics',
  'Security and Governance',
  'Post-Split Clarity',
]

interface RfpDrafterProps {
  customAnswers: RfpAnswer[]
  onAddAnswer: (answer: RfpAnswer) => void
}

export function RfpDrafter({ customAnswers, onAddAnswer }: RfpDrafterProps) {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<'All' | RfpCategory>('All')
  const [matchQuery, setMatchQuery] = useState('')
  const [newQuestion, setNewQuestion] = useState('')
  const [newAnswer, setNewAnswer] = useState('')
  const [newCategory, setNewCategory] = useState<RfpCategory>('Control-M')

  const library = useMemo(
    () => [...SEED_RFP_ANSWERS, ...customAnswers],
    [customAnswers],
  )

  const filtered = library.filter((item) => {
    const categoryOk = category === 'All' || item.category === category
    const haystack = `${item.question} ${item.answer}`.toLowerCase()
    const queryOk = !query.trim() || haystack.includes(query.trim().toLowerCase())
    return categoryOk && queryOk
  })

  const matches = matchRfpQuestion(matchQuery, library)

  return (
    <section className="panel">
      <div className="panel-head">
        <div>
          <p className="eyebrow">Proposal support</p>
          <h1>RFP Speed-Drafter</h1>
          <p className="lede">
            Search a sample answer library for Control-M, BMC AMI, BMC AMI Agentics,
            security, and BMC Software versus BMC Helix post-split clarity.
          </p>
        </div>
      </div>

      <div className="filter-bar">
        <label>
          Search library
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search questions or answers"
          />
        </label>
        <label>
          Category
          <select
            value={category}
            onChange={(event) =>
              setCategory(event.target.value as 'All' | RfpCategory)
            }
          >
            {CATEGORIES.map((value) => (
              <option key={value} value={value}>
                {value}
              </option>
            ))}
          </select>
        </label>
      </div>

      <article className="card">
        <h2>Match RFP Question</h2>
        <label className="field">
          <span>Paste a buyer question to find the closest sample answers</span>
          <textarea
            rows={3}
            value={matchQuery}
            onChange={(event) => setMatchQuery(event.target.value)}
            placeholder="Example: How is Control-M different from BMC Helix after the split?"
          />
        </label>
        {matchQuery.trim() ? (
          matches.length > 0 ? (
            <ul className="match-list">
              {matches.map((item) => (
                <li key={item.id}>
                  <strong>{item.question}</strong>
                  <p>{item.answer}</p>
                  <CopyButton value={item.answer} label="Copy Answer" />
                </li>
              ))}
            </ul>
          ) : (
            <p className="empty">No close sample matches yet. Try broader keywords.</p>
          )
        ) : null}
      </article>

      <div className="stack">
        {filtered.map((item) => (
          <article key={item.id} className="card">
            <div className="card-top">
              <div>
                <p className="tiny">
                  {item.category}
                  {item.custom ? ' · Added in this demo' : ' · Sample answer'}
                </p>
                <h2>{item.question}</h2>
              </div>
              <CopyButton value={item.answer} label="Copy Answer" />
            </div>
            <p>{item.answer}</p>
          </article>
        ))}
      </div>

      <article className="card">
        <h2>Add New Answer</h2>
        <form
          className="stack"
          onSubmit={(event) => {
            event.preventDefault()
            if (!newQuestion.trim() || !newAnswer.trim()) return
            onAddAnswer({
              id: `rfp-custom-${Date.now()}`,
              category: newCategory,
              question: newQuestion.trim(),
              answer: newAnswer.trim(),
              custom: true,
            })
            setNewQuestion('')
            setNewAnswer('')
          }}
        >
          <label className="field">
            <span>Category</span>
            <select
              value={newCategory}
              onChange={(event) => setNewCategory(event.target.value as RfpCategory)}
            >
              {CATEGORIES.filter((value) => value !== 'All').map((value) => (
                <option key={value} value={value}>
                  {value}
                </option>
              ))}
            </select>
          </label>
          <label className="field">
            <span>Question</span>
            <input
              value={newQuestion}
              onChange={(event) => setNewQuestion(event.target.value)}
            />
          </label>
          <label className="field">
            <span>Answer</span>
            <textarea
              rows={4}
              value={newAnswer}
              onChange={(event) => setNewAnswer(event.target.value)}
            />
          </label>
          <button type="submit" className="btn btn-primary">
            Save Answer
          </button>
        </form>
      </article>
    </section>
  )
}
