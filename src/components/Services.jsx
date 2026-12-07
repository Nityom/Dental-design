import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import ImgSkeleton from './ImgSkeleton';

const services = [
  {
    number: '01',
    title: 'Teeth Whitening',
    description: 'Brighten your smile with safe and effective whitening treatments.',
    img: '/teeth-clean.webp',
    imgPosition: 'object-center',
  },
  {
    number: '02',
    title: 'Orthodontics',
    description: 'Correct misaligned teeth with traditional braces.',
    img: '/ortho.jpeg',
    imgPosition: 'object-top',
  },
  {
    number: '03',
    title: 'Dental Implants',
    description: 'Restore missing teeth with durable, natural looking.',
    img: '/implant.webp',
    imgPosition: 'object-left',
  },
];

const Services = () => {
  return (
    <section className="bg-[#C8EDF0] rounded-3xl px-4 sm:px-8 md:px-10 py-8 sm:py-12 mt-4">

      {/* Top row: tag + heading (left) | button (right) */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between mb-8 sm:mb-10">
        <div className="max-w-xl">
          {/* Tag */}
          <div className="flex items-center gap-2 mb-4">
           <img src="/ekdant_logo-black.png" alt="Ekdant Logo" className="w-8 h-8 object-contain" />
            <span className="text-neon-dark font-semibold text-xs tracking-[0.2em]">OUR SERVICES</span>
          </div>

          {/* Heading */}
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-normal text-gray-900 leading-[1.15]">
            Dedicated to creating healthy<br className="hidden sm:inline" />smiles with professional care
          </h2>
        </div>

        {/* Learn More button */}
        <Link 
          to="/services" 
          aria-label="Learn more about our dental services"
          className="bg-neon-dark text-white pl-6 pr-3 py-3 rounded-full font-semibold text-xs tracking-widest flex items-center gap-3 hover:bg-neon-darker transition-all shrink-0"
        >
          LEARN MORE
          <div className="bg-white rounded-full p-1.5">
            <ArrowRight className="w-4 h-4 text-neon-dark" />
          </div>
        </Link>
      </div>

      {/* Service cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {services.map((s) => (
          <div key={s.number} className="bg-white rounded-3xl p-6 flex flex-col gap-3">
            {/* Number */}
            <span className="text-gray-400 text-sm font-medium">{s.number}</span>

            {/* Title */}
            <h3 className="text-gray-900 text-2xl font-semibold leading-snug">{s.title}</h3>

            {/* Description */}
            <p className="text-gray-500 text-sm leading-relaxed">{s.description}</p>

            {/* Image with arrow overlay */}
            <div className="relative rounded-2xl overflow-hidden mt-2 h-52">
              <ImgSkeleton
                src={s.img}
                alt={s.title}
                className={`w-full h-full object-cover ${s.imgPosition}`}
              />
              {/* Arrow button */}
              <div className="absolute bottom-3 left-3 bg-white/30 backdrop-blur-sm rounded-full p-2.5">
                <ArrowRight className="w-4 h-4 text-white" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services;
