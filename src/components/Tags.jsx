import { skills } from '../data/about.js'

// Skill pills for a project. Write each tag in projects.js as plain text, with an optional colour:
//   'Flutter'          -> navy        (technical)
//   'Teamwork:soft'    -> grey-green  (soft skill)
//   'Figma:tool'       -> blue        (tool)
// If you don't add a colour, a skill that is on your About page keeps that colour, anything else is navy.
const KNOWN = ['soft', 'tech', 'tool']

function parse(raw) {
  const [name, type] = raw.split(':').map((s) => s.trim())
  const fromAbout = skills.find((s) => s.name === name)?.type
  return { name, type: KNOWN.includes(type) ? type : fromAbout || 'tech' }
}

export default function Tags({ tags }) {
  if (!tags || !tags.length) return null
  return (
    <ul className="skills proj-tags" aria-label="Skills used">
      {tags.map(parse).map((t) => <li key={t.name} className={t.type}>{t.name}</li>)}
    </ul>
  )
}