import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Services from './components/Services'
import Process from './components/Process'
import Team from './components/Team'
import Testimonials from './components/Testimonials'
import Footer from './components/Footer'
import './App.css'


function App() {
  return (
    <div className="min-h-screen bg-white">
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
  )
}

export default App
