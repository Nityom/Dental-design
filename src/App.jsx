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
      <div className="mb-6 animate-bounce">
        <svg viewBox="0 0 32 32" fill="none" className="w-12 h-12" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M16 4C12 4 8 7 8 11C8 13 8.5 14.5 9 16C9.5 17.5 10 19 10 21C10 23 11 26 13 26C14.5 26 15 24.5 15.5 23C15.7 22.3 16 21 16 21C16 21 16.3 22.3 16.5 23C17 24.5 17.5 26 19 26C21 26 22 23 22 21C22 19 22.5 17.5 23 16C23.5 14.5 24 13 24 11C24 7 20 4 16 4Z"
            fill="#1BBDC4"
          />
        </svg>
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
