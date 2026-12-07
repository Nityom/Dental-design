import React, { useState } from 'react';
import { X } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ImgSkeleton from '../components/ImgSkeleton';

const treatments = [
  {
    id: 1,
    src: '/treatments/treatment-1.jpeg',
    title: 'Tooth Scaling (Tooth Cleaning)',
    description: 'Professional removal of plaque, calculus, and stains from teeth surfaces to restore cleanliness and prevent gum disease.',
    tag: 'Preventive Care',
  },
  {
    id: 2,
    src: '/treatments/treatment-2.jpeg',
    title: 'Fixed Partial Dentures (Fixed Tooth)',
    description: 'Permanently cemented dental bridges that replace one or more missing teeth, restoring function and a natural-looking smile.',
    tag: 'Restorative',
  },
  {
    id: 3,
    src: '/treatments/treatment-3.jpeg',
    title: 'Complete Dentures',
    description: 'Full removable prosthetic appliances crafted to replace an entire arch of missing teeth, improving appearance and oral function.',
    tag: 'Prosthetics',
  },
  {
    id: 4,
    src: '/treatments/treatment-4.jpeg',
    title: 'Root Canal Treatment (RCT)',
    description: 'Endodontic procedure to remove infected pulp tissue, disinfect the root canals, and seal the tooth to relieve pain and save it.',
    tag: 'Endodontics',
  },
  {
    id: 5,
    src: '/treatments/treatment-5.jpeg',
    title: 'Oral Cancer & Pre-cancerous Lesion Treatment',
    description: 'Diagnosis and management of oral cancer and pre-cancerous conditions with early intervention for the best possible outcomes.',
    tag: 'Oral Surgery',
  },
];

const tagColors = {
  'Preventive Care': 'bg-green-100 text-green-700',
  'Restorative': 'bg-blue-100 text-blue-700',
  'Prosthetics': 'bg-purple-100 text-purple-700',
  'Endodontics': 'bg-orange-100 text-orange-700',
  'Oral Surgery': 'bg-red-100 text-red-700',
  'Dental Camp': 'bg-[#C8EDF0] text-[#0C9DA6]',
};

