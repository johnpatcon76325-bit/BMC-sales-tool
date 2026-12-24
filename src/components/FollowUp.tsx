import { SAMPLE_DISCOVERY_NOTES } from '../data/briefs'
import type { FollowUpPack } from '../types'
import { CopyButton } from './CopyButton'

interface FollowUpProps {
  notes: string
  pack: FollowUpPack | null
  mapChecks: Record<string, boolean>
  onNotesChange: (value: string) => void
  onLoadSample: () => void
  onGenerate: () => void
  onPackChange: (pack: FollowUpPack) => void
  onToggleMilestone: (id: string) => void
}

export function FollowUp({
  notes,
  pack,
  mapChecks,
  onNotesChange,
  onLoadSample,
  onGenerate,
  onPackChange,
  onToggleMilestone,
}: FollowUpProps) {
  return (
    <section className="panel">
      <div className="panel-head">
        <div>
          <p className="eyebrow">After the call</p>
          <h1>Call-to-Follow-Up</h1>
          <p className="lede">
            Paste raw discovery notes or a voice recap, then generate an SE handoff,
            an executive email, and a buyer mutual action plan.
          </p>
        </div>
      </div>

      <label className="field">
        <span>Discovery call notes</span>
        <textarea
          rows={10}
          value={notes}
          onChange={(event) => onNotesChange(event.target.value)}
          placeholder="Paste raw notes or a voice recap"
        />
      </label>
      <div className="row-actions">
        <button type="button" className="btn btn-ghost" onClick={onLoadSample}>
          Load Sample Discovery Call
        </button>
        <button
          type="button"
          className="btn btn-primary"
          onClick={onGenerate}
          disabled={!notes.trim()}
        >
          Generate Follow-Up Pack
        </button>
      </div>
      <p className="tiny">Sample notes stay on this device. {SAMPLE_DISCOVERY_NOTES.split('\n')[0]}</p>

      {pack ? (
        <div className="followup-grid">
          <article className="card">
            <div className="card-top">
              <h2>Solution Engineer (SE) Handoff Summary</h2>
              <CopyButton value={pack.seHandoff} />
            </div>
            <textarea
              rows={14}
              value={pack.seHandoff}
              onChange={(event) =>
                onPackChange({ ...pack, seHandoff: event.target.value })
              }
            />
          </article>
          <article className="card">
            <div className="card-top">
              <h2>Executive Follow-Up Email</h2>
              <CopyButton value={pack.execEmail} />
            </div>
            <textarea
              rows={14}
              value={pack.execEmail}
              onChange={(event) =>
                onPackChange({ ...pack, execEmail: event.target.value })
              }
            />
          </article>
          <article className="card map-card">
            <div className="card-top">
              <h2>Buyer Mutual Action Plan</h2>
              <CopyButton
                value={pack.milestones
                  .map(
                    (item) =>
                      `${mapChecks[item.id] ? '[x]' : '[ ]'} ${item.title} | ${item.owner} | ${item.targetDate}`,
                  )
                  .join('\n')}
              />
            </div>
            <ul className="map-list">
              {pack.milestones.map((item) => (
                <li key={item.id}>
                  <label>
                    <input
                      type="checkbox"
                      checked={Boolean(mapChecks[item.id])}
                      onChange={() => onToggleMilestone(item.id)}
                    />
                    <span>
                      <strong>{item.title}</strong>
                      <em>
                        Owner: {item.owner} · Target: {item.targetDate}
                      </em>
                    </span>
                  </label>
                </li>
              ))}
            </ul>
          </article>
        </div>
      ) : (
        <p className="empty">Generate a follow-up pack to see the three output cards.</p>
      )}
    </section>
  )
}
