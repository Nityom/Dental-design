import React, { useState } from "react";
import { ArrowRight, Menu, X } from "lucide-react";

const navLinks = [
  { label: 'HOME', href: '#home' },
  { label: 'SERVICES', href: '#services' },
  { label: 'FIND A DOCTOR', href: '#doctor' },
  { label: 'PATIENT GUIDE', href: '#guide' },
  { label: 'CONTACT', href: '#contact' },
];

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="w-full bg-[#1BBDC4] shadow-md rounded-b-2xl overflow-hidden">
      {/* Top bar */}
      <div className="px-4 sm:px-8 py-3.5 flex items-center justify-between">

        {/* Logo */}
        <div className="flex items-center gap-2.5">
          <img src="/ekdant_logo-white.png" alt="Ekdant Dental Clinic Logo" className="w-14 h-14 shrink-0 object-contain" />
          <div className="flex flex-col">
            <span className="text-white font-bold text-lg sm:text-xl leading-tight">Ekdant Dental Clinic</span>

          </div>
        </div>

        {/* Desktop nav links */}
        <div className="hidden lg:flex items-center gap-10">
          {navLinks.map(({ label, href }) => (
            <a key={label} href={href} className="text-white font-medium text-sm hover:opacity-80 transition-opacity tracking-wide">
              {label}
            </a>
          ))}
        </div>

        {/* Desktop CTA */}
        <button className="hidden lg:flex bg-white text-[#1BBDC4] pl-6 pr-3 py-2.5 rounded-full font-semibold text-sm items-center gap-3 hover:bg-opacity-90 transition-all tracking-wide">
          Book Appointment
          <div className="bg-[#1BBDC4] rounded-full p-1.5 flex items-center justify-center">
            <ArrowRight className="w-4 h-4 text-white" />
          </div>
        </button>

        {/* Mobile hamburger */}
        <button
          className="lg:hidden w-9 h-9 rounded-xl bg-white/20 flex items-center justify-center text-white hover:bg-white/30 transition-colors"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile drawer */}
      {menuOpen && (
        <div className="lg:hidden border-t border-white/20 px-4 py-4 flex flex-col gap-1">
          {navLinks.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              className="text-white/90 font-medium text-sm tracking-wide py-2.5 px-3 rounded-xl hover:bg-white/15 transition-colors"
              onClick={() => setMenuOpen(false)}
            >
              {label}
            </a>
          ))}
          {/* CTA inside drawer */}
          <button className="mt-3 w-full bg-white text-[#1BBDC4] py-3 rounded-full font-bold text-sm tracking-widest flex items-center justify-center gap-2 hover:bg-opacity-90 transition-all">
            BOOK APPOINTMENT
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;