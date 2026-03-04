import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Services from './components/Services'
import Process from './components/Process'
import Team from './components/Team'
import Testimonials from './components/Testimonials'
import Footer from './components/Footer'
import './App.css'

function Spinner() {
  return (
    <div className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-white">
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
    <>
      {loading && <Spinner />}
      <div className={`min-h-screen bg-white transition-opacity duration-500 ${loading ? 'opacity-0' : 'opacity-100'}`}>
        {/* Fixed Navbar */}
        <div className="fixed top-0 left-0 right-0 z-50 px-4">
          <div className="container mx-auto">
            <Navbar />
          </div>
        </div>
        {/* Page Content */}
        <div className="container mx-auto px-4 pt-16 sm:pt-20 lg:pt-24 pb-6">
          <Hero />
          <About />
          <Services />
          <Process />
          <Team />
          <Testimonials />
          <Footer />
        </div>
      </div>
    </>
  )
}

export default App
