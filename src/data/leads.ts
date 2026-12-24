import type { Lead, VerticalMarket } from '../types'

export const FEATURED_ACCOUNT = 'Bank of America'

export const VERTICAL_MARKETS: VerticalMarket[] = [
  'Banks',
  'Airlines',
  'Healthcare',
  'Insurance',
  'Telecom',
  'Retail',
  'Manufacturing & Energy',
]

const VERTICAL_BY_INDUSTRY: Record<string, VerticalMarket> = {
  Banking: 'Banks',
  Banks: 'Banks',
  Airlines: 'Airlines',
  Healthcare: 'Healthcare',
  Insurance: 'Insurance',
  Telecom: 'Telecom',
  Retail: 'Retail',
  Manufacturing: 'Manufacturing & Energy',
  Energy: 'Manufacturing & Energy',
  'Manufacturing & Energy': 'Manufacturing & Energy',
}

type LeadSeed = Omit<Lead, 'vertical'>

const LEAD_SEEDS: LeadSeed[] = [
  {
    id: 'lead-boa-01',
    contactName: 'Angela Ruiz',
    title: 'Director of Mainframe Operations',
    company: 'Bank of America',
    industry: 'Banking',
    productFit: 'BMC AMI',
    buyingTrigger:
      'Sample trigger: overnight Db2 utilities and IMS batch are stretching the mainframe window after a z/OS maintenance cycle. Angela wants AMI Ops coverage before quarter-end close.',
    phone: '+1 (980) 555-0141',
    email: 'angela.ruiz@bankofamerica.example',
  },
  {
    id: 'lead-boa-02',
    contactName: 'Michael Brennan',
    title: 'VP IT Operations',
    company: 'Bank of America',
    industry: 'Banking',
    productFit: 'Control-M',
    buyingTrigger:
      'Sample trigger: payments, cards, and risk jobs still run on separate batch calendars. Michael asked for one Control-M SLA view across the IT operations estate.',
    phone: '+1 (980) 555-0168',
    email: 'michael.brennan@bankofamerica.example',
  },
  {
    id: 'lead-boa-03',
    contactName: 'Priyanka Shah',
    title: 'Director of Batch Automation',
    company: 'Bank of America',
    industry: 'Banking',
    productFit: 'Control-M',
    buyingTrigger:
      'Sample trigger: a failed restart in the ACH chain delayed morning posting. Priyanka wants restart-from-failure and audit history on the critical path jobs.',
    phone: '+1 (980) 555-0192',
    email: 'priyanka.shah@bankofamerica.example',
  },
  {
    id: 'lead-boa-04',
    contactName: 'Karen Holt',
    title: 'VP Infrastructure',
    company: 'Bank of America',
    industry: 'Banking',
    productFit: 'BMC AMI',
    buyingTrigger:
      'Sample trigger: infrastructure is funding a mainframe resilience program. Karen wants BMC AMI recovery evidence and operator guidance before the next exam cycle.',
    phone: '+1 (980) 555-0117',
    email: 'karen.holt@bankofamerica.example',
  },
  {
    id: 'lead-01',
    contactName: 'Priya Shah',
    title: 'VP Infrastructure',
    company: 'Lakeshore Financial Group',
    industry: 'Banking',
    productFit: 'Control-M',
    buyingTrigger:
      'Batch windows are slipping past the 6 a.m. SLA after a core banking upgrade. Two data centers still run separate Control-M calendars.',
    phone: '+1 (312) 555-0142',
    email: 'priya.shah@lakeshorefg.example',
  },
  {
    id: 'lead-02',
    contactName: 'Marcus Chen',
    title: 'Director of Mainframe Operations',
    company: 'Lakeshore Financial Group',
    industry: 'Banking',
    productFit: 'BMC AMI',
    buyingTrigger:
      'Db2 utilities and IMS batch jobs are consuming more CPU after a z/OS refresh. The team wants AMI Ops coverage before peak tax season.',
    phone: '+1 (312) 555-0188',
    email: 'marcus.chen@lakeshorefg.example',
  },
  {
    id: 'lead-03',
    contactName: 'Elena Vasquez',
    title: 'CIO',
    company: 'Harborline Mutual',
    industry: 'Insurance',
    productFit: 'Control-M',
    buyingTrigger:
      'A new claims platform on AWS still depends on overnight mainframe extracts. Harborline needs one orchestration layer across cloud and z/OS.',
    phone: '+1 (617) 555-0114',
    email: 'elena.vasquez@harborline.example',
  },
  {
    id: 'lead-04',
    contactName: 'Jonah Blake',
    title: 'VP Data Engineering',
    company: 'Harborline Mutual',
    industry: 'Insurance',
    productFit: 'Control-M',
    buyingTrigger:
      'Actuarial data pipelines fail silently between Snowflake and the policy admin system. Jonah wants SLA-aware workflow with restart from the failed step.',
    phone: '+1 (617) 555-0160',
    email: 'jonah.blake@harborline.example',
  },
  {
    id: 'lead-05',
    contactName: 'Amina Rahman',
    title: 'CIO',
    company: 'Meridian Health System',
    industry: 'Healthcare',
    productFit: 'BMC AMI',
    buyingTrigger:
      'Meridian is consolidating three hospital data centers. Clinical billing still runs on z/OS and the board asked for a mainframe cost and resilience plan.',
    phone: '+1 (404) 555-0133',
    email: 'amina.rahman@meridianhealth.example',
  },
  {
    id: 'lead-06',
    contactName: 'Chris Delgado',
    title: 'Director of Mainframe Operations',
    company: 'Meridian Health System',
    industry: 'Healthcare',
    productFit: 'BMC AMI',
    buyingTrigger:
      'HIPAA audit findings called out weak change control on Db2 schemas. Chris is evaluating BMC AMI Change Manager and recovery tooling.',
    phone: '+1 (404) 555-0191',
    email: 'chris.delgado@meridianhealth.example',
  },
  {
    id: 'lead-07',
    contactName: 'Sofia Lindstrom',
    title: 'VP Infrastructure',
    company: 'Pacific Crest Airlines',
    industry: 'Airlines',
    productFit: 'Control-M',
    buyingTrigger:
      'Reservation and crew systems miss handoffs during irregular operations. Sofia wants event-driven Control-M flows tied to ServiceNow incidents.',
    phone: '+1 (206) 555-0127',
    email: 'sofia.lindstrom@pacificcrest.example',
  },
  {
    id: 'lead-08',
    contactName: 'David Okonkwo',
    title: 'VP Data Engineering',
    company: 'Pacific Crest Airlines',
    industry: 'Airlines',
    productFit: 'Control-M',
    buyingTrigger:
      'A new revenue management lake on AWS needs reliable file movement from mainframe inventory jobs before the summer schedule load.',
    phone: '+1 (206) 555-0175',
    email: 'david.okonkwo@pacificcrest.example',
  },
  {
    id: 'lead-09',
    contactName: 'Hannah Cho',
    title: 'CIO',
    company: 'Summit Telecom',
    industry: 'Telecom',
    productFit: 'BMC AMI',
    buyingTrigger:
      'Summit hired a new CIO who publicly committed to mainframe modernization without a rip-and-replace. AMI Agentics is on the shortlist for ops copilots.',
    phone: '+1 (972) 555-0109',
    email: 'hannah.cho@summittelecom.example',
  },
  {
    id: 'lead-10',
    contactName: 'Luis Ortega',
    title: 'Director of Mainframe Operations',
    company: 'Summit Telecom',
    industry: 'Telecom',
    productFit: 'BMC AMI',
    buyingTrigger:
      'Nightly mediation jobs overrun when prepaid traffic spikes. Luis needs AMI Ops insight plus tighter Control-M style job governance on z/OS.',
    phone: '+1 (972) 555-0156',
    email: 'luis.ortega@summittelecom.example',
  },
  {
    id: 'lead-11',
    contactName: 'Rebecca Flynn',
    title: 'VP Infrastructure',
    company: 'Oak and Vine Retail',
    industry: 'Retail',
    productFit: 'Control-M',
    buyingTrigger:
      'Holiday peak exposed brittle cron chains between SAP, the warehouse system, and store pricing. Rebecca wants enterprise workload automation before next season.',
    phone: '+1 (612) 555-0148',
    email: 'rebecca.flynn@oakandvine.example',
  },
  {
    id: 'lead-12',
    contactName: 'Nathan Brooks',
    title: 'VP Data Engineering',
    company: 'Oak and Vine Retail',
    industry: 'Retail',
    productFit: 'Control-M',
    buyingTrigger:
      'Demand forecasting jobs on AWS Glue start before POS close files arrive. Nathan asked for dependency-aware orchestration with business SLAs.',
    phone: '+1 (612) 555-0194',
    email: 'nathan.brooks@oakandvine.example',
  },
  {
    id: 'lead-13',
    contactName: 'Grace Patel',
    title: 'CIO',
    company: 'Northbridge National Bank',
    industry: 'Banking',
    productFit: 'BMC AMI',
    buyingTrigger:
      'Northbridge announced a multi-year core modernization. The CIO wants BMC AMI to keep z/OS stable while digital channels move to cloud.',
    phone: '+1 (212) 555-0118',
    email: 'grace.patel@northbridge.example',
  },
  {
    id: 'lead-14',
    contactName: 'Owen Hart',
    title: 'Director of Mainframe Operations',
    company: 'Northbridge National Bank',
    industry: 'Banking',
    productFit: 'BMC AMI',
    buyingTrigger:
      'A failed Db2 reorg last quarter delayed ACH posting. Owen is sponsoring AMI recovery and utility automation before the next exam cycle.',
    phone: '+1 (212) 555-0166',
    email: 'owen.hart@northbridge.example',
  },
  {
    id: 'lead-15',
    contactName: 'Isabel Romero',
    title: 'VP Infrastructure',
    company: 'Redwood Casualty',
    industry: 'Insurance',
    productFit: 'Control-M',
    buyingTrigger:
      'Redwood is migrating policy admin to a hybrid cloud. Current schedulers cannot see mainframe, SAP, and AWS jobs in one operational view.',
    phone: '+1 (415) 555-0131',
    email: 'isabel.romero@redwoodcasualty.example',
  },
  {
    id: 'lead-16',
    contactName: 'Samuel Wright',
    title: 'CIO',
    company: 'Cascade Care Network',
    industry: 'Healthcare',
    productFit: 'Control-M',
    buyingTrigger:
      'Cascade acquired two regional labs. Overnight result feeds now collide, and the CIO needs cross-entity workflow control in 90 days.',
    phone: '+1 (503) 555-0122',
    email: 'samuel.wright@cascadecare.example',
  },
  {
    id: 'lead-17',
    contactName: 'Mei Tan',
    title: 'VP Data Engineering',
    company: 'Cascade Care Network',
    industry: 'Healthcare',
    productFit: 'Control-M',
    buyingTrigger:
      'Clinical analytics on Azure still wait on mainframe eligibility files. Mei wants Control-M to publish completion events into the data platform.',
    phone: '+1 (503) 555-0183',
    email: 'mei.tan@cascadecare.example',
  },
  {
    id: 'lead-18',
    contactName: 'Patrick Nguyen',
    title: 'VP Infrastructure',
    company: 'Atlas Air Cargo',
    industry: 'Airlines',
    productFit: 'BMC AMI',
    buyingTrigger:
      'Customs and cargo manifests still settle on z/OS. Patrick needs AMI Ops dashboards after a near-miss during a peak perishable weekend.',
    phone: '+1 (305) 555-0140',
    email: 'patrick.nguyen@atlasaircargo.example',
  },
  {
    id: 'lead-19',
    contactName: 'Laura Bennett',
    title: 'CIO',
    company: 'Horizon Wireless',
    industry: 'Telecom',
    productFit: 'Control-M',
    buyingTrigger:
      'Horizon is standing up a 5G charging platform. Billing close still depends on mainframe mediation, and Laura wants one SLA calendar.',
    phone: '+1 (469) 555-0152',
    email: 'laura.bennett@horizonwireless.example',
  },
  {
    id: 'lead-20',
    contactName: 'Andre Coleman',
    title: 'Director of Mainframe Operations',
    company: 'Horizon Wireless',
    industry: 'Telecom',
    productFit: 'BMC AMI',
    buyingTrigger:
      'A skills gap on the mainframe team is driving after-hours pages. Andre is piloting BMC AMI Agentics to guide operators through recurring incidents.',
    phone: '+1 (469) 555-0197',
    email: 'andre.coleman@horizonwireless.example',
  },
  {
    id: 'lead-21',
    contactName: 'Kelly Brennan',
    title: 'VP Infrastructure',
    company: 'Marketlane Stores',
    industry: 'Retail',
    productFit: 'Control-M',
    buyingTrigger:
      'Marketlane missed a price-file SLA before a national promotion. Kelly wants Control-M with predictive SLA alerts across SAP and store systems.',
    phone: '+1 (704) 555-0111',
    email: 'kelly.brennan@marketlane.example',
  },
  {
    id: 'lead-22',
    contactName: 'Victor Alvarez',
    title: 'CIO',
    company: 'Pinnacle Trust Bank',
    industry: 'Banking',
    productFit: 'BMC AMI',
    buyingTrigger:
      'Regulators asked Pinnacle for evidence of mainframe resilience testing. Victor wants AMI recovery automation documented before the next exam.',
    phone: '+1 (704) 555-0170',
    email: 'victor.alvarez@pinnacletrust.example',
  },
  {
    id: 'lead-23',
    contactName: 'Nina Kowalski',
    title: 'VP Data Engineering',
    company: 'Sterling Life Assurance',
    industry: 'Insurance',
    productFit: 'Control-M',
    buyingTrigger:
      'Sterling is rebuilding actuarial models in Databricks. Source extracts from z/OS still arrive late, blocking model refresh SLAs.',
    phone: '+1 (860) 555-0136',
    email: 'nina.kowalski@sterlinglife.example',
  },
  {
    id: 'lead-24',
    contactName: 'Thomas Adeyemi',
    title: 'Director of Mainframe Operations',
    company: 'Helios Medical Partners',
    industry: 'Healthcare',
    productFit: 'BMC AMI',
    buyingTrigger:
      'Helios is hiring mainframe talent after two senior operators retired. Thomas wants AMI tooling that shortens time-to-competence for new staff.',
    phone: '+1 (713) 555-0125',
    email: 'thomas.adeyemi@heliosmedical.example',
  },
  {
    id: 'lead-25',
    contactName: 'Julia Moreau',
    title: 'CIO',
    company: 'Continental Skyways',
    industry: 'Airlines',
    productFit: 'Control-M',
    buyingTrigger:
      'Continental is replacing a legacy scheduler after a holiday disruption. Julia asked vendors for hybrid orchestration across z/OS, SAP, and AWS.',
    phone: '+1 (404) 555-0168',
    email: 'julia.moreau@continentalskyways.example',
  },
  {
    id: 'lead-26',
    contactName: 'Ryan Walsh',
    title: 'VP Infrastructure',
    company: 'Beacon Fiber Networks',
    industry: 'Telecom',
    productFit: 'Control-M',
    buyingTrigger:
      'Beacon is integrating a regional ISP acquisition. Duplicate job streams and conflicting maintenance windows need a single Control-M estate.',
    phone: '+1 (303) 555-0144',
    email: 'ryan.walsh@beaconfiber.example',
  },
  {
    id: 'lead-27',
    contactName: 'Amelia Grant',
    title: 'CIO',
    company: 'Brightpath Department Stores',
    industry: 'Retail',
    productFit: 'BMC AMI',
    buyingTrigger:
      'Brightpath still runs inventory valuation on the mainframe. Amelia wants AMI cost and performance insight before a board review of IT spend.',
    phone: '+1 (212) 555-0180',
    email: 'amelia.grant@brightpathstores.example',
  },
  {
    id: 'lead-28',
    contactName: 'Daniel Cho',
    title: 'VP Data Engineering',
    company: 'Apex Clearing Bank',
    industry: 'Banking',
    productFit: 'Control-M',
    buyingTrigger:
      'Apex is moving risk reporting to AWS. Trade settlement files from z/OS must land before market open, with automated restart and audit trails.',
    phone: '+1 (646) 555-0159',
    email: 'daniel.cho@apexclearing.example',
  },
  {
    id: 'lead-jpm-01',
    contactName: 'Rachel Stein',
    title: 'VP Infrastructure',
    company: 'JPMorgan Chase',
    industry: 'Banking',
    productFit: 'Control-M',
    buyingTrigger:
      'Sample trigger: markets and payments batch still close on separate calendars. Rachel wants one Control-M SLA board before the next quarter-end.',
    phone: '+1 (212) 555-0211',
    email: 'rachel.stein@jpmorganchase.example',
  },
  {
    id: 'lead-jpm-02',
    contactName: 'Andre Wallace',
    title: 'Director of Mainframe Operations',
    company: 'JPMorgan Chase',
    industry: 'Banking',
    productFit: 'BMC AMI',
    buyingTrigger:
      'Sample trigger: Db2 utility windows are colliding with markets open. Andre wants AMI Ops coverage and recovery evidence for the mainframe estate.',
    phone: '+1 (212) 555-0218',
    email: 'andre.wallace@jpmorganchase.example',
  },
  {
    id: 'lead-wfc-01',
    contactName: 'Monica Alvarez',
    title: 'Director of Batch Automation',
    company: 'Wells Fargo',
    industry: 'Banking',
    productFit: 'Control-M',
    buyingTrigger:
      'Sample trigger: ACH and card posting missed a restart SLA last month. Monica wants restart-from-failure across the batch automation estate.',
    phone: '+1 (704) 555-0224',
    email: 'monica.alvarez@wellsfargo.example',
  },
  {
    id: 'lead-wfc-02',
    contactName: 'James Whitaker',
    title: 'VP IT Operations',
    company: 'Wells Fargo',
    industry: 'Banking',
    productFit: 'BMC AMI',
    buyingTrigger:
      'Sample trigger: exam prep needs clearer mainframe resilience evidence. James is reviewing BMC AMI recovery and operator guidance.',
    phone: '+1 (704) 555-0230',
    email: 'james.whitaker@wellsfargo.example',
  },
  {
    id: 'lead-dal-01',
    contactName: 'Lauren Briggs',
    title: 'VP Infrastructure',
    company: 'Delta Air Lines',
    industry: 'Airlines',
    productFit: 'Control-M',
    buyingTrigger:
      'Sample trigger: irregular operations expose weak handoffs between reservation, crew, and inventory jobs. Lauren wants event-driven Control-M flows.',
    phone: '+1 (404) 555-0241',
    email: 'lauren.briggs@delta.example',
  },
  {
    id: 'lead-dal-02',
    contactName: 'Chris Nguyen',
    title: 'Director of Mainframe Operations',
    company: 'Delta Air Lines',
    industry: 'Airlines',
    productFit: 'BMC AMI',
    buyingTrigger:
      'Sample trigger: overnight inventory extracts still settle on z/OS. Chris wants AMI Ops dashboards before the summer schedule load.',
    phone: '+1 (404) 555-0248',
    email: 'chris.nguyen@delta.example',
  },
  {
    id: 'lead-aal-01',
    contactName: 'Patricia Gomez',
    title: 'CIO',
    company: 'American Airlines',
    industry: 'Airlines',
    productFit: 'Control-M',
    buyingTrigger:
      'Sample trigger: a holiday disruption traced back to a legacy scheduler. Patricia asked for hybrid orchestration across z/OS, SAP, and AWS.',
    phone: '+1 (817) 555-0255',
    email: 'patricia.gomez@aa.example',
  },
  {
    id: 'lead-aal-02',
    contactName: 'Eric Dalton',
    title: 'VP Data Engineering',
    company: 'American Airlines',
    industry: 'Airlines',
    productFit: 'Control-M',
    buyingTrigger:
      'Sample trigger: revenue management files arrive after the planning window. Eric wants dependency-aware file movement with audit history.',
    phone: '+1 (817) 555-0262',
    email: 'eric.dalton@aa.example',
  },
  {
    id: 'lead-ual-01',
    contactName: 'Nina Kapoor',
    title: 'VP Infrastructure',
    company: 'United Airlines',
    industry: 'Airlines',
    productFit: 'Control-M',
    buyingTrigger:
      'Sample trigger: crew and airport systems miss ServiceNow handoffs during weather events. Nina wants Control-M tied to incident creation.',
    phone: '+1 (872) 555-0270',
    email: 'nina.kapoor@united.example',
  },
  {
    id: 'lead-ual-02',
    contactName: 'Omar Haddad',
    title: 'Director of Batch Automation',
    company: 'United Airlines',
    industry: 'Airlines',
    productFit: 'BMC AMI',
    buyingTrigger:
      'Sample trigger: cargo and loyalty batch windows overlap on peak weekends. Omar wants AMI Ops insight plus tighter job governance.',
    phone: '+1 (872) 555-0277',
    email: 'omar.haddad@united.example',
  },
  {
    id: 'lead-hca-01',
    contactName: 'Denise Harper',
    title: 'CIO',
    company: 'HCA Healthcare',
    industry: 'Healthcare',
    productFit: 'BMC AMI',
    buyingTrigger:
      'Sample trigger: hospital billing still settles on z/OS during a data center consolidation. Denise wants a mainframe resilience plan.',
    phone: '+1 (615) 555-0284',
    email: 'denise.harper@hcahealthcare.example',
  },
  {
    id: 'lead-hca-02',
    contactName: 'Victor Lang',
    title: 'Director of Mainframe Operations',
    company: 'HCA Healthcare',
    industry: 'Healthcare',
    productFit: 'BMC AMI',
    buyingTrigger:
      'Sample trigger: HIPAA findings called out Db2 change control. Victor is evaluating AMI Change Manager and recovery tooling.',
    phone: '+1 (615) 555-0291',
    email: 'victor.lang@hcahealthcare.example',
  },
  {
    id: 'lead-uhg-01',
    contactName: 'Sarah Kim',
    title: 'VP Data Engineering',
    company: 'UnitedHealth Group',
    industry: 'Healthcare',
    productFit: 'Control-M',
    buyingTrigger:
      'Sample trigger: eligibility files from the mainframe arrive after analytics jobs start. Sarah wants Control-M completion events into the data platform.',
    phone: '+1 (952) 555-0298',
    email: 'sarah.kim@unitedhealthgroup.example',
  },
  {
    id: 'lead-trv-01',
    contactName: 'Brian Keller',
    title: 'VP Infrastructure',
    company: 'Travelers',
    industry: 'Insurance',
    productFit: 'Control-M',
    buyingTrigger:
      'Sample trigger: claims modernization on AWS still depends on overnight mainframe extracts. Brian wants one orchestration layer.',
    phone: '+1 (860) 555-0305',
    email: 'brian.keller@travelers.example',
  },
  {
    id: 'lead-met-01',
    contactName: 'Alicia Romero',
    title: 'VP Data Engineering',
    company: 'MetLife',
    industry: 'Insurance',
    productFit: 'Control-M',
    buyingTrigger:
      'Sample trigger: actuarial model refresh waits on late z/OS extracts. Alicia wants SLA-aware workflow with restart from the failed step.',
    phone: '+1 (212) 555-0312',
    email: 'alicia.romero@metlife.example',
  },
  {
    id: 'lead-att-01',
    contactName: 'Kevin Brooks',
    title: 'CIO',
    company: 'AT&T',
    industry: 'Telecom',
    productFit: 'BMC AMI',
    buyingTrigger:
      'Sample trigger: mediation and prepaid billing still run on z/OS through traffic spikes. Kevin wants AMI Agentics on the ops shortlist.',
    phone: '+1 (214) 555-0319',
    email: 'kevin.brooks@att.example',
  },
  {
    id: 'lead-vz-01',
    contactName: 'Maya Thompson',
    title: 'Director of Mainframe Operations',
    company: 'Verizon',
    industry: 'Telecom',
    productFit: 'BMC AMI',
    buyingTrigger:
      'Sample trigger: after-hours pages rose after senior operators retired. Maya is piloting BMC AMI Agentics for guided incident triage.',
    phone: '+1 (212) 555-0326',
    email: 'maya.thompson@verizon.example',
  },
  {
    id: 'lead-wmt-01',
    contactName: 'Hannah Cole',
    title: 'VP Infrastructure',
    company: 'Walmart',
    industry: 'Retail',
    productFit: 'Control-M',
    buyingTrigger:
      'Sample trigger: holiday peak exposed brittle job chains between SAP, warehouse, and store pricing. Hannah wants enterprise workload automation.',
    phone: '+1 (479) 555-0333',
    email: 'hannah.cole@walmart.example',
  },
  {
    id: 'lead-tgt-01',
    contactName: 'Leo Martinez',
    title: 'VP Data Engineering',
    company: 'Target',
    industry: 'Retail',
    productFit: 'Control-M',
    buyingTrigger:
      'Sample trigger: demand forecasting starts before POS close files arrive. Leo wants dependency-aware orchestration with business SLAs.',
    phone: '+1 (612) 555-0340',
    email: 'leo.martinez@target.example',
  },
  {
    id: 'lead-mfg-01',
    contactName: 'Robert Klein',
    title: 'VP Infrastructure',
    company: 'Ironwood Manufacturing',
    industry: 'Manufacturing',
    productFit: 'Control-M',
    buyingTrigger:
      'Sample trigger: plant MES, SAP, and warehouse jobs miss handoffs across three sites. Robert wants one Control-M calendar for production close.',
    phone: '+1 (313) 555-0347',
    email: 'robert.klein@ironwoodmfg.example',
  },
  {
    id: 'lead-mfg-02',
    contactName: 'Elena Petrova',
    title: 'Director of Batch Automation',
    company: 'Ironwood Manufacturing',
    industry: 'Manufacturing',
    productFit: 'Control-M',
    buyingTrigger:
      'Sample trigger: overnight MRP runs fail without a clean restart path. Elena wants Control-M restart-from-failure and SLA alerts.',
    phone: '+1 (313) 555-0354',
    email: 'elena.petrova@ironwoodmfg.example',
  },
  {
    id: 'lead-nrg-01',
    contactName: 'Samuel Ortiz',
    title: 'CIO',
    company: 'Red Mesa Energy',
    industry: 'Energy',
    productFit: 'BMC AMI',
    buyingTrigger:
      'Sample trigger: settlement and outage systems still depend on z/OS batch. Samuel wants AMI Ops visibility before storm season.',
    phone: '+1 (713) 555-0361',
    email: 'samuel.ortiz@redmesaenergy.example',
  },
  {
    id: 'lead-nrg-02',
    contactName: 'Claire Bennett',
    title: 'VP IT Operations',
    company: 'Red Mesa Energy',
    industry: 'Energy',
    productFit: 'Control-M',
    buyingTrigger:
      'Sample trigger: field telemetry, billing, and regulatory reporting run on separate schedulers. Claire wants one SLA view across the estate.',
    phone: '+1 (713) 555-0368',
    email: 'claire.bennett@redmesaenergy.example',
  },
]

export const LEAD_POOL: Lead[] = LEAD_SEEDS.map((lead) => ({
  ...lead,
  vertical: VERTICAL_BY_INDUSTRY[lead.industry] ?? 'Manufacturing & Energy',
}))

export const LEAD_BY_ID: Record<string, Lead> = Object.fromEntries(
  LEAD_POOL.map((lead) => [lead.id, lead]),
)

export function leadsForAccount(company: string): Lead[] {
  return LEAD_POOL.filter((lead) => lead.company === company)
}

export function leadsForVertical(vertical: VerticalMarket): Lead[] {
  return LEAD_POOL.filter((lead) => lead.vertical === vertical)
}

export function pickDailyLeads(generationIndex: number, count = 10): Lead[] {
  const pool = LEAD_POOL
  const start = (generationIndex * count) % pool.length
  const picked: Lead[] = []
  const seen = new Set<string>()
  for (let i = 0; i < pool.length && picked.length < count; i += 1) {
    const lead = pool[(start + i) % pool.length]
    if (seen.has(lead.id)) continue
    seen.add(lead.id)
    picked.push(lead)
  }
  return picked
}
