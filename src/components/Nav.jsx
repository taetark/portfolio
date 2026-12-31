import { NavLink } from 'react-router-dom'

export default function Nav() {
  const goContact = (e) => {
    e.preventDefault()
    document.getElementById('contact')?.scrollIntoView()
  }
  return (
    <nav aria-label="Main">
      <NavLink to="/" end>HOME</NavLink>
      <NavLink to="/about">ABOUT</NavLink>
      <NavLink to="/projects">PROJECTS</NavLink>
      <NavLink to="/resume">RESUME</NavLink>
      <a href="#contact" onClick={goContact}>CONTACT</a>
    </nav>
  )
}