const TreatmentsPage = () => {
  const [lightbox, setLightbox] = useState(null);

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Navbar */}
      <div className="sticky top-0 z-50 px-4">
        <div className="container mx-auto">
          <Navbar />
        </div>
      </div>

      <main className="container mx-auto px-4 py-12 flex-1">

        {/* ── CAMP SECTION ── */}
        <div className="mb-20">
          <div className="text-center mb-10">
            <span className="inline-block text-[#1BBDC4] font-semibold text-xs tracking-[0.2em] mb-3">
              COMMUNITY OUTREACH
            </span>
            <h2 className="text-4xl sm:text-5xl font-normal text-gray-900 mb-4 leading-tight">
              Dental Health <span className="text-[#1BBDC4]">Checkup Camps</span>
            </h2>
            <p className="text-gray-500 text-sm leading-relaxed max-w-2xl mx-auto">
              Dental health checkup camps organized by <strong>Ekdant Dental Clinic</strong> in
              association with the <strong>Indian Dental Association, Prayagraj</strong> — bringing
              free oral health awareness and screening to schools and communities.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { src: '/camp/camp-1.webp', caption: 'Dentist consulting school children during the dental camp' },
              { src: '/camp/camp-2.webp', caption: 'Students lined up for oral health screening at school camp' },
              { src: '/camp/camp-3.webp', caption: 'Distributing dental hygiene kits to students — IDA Prayagraj' },
              { src: '/camp/camp-4.webp', caption: 'Dental examination and awareness session for school children' },
              { src: '/camp/camp-5.webp', caption: 'IDA Prayagraj team conducting Continuing Dental Health Programme 2022–23' },
            ].map((camp, idx) => (
              <div
                key={idx}
                className="group rounded-3xl overflow-hidden bg-gray-50 border border-gray-100 shadow-sm hover:shadow-lg transition-all duration-300 cursor-pointer"
                onClick={() => setLightbox({ src: camp.src, title: camp.caption, tag: 'Dental Camp', description: 'Free dental health checkup camp organized by Ekdant Dental Clinic & IDA Prayagraj.' })}
              >
                <div className="relative overflow-hidden aspect-4/3">
                  <ImgSkeleton
                    src={camp.src}
                    alt={camp.caption}
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-[#1BBDC4]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <span className="bg-white/90 text-[#1BBDC4] text-xs font-bold tracking-widest px-4 py-2 rounded-full shadow">
                      VIEW IMAGE
                    </span>
                  </div>
                </div>
                <div className="p-5">
                  <span className="inline-block text-[11px] font-semibold tracking-widest px-3 py-1 rounded-full mb-3 bg-[#C8EDF0] text-[#0C9DA6]">
                    DENTAL CAMP
                  </span>
                  <p className="text-gray-600 text-sm leading-relaxed">{camp.caption}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── DIVIDER ── */}
        <div className="flex items-center gap-4 mb-16">
          <div className="flex-1 h-px bg-gray-200" />
          <span className="text-gray-400 text-xs tracking-widest font-semibold whitespace-nowrap">GALLERY</span>
          <div className="flex-1 h-px bg-gray-200" />
        </div>

        {/* Page Header */}
        <div className="text-center mb-12">
          <span className="inline-block text-[#1BBDC4] font-semibold text-xs tracking-[0.2em] mb-3">
            GALLERY
          </span>
          <h1 className="text-4xl sm:text-5xl font-normal text-gray-900 mb-4 leading-tight">
            Our Treatment <span className="text-[#1BBDC4]">Gallery</span>
          </h1>
          <p className="text-gray-500 text-sm leading-relaxed max-w-xl mx-auto">
            Browse real cases from our clinic — from diagnostics and oral examinations
            to full smile transformations. Every smile tells a story.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {treatments.map((item) => (
            <div
              key={item.id}
              className="group rounded-3xl overflow-hidden bg-gray-50 border border-gray-100 shadow-sm hover:shadow-lg transition-all duration-300 cursor-pointer"
              onClick={() => setLightbox(item)}
            >
              {/* Image */}
              <div className="relative overflow-hidden aspect-4/3">
                <ImgSkeleton
                  src={item.src}
                  alt={item.title}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-[#1BBDC4]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <span className="bg-white/90 text-[#1BBDC4] text-xs font-bold tracking-widest px-4 py-2 rounded-full shadow">
                    VIEW IMAGE
                  </span>
                </div>
              </div>

              {/* Card body */}
              <div className="p-5">
                <span className={`inline-block text-[11px] font-semibold tracking-widest px-3 py-1 rounded-full mb-3 ${tagColors[item.tag]}`}>
                  {item.tag.toUpperCase()}
                </span>
                <h3 className="text-gray-900 font-semibold text-base mb-1.5">{item.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{item.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Banner */}
        <div className="mt-16 bg-[#C8EDF0] rounded-3xl px-8 py-10 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl sm:text-3xl font-normal text-gray-900 mb-2">
              Ready for your transformation?
            </h2>
            <p className="text-gray-500 text-sm">
              Book a consultation and let our experts create your personalised treatment plan.
            </p>
          </div>
          <a
            href="/contact"
            className="shrink-0 bg-[#1BBDC4] text-white px-7 py-3.5 rounded-full font-semibold text-sm tracking-widest hover:bg-[#0C9DA6] transition-all"
          >
            BOOK APPOINTMENT
          </a>
        </div>
      </main>

      <div className="container mx-auto px-4">
        <Footer />
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-999 bg-black/80 flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
        >
          <div
            className="relative max-w-3xl w-full bg-white rounded-3xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="absolute top-4 right-4 z-10 bg-white/90 hover:bg-white rounded-full p-2 shadow transition-all"
              onClick={() => setLightbox(null)}
              aria-label="Close"
            >
              <X className="w-5 h-5 text-gray-700" />
            </button>
            <img
              src={lightbox.src}
              alt={lightbox.title}
              className="w-full max-h-[70vh] object-contain bg-gray-50"
            />
            <div className="px-6 py-5">
              <span className={`inline-block text-[11px] font-semibold tracking-widest px-3 py-1 rounded-full mb-2 ${tagColors[lightbox.tag]}`}>
                {lightbox.tag.toUpperCase()}
              </span>
              <h3 className="text-gray-900 font-semibold text-lg mb-1">{lightbox.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{lightbox.description}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TreatmentsPage;
