import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import AccessibilityMenu from './AccessibilityMenu.jsx'
import Nav from './Nav.jsx'
import Footer from './Footer.jsx'

export default function Layout() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return (
    <div className="wrap">
      <AccessibilityMenu />
      <Nav />
      <main>
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
