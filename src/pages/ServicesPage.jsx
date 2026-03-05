import React, { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { ReactCompareSlider, ReactCompareSliderImage } from 'react-compare-slider';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

/* ---------- Before / After Comparison Slider ---------- */
const BeforeAfterSlider = () => {
  return (
    <div className="w-full max-w-xl mx-auto bg-gray-100 rounded-2xl shadow-lg overflow-hidden">
      <ReactCompareSlider
        itemOne={
          <ReactCompareSliderImage
            src="/teeth-1.jpeg"
            alt="Before Treatment"
            aria-label="Before Treatment"
            style={{ objectFit: 'cover' }}
          />
        }
        itemTwo={
          <ReactCompareSliderImage
            src="/teeth-2.jpeg"
            alt="After Treatment"
            aria-label="After Treatment"
            style={{ objectFit: 'cover' }}
          />
        }
        position={50}
        style={{ width: '100%', height: '380px', borderRadius: '1rem' }}
      />
      <div className="flex justify-between px-4 py-2">
        <span className="bg-black/60 text-white text-xs font-semibold px-3 py-1 rounded-full">BEFORE</span>
        <span className="bg-neon-dark text-white text-xs font-semibold px-3 py-1 rounded-full">AFTER</span>
      </div>
    </div>
  );
};

const serviceCategories = [
  {
    id: 'general',
    label: 'General & Scaling',
    color: 'bg-[#C8EDF0]',
    accent: 'text-neon-darker',
    badge: 'bg-neon-dark text-white',
    services: [
      { name: 'Registration', price: '₹200', note: '' },
      { name: 'Digital X-Ray', price: '₹200', note: '' },
      { name: 'Normal Scaling', price: '₹800', note: '' },
      { name: 'Gutkha & Tobacco Stains Scaling', price: '₹1,200', note: '' },
      { name: 'Deep Scaling', price: '₹1,500', note: '' },
      { name: 'Composite Restoration', price: '₹700', note: '' },
      { name: 'GIC Restoration', price: '₹600', note: '' },
      { name: 'Teeth Whitening / Bleaching', price: '₹1,000', note: '' },
    ],
  },
  {
    id: 'rct',
    label: 'RCT & Crown',
    color: 'bg-neon-darker',
    accent: 'text-white',
    badge: 'bg-white text-neon-darker',
    services: [
      { name: 'Root Canal Treatment (RCT)', price: '₹3,000', note: '' },
      { name: 'SS RCT', price: '₹4,000', note: '' },
      { name: 'PFM Crown', price: '₹2,500', note: '' },
      { name: 'PFM Crown (5 Year Warranty)', price: '₹3,500', note: '' },
      { name: 'Zirconia Crown', price: '₹6,500', note: '10 Year Warranty' },
      { name: 'Metal Crown', price: '₹1,800', note: '' },
    ],
  },
  {
    id: 'extraction',
    label: 'Extraction & Implants',
    color: 'bg-gray-100',
    accent: 'text-neon-darker',
    badge: 'bg-neon-dark text-white',
    services: [
      { name: 'Normal Extraction', price: '₹800', note: '' },
      { name: 'Surgical Extraction', price: '₹4,000', note: '' },
      { name: 'Dental Implant', price: '₹30,000', note: '' },
    ],
  },
  {
    id: 'dentures',
    label: 'Dentures',
    color: 'bg-neon-dark',
    accent: 'text-white',
    badge: 'bg-white text-neon-dark',
    services: [
      { name: 'RPD (Removable Partial Denture)', price: '₹600', note: 'Per Tooth' },
      { name: 'Complete Denture (CD)', price: '₹15,000', note: '' },
      { name: 'Flexible Complete Denture', price: '₹25,000', note: '' },
    ],
  },
];

const allCapabilities = [
  'Preventive Dentistry',
  'Cosmetic Dentistry',
  'Orthodontics',
  'Oral Surgery',
  'Periodontics',
  'Endodontics (RCT)',
  'Prosthodontics',
  'Teeth Whitening',
  'Dental X-Ray & Diagnosis',
  'Scaling & Polishing',
  'Crown & Bridge',
  'Dental Implants',
  'Dentures',
  'Oral Medicine',
  'Oral Radiology',
];

const ServicesPage = () => {
  const [active, setActive] = useState('general');

  const current = serviceCategories.find((c) => c.id === active);

  return (
    <div className="min-h-screen bg-white">
      {/* Fixed Navbar */}
      <div className="fixed top-0 left-0 right-0 z-50 px-4">
        <div className="container mx-auto">
          <Navbar />
        </div>
      </div>

      <div className="container mx-auto px-4 pt-24 sm:pt-28 pb-6">

        {/* Header */}
        <section className="bg-[#C8EDF0] rounded-3xl px-5 sm:px-10 py-10 mt-4 mb-4">
          <div className="flex items-center gap-2 mb-4">
            <svg className="w-4 h-4 text-neon-dark" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2C12 2 8 4 8 8C8 10 9 11 9 13C9 15 7 16 7 18C7 20 9 22 12 22C15 22 17 20 17 18C17 16 15 15 15 13C15 11 16 10 16 8C16 4 12 2 12 2Z" />
            </svg>
            <span className="text-neon-dark font-semibold text-xs tracking-[0.2em]">OUR SERVICES</span>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 leading-tight max-w-xl">
                Comprehensive Dental Care Under One Roof
              </h1>
              <p className="text-gray-600 mt-3 text-base max-w-lg">
                Expert treatments led by Dr. Lalit Narayan Singh — Oral Physician & Radiologist with 9+ years of experience.
              </p>
            </div>
            <a
              href="/contact"
              className="bg-neon-dark text-white pl-6 pr-3 py-3 rounded-full font-semibold text-xs tracking-widest flex items-center gap-3 hover:bg-neon-darker transition-all shrink-0 w-fit"
            >
              BOOK APPOINTMENT
              <div className="bg-white rounded-full p-1.5">
                <ArrowRight className="w-4 h-4 text-neon-dark" />
              </div>
            </a>
          </div>
        </section>

        {/* Treatment Charges */}
        <section className="bg-white border border-gray-200 rounded-3xl px-5 sm:px-10 py-10 mb-4">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-neon-dark font-semibold text-xs tracking-[0.2em]">TREATMENT CHARGES</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">Transparent Pricing</h2>

          {/* Category Tabs */}
          <div className="flex flex-wrap gap-2 mb-7">
            {serviceCategories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActive(cat.id)}
                className={`px-5 py-2 rounded-full text-xs font-semibold tracking-wide transition-all ${
                  active === cat.id
                    ? 'bg-neon-dark text-white shadow-md'
                    : 'bg-gray-100 text-gray-600 hover:bg-[#C8EDF0]'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Service List */}
          <div className={`rounded-2xl overflow-hidden ${current.color}`}>
            <div className="px-5 py-4 border-b border-white/20">
              <p className={`font-bold text-sm tracking-widest ${current.accent}`}>{current.label.toUpperCase()}</p>
            </div>
            <div className="divide-y divide-white/20">
              {current.services.map((s) => (
                <div key={s.name} className="flex items-center justify-between px-5 py-4">
                  <div className="flex items-center gap-2">
                    <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${current.id === 'rct' || current.id === 'dentures' ? 'bg-white' : 'bg-neon-dark'}`} />
                    <span className={`text-sm font-medium ${current.id === 'rct' || current.id === 'dentures' ? 'text-white' : 'text-gray-800'}`}>
                      {s.name}
                    </span>
                    {s.note && (
                      <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${current.badge}`}>
                        {s.note}
                      </span>
                    )}
                  </div>
                  <span className={`font-bold text-base ${current.id === 'rct' || current.id === 'dentures' ? 'text-white' : 'text-neon-darker'}`}>
                    {s.price}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <p className="text-gray-400 text-xs mt-4">* Prices may vary based on complexity. Consultation required for accurate assessment.</p>
        </section>

        {/* Before / After Comparison */}
        <section className="bg-gray-100 rounded-3xl px-5 sm:px-10 py-10 mb-4">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-neon-dark font-semibold text-xs tracking-[0.2em]">SMILE TRANSFORMATION</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">See the Difference</h2>
          <p className="text-gray-500 text-sm mb-6">Drag the slider to compare before and after treatment results.</p>
          <BeforeAfterSlider />
        </section>

        {/* All Capabilities */}
        <section className="bg-neon-darker rounded-3xl px-5 sm:px-10 py-10 mb-4">
          <div className="flex items-center gap-2 mb-4">
            <span className="text-white font-semibold text-xs tracking-[0.2em]">SPECIALISATIONS — 15+ CERTIFICATIONS</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-7">What We Treat</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
            {allCapabilities.map((cap) => (
              <div key={cap} className="flex items-center gap-3 bg-white/10 rounded-xl px-4 py-3">
                <Check className="w-4 h-4 text-white shrink-0" />
                <span className="text-white text-sm font-medium">{cap}</span>
              </div>
            ))}
          </div>
        </section>

        <Footer />
      </div>
    </div>
  );
};

export default ServicesPage;
