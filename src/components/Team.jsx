import React from 'react';

const specialists = [
  {
    name: 'DR. REZWAN HASNAT',
    role: 'SENIOR DOCTOR',
    imgPosition: 'object-center object-top',
    bg: 'bg-gray-200',
  },
  {
    name: 'DR. SEPTIAN GALIH',
    role: 'DENTISTRY SPECIALIST',
    imgPosition: 'object-center',
    bg: 'bg-[#1BBDC4]',
  },
  {
    name: 'DR. USMAN RAHMAN',
    role: 'Dentistry Specialist',
    imgPosition: 'object-right object-top',
    bg: 'bg-gray-300',
  },
];

const Team = () => {
  return (
    <section className="bg-[#C8EDF0] rounded-3xl px-4 sm:px-8 md:px-10 py-8 sm:py-12 mt-4">

      {/* Tag */}
      <div className="flex items-center gap-2 mb-4">
        <svg className="w-4 h-4 text-neon-dark" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2C12 2 8 4 8 8C8 10 9 11 9 13C9 15 7 16 7 18C7 20 9 22 12 22C15 22 17 20 17 18C17 16 15 15 15 13C15 11 16 10 16 8C16 4 12 2 12 2Z"/>
        </svg>
        <span className="text-neon-dark font-semibold text-xs tracking-[0.2em]">MEET OUR SPECIALISTS</span>
      </div>

      {/* Heading */}
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-normal text-gray-900 mb-6 sm:mb-10 leading-[1.15] max-w-2xl">
        Dedicated Team of Certified<br className="hidden sm:inline" />Dentists Committed to Your Smile.
      </h2>

      {/* Doctor cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {specialists.map((doc, i) => (
          <div key={i} className={`relative rounded-3xl overflow-hidden h-96 sm:h-[420px] md:h-[480px] ${doc.bg}`}>
            <img
              src="/image.png"
              alt={doc.name}
              className={`w-full h-full object-cover ${doc.imgPosition}`}
            />
            {/* Gradient overlay */}
            <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent" />
            {/* Name & role */}
            <div className="absolute bottom-0 left-0 right-0 p-5">
              <p className="text-white text-sm font-bold tracking-widest leading-snug">{doc.name}</p>
              <p className="text-white/70 text-xs tracking-wider mt-0.5">{doc.role}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Team;
