import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal.jsx'
import usePageTitle from '../components/usePageTitle.js'
import { clubExperience, workExperience, toolGroups, skills } from '../data/about.js'
import { img } from '../lib.js'

function Timeline({ items }) {
  return (
    <ol>
      {items.map((it, n) => (
        <Reveal as="li" i={n} key={it.role + it.lines[0]}>
          <h4>{it.role}</h4>
          {it.lines.map((l, k) => <span key={k}>{k > 0 && <br />}{l}</span>)}
        </Reveal>
      ))}
    </ol>
  )
}

export default function About() {
  usePageTitle('About')
  return (
    <>
      <Link to="/">&lt; head back</Link>
      <div className="two">
        <Reveal i={0}>
          <h1>more about<br /><span style={{ color: 'var(--main)' }}>my story</span></h1>
          <p><b>pronouns:</b> she/they<br /><b>likes:</b> vinyl, brunch, stardew valley</p>
          <p>Hi, I’m Arien as you already know. Other than what you know about me, I love accessibility and I found it through my hackathons especially hearing about those who struggle to be heard in these spaces. As someone with ADHD myself, I advocate for myself a lot in spaces and I want to amplify the voices that go ignored. In terms of experience, I’ve done UX research and design work for Network for Applied Technology, Blueprint Chapter UAlberta. I’ve also worked in non profits in design (graphics) &amp; marketing. If you don’t find me doing another hackathon, proposing research or another side quest. I can be found at a matcha cafe and hoping I’m able to one day vinyl dj. I’m also a chronic traveler and you will find me last minute packing.</p>
        </Reveal>
        <Reveal i={1}>
          <div className="portrait">
            <img className="photo round" src={img('photo-about.jpg')} alt="Arien smiling at dusk with a mountain and water behind her" />
            <img className="smiski" src={img('smiski.png')} alt="Green Smiski figure typing on a laptop" />
          </div>
        </Reveal>
      </div>

      <Reveal as="h2">take a peek at my experience</Reveal>
      <div className="two">
        <div style={{ alignSelf: 'start' }}><h3>Club Experience</h3><Timeline items={clubExperience} /></div>
        <div><h3>Work Experience</h3><Timeline items={workExperience} /></div>
      </div>

      <Reveal as="h2" className="center" style={{ marginBottom: 24 }}>all my tool stacks and skills</Reveal>
      <div className="tools">
        {toolGroups.map((g, n) => (
          <Reveal className="toolgroup" i={n} key={g.name}>
            <h3>{g.name}</h3>
            <div className="logos">
              {g.items.map((t) => <img key={t.file} src={img(t.file)} alt={t.alt} height="95" className={t.cls} />)}
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal as="h4">Skills</Reveal>
      <Reveal as="p" className="legend">
        <span><i className="dot soft" />soft skills</span> <span><i className="dot tech" />technical skills</span>
      </Reveal>
      <ul className="skills">
        {skills.map((s, n) => <Reveal as="li" i={n} className={s.type} key={s.name}>{s.name}</Reveal>)}
      </ul>
      <div style={{ height: 120 }} />
    </>
  )
}
