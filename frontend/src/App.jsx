import { Suspense, lazy, useEffect, useRef } from 'react'
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import CookieConsent from './components/CookieConsent'
import ChatbotWidget from './components/ChatbotWidget'
import PageLoader from './components/PageLoader'
import { initGA, trackPageView } from './utils/analytics'

// Keep Home eager so `/` renders without an extra JS round-trip; lazy-load every other route.
import Home from './pages/Home'

const Projects = lazy(() => import('./pages/Projects'))
const Team = lazy(() => import('./pages/Team'))
const Sponsors = lazy(() => import('./pages/Sponsors'))
const Join = lazy(() => import('./pages/Join'))
const Gallery = lazy(() => import('./pages/Gallery'))
const Privacy = lazy(() => import('./pages/Privacy'))
const NotFound = lazy(() => import('./pages/NotFound'))
const MaintenanceMode = lazy(() => import('./components/MaintenanceMode'))

// Legacy member routes retained as public pages.
const Dashboard = lazy(() => import('./pages/Dashboard'))
const Teams = lazy(() => import('./pages/Teams'))
const TeamDetail = lazy(() => import('./pages/TeamDetail'))

function ScrollManager() {
  const { pathname, hash } = useLocation()
  const prevPath = useRef(pathname)

  useEffect(() => {
    const pathChanged = prevPath.current !== pathname
    prevPath.current = pathname

    if (hash) {
      const target = document.getElementById(hash.slice(1))
      if (target) target.scrollIntoView()
      else if (pathChanged) window.scrollTo(0, 0)
    } else {
      window.scrollTo(0, 0)
    }

    trackPageView(`${pathname}${hash}`)
  }, [pathname, hash])

  return null
}

function App() {
  useEffect(() => {
    const gaId = import.meta.env.VITE_GA_MEASUREMENT_ID
    if (!gaId) return
    try {
      const consent = JSON.parse(localStorage.getItem('cookieConsent') || 'null')
      if (consent?.analytics) initGA(gaId)
    } catch {
      // Keep analytics disabled if saved preferences cannot be read.
    }
  }, [])

  const isMaintenanceMode = import.meta.env.VITE_MAINTENANCE_MODE === 'true'
  if (isMaintenanceMode) {
    return (
      <Suspense fallback={null}>
        <MaintenanceMode />
      </Suspense>
    )
  }

  return (
    <Router>
      <ScrollManager />
      <div className="gr-shell">
        <Navbar />
        <main id="main-content">
          <Suspense fallback={<PageLoader />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/team" element={<Team />} />
              <Route path="/sponsors" element={<Sponsors />} />
              <Route path="/join" element={<Join />} />
              <Route path="/gallery" element={<Gallery />} />
              <Route path="/gallery/:slug" element={<Gallery />} />
              <Route path="/privacy" element={<Privacy />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/teams" element={<Teams />} />
              <Route path="/teams/:id" element={<TeamDetail />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </main>
        <Footer />
        <CookieConsent />
        <ChatbotWidget />
      </div>
    </Router>
  )
}

export default App
