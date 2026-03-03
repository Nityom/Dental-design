import { ArrowRight, Instagram, Twitter, Linkedin } from 'lucide-react'

const quickLinks = ['Home', 'About Us', 'Services', 'Doctors', 'Pricing']
const services = ['Teeth Whitening', 'Orthodontics', 'Dental Services', 'Dental Implants', 'Preventive Care']
const resources = ['Blog', 'FAQs', 'Patient Guide', 'Insurance Info', 'Tax Manager']

export default function Footer() {
  return (
    <footer className="bg-neon-darker rounded-3xl overflow-hidden mx-4 mb-4 mt-4">
      {/* Main Footer Content */}
      <div className="px-10 pt-12 pb-8">
        <div className="grid grid-cols-[2fr_1fr_1fr_1fr_2fr] gap-8">

          {/* Left: Tagline + Social */}
          <div className="flex flex-col justify-between">
            <h2 className="text-white text-3xl font-bold leading-snug max-w-xs">
              We're here to help you achieve a healthy, confident smile.
            </h2>
            <div className="flex gap-3 mt-8">
              {[Instagram, Twitter, Linkedin].map((Icon, i) => (
                <button
                  key={i}
                  className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center hover:bg-white/30 transition-colors cursor-pointer"
                >
                  <Icon size={16} className="text-white" />
                </button>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link}>
                  <a href="#" className="text-white/70 text-sm hover:text-white transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-semibold mb-4">Services</h4>
            <ul className="space-y-2">
              {services.map((item) => (
                <li key={item}>
                  <a href="#" className="text-white/70 text-sm hover:text-white transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-white font-semibold mb-4">Resources</h4>
            <ul className="space-y-2">
              {resources.map((item) => (
                <li key={item}>
                  <a href="#" className="text-white/70 text-sm hover:text-white transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Subscribe Newsletter */}
          <div>
            <h4 className="text-white font-semibold mb-4">Subscribe Newsletter</h4>
            <div className="flex flex-col gap-3">
              <input
                type="email"
                placeholder="Your Email..."
                className="w-full px-4 py-3 rounded-full bg-white/15 text-white placeholder-white/50 text-sm outline-none focus:bg-white/20 transition-colors"
              />
              <button className="flex items-center justify-between pl-6 pr-2 py-2 bg-white/15 hover:bg-white/25 rounded-full transition-colors cursor-pointer w-full">
                <span className="text-white text-sm font-semibold tracking-wide">GET CONNECTIONS</span>
                <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center shrink-0">
                  <ArrowRight size={16} className="text-neon-darker" />
                </div>
              </button>
            </div>
          </div>

        </div>
      </div>

      {/* Divider */}
      <div className="mx-10 border-t border-white/20" />

      {/* Bottom Bar */}
      <div className="px-10 py-5 flex items-center justify-between">
        <p className="text-white/60 text-sm">Copyright © 2025 BrightSmile Dental.</p>

        {/* Logo */}
        <div className="flex items-center gap-2">
          <svg width="28" height="28" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M16 4C12 4 8 7 8 11C8 13 8.5 14.5 9 16C9.5 17.5 10 19 10 21C10 23 11 26 13 26C14.5 26 15 24.5 15.5 23C15.7 22.3 16 21 16 21C16 21 16.3 22.3 16.5 23C17 24.5 17.5 26 19 26C21 26 22 23 22 21C22 19 22.5 17.5 23 16C23.5 14.5 24 13 24 11C24 7 20 4 16 4Z"
              fill="white"
            />
          </svg>
          <div>
            <p className="text-white font-bold text-sm leading-tight">Dentist Care</p>
            <p className="text-white/60 text-xs">A Digital Teeth Care</p>
          </div>
        </div>

        {/* Legal */}
        <div className="flex gap-6">
          <a href="#" className="text-white/70 text-sm hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="text-white/70 text-sm hover:text-white transition-colors">Terms & Conditions</a>
        </div>
      </div>
    </footer>
  )
}
