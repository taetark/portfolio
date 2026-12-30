import { Link } from 'react-router-dom'
import usePageTitle from '../components/usePageTitle.js'

// shown when someone opens an address that doesn't exist
export default function NotFound() {
  usePageTitle('Page not found')
  return (
    <div className="center" style={{ margin: '80px 0 140px' }}>
      <p className="serif">404</p>
      <h1>page not found</h1>
      <p className="serif">this page doesn’t exist, or it moved. let’s get you back.</p>
      <Link className="btn" to="/">back to home</Link>
      <p style={{ marginTop: 24 }}><Link to="/projects">or take a look at my projects</Link></p>
    </div>
  )
}