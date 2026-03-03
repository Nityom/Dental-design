import { ArrowRight, Instagram, Twitter, Linkedin } from 'lucide-react'

const quickLinks = ['Home', 'About Us', 'Services', 'Doctors', 'Pricing']
const services = ['Teeth Whitening', 'Orthodontics', 'Dental Services', 'Dental Implants', 'Preventive Care']
const resources = ['Blog', 'FAQs', 'Patient Guide', 'Insurance Info', 'Tax Manager']

export default function Footer() {
  return (
    <footer className="bg-neon-darker rounded-3xl overflow-hidden mx-2 sm:mx-4 mb-4 mt-4">

      {/* Main Footer Content */}
      <div className="px-5 sm:px-8 md:px-10 pt-7 sm:pt-10 md:pt-12 pb-5 sm:pb-8">

        {/* Top: Tagline + Social — full width on mobile */}
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6 sm:mb-8">
          <h2 className="text-white text-xl sm:text-2xl lg:text-3xl font-bold leading-snug max-w-xs">
            We're here to help you achieve a healthy, confident smile.
          </h2>
          <div className="flex gap-2">
            {[Instagram, Twitter, Linkedin].map((Icon, i) => (
              <button
                key={i}
                className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/20 flex items-center justify-center hover:bg-white/30 transition-colors cursor-pointer"
              >
                <Icon size={14} className="text-white" />
              </button>
            ))}
          </div>
        </div>

        {/* Link columns — 2-col grid on mobile, 3-col on sm, full 3-col+newsletter on lg */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-[1fr_1fr_1fr_1.8fr] gap-5 sm:gap-6 md:gap-8">

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-3">Quick Links</h4>
            <ul className="space-y-1.5">
              {quickLinks.map((link) => (
                <li key={link}>
                  <a href="#" className="text-white/60 text-xs sm:text-sm hover:text-white transition-colors">{link}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-3">Services</h4>
            <ul className="space-y-1.5">
              {services.map((item) => (
                <li key={item}>
                  <a href="#" className="text-white/60 text-xs sm:text-sm hover:text-white transition-colors">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          

        
        </div>
      </div>

      {/* Divider */}
      <div className="mx-5 sm:mx-8 md:mx-10 border-t border-white/20" />

      {/* Bottom Bar */}
      <div className="px-5 sm:px-8 md:px-10 py-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-white/50 text-xs sm:text-sm">Copyright © 2025 BrightSmile Dental.</p>
        <div className="flex gap-4">
          <a href="#" className="text-white/60 text-xs hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="text-white/60 text-xs hover:text-white transition-colors">Terms & Conditions</a>
        </div>
      </div>

    </footer>
  )
}
