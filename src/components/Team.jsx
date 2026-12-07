import React from 'react';
import ImgSkeleton from './ImgSkeleton';

const doctor = {
  name: 'Dr. Lalit Narayan Singh',
  qualification: 'BDS, MDS',
  role: 'Oral Physician & Radiologist',
  experience: '9+ Years of Experience',
  img: '/doctor.webp',
  imgPosition: 'object-center object-top',
  memberships: [
    'Life Member — Indian Academy of Oral Medicine and Radiology',
    'Life Member — National Medicose Organisation',
    'Life Member — Indian Dental Association',
  ],
  experience_details: [
    'Ex- Assistant Professor, DJ College of Dental Sciences & Research, Modinagar',
    'Ex- Senior Dental Surgeon, Modi Hospital, Modinagar',
    'Ex- Assistant Professor, Government Medical College, Sultanpur',
  ],
};

const doctor2 = {
  name: 'Dr. B. K. Rai',
  qualification: 'BDS',
  role: 'Dental Surgeon',
  img: '/doctor-2.webp',
  imgPosition: 'object-center object-top',
};

const Team = () => {
  return (
    <section className="bg-[#C8EDF0] rounded-3xl px-4 sm:px-8 md:px-10 py-8 sm:py-12 mt-4">

      {/* Tag */}
      <div className="flex items-center gap-2 mb-4">
        <img src="/ekdant_logo-black.png" alt="Ekdant Logo" className="w-8 h-8 object-contain" />
        <span className="text-neon-dark font-semibold text-xs tracking-[0.2em]">MEET OUR SPECIALISTS</span>
      </div>

      {/* Heading */}
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-normal text-gray-900 mb-6 sm:mb-10 leading-[1.15] max-w-2xl">
        Expert Care by Certified<br className="hidden sm:inline" />Dental Professionals.
      </h2>

      {/* Doctor card — Dr. Lalit Narayan Singh */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">

        {/* Left — Photo */}
        <div className={`relative rounded-3xl overflow-hidden min-h-96 md:min-h-120 ${doctor.bg ?? 'bg-gray-200'}`}>
          <ImgSkeleton
            src={doctor.img}
            alt={doctor.name}
            className={`absolute inset-0 w-full h-full object-cover ${doctor.imgPosition}`}
          />
          <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-6">
            <p className="text-white text-lg font-bold tracking-widest leading-snug">{doctor.name}</p>
            <p className="text-white/80 text-sm tracking-wide mt-0.5">{doctor.qualification}</p>
            <p className="text-white/70 text-xs tracking-wider mt-0.5">{doctor.role}</p>
          </div>
        </div>

        {/* Right — Details */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 flex flex-col gap-6">

          {/* Experience badge */}
          <div className="inline-flex items-center gap-2 bg-[#C8EDF0] text-neon-dark text-xs font-bold tracking-widest px-4 py-2 rounded-full w-fit">
            {doctor.experience}
          </div>

          {/* Past Positions */}
          <div>
            <h4 className="text-gray-900 font-semibold text-sm tracking-widest mb-3">PAST POSITIONS</h4>
            <ul className="flex flex-col gap-2.5">
              {doctor.experience_details.map((item, i) => (
                <li key={i} className="flex items-start gap-2.5 text-gray-600 text-sm leading-relaxed">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-neon-dark shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Divider */}
          <div className="border-t border-gray-100" />

          {/* Memberships */}
          <div>
            <h4 className="text-gray-900 font-semibold text-sm tracking-widest mb-3">MEMBERSHIPS</h4>
            <ul className="flex flex-col gap-2.5">
              {doctor.memberships.map((item, i) => (
                <li key={i} className="flex items-start gap-2.5 text-gray-600 text-sm leading-relaxed">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-neon-dark shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

        </div>
      </div>

      {/* Doctor card — Dr. B. K. Rai */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch mt-6">

        {/* Photo */}
        <div className="relative rounded-3xl overflow-hidden min-h-96 md:min-h-120 bg-gray-200">
          <ImgSkeleton
            src={doctor2.img}
            alt={doctor2.name}
            className={`absolute inset-0 w-full h-full object-cover ${doctor2.imgPosition}`}
          />
          <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-6">
            <p className="text-white text-lg font-bold tracking-widest leading-snug">{doctor2.name}</p>
            <p className="text-white/80 text-sm tracking-wide mt-0.5">{doctor2.qualification}</p>
            <p className="text-white/70 text-xs tracking-wider mt-0.5">{doctor2.role}</p>
          </div>
        </div>

        {/* Info card */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 flex flex-col justify-center gap-4">
          <div className="inline-flex items-center gap-2 bg-[#C8EDF0] text-neon-dark text-xs font-bold tracking-widest px-4 py-2 rounded-full w-fit">
            Dental Surgeon
          </div>
          <div>
            <h3 className="text-gray-900 text-2xl font-bold">{doctor2.name}</h3>
            <p className="text-neon-dark font-semibold mt-1">{doctor2.qualification}</p>
            <p className="text-gray-500 text-sm mt-1">{doctor2.role}</p>
          </div>
          <p className="text-gray-600 text-sm leading-relaxed">
            Dr. B. K. Rai is a dedicated dental surgeon at Ekdant Dental Clinic, committed to providing quality dental care with a gentle and patient-centred approach.
          </p>
        </div>

      </div>
    </section>
  );
};

export default Team;
