import React from 'react';
import { Sparkles, BadgeCheck, Wind, LayoutGrid } from 'lucide-react';

const About = () => {
  return (
    <section className="bg-gray-100 rounded-3xl px-4 sm:px-8 md:px-10 py-8 sm:py-12 mt-4">

      {/* Tag */}
      <div className="flex items-center gap-2 mb-4">
        <svg className="w-4 h-4 text-neon-dark" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2C12 2 8 4 8 8C8 10 9 11 9 13C9 15 7 16 7 18C7 20 9 22 12 22C15 22 17 20 17 18C17 16 15 15 15 13C15 11 16 10 16 8C16 4 12 2 12 2Z"/>
        </svg>
        <span className="text-neon-dark font-semibold text-xs tracking-[0.2em]">ABOUT US</span>
      </div>

      {/* Heading */}
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-normal text-gray-900 mb-6 sm:mb-10 leading-[1.15] max-w-2xl">
        Dedicated to creating healthy smiles with<br className="hidden sm:inline" />professional care
      </h2>

      {/* Body: image (1fr) + 2×2 cards (2fr) */}
      <div className="grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-4">

        {/* Image */}
        <div className="rounded-3xl overflow-hidden min-h-60 sm:min-h-80">
          <img
            src="/image.png"
            alt="Dentist providing care"
            className="w-full h-full object-cover object-center"
          />
        </div>

        {/* 2×2 card grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 grid-rows-[auto_auto] gap-4">

          {/* Card 1 – Provide Excellent Care (white, top-left) */}
          <div className="bg-white rounded-3xl p-5 sm:p-7 flex flex-col justify-between min-h-44 sm:min-h-52">
            <div className="flex items-start justify-between">
              <h3 className="text-gray-900 text-lg font-semibold leading-snug max-w-40">
                Provide Excellent Care
              </h3>
              <Sparkles className="w-6 h-6 text-neon-dark shrink-0 ml-2" />
            </div>
            <p className="text-gray-500 text-sm leading-relaxed">
              Delivering high quality treatments with precision and professionalism.
            </p>
          </div>

          {/* Card 2 – Certified Dentists (teal, top-right) */}
          <div className="bg-neon-dark rounded-3xl p-5 sm:p-7 flex flex-col justify-between min-h-44 sm:min-h-52">
            <div className="flex items-start justify-between">
              <h3 className="text-white text-lg font-semibold leading-snug max-w-40">
                Certified Dentists
              </h3>
              <BadgeCheck className="w-6 h-6 text-white shrink-0 ml-2" />
            </div>
            <p className="text-white/80 text-sm leading-relaxed">
              Experienced specialists dedicated to exceptional patient outcomes.
            </p>
          </div>

          {/* Card 3 – Hygienic Facilities (teal, bottom-left) */}
          <div className="bg-neon-dark rounded-3xl p-5 sm:p-7 flex flex-col justify-between min-h-44 sm:min-h-52">
            <div className="flex items-start justify-between">
              <h3 className="text-white text-lg font-semibold leading-snug max-w-40">
                Hygienic Facilities
              </h3>
              <Wind className="w-6 h-6 text-white shrink-0 ml-2" />
            </div>
            <p className="text-white/80 text-sm leading-relaxed">
              Cutting-edge equipment in a safe, clean, and relaxing environment.
            </p>
          </div>

          {/* Card 4 – Centered Approach (white, bottom-right) */}
          <div className="bg-white rounded-3xl p-5 sm:p-7 flex flex-col justify-between min-h-44 sm:min-h-52">
            <div className="flex items-start justify-between">
              <h3 className="text-gray-900 text-lg font-semibold leading-snug max-w-40">
                Centered Approach
              </h3>
              <LayoutGrid className="w-6 h-6 text-neon-dark shrink-0 ml-2" />
            </div>
            <p className="text-gray-500 text-sm leading-relaxed">
              Delivering high quality treatments with precision and professionalism.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;

