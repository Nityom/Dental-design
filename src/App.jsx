import { useState, useEffect, lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { ArrowUp } from 'lucide-react'
import Navbar from './components/Navbar'
import './App.css'

const HomePage = lazy(() => import('./pages/HomePage'))
const AboutUsPage = lazy(() => import('./pages/AboutUsPage'))
const ServicesPage = lazy(() => import('./pages/ServicesPage'))
const ContactUsPage = lazy(() => import('./pages/ContactUsPage'))
const PrivacyPolicyPage = lazy(() => import('./pages/PrivacyPolicyPage'))
const TermsPage = lazy(() => import('./pages/TermsPage'))
const TreatmentsPage = lazy(() => import('./pages/TreatmentsPage'))

function Spinner() {
  return (
    <div className="fixed inset-0 z-9999 flex flex-col items-center justify-center bg-white">
      {/* Tooth logo */}
      <div className="mb-6 animate-bounce bg-[#1BBDC4] p-4 rounded-full flex items-center justify-center w-32 h-32">
        <img src="/ekdant_logo-white.png" alt="Loading Logo" className="w-24 h-24 object-contain" />
      </div>
      {/* Spinner ring */}
      <div className="w-10 h-10 rounded-full border-4 border-[#C8EDF0] border-t-[#1BBDC4] animate-spin mb-5" />
      {/* Label */}
      <p className="text-[#1BBDC4] font-semibold text-sm tracking-widest">LOADING...</p>
    </div>
  )
}

function ScrollRestoration() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])
  return null
}

function ScrollToTop() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 300)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Scroll to top"
      className={`fixed bottom-6 right-6 z-50 w-11 h-11 rounded-full bg-[#1BBDC4] text-white flex items-center justify-center shadow-lg hover:bg-[#0C9DA6] transition-all duration-300 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'}`}
    >
      <ArrowUp className="w-5 h-5" />
    </button>
  )
}

function App() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // If page already loaded (e.g. hot reload), skip
    if (document.readyState === 'complete') {
      setLoading(false)
      return
    }
    const handleLoad = () => setLoading(false)
    window.addEventListener('load', handleLoad)
    return () => window.removeEventListener('load', handleLoad)
  }, [])

  return (
    <BrowserRouter>
      <ScrollRestoration />
      {loading && <Spinner />}
      <ScrollToTop />
      <main className={`min-h-screen bg-white transition-opacity duration-500 ${loading ? 'opacity-0' : 'opacity-100'}`}>
        <Suspense fallback={<Spinner />}>
          <Routes>
            {/* Home page – has its own Navbar inside a fixed wrapper */}
            <Route
              path="/"
              element={
                <>
                  <div className="fixed top-0 left-0 right-0 z-50 px-4">
                    <div className="container mx-auto">
                      <Navbar />
                    </div>
                  </div>
                  <div className="container mx-auto px-4 pt-16 sm:pt-20 lg:pt-24 pb-6">
                    <HomePage />
                  </div>
                </>
              }
            />
            <Route path="/about" element={<AboutUsPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/contact" element={<ContactUsPage />} />
            <Route path="/gallery" element={<TreatmentsPage />} />
            <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
            <Route path="/terms" element={<TermsPage />} />
          </Routes>
        </Suspense>
      </main>
    </BrowserRouter>
  )
}

export default App
