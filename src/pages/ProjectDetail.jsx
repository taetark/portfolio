import { Link, Navigate, useParams } from 'react-router-dom'
import Reveal from '../components/Reveal.jsx'
import MoreLink from '../components/MoreLink.jsx'
import PrototypeVideo from '../components/PrototypeVideo.jsx'
import Tags from '../components/Tags.jsx'
import usePageTitle from '../components/usePageTitle.js'
import { sorted as projects } from '../data/projects.js'
import { img } from '../lib.js'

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
          <Tags tags={p.tags} />
          {p.meta && (
            <dl className="meta">
              {Object.entries(p.meta).map(([k, v]) => (
                <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
              ))}
            </dl>
          )}
        </Reveal>
        <Reveal i={1}>
          {p.media && (p.media.gif || p.media.mp4) ? (
            <PrototypeVideo media={p.media} />
          ) : p.media ? (
            <img className="proto-img" style={p.media.ratio ? { aspectRatio: p.media.ratio, objectFit: 'cover' } : undefined} src={img(p.media.poster)} alt={p.media.alt} />
          ) : (
            <div className="ph">{p.title} image</div>
          )}
        </Reveal>
      </div>

      <Reveal as="h2">the case <em>study</em></Reveal>
      {p.sections && p.sections.length ? (
        <div className="case">
          {p.sections.map((s) => (
            <Reveal as="section" className="case-sec" key={s.heading}>
              <h3>{s.heading}</h3>
              {s.text && s.text.map((t, i) => <p key={i}>{t}</p>)}
              {s.bullets && <ul>{s.bullets.map((b, i) => <li key={i}>{b}</li>)}</ul>}
              {s.images && s.images.map((im) => (
                <figure className="case-fig" key={im.src}>
                  <img src={img(im.src)} alt={im.alt} loading="lazy" />
                  {im.caption && <figcaption>{im.caption}</figcaption>}
                </figure>
              ))}
            </Reveal>
          ))}
        </div>
      ) : (
        <div className="grid3">
          {SECTIONS.map((s, n) => (
            <Reveal as="article" className="soon" i={n} key={s}>
              <div><h3>{s}</h3><p>coming soon...</p></div>
            </Reveal>
          ))}
        </div>
      )}

      <div className="pn">
        <MoreLink to={`/projects/${prev.slug}`} label={`Previous project: ${prev.title}`} arrow="←" arrowFirst>{` ${prev.title}`}</MoreLink>
        <MoreLink to={`/projects/${next.slug}`} label={`Next project: ${next.title}`}>{`${next.title}`}</MoreLink>
      </div>
    </>
  )
}