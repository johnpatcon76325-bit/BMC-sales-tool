import { useEffect } from 'react'
import type { Lead } from '../types'
import { mailtoHref } from '../lib/helpers'
import { CopyButton } from './CopyButton'

interface EmailDrawerProps {
  lead: Lead
  draft: string
  onDraftChange: (value: string) => void
  onClose: () => void
}

export function EmailDrawer({
  lead,
  draft,
  onDraftChange,
  onClose,
}: EmailDrawerProps) {
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <div className="drawer-backdrop" onClick={onClose} role="presentation">
      <aside
        className="drawer"
        role="dialog"
        aria-labelledby="email-drawer-title"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="drawer-head">
          <div>
            <p className="eyebrow">Sample outreach</p>
            <h2 id="email-drawer-title">Email {lead.contactName}</h2>
            <p className="muted">
              {lead.title} at {lead.company}
            </p>
          </div>
          <button type="button" className="btn btn-ghost" onClick={onClose}>
            Close
          </button>
        </div>
        <label className="field">
          <span>Editable draft based on the buying trigger</span>
          <textarea
            value={draft}
            onChange={(event) => onDraftChange(event.target.value)}
            rows={16}
          />
        </label>
        <div className="row-actions">
          <CopyButton value={draft} label="Copy" />
          <a className="btn btn-primary" href={mailtoHref(lead, draft)}>
            Open mailto
          </a>
        </div>
      </aside>
    </div>
  )
}
