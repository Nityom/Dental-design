import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import ImgSkeleton from './ImgSkeleton';

const Hero = () => {
  return (
    <div className="pt-6 pb-8">
      <div className="grid lg:grid-cols-2 gap-4">

        {/* LEFT COLUMN */}
        <div className="flex flex-col gap-4">

          {/* Top content card */}
          <div className="bg-[#C8EDF0] rounded-3xl px-6 py-8 sm:px-10 sm:py-10 flex flex-col justify-center">
            <div className="flex items-center gap-2 mb-5">

              <span className="text-neon-dark font-semibold text-xs tracking-[0.2em]">
                SMILE WITH CONFIDENCE
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-normal text-gray-900 mb-5 leading-[1.05]">
              Ekdant<br />dental clinic
            </h1>

            <p className="text-gray-500 mb-8 text-sm leading-relaxed max-w-sm">
              At Dentist Care, expert care meets advanced dental technology for a
              healthy, confident smile with gentle treatment, modern facilities, and
              patient-focused service
            </p>

            <div className="flex flex-wrap items-center gap-4 sm:gap-6">
              <Link to="/contact" className="bg-neon-dark text-white pl-6 pr-3 py-3 rounded-full font-semibold text-xs tracking-widest flex items-center gap-3 hover:bg-neon-darker transition-all">
                BOOK APPOINTMENT
                <div className="bg-white rounded-full p-1.5">
                  <ArrowRight className="w-4 h-4 text-neon-dark" />
                </div>
              </Link>

              <div className="flex items-center gap-3">
                <div className="flex -space-x-3">
                  {[
                    'https://avatars.githubusercontent.com/u/112824495?v=4',
                    'https://avatars.githubusercontent.com/u/114106490?v=4',
                    'https://avatars.githubusercontent.com/u/112553668?v=4',
                  ].map((src, i) => (
                    <span key={i} className="relative inline-block w-10 h-10 rounded-full overflow-hidden border-2 border-white shrink-0">
                      <ImgSkeleton src={src} alt="patient" className="w-full h-full object-cover" loading="eager" />
                    </span>
                  ))}
                </div>
                <div className="flex flex-col gap-0.5">
                  <div className="flex text-yellow-400">
                    {[...Array(4)].map((_, i) => (
                      <svg key={i} className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <span className="text-[11px] text-gray-500 font-semibold tracking-widest">5K+ PATIENTS</span>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom two cards */}
          <div className="grid grid-cols-2 gap-4">
            {/* Card 1 - Comfortable Care */}
            <div className="relative rounded-3xl overflow-hidden min-h-40 sm:min-h-56">
              <ImgSkeleton src="/patients/patinet-1.jpg" alt="Comfortable Care" className="absolute inset-0 w-full h-full object-cover object-top-left" />
              <div className="absolute inset-0 bg-black/20"></div>
              <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-sm rounded-full p-2">
                <ArrowRight className="w-4 h-4 text-white" />
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-5 bg-linear-to-t from-black/50 to-transparent rounded-b-3xl">
                <h3 className="text-white text-xs font-bold mb-1.5 tracking-widest">COMFORTABLE CARE</h3>
                <p className="text-white/80 text-xs leading-relaxed">
                  Relax in a patient-friendly environment designed for your comfort.
                </p>
              </div>
            </div>

            {/* Card 2 - Dr. Adelia */}
            <div className="relative rounded-3xl overflow-hidden min-h-40 sm:min-h-56">
              <ImgSkeleton src="/patients/patient-2.webp" alt="Dr. Lalit Singh" className="absolute inset-0 w-full h-full object-cover object-center" />
              <div className="absolute inset-0 bg-neon-dark/30"></div>
              <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-sm rounded-full p-2">
                <ArrowRight className="w-4 h-4 text-white" />
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <h3 className="text-white text-xs font-bold mb-1.5 tracking-widest">DR.Lalit Singh</h3>
                <p className="text-white/80 text-xs leading-relaxed">
                  Relax in a patient-friendly environment designed for your comfort.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN - full-height image + overlaid cards */}
        <div className="relative rounded-3xl overflow-hidden">
          <ImgSkeleton
            src="/image.jpg"
            alt="Expert Dentist"
            className="w-full h-full object-cover object-top min-h-72 sm:min-h-96 lg:min-h-150"
            loading="eager"
            fetchPriority="high"
          />

          <div className="absolute bottom-0 left-0 right-0 grid grid-cols-2 gap-3 p-4">
            {/* Card 3 - Expert Dentists */}
            <div className="bg-white/20 backdrop-blur-md rounded-2xl p-6 border border-white/30 min-h-36 flex flex-col justify-between">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-white text-xs font-bold tracking-widest">EXPERT DENTISTS</h3>
                <div className="bg-neon-dark/80 rounded-full p-1.5">
                  <ArrowRight className="w-3.5 h-3.5 text-white" />
                </div>
              </div>
              <p className="text-white/80 text-xs leading-relaxed">
                Certified and trusted dental professionals with years of experience.
              </p>
            </div>

            {/* Card 4 - Modern Technology */}
            <div className="bg-white/20 backdrop-blur-md rounded-2xl p-6 border border-white/30 min-h-36 flex flex-col justify-between">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-white text-xs font-bold tracking-widest">MODERN TECHNOLOGY</h3>
                <div className="bg-neon-dark/80 rounded-full p-1.5">
                  <ArrowRight className="w-3.5 h-3.5 text-white" />
                </div>
              </div>
              <p className="text-white/80 text-xs leading-relaxed">
                Equipped with the latest dental tools and innovative treatments.
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Hero;
