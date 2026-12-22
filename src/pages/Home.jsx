import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal.jsx'
import Doodle from '../components/Doodle.jsx'
import MoreLink from '../components/MoreLink.jsx'
import usePageTitle from '../components/usePageTitle.js'
import { useSettings } from '../context/SettingsContext.jsx'
import { projects, featuredSlugs } from '../data/projects.js'
import { img } from '../lib.js'

function FeaturedMedia({ media, title }) {
  const { state } = useSettings()
  const ref = useRef(null)
  const [visible, setVisible] = useState(true)
  const isVideo = Boolean(media?.mp4 || media?.webm)
  const playing = state.motion === 'on' && visible

  useEffect(() => {
    const el = ref.current
    if (!el || !('IntersectionObserver' in window)) return
    const io = new IntersectionObserver(([en]) => setVisible(en.isIntersecting), { threshold: 0.35 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    const v = ref.current
    if (!v || !isVideo) return
    if (playing) {
      const p = v.play()
      if (p && p.catch) p.catch(() => {})
    } else {
      v.pause()
    }
  }, [playing, isVideo])

  if (!media) return <div className="ph">{title} image</div>

  if (isVideo) {
    return (
      <video
        ref={ref}
        className="featuredimg"
        muted
        loop
        playsInline
        preload="auto"
        poster={img(media.poster)}
        aria-label={media.alt}
      >
        {media.webm && <source src={img(media.webm)} type="video/webm" />}
        <source src={img(media.mp4)} type="video/mp4" />
      </video>
    )
  }

  const src = media.gif && state.motion === 'on' ? media.gif : media.poster
  return <img ref={ref} className="featuredimg" src={img(src)} alt={media.alt} />
}

export default function Home() {
  usePageTitle('Home')
  const featured = featuredSlugs.map((s) => projects.find((p) => p.slug === s))
  return (
    <>
      <div className="two">
        <Reveal i={0}>
          <h1>hi, i’m <em>arien</em></h1>
          <h2>i do <em>accessibility ux research &amp; design systems</em></h2>
          <p className="serif">and i &lt;3 my dog</p>
        </Reveal>
        <Reveal i={1}><Doodle /></Reveal>
      </div>

      <div className="two">
        <Reveal i={0}>
          <h2>A bit about <span className="navy">me</span>...</h2>
          <ul>
            <li>I’m a third year student from the <b className="navy">University of Alberta</b></li>
            <li>I’ve been designing since I was 12</li>
            <li>My major is Psychology with a Minor in Computing Science</li>
            <li>I love hackathons, you’ll find me judging or participating</li>
            <li>I love matcha and my bose headphones</li>
          </ul>
          <Link className="btn" to="/about">learn more about me :)</Link>
        </Reveal>
        <Reveal i={1}>
          <img className="photo round" src={img('photo-home.jpg')} alt="Arien holding a coffee cup, wrapped in a cream scarf on a bench at night" />
        </Reveal>
      </div>

      <div className="center">
        <Reveal as="div">
          <h2>my prized projects</h2>
          <p className="serif">these are all the projects particularly focused on accessibility, ARIA and WCAG. my other projects can be found in my project tab or if you click the button below.</p>
        </Reveal>
        <div className="grid3">
          {featured.map((p, i) => (
            <Reveal as="article" i={i} key={p.slug}>
              <FeaturedMedia media={p.media} title={p.featuredTitle || p.title} />
              <h3 style={{ marginTop: 20 }}>{p.featuredTitle || p.title}</h3>
              <p className="serif">{p.tagline}</p>
              <MoreLink to={`/projects/${p.slug}`} label={`View more about ${p.featuredTitle || p.title}`} />
            </Reveal>
          ))}
        </div>
        <Reveal><Link className="btn" to="/projects">view all my projects</Link></Reveal>
      </div>
    </>
  )
}