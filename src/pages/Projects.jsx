import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal.jsx'
import ProjectCard from '../components/ProjectCard.jsx'
import usePageTitle from '../components/usePageTitle.js'
import { useSettings } from '../context/SettingsContext.jsx'
import { projects, TABS } from '../data/projects.js'

export default function Projects() {
  usePageTitle('Projects')
  const { state } = useSettings()
  const [active, setActive] = useState('hack')
  const [leaving, setLeaving] = useState(false)
  const timer = useRef(null)
  useEffect(() => () => clearTimeout(timer.current), [])

  // fade the old cards out, then bring the new ones in one after another
  const choose = (key) => {
    if (key === active) return
    clearTimeout(timer.current)
    if (state.motion === 'on') {
      setLeaving(true)
      timer.current = setTimeout(() => { setActive(key); setLeaving(false) }, 180)
    } else {
      setActive(key)
    }
  }

  const list = projects.filter((p) => p.tab === active)
  return (
    <>
      <Link to="/">&lt; head back</Link>
      <Reveal as="h1" style={{ marginTop: 32 }}>my project list</Reveal>
      <div className="tabs" role="group" aria-label="Filter projects">
        {TABS.map((t) => (
          <button key={t.key} type="button" aria-pressed={active === t.key} aria-controls="projects-panel" onClick={() => choose(t.key)}>{t.label}</button>
        ))}
      </div>
      <div id="projects-panel" key={active} className={leaving ? 'tab-out' : 'tab-in'}>
        <div className="grid2">
          {list.map((p, i) => <ProjectCard key={p.slug} project={p} index={i} />)}
          {list.length % 2 === 1 && <article className="soon" style={{ '--i': list.length }}>coming soon...</article>}
        </div>
      </div>
    </>
  )
}
