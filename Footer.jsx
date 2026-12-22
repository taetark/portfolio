import { socials } from '../data/about.js'

export default function Footer() {
  return (
    <footer className="center" id="contact" style={{ margin: '100px 0 40px' }}>
      <h2>wanna find me?</h2>
      <p className="serif">arien (dot) alabar (at) gmail (dot) com</p>
      <ul className="tags" style={{ justifyContent: 'center' }}>
        {socials.map((s) => (
          <li key={s.name}><a href={s.href} target="_blank" rel="noopener noreferrer">{s.name}</a></li>
        ))}
      </ul>
    </footer>
  )
}
