const soon = 'Description coming soon.'

// Dates: d(label shown on the site, sort number YYYYMM, machine-readable date)
// Use y(2026) when you only know the year. Leave date out if unknown.
const d = (label, sort, iso) => ({ label, sort, iso })
const y = (year) => d(String(year), year * 100, String(year))

export const TABS = [
  { key: 'recent', label: 'recent' },
  { key: 'hack', label: 'hackathons' },
  { key: 'work', label: 'work' },
  { key: 'personal', label: 'personal' },
  { key: 'school', label: 'school' },
]

// Add a project by adding one object here. A page for it appears automatically.
export const projects = [
  { slug: 'trustline', date: y(2025), title: 'Trustline', event: 'Nat Ignite 2025', tab: 'hack', description: 'Trustline is a platform made to protect older adults from deep-fake voice scams', tagline: 'An app focused on protecting older adults from deep-fake voice scams' },
  { slug: 'haven', date: y(2026), title: 'Haven', event: 'HackED 2026', tab: 'hack', description: 'Haven is a web app used to check how accessible a building is based on accessibility guides', tagline: 'Making homes in Canada more accessible to all audiences' },
  { slug: 'guard-ready', date: y(2026), title: 'Guard Ready', featuredTitle: 'GuardReady', event: 'DevCon 2026', tab: 'hack', description: soon, tagline: 'A web platform dedicated to helping ESL learners thrive in the security industry' },
  { slug: 'wahkohtowin', date: y(2026), title: 'Wâhkôhtowin', event: 'ColorStack 2026', tab: 'hack', description: soon },
  { slug: 'lint', date: y(2026), title: 'Lint', event: 'FigBuild 2026', tab: 'hack', description: soon },
  { slug: 'lockedin', date: y(2026), title: 'Lockedin', event: 'nwHacks 2026', tab: 'hack', description: soon },
  { slug: 'natsite', date: d('Sep 2025 – Jun 2026', 202606, '2026-06'), title: 'NATSite', event: '', tab: 'work', description: soon },
  { slug: 'eht', title: 'EHT', event: '', tab: 'work', description: soon },
  { slug: 'internal-tools', date: d('Oct 2025 – present', 999999, '2025-10'), title: 'Internal Tools', event: '', tab: 'work', description: soon },
  { slug: 'finder', title: 'Finder', event: 'Personal Project', tab: 'personal', description: soon },
  { slug: 'cmput-301', title: 'CMPUT 301', event: 'University of Alberta', tab: 'school', description: 'Coursework from CMPUT 301, Introduction to Software Engineering at the University of Alberta.' },
]

export const featuredSlugs = ['trustline', 'haven', 'guard-ready']

// newest first; projects without a date go last
const byRecent = (a, b) => (b.date?.sort ?? -1) - (a.date?.sort ?? -1)
export const sorted = [...projects].sort(byRecent)
export const RECENT_COUNT = 6
const recent = sorted.filter((p) => p.date).slice(0, RECENT_COUNT)
export const listFor = (tab) => (tab === 'recent' ? recent : sorted.filter((p) => p.tab === tab))