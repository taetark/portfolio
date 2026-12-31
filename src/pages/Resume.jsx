import Reveal from '../components/Reveal.jsx'
import usePageTitle from '../components/usePageTitle.js'
import { clubExperience, workExperience, skills, socials } from '../data/about.js'
import { sorted } from '../data/projects.js'

// put your PDF in the public/ folder with this name
const RESUME_FILE = 'resume.pdf'

function Entry({ title, lines, aside }) {
  return (
    <div className="res-item">
      <div className="res-main">
        <h4>{title}</h4>
        {lines.map((l, i) => <p key={i}>{l}</p>)}
      </div>
      {aside && <p className="res-aside">{aside}</p>}
    </div>
  )
}

// split "Org | dates | note" style lines from about.js into org, dates and notes
function split(item) {
  const [org, dates, ...rest] = item.lines
  return { title: item.role, lines: [org, ...rest], aside: dates }
}

export default function Resume() {
  usePageTitle('Resume')
  const projects = sorted.filter((p) => p.date)
  return (
    <div className="resume">
      <Reveal as="h1">resume</Reveal>
      <Reveal className="res-actions" i={1}>
        <a className="btn" href={`${import.meta.env.BASE_URL}${RESUME_FILE}`} download>download PDF</a>
        <button type="button" className="more" onClick={() => window.print()}>print this page</button>
      </Reveal>

      <Reveal as="section" className="res-sec">
        <h2>education</h2>
        <Entry title="University of Alberta" lines={['Psychology major, Computing Science minor']} aside="Third year" />
      </Reveal>

      <Reveal as="section" className="res-sec">
        <h2>work experience</h2>
        {workExperience.map((w) => <Entry key={w.role + w.lines[0]} {...split(w)} />)}
      </Reveal>

      <Reveal as="section" className="res-sec">
        <h2>club experience</h2>
        {clubExperience.map((c) => <Entry key={c.role + c.lines[0]} {...split(c)} />)}
      </Reveal>

      <Reveal as="section" className="res-sec">
        <h2>projects</h2>
        {projects.map((p) => (
          <Entry
            key={p.slug}
            title={p.title}
            lines={[p.event, p.description !== 'Description coming soon.' ? p.description : null].filter(Boolean)}
            aside={p.date.label}
          />
        ))}
      </Reveal>

      <Reveal as="section" className="res-sec">
        <h2>skills</h2>
        <ul className="skills">
          {skills.map((s) => <li key={s.name} className={s.type}>{s.name}</li>)}
        </ul>
      </Reveal>

      <Reveal as="section" className="res-sec">
        <h2>contact</h2>
        <p>arien (dot) alabar (at) gmail (dot) com</p>
        <p>{socials.map((s, i) => (
          <span key={s.name}>{i > 0 && ' · '}<a href={s.href} target="_blank" rel="noopener noreferrer">{s.name}</a></span>
        ))}</p>
      </Reveal>
    </div>
  )
}