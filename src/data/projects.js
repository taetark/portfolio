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
    meta: {
      'Problem provider': 'CABHI community manager',
      Designed: 'Logo, branding, onboarding, home, settings, privacy and help',
      Role: 'Lead UX Designer',
      Timeline: '36 hour hackathon from Aug 8 - Aug 10',
      Team: '6 members: Front End, Back End and UX Design',
    },
    sections: [
      {
        heading: 'Overview of Trustline',
        text: [
          `Designing a simple, trustworthy way to help older adults guard against deepfake voice scams.`,
          `Trustline began at NAT Ignite 2025. Our problem provider, a community manager for older adults at CABHI, brought us the challenge. I designed the logo, branding, onboarding, home screen, settings and privacy and help pages so our front-end team had designs to build from.`,
        ],
      },
      {
        heading: 'What was the problem?',
        text: [
          `Older adults are struggling with deepfake voice scams. The app had to protect them while feeling simple and safe to use. 
          Our problem provider works with older adults regularly and asked for something simple with a clear call to action to make sure it isn't overwhelming.`,
        ],
      },
      {
        heading: 'What were some constraints that I ran into',
        bullets: [
          `Accessibility: readable text, high contrast and possible motor difficulties.`,
          `Onboarding drop-off: frustration could lead older adults to give up.`,
          `Two audiences: older adults and their caregivers.`,
          `Time: we had to settle some designs before everyone was fully satisfied.`,
        ],
      },
      {
        heading: 'How did I explore and brand?',
        text: [
          `A teammate brainstormed an early vision for the app and found an existing VPN component. I chose to build my own, shaped around our audience’s need for simplicity.`,
          `I started with the logo. I made three samples, and after the team’s research also pointed to a shield, I designed a shield with a T. I had seen shields most often among scam prevention apps.`,
          `I chose a deep blue after researching trust symbolism, looking at big brands, drawing on personal experience and asking teammates. Our problem provider advised high contrast.`,
        ], images: [{ src: 'Trustline_Inspo.png', alt: 'Describe what the picture shows', caption: 'The three early logo samples and the final shield' }],
      },
      {
        heading: 'Key decision: a home screen that is easy to act on',
        text: [
          `Many VPN apps I studied put the main button in the middle. I moved ours lower to make it easier to reach for people who may have motor difficulties.`,
          `Our problem provider suggested adding context. I added a prompt pointing to the button, a connected or not connected status and supporting text, so users could tell whether protection was on. I also added a timer showing how long it had been on.`,
          `The screen felt very empty at first. I kept the white space to give the important elements room. Settings went in the familiar top-right corner, and a “Hello, [name]” greeting made the app feel warmer. We considered an orange hover state but chose blue for consistency.`,
        ],
      },
      {
        heading: 'Key decision: low-friction onboarding',
        text: [
          `We chose phone verification over email, since our problem provider advised it and phones can offer to fill in the code. We used six digits, following standard practice and her recommendation.`,
          `I added headers and plain-language explanations, and asked for first and last name to personalize the app.`,
        ],
      },
      {
        heading: 'Key decision: privacy up front',
        text: [
          `Trust was central to the problem, so I put privacy in onboarding. I studied VPN and scam call apps and privacy laws, used icons in our brand colour and highlighted the Privacy Policy and Terms of Service. I aimed for language that was easy to understand while still reading as formal and credible.`,
        ],
      },
      {
        heading: 'Key decision: including caregivers',
        text: [
          `Most of our audience had a caregiver. We collected the caregiver’s phone number as an emergency contact who would receive a text. The step could be skipped by anyone without a caregiver or who preferred not to add one.`,
        ],
      },
      {
        heading: 'Key decision: simpler settings and help',
        text: [
          `A traditional settings page felt like too much to take in, so I kept only what was needed: edit profile at the top, then notifications, privacy statement, help center and report a problem, with log out and deactivate last.`,
          `The help center is a single FAQ with a link to report a problem. Instead of a form, we provided a phone number, because our problem provider said older users would rather call.`,
        ],
      },
      {
        heading: 'The hardest trade-off: one profile, two people',
        text: [
          `My first idea was to show the user’s profile, with a button to switch to the caregiver’s. Our problem provider felt switching back and forth would be too much work, so I combined them.`,
          `The result was crowded, and most of my teammates agreed. A dividing line helped separate the two, but did not fully solve it. We kept the design because of time and because we had not agreed on a better one.`,
        ],
      },
      {
        heading: 'Outcome',
        text: [
          `After designing Trustline, we surveyed older adults on whether they would use it. The surveys measured interest in using the app; we did not test how easily people could use the design, and our reach was limited.`,
          // add how many people responded, what you asked and what they said
        ],
      },
      {
        heading: 'Reflection',
        text: [
          `Most of what I learned was about accessibility and empathetic design. Designing for older adults meant taking needs like motor difficulties, contrast and clear context seriously, without treating them like children. My goal was an app that is clear and supportive while still respecting that its users are capable adults.`,
          `As a next step, I would watch older adults try tasks such as turning protection on and finding the caregiver’s details, to see where the design helps and where it gets in the way.`,
        ],
      },
    ],
  },
  
  { slug: 'haven', date: d('Feb 2026', 202602, '2026-02'), title: 'Haven', event: 'HackED 2026', tab: 'hack', description: 'Haven is a web app used to check how accessible a building is based on accessibility guides', tagline: 'Making homes in Canada more accessible to all audiences', media: {
      mp4: 'haven.mp4',
      gif: 'haven.gif',
      poster: 'haven.png',
      alt: 'Haven app prototype on laptop',
      caption:'Protoype'}, 
      meta: {
      'Stream': 'Software & Accessibility',
      Designed: 'Logo, branding, onboarding, home, settings, privacy and help',
      Role: 'Lead UX Designer',
      Timeline: '48 hour hackathon from Feb 20 - Feb 22',
      Team: '5 members: Front End, Back End and UX Design'
    },},
  { slug: 'guard-ready', date: d('Apr 2026', 202604, '2026-04'), title: 'Guard Ready', featuredTitle: 'GuardReady', event: 'DevCon 2026', tab: 'hack', description: soon, tagline: 'A web platform dedicated to helping ESL learners thrive in the security industry', media: {
    poster: 'guardready.png', alt: 'Guard Ready photo prototype',
  }, meta: {
      'Problem Provider': 'Edmonton Unlimited',
      Designed: 'None but I provided guidance for UX and critiques of Design Systems',
      Role: 'UX Consultant & Guide',
      Timeline: '36 hour hackathon from April 24 - April 25',
      Team: '6 members: Front End, Back End, Business',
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
      caption: 'Prototype walkthrough, about 23 seconds. A person signs up with their phone number and a texted 6-digit code, adds their name and a caregiver to contact, reads the privacy screen, then presses the power button to turn scam call protection on.',},
    meta: {
      'Problem Provider': 'CMPUT 301 Professors & TAs',
      Designed: 'Design Systems, Logo, Branding and Wireframes',
      Role: 'UX Designer and Front End Engineer',
      Timeline: 'Project from September 2026-Nov 2026',
      Team: '6 members: UI, Back End Systems',
    }, },
]

export const featuredSlugs = ['trustline', 'haven', 'guard-ready']

// newest first (by end date, then by start date); projects without a date go last
const byRecent = (a, b) =>
  (b.date?.sort ?? -1) - (a.date?.sort ?? -1) || (b.date?.iso ?? '').localeCompare(a.date?.iso ?? '')
export const sorted = [...projects].sort(byRecent)
const recent = sorted.filter((p) => p.date)
export const listFor = (tab) => (tab === 'recent' ? recent : sorted.filter((p) => p.tab === tab))