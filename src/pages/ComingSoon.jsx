import { Link } from 'react-router-dom'
import usePageTitle from '../components/usePageTitle.js'

// a holding page for anything you haven't built yet. Link to it with <Link to="/coming-soon">
export default function ComingSoon() {
  usePageTitle('Coming soon')
  return (
    <div className="center" style={{ margin: '80px 0 140px' }}>
      <p className="serif">still in the works</p>
      <h1>coming soon</h1>
      <p className="serif">i’m still building this page. check back soon!</p>
      <Link className="btn" to="/">back to home</Link>
      <p style={{ marginTop: 24 }}><Link to="/projects">or take a look at my projects</Link></p>
    </div>
  )
}