import type { ChecklistKey, RenewalDeal } from '../types'

export const CHECKLIST_KEYS: ChecklistKey[] = [
  'Solution Engineer',
  'Legal',
  'Rev Rec',
  'Procurement',
  'Champion Touched',
]

function isoDaysFromNow(days: number): string {
  const date = new Date()
  date.setHours(0, 0, 0, 0)
  date.setDate(date.getDate() + days)
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

export const RENEWAL_DEALS: RenewalDeal[] = [
  {
    id: 'ren-01',
    account: 'Lakeshore Financial Group',
    arr: 1860000,
    renewalDate: isoDaysFromNow(94),
    health: 'Watch',
    objections: 'Procurement wants a 3-year flatten on Control-M agents after the core upgrade.',
    nextAction: 'Schedule SE review of calendar consolidation ROI with Priya Shah.',
    productFit: 'Control-M',
  },
  {
    id: 'ren-02',
    account: 'Northbridge National Bank',
    arr: 2420000,
    renewalDate: isoDaysFromNow(109),
    health: 'On Track',
    objections: 'None open. Champion asked for a roadmap slide on AMI Agentics.',
    nextAction: 'Send AMI roadmap brief and confirm legal redlines are closed.',
    productFit: 'BMC AMI',
  },
  {
    id: 'ren-03',
    account: 'Harborline Mutual',
    arr: 980000,
    renewalDate: isoDaysFromNow(90),
    health: 'At Risk',
    objections: 'New claims platform team is comparing a cloud-native scheduler.',
    nextAction: 'Book hybrid workflow workshop with Elena Vasquez this week.',
    productFit: 'Control-M',
  },
  {
    id: 'ren-04',
    account: 'Meridian Health System',
    arr: 1310000,
    renewalDate: isoDaysFromNow(115),
    health: 'Watch',
    objections: 'Security asked for updated HIPAA evidence on AMI change control.',
    nextAction: 'Deliver security packet and confirm champion attendance.',
    productFit: 'BMC AMI',
  },
  {
    id: 'ren-05',
    account: 'Pacific Crest Airlines',
    arr: 760000,
    renewalDate: isoDaysFromNow(96),
    health: 'On Track',
    objections: 'Wants ServiceNow incident mapping included in the renewal SOW.',
    nextAction: 'Confirm SE hours for ServiceNow mapping and send draft SOW.',
    productFit: 'Control-M',
  },
  {
    id: 'ren-06',
    account: 'Summit Telecom',
    arr: 1540000,
    renewalDate: isoDaysFromNow(105),
    health: 'At Risk',
    objections: 'New CIO paused all renewals pending a 60-day architecture review.',
    nextAction: 'Request a 30-minute CIO briefing on AMI stability during modernization.',
    productFit: 'BMC AMI',
  },
  {
    id: 'ren-07',
    account: 'Oak and Vine Retail',
    arr: 540000,
    renewalDate: isoDaysFromNow(118),
    health: 'On Track',
    objections: 'Finance asked whether holiday peak capacity can stay on current cores.',
    nextAction: 'Share sample capacity note and lock procurement contact.',
    productFit: 'Control-M',
  },
  {
    id: 'ren-08',
    account: 'Horizon Wireless',
    arr: 1190000,
    renewalDate: isoDaysFromNow(91),
    health: 'Watch',
    objections: 'Ops wants AMI Agentics pilot credits applied to the renewal.',
    nextAction: 'Align deal desk on pilot credit language before legal review.',
    productFit: 'BMC AMI',
  },
]
