import { useState } from 'react'
import { copyText } from '../lib/helpers'

interface CopyButtonProps {
  value: string
  label?: string
}

export function CopyButton({ value, label = 'Copy' }: CopyButtonProps) {
  const [copied, setCopied] = useState(false)

  return (
    <button
      type="button"
      className="btn btn-ghost"
      onClick={async () => {
        const ok = await copyText(value)
        if (ok) {
          setCopied(true)
          window.setTimeout(() => setCopied(false), 1400)
        }
      }}
    >
      {copied ? 'Copied' : label}
    </button>
  )
}
