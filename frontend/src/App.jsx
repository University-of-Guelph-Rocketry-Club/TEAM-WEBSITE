import { Suspense, lazy, useEffect } from 'react'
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

// Previously protected pages - now public
const Dashboard = lazy(() => import('./pages/Dashboard'))
const Teams = lazy(() => import('./pages/Teams'))
const TeamDetail = lazy(() => import('./pages/TeamDetail'))

// Scroll to top on route change
const ScrollToTop = () => {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    const section = hash ? document.getElementById(hash.slice(1)) : null
    if (section) section.scrollIntoView()
    else window.scrollTo(0, 0)
    // Track page views
    trackPageView(pathname)
  }, [pathname, hash])

  return null
}

function App() {
  // Initialize Google Analytics only if the visitor has already granted analytics consent.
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

  // Check if maintenance mode is enabled
  const isMaintenanceMode = import.meta.env.VITE_MAINTENANCE_MODE === 'true'

  // If maintenance mode is on, show only the maintenance screen
  if (isMaintenanceMode) {
    return (
      <Suspense fallback={null}>
        <MaintenanceMode />
      </Suspense>
    )
  }

  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <main id="main-content">
          <Suspense fallback={<PageLoader />}>
            <Routes>
              {/* All routes are now public */}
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

              {/* Fallback route */}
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
