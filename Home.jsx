import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal.jsx'
import Doodle from '../components/Doodle.jsx'
import MoreLink from '../components/MoreLink.jsx'
import usePageTitle from '../components/usePageTitle.js'
import { projects, featuredSlugs } from '../data/projects.js'
import { img } from '../lib.js'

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
              {p.media ? <img className="cardimg" src={img(p.media.poster)} alt={p.media.alt} /> : <div className="ph">{p.featuredTitle || p.title} image</div>}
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
