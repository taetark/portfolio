const soon = 'Description coming soon.'

export const TABS = [
  { key: 'hack', label: 'hackathons' },
  { key: 'work', label: 'work' },
  { key: 'personal', label: 'personal' },
  { key: 'school', label: 'school' },
]

// Add a project by adding one object here. A page for it appears automatically.
export const projects = [
  { slug: 'trustline', title: 'Trustline', event: 'Nat Ignite 2025', tab: 'hack', description: 'Trustline is a platform made to protect older adults from deep-fake voice scams', tagline: 'An app focused on protecting older adults from deep-fake voice scams' },
  { slug: 'haven', title: 'Haven', event: 'HackED 2026', tab: 'hack', description: 'Haven is a web app used to check how accessible a building is based on accessibility guides', tagline: 'Making homes in Canada more accessible to all audiences' },
  { slug: 'guard-ready', title: 'Guard Ready', featuredTitle: 'GuardReady', event: 'DevCon 2026', tab: 'hack', description: soon, tagline: 'A web platform dedicated to helping ESL learners thrive in the security industry' },
  { slug: 'wahkohtowin', title: 'Wâhkôhtowin', event: 'ColorStack 2026', tab: 'hack', description: soon },
  { slug: 'lint', title: 'Lint', event: 'FigBuild 2026', tab: 'hack', description: soon },
  { slug: 'lockedin', title: 'Lockedin', event: 'nwHacks 2026', tab: 'hack', description: soon },
  { slug: 'natsite', title: 'NATSite', event: '', tab: 'work', description: soon },
  { slug: 'eht', title: 'EHT', event: '', tab: 'work', description: soon },
  { slug: 'internal-tools', title: 'Internal Tools', event: '', tab: 'work', description: soon },
  { slug: 'finder', title: 'Finder', event: 'Personal Project', tab: 'personal', description: soon },
  { slug: 'cmput-301', title: 'CMPUT 301', event: 'University of Alberta', tab: 'school', description: 'Coursework from CMPUT 301, Introduction to Software Engineering at the University of Alberta.' },
]

export const featuredSlugs = ['trustline', 'haven', 'guard-ready']
