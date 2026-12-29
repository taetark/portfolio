const soon = 'Description coming soon.'

// Dates: d(label shown on the site, sort number YYYYMM, machine-readable date)
// Sort uses the END month, so ranges sit where they finished. Use y(2026) if you only know the year.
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
    {
    slug: 'trustline',
    date: d('Aug 2025', 202508, '2025-08'),
    media: {
      mp4: 'trustline.mp4',
      gif: 'trustline-zoom.gif',
      poster: 'trustline-prototype.png',
      alt: 'Trustline app prototype on a phone',
      caption: 'Prototype walkthrough, about 23 seconds. A person signs up with their phone number and a texted 6-digit code, adds their name and a caregiver to contact, reads the privacy screen, then presses the power button to turn scam call protection on.',
    },
    title: 'Trustline',
    event: 'Nat Ignite 2025',
    tab: 'hack',
    description: 'Trustline is a platform made to protect older adults from deep-fake voice scams',
    tagline: 'An app focused on protecting older adults from deep-fake voice scams',
  },
  { slug: 'haven', date: d('Feb 2026', 202602, '2026-02'), title: 'Haven', event: 'HackED 2026', tab: 'hack', description: 'Haven is a web app used to check how accessible a building is based on accessibility guides', tagline: 'Making homes in Canada more accessible to all audiences', media: {
      mp4: 'haven.mp4',
      gif: 'haven.gif',
      poster: 'haven.png',
      alt: 'Haven app prototype on laptop',
      caption:'Protoype'} },
  { slug: 'guard-ready', date: d('Apr 2026', 202604, '2026-04'), title: 'Guard Ready', featuredTitle: 'GuardReady', event: 'DevCon 2026', tab: 'hack', description: soon, tagline: 'A web platform dedicated to helping ESL learners thrive in the security industry', media: {
    poster: 'guardready.png', alt: 'Guard Ready photo prototype',
  }, },
  { slug: 'wahkohtowin', date: d('May 2026', 202605, '2026-05'), media: {
    poster: 'wakhatowin-poster.png',   // Still frame shown when Reduce Motion is on or before video loads
    mp4: 'wahkohtowin.mp4',             // Plays automatically on Home, Projects, and Detail pages
    gif: 'wahkohtowin.gif',          // Optional: only needed if you want a GIF fallback
    alt: 'Wakhatowin prototype walkthrough showing ...',
    caption: 'Prototype walkthrough, about X seconds ...',}, title: 'Wâhkôhtowin', event: 'ColorStack 2026', tab: 'hack', description: soon },
  { slug: 'ada hacks 2027', date: d('Dec 2026', 202612, '2026-12'), title: 'Ada Hacks', featuredTitle: 'AdaHacks 2027', event: 'Ada Hacks 2027', tab: 'work', description: soon, tagline: 'soon', media: {
    poster: 'adahacks.png', alt: 'Ada Hacks not ready',
  }, },
  { slug: 'kanatahub', date: d('Mar 2026', 202603, '2026-03'), title: 'KanataHub', event: 'AdaHacks 2026', tab: 'hack', description: soon, media: {
      mp4: 'kanatahub.mp4',
      gif: 'kanatahub.gif',
      poster: 'kanatahub-poster.png',
      alt: 'Trustline app prototype on laptop',
      caption:'Protoype'} },  
  { slug: 'lint', date: d('Mar 2026', 202603, '2026-03'), title: 'Lint', event: 'FigBuild 2026', tab: 'hack', description: soon, media: {
    poster: 'lint-poster.png', alt: 'Lint photo prototype',
  }, },
  { slug: 'lockedin', date: d('Jan 2026', 202601, '2026-01'), title: 'Lockedin', event: 'nwHacks 2026', tab: 'hack', description: 'A desktop app used to solve procrastination and help the person lock in', media: {
    mp4: 'lockedin.mp4', poster: 'Lockedin.png', alt: 'Lockedin photo prototype',
  }, },
  { slug: 'natsite', date: d('Mar 2026 – Jun 2026', 202606, '2026-03'), title: 'NATSite', event: '', tab: 'work', description: 'NATSite is a website introducing NAT and is reworked every year to fit the theme of the new year.', media: {
      mp4: 'natsite.mp4',
      gif: 'natsite.gif',
      poster: 'natsite-poster.png',
      alt: 'Trustline app prototype on a phone',
      caption: 'Prototype walkthrough, about 23 seconds. A person signs up with their phone number and a texted 6-digit code, adds their name and a caregiver to contact, reads the privacy screen, then presses the power button to turn scam call protection on.',}, },
  { slug: 'eht', date: d('Oct 2025 – Jun 2026', 202606, '2025-10'), title: 'EHT', event: '', tab: 'work', description: 'Web application that promotes innovation and internal networking pipelines for NAT.', media: {
    mp4: 'eht.mp4',poster: 'EHT.png', alt: 'EHT photo prototype',
  },},
  { slug: 'internal-tools', date: d('Oct 2025 – Dec 2025', 202512, '2025-10'), title: 'Internal Tools', event: '', tab: 'work', description: 'Web application used to access Blueprint components for the Software Engineering team.', media: {
    poster: 'strata.png', alt: 'Strata not ready',
  }, },
  { slug: 'finder', date: d('Jul 2023 – Aug 2023', 202308, '2023-07'), title: 'Finder', event: 'Personal Project', tab: 'personal', description: 'An app to solve indecision about where to eat. ', media: {
    poster: 'Finder.png', alt: 'Finder photo prototype',
  },  },
  { slug: 'campsite-app', date: d('Sep 2026 – Dec 2026', 202612, '2026-09'), title: 'Campsite App', event: 'CMPUT 301', tab: 'school', description: 'Campsite app built for CMPUT 301 for Introduction to Software Engineering.', media: {
      mp4: 'campsite.mp4',
      gif: 'campsite.gif',
      poster: 'campsite-poster.png',
      alt: 'Trustline app prototype on a phone',
      caption: 'Prototype walkthrough, about 23 seconds. A person signs up with their phone number and a texted 6-digit code, adds their name and a caregiver to contact, reads the privacy screen, then presses the power button to turn scam call protection on.',}, },
]

export const featuredSlugs = ['trustline', 'haven', 'guard-ready']

// newest first (by end date, then by start date); projects without a date go last
const byRecent = (a, b) =>
  (b.date?.sort ?? -1) - (a.date?.sort ?? -1) || (b.date?.iso ?? '').localeCompare(a.date?.iso ?? '')
export const sorted = [...projects].sort(byRecent)
const recent = sorted.filter((p) => p.date)
export const listFor = (tab) => (tab === 'recent' ? recent : sorted.filter((p) => p.tab === tab))