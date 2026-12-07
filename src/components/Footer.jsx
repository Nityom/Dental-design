import { ArrowRight, Instagram, Phone, Mail, MapPin, Clock, Star } from 'lucide-react'
import { Link } from 'react-router-dom'

const quickLinks = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Contact Us', to: '/contact' },
]

const services = [
  'Teeth Whitening / Bleaching',
  'Root Canal Treatment',
  'Dental Implants',
  'Zirconia Crown',
  'Scaling & Polishing',
  'Dentures',
]

const socialLinks = [
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/ekdant41',
    Icon: Instagram,
  },
]

export default function Footer() {
  return (
    <footer className="bg-neon-darker rounded-3xl overflow-hidden mx-2 sm:mx-4 mb-4 mt-4">

      {/* Main Footer Content */}
      <div className="px-5 sm:px-8 md:px-10 pt-7 sm:pt-10 md:pt-12 pb-5 sm:pb-8">

        {/* Top: Tagline + Social */}
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6 sm:mb-8">
          <div>
            <h2 className="text-white text-xl sm:text-2xl lg:text-3xl font-bold leading-snug max-w-xs">
              We're here to help you achieve a healthy, confident smile.
            </h2>
            <p className="text-white/60 text-sm mt-2">Andawa, Jhusi, Prayagraj – 211019</p>
          </div>
          <div className="flex flex-col sm:items-end gap-5">
            {/* Socials */}
            <div className="flex gap-2">
              {socialLinks.map((item) => {
                const SocialIcon = item.Icon;
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/20 flex items-center justify-center hover:bg-white/30 transition-colors"
                    aria-label={item.label}
                    title={item.label}
                  >
                    <SocialIcon size={14} className="text-white" />
                  </a>
                );
              })}
              <a
                href="tel:+919415252552"
                className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/20 flex items-center justify-center hover:bg-white/30 transition-colors"
                aria-label="Phone"
              >
                <Phone size={14} className="text-white" />
              </a>
            </div>

            {/* Google Review Button */}
            <a 
              href="https://search.google.com/local/writereview?placeid=ChIJd2eRyxBLhTkRivpuTVEg0bM" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-3.5 hover:opacity-90 transition-opacity"
            >
              <div className="w-[52px] h-[52px] rounded-[18px] bg-white/20 p-1.5 flex items-center justify-center shrink-0">
                <div className="w-full h-full bg-white rounded-xl flex items-center justify-center shadow-sm">
                  <Star className="w-[22px] h-[22px] fill-[#FFC107] text-[#FFC107]" />
                </div>
              </div>
              <div className="flex flex-col items-start text-left">
                <span className="text-white/70 text-[13px] font-medium tracking-wide">Write A Review</span>
                <span className="text-white font-bold text-[17px] leading-tight mt-0.5">Share Your Experience</span>
              </div>
            </a>
          </div>
        </div>

        {/* Link columns */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-[1fr_1fr_1.4fr] gap-5 sm:gap-6 md:gap-8">

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-3">Quick Links</h4>
            <ul className="space-y-1.5">
              {quickLinks.map(({ label, to }) => (
                <li key={label}>
                  <Link to={to} className="text-white/60 text-xs sm:text-sm hover:text-white transition-colors">{label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="hidden sm:block">
            <h4 className="text-white font-semibold text-sm mb-3">Services</h4>
            <ul className="space-y-1.5">
              {services.map((item) => (
                <li key={item}>
                  <Link to="/services" className="text-white/60 text-xs sm:text-sm hover:text-white transition-colors">{item}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Clinic Info */}
          <div className="col-span-2 sm:col-span-1">
            <h4 className="text-white font-semibold text-sm mb-3">Clinic Info</h4>
            <ul className="space-y-2.5">
              <li className="flex items-start gap-2 text-white/60 text-xs sm:text-sm">
                <MapPin size={14} className="text-white/80 shrink-0 mt-0.5" />
                <span>Andawa Tiraha, Sahson Road, beside Bikaner Mishthan Bhandar, Andawa, Jhusi, Prayagraj – 211019</span>
              </li>
              <li className="flex items-center gap-2 text-white/60 text-xs sm:text-sm">
                <Phone size={14} className="text-white/80 shrink-0" />
                <a href="tel:+919415252552" className="hover:text-white transition-colors">094152 52552</a>
              </li>
              <li className="flex items-center gap-2 text-white/60 text-xs sm:text-sm">
                <Mail size={14} className="text-white/80 shrink-0" />
                <a href="mailto:drlalit@ekdantdentalclinics.com" className="hover:text-white transition-colors">drlalit@ekdantdentalclinics.com</a>
              </li> <li className="flex items-center gap-2 text-white/60 text-xs sm:text-sm">
                <Mail size={14} className="text-white/80 shrink-0" />
                <a href="mailto:ankita@ekdantdentalclinics.com" className="hover:text-white transition-colors">ankita@ekdantdentalclinics.com</a>
              </li>
              <li className="flex items-center gap-2 text-white/60 text-xs sm:text-sm">
                <Clock size={14} className="text-white/80 shrink-0" />
                <span>Mon–Sat: 10:30 AM – 8:00 PM | Sun: 10:30 AM – 2:00 PM</span>
              </li>
            </ul>
          </div>

        </div>
      </div>

      {/* Divider */}
      <div className="mx-5 sm:mx-8 md:mx-10 border-t border-white/20" />

      {/* Bottom Bar */}
      <div className="px-5 sm:px-8 md:px-10 py-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-white/50 text-xs sm:text-sm">© 2026 Ekdant Dental Clinic. All rights reserved.</p>
        <div className="flex gap-4">
          <Link to="/sitemap" className="text-white/60 text-xs hover:text-white transition-colors">Sitemap</Link>
          <Link to="/privacy-policy" className="text-white/60 text-xs hover:text-white transition-colors">Privacy Policy</Link>
          <Link to="/terms" className="text-white/60 text-xs hover:text-white transition-colors">Terms & Conditions</Link>
        </div>
      </div>

    </footer>
  )
}
