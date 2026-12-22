import { Link, Navigate, useParams } from 'react-router-dom'
import Reveal from '../components/Reveal.jsx'
import MoreLink from '../components/MoreLink.jsx'
import usePageTitle from '../components/usePageTitle.js'
import { sorted as projects } from '../data/projects.js'
import PrototypeVideo from '../components/PrototypeVideo.jsx'

const SECTIONS = ['overview', 'my role', 'what i made']

export default function ProjectDetail() {
  const { slug } = useParams()
  const index = projects.findIndex((p) => p.slug === slug)
  const p = projects[index]
  usePageTitle(p ? p.title : 'Projects')
  if (!p) return <Navigate to="/projects" replace />

  const prev = projects[(index - 1 + projects.length) % projects.length]
  const next = projects[(index + 1) % projects.length]
  const subtitle = p.event || `${p.tab} project`

  return (
    <>
      <Link to="/projects">&lt; head back</Link>
      <div className="two">
        <Reveal i={0}>
          <h1 style={{ marginTop: 32 }}>{p.title}</h1>
          <p className="serif">{subtitle}</p>
          <p className="date">{p.date ? <time dateTime={p.date.iso}>{p.date.label}</time> : 'date coming soon'}</p>
          <p>{p.description}</p>
        </Reveal>
            <Reveal i={1}>{p.media ? <PrototypeVideo media={p.media} /> : <div className="ph">{p.title} image</div>}</Reveal>
      </div>
      <Reveal as="h2">the case <em>study</em></Reveal>
      <div className="grid3">
        {SECTIONS.map((s, n) => (
          <Reveal as="article" className="soon" i={n} key={s}>
            <div><h3>{s}</h3><p>coming soon...</p></div>
          </Reveal>
        ))}
      </div>
      <div className="pn">
        <MoreLink to={`/projects/${prev.slug}`} label={`Previous project: ${prev.title}`} arrow="←" arrowFirst>{` ${prev.title}`}</MoreLink>
        <MoreLink to={`/projects/${next.slug}`} label={`Next project: ${next.title}`}>{`${next.title}`}</MoreLink>
      </div>
    </>
  )
}