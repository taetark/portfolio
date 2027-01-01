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
      <a href={`${import.meta.env.BASE_URL}public/images/resume.pdf`} target="_blank" rel="noopener noreferrer" aria-label="Resume (PDF, opens in a new tab)"> RESUME </a>
      <a href="#contact" onClick={goContact}>CONTACT</a>
    </nav>
  )
}