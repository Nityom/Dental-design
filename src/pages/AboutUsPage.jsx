import React from 'react';
import { BadgeCheck, Award, Stethoscope, Star, GraduationCap, Building2 } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const memberships = [
  'Life Member – Indian Academy of Oral Medicine and Radiology',
  'Life Member – National Medicose Organisation',
  'Life Member – Indian Dental Association',
];

const experience = [
  {
    role: 'Assistant Professor',
    place: 'DJ College of Dental Sciences & Research, Modinagar',
    type: 'Academic',
  },
  {
    role: 'Senior Dental Surgeon',
    place: 'Modi Hospital, Modinagar',
    type: 'Clinical',
  },
  {
    role: 'Assistant Professor',
    place: 'Government Medical College, Sultanpur',
    type: 'Academic',
  },
];

const highlights = [
  { icon: <Stethoscope className="w-6 h-6 text-neon-dark" />, label: '9+ Years', sub: 'Clinical Experience' },
  { icon: <Award className="w-6 h-6 text-neon-dark" />, label: '15+', sub: 'Certifications' },
  { icon: <Star className="w-6 h-6 text-neon-dark" />, label: '5000+', sub: 'Happy Patients' },
  { icon: <BadgeCheck className="w-6 h-6 text-neon-dark" />, label: '3', sub: 'Memberships' },
];

