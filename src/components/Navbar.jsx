import React from "react";
import { ArrowRight } from "lucide-react";

const Navbar = () => {
  return (
    <nav className="w-full bg-[#1BBDC4] px-8 py-4 shadow-md rounded-b-2xl">
      <div className="max-w-7xl mx-auto flex items-center justify-between">

        {/* Logo Section */}
        <div className="flex items-center gap-3">
          <svg
            viewBox="0 0 32 32"
            fill="none"
            className="w-9 h-9 shrink-0"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M16 4C12 4 8 7 8 11C8 13 8.5 14.5 9 16C9.5 17.5 10 19 10 21C10 23 11 26 13 26C14.5 26 15 24.5 15.5 23C15.7 22.3 16 21 16 21C16 21 16.3 22.3 16.5 23C17 24.5 17.5 26 19 26C21 26 22 23 22 21C22 19 22.5 17.5 23 16C23.5 14.5 24 13 24 11C24 7 20 4 16 4Z"
              fill="white"
            />
          </svg>

          <div className="flex flex-col">
            <span className="text-white font-bold text-lg leading-tight">
              Dentist Care
            </span>
            <span className="text-white text-[11px] opacity-90 leading-tight">
              A Digital Teeth Care
            </span>
          </div>
        </div>

        {/* Navigation Links */}
        <div className="hidden lg:flex items-center gap-10">
          <a href="#home" className="text-white font-medium text-sm hover:opacity-80 transition-opacity tracking-wide">
            HOME
          </a>
          <a href="#services" className="text-white font-medium text-sm hover:opacity-80 transition-opacity tracking-wide">
            SERVICES
          </a>
          <a href="#doctor" className="text-white font-medium text-sm hover:opacity-80 transition-opacity tracking-wide">
            FIND A DOCTOR
          </a>
          <a href="#guide" className="text-white font-medium text-sm hover:opacity-80 transition-opacity tracking-wide">
            PATIENT GUIDE
          </a>
          <a href="#contact" className="text-white font-medium text-sm hover:opacity-80 transition-opacity tracking-wide">
            CONTACT
          </a>
        </div>

        {/* CTA Button */}
        <button className="bg-white text-[#1BBDC4] pl-6 pr-3 py-2.5 rounded-full font-semibold text-sm flex items-center gap-3 hover:bg-opacity-90 transition-all tracking-wide">
          GET CONNECTIONS
          <div className="bg-[#1BBDC4] rounded-full p-1.5 flex items-center justify-center">
            <ArrowRight className="w-4 h-4 text-white" />
          </div>
        </button>

      </div>
    </nav>
  );
};

export default Navbar;