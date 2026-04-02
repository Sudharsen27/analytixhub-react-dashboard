export const TENDER_STATUS = /** @type {const} */ ({
  pre: 'pre',
  active: 'active',
  awarded: 'awarded',
  closed: 'closed',
})

/**
 * Shared mock dataset (no API yet).
 * Keep it simple but structured so filters can drive the UI.
 */
export const tenders = [
  {
    id: 't1',
    status: TENDER_STATUS.active,
    tag: 'Highway',
    tone: 'violet',
    title: 'Mumbai Metro Line 4 Extension',
    org: 'MMRDA',
    value: '₹4,230 CR',
    time: 'Deadline: 15 Feb',
  },
  {
    id: 't2',
    status: TENDER_STATUS.pre,
    tag: 'Smart City',
    tone: 'emerald',
    title: 'Urban Mobility Upgrade Package',
    org: 'MoHUA',
    value: '₹1,180 CR',
    time: 'Pre-bid: 21 Feb',
  },
  {
    id: 't3',
    status: TENDER_STATUS.active,
    tag: 'Metro Rail',
    tone: 'cyan',
    title: 'Station Modernization – Phase 2',
    org: 'MMRDA',
    value: '₹5,670 CR',
    time: 'Deadline: 02 Mar',
  },
  {
    id: 't4',
    status: TENDER_STATUS.awarded,
    tag: 'Infra',
    tone: 'rose',
    title: 'National Highway Safety Systems',
    org: 'NHAI',
    value: '₹890 CR',
    time: 'Awarded: 10 Feb',
  },
  {
    id: 't5',
    status: TENDER_STATUS.closed,
    tag: 'Rail',
    tone: 'violet',
    title: 'Depot Maintenance Services',
    org: 'Indian Railways',
    value: '₹210 CR',
    time: 'Closed: 03 Feb',
  },
  {
    id: 't6',
    status: TENDER_STATUS.pre,
    tag: 'Highway',
    tone: 'cyan',
    title: 'Highway NH-48 – Smart Tolling',
    org: 'NHAI',
    value: '₹2,340 CR',
    time: 'Pre-bid: 19 Feb',
  },
  {
    id: 't7',
    status: TENDER_STATUS.active,
    tag: 'Smart City',
    tone: 'emerald',
    title: 'City Command Center Expansion',
    org: 'Municipal Corp',
    value: '₹640 CR',
    time: 'Deadline: 11 Mar',
  },
  {
    id: 't8',
    status: TENDER_STATUS.awarded,
    tag: 'Metro Rail',
    tone: 'cyan',
    title: 'Rolling Stock Procurement',
    org: 'DMRC',
    value: '₹3,950 CR',
    time: 'Awarded: 28 Jan',
  },
]

