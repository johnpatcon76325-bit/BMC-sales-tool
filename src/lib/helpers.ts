import type { Lead, ProductFit, RfpAnswer } from '../types'

export function linkedInSearchUrl(lead: Lead): string {
  const keywords = `${lead.contactName} ${lead.title} ${lead.company}`
  return `https://www.linkedin.com/search/results/people/?keywords=${encodeURIComponent(keywords)}`
}

export function telHref(phone: string): string {
  return `tel:${phone.replace(/[^\d+]/g, '')}`
}

export function buildOutreachDraft(lead: Lead): string {
  const productLine =
    lead.productFit === 'Control-M'
      ? 'Control-M workload automation'
      : 'BMC AMI mainframe intelligent automation'

  return `Subject: ${lead.company} and ${lead.productFit}

Hi ${lead.contactName.split(' ')[0]},

I work with enterprise infrastructure teams on ${productLine} from BMC Software.

I noticed this buying trigger at ${lead.company}: ${lead.buyingTrigger}

If it is useful, I can share a 20-minute briefing on how peer ${lead.industry.toLowerCase()} teams are handling the same pressure, including where Control-M and BMC AMI fit after the BMC Software and BMC Helix split.

Would you be open to a short conversation next week?

Best regards
BMC Software Account Team
Sample outreach draft for the interactive demo`
}

export function mailtoHref(lead: Lead, body: string): string {
  const lines = body.split('\n')
  const subjectLine = lines[0]?.startsWith('Subject:')
    ? lines[0].replace('Subject:', '').trim()
    : `${lead.company} and ${lead.productFit}`
  const emailBody = lines[0]?.startsWith('Subject:')
    ? lines.slice(1).join('\n').trim()
    : body
  return `mailto:${lead.email}?subject=${encodeURIComponent(subjectLine)}&body=${encodeURIComponent(emailBody)}`
}

export async function copyText(value: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(value)
    return true
  } catch {
    return false
  }
}

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(value)
}

export function daysUntil(isoDate: string): number {
  const target = new Date(`${isoDate}T00:00:00`)
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  return Math.round((target.getTime() - today.getTime()) / 86400000)
}

export function formatDate(isoDate: string): string {
  return new Date(`${isoDate}T00:00:00`).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

export function productClass(fit: ProductFit): string {
  return fit === 'Control-M' ? 'badge badge-controlm' : 'badge badge-ami'
}

export function matchRfpQuestion(query: string, answers: RfpAnswer[]): RfpAnswer[] {
  const tokens = query
    .toLowerCase()
    .split(/[^a-z0-9+]+/)
    .filter((token) => token.length > 2)
  if (tokens.length === 0) return []

  return answers
    .map((answer) => {
      const haystack = `${answer.question} ${answer.answer} ${answer.category}`.toLowerCase()
      const score = tokens.reduce(
        (sum, token) => sum + (haystack.includes(token) ? 1 : 0),
        0,
      )
      return { answer, score }
    })
    .filter((row) => row.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map((row) => row.answer)
}

export function addDaysIso(days: number): string {
  const date = new Date()
  date.setDate(date.getDate() + days)
  return date.toISOString().slice(0, 10)
}