const AboutUsPage = () => {
  return (
    <div className="min-h-screen bg-white">
      {/* Fixed Navbar */}
      <div className="fixed top-0 left-0 right-0 z-50 px-4">
        <div className="container mx-auto">
          <Navbar />
        </div>
      </div>

      <div className="container mx-auto px-4 pt-24 sm:pt-28 pb-6">

        {/* Hero Card */}
        <section className="bg-[#C8EDF0] rounded-3xl px-5 sm:px-10 py-10 sm:py-14 mt-4 mb-4">
          <div className="flex items-center gap-2 mb-4">
            <img src="/ekdant_logo-black.png" alt="Ekdant Logo" className="w-8 h-8 object-contain" />
            <span className="text-neon-dark font-semibold text-xs tracking-[0.2em]">ABOUT US</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-[1fr_1.6fr] gap-8 items-center">
            {/* Doctor Image */}
            <div className="rounded-3xl overflow-hidden max-h-125">
              <img
                src="/doctor.webp"
                alt="Dr. Lalit Narayan Singh"
                className="w-full h-full object-cover object-top"
              />
            </div>

            {/* Doctor Info */}
            <div className="flex flex-col gap-5">
              <div>
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
                  Dr. Lalit Narayan Singh
                </h1>
                <p className="text-neon-dark font-semibold text-lg mt-1">BDS, MDS</p>
                <p className="text-gray-600 text-base mt-1">Oral Physician & Radiologist</p>
              </div>

              {/* Highlights */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {highlights.map((h) => (
                  <div key={h.label} className="bg-white rounded-2xl p-4 flex flex-col items-center text-center shadow-sm">
                    {h.icon}
                    <span className="text-gray-900 font-bold text-lg mt-1">{h.label}</span>
                    <span className="text-gray-500 text-xs">{h.sub}</span>
                  </div>
                ))}
              </div>

              {/* Qualifications */}
              <div className="bg-white rounded-2xl p-5">
                <div className="flex items-center gap-2 mb-3">
                  <GraduationCap className="w-5 h-5 text-neon-dark" />
                  <h3 className="text-gray-900 font-semibold text-sm tracking-wide">QUALIFICATIONS</h3>
                </div>
                <ul className="space-y-1.5">
                  <li className="text-gray-700 text-sm flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-neon-dark shrink-0" />
                    Bachelor of Dental Surgery (BDS)
                  </li>
                  <li className="text-gray-700 text-sm flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-neon-dark shrink-0" />
                    Master of Dental Surgery (MDS)
                  </li>
                  <li className="text-gray-700 text-sm flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-neon-dark shrink-0" />
                    Oral Physician & Radiologist
                  </li>
                  <li className="text-gray-700 text-sm flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-neon-dark shrink-0" />
                    15+ Professional Certifications
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Dr. B. K. Rai — Second Doctor */}
        <section className="bg-[#C8EDF0] rounded-3xl px-5 sm:px-10 py-10 sm:py-14 mb-4">
          <div className="flex items-center gap-2 mb-4">
             <img src="/ekdant_logo-black.png" alt="Ekdant Logo" className="w-8 h-8 object-contain" />
            <span className="text-neon-dark font-semibold text-xs tracking-[0.2em]">OUR TEAM</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-[1fr_1.6fr] gap-8 items-center">
            {/* Doctor Image */}
            <div className="rounded-3xl overflow-hidden max-h-125">
              <img
                src="/doctor-2.webp"
                alt="Dr. B. K. Rai"
                className="w-full h-full object-cover object-top"
              />
            </div>

            {/* Doctor Info */}
            <div className="flex flex-col gap-5">
              <div>
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
                  Dr. B. K. Rai
                </h2>
                <p className="text-neon-dark font-semibold text-lg mt-1">BDS</p>
                <p className="text-gray-600 text-base mt-1">Dental Surgeon</p>
              </div>

              {/* Qualifications */}
              <div className="bg-white rounded-2xl p-5">
                <div className="flex items-center gap-2 mb-3">
                  <GraduationCap className="w-5 h-5 text-neon-dark" />
                  <h3 className="text-gray-900 font-semibold text-sm tracking-wide">QUALIFICATIONS</h3>
                </div>
                <ul className="space-y-1.5">
                  <li className="text-gray-700 text-sm flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-neon-dark shrink-0" />
                    Bachelor of Dental Surgery (BDS)
                  </li>
                  <li className="text-gray-700 text-sm flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-neon-dark shrink-0" />
                    Dental Surgeon
                  </li>
                </ul>
              </div>

              {/* About */}
              <div className="bg-white rounded-2xl p-5">
                <p className="text-gray-600 text-sm leading-relaxed">
                  Dr. B. K. Rai is a dedicated dental surgeon at Ekdant Dental Clinic, committed to providing quality dental care with a gentle and patient-centred approach. He brings clinical expertise and a caring attitude to every patient interaction.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Experience Timeline */}
        <section className="bg-gray-100 rounded-3xl px-5 sm:px-10 py-10 mb-4">
          <div className="flex items-center gap-2 mb-6">
            <Building2 className="w-5 h-5 text-neon-dark" />
            <h2 className="text-neon-dark font-semibold text-xs tracking-[0.2em]">PREVIOUS EXPERIENCE</h2>
          </div>
          <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-8">Academic & Clinical Background</h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {experience.map((exp, i) => (
              <div key={i} className="bg-white rounded-2xl p-6 flex flex-col gap-2 shadow-sm border border-gray-100">
                <span className={`text-xs font-semibold px-3 py-1 rounded-full w-fit ${exp.type === 'Academic' ? 'bg-[#C8EDF0] text-neon-darker' : 'bg-neon-dark text-white'}`}>
                  {exp.type}
                </span>
                <p className="text-gray-900 font-semibold text-base leading-snug">{exp.role}</p>
                <p className="text-gray-500 text-sm">{exp.place}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Memberships */}
        <section className="bg-neon-darker rounded-3xl px-5 sm:px-10 py-10 mb-4">
          <div className="flex items-center gap-2 mb-6">
            <BadgeCheck className="w-5 h-5 text-white" />
            <h2 className="text-white font-semibold text-xs tracking-[0.2em]">PROFESSIONAL MEMBERSHIPS</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {memberships.map((m, i) => (
              <div key={i} className="bg-white/10 rounded-2xl p-5 flex items-start gap-3">
                <BadgeCheck className="w-5 h-5 text-white shrink-0 mt-0.5" />
                <p className="text-white text-sm leading-relaxed">{m}</p>
              </div>
            ))}
          </div>
        </section>

        {/* About the Clinic */}
        <section className="bg-white border border-gray-200 rounded-3xl px-5 sm:px-10 py-10 mb-4">
          <div className="flex items-center gap-2 mb-4">
            <img src="/ekdant_logo-black.png" alt="Ekdant Logo" className="w-8 h-8 object-contain" />
            <span className="text-neon-dark font-semibold text-xs tracking-[0.2em]">EKDANT DENTAL CLINIC</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-[1fr_1.2fr] gap-8 items-center">
            <div>
              <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">Your Smile, Our Priority</h3>
              <p className="text-gray-600 text-base leading-relaxed">
                Ekdant Dental Clinic is a state-of-the-art dental facility located in Jhusi, Uttar Pradesh. Led by Dr. Lalit Narayan Singh, a specialist in Oral Medicine and Radiology with over 9 years of experience, we provide a comprehensive range of dental treatments—from preventive care and cosmetic procedures to advanced surgical interventions. Our clinic is equipped with modern technology and upholds the highest standards of hygiene and patient comfort.
              </p>
            </div>
            <div className="rounded-2xl overflow-hidden md:h-[890px] sm:h-[480px] shadow-sm">
              <img
                src="/clinic_outdoor.webp"
                alt="Ekdant Dental Clinic – Outdoor View"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </div>
  );
};

export default AboutUsPage;
