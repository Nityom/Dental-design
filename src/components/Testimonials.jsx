import React, { useState } from 'react';

const allTestimonials = [
  {
    text: "I used to be terrified of dentists, but their painless root canal treatment changed my mind. I didn't feel a thing. Highly recommended for nervous patients!",
    name: 'Emily Carter',
    role: 'PATIENT',
    stars: 4,
    img: 'https://i.pravatar.cc/48?img=47',
  },
  {
    text: "I came here for teeth whitening and a smile makeover. The results are amazing! I finally have the confidence to smile in photos again. Thank you!",
    name: 'Michael Alex',
    role: 'PATIENT',
    stars: 4,
    img: 'https://i.pravatar.cc/48?img=12',
  },
  {
    text: "I came here for teeth whitening and a smile makeover. The results are amazing! I finally have the confidence to smile in photos again. Thank you!",
    name: 'Modhu Chandra',
    role: 'PATIENT',
    stars: 4,
    img: 'https://i.pravatar.cc/48?img=25',
  },
  {
    text: "The staff were so kind and professional. My kids actually look forward to their dental appointments now. Truly exceptional care for the whole family.",
    name: 'Sarah Johnson',
    role: 'PATIENT',
    stars: 5,
    img: 'https://i.pravatar.cc/48?img=32',
  },
  {
    text: "State-of-the-art technology and a warm, welcoming team. I had my implants done here and the results exceeded my expectations.",
    name: 'David Park',
    role: 'PATIENT',
    stars: 5,
    img: 'https://i.pravatar.cc/48?img=55',
  },
  {
    text: "Absolutely fantastic experience from start to finish. The dentist explained every step clearly and made sure I was comfortable throughout.",
    name: 'Laura Wilson',
    role: 'PATIENT',
    stars: 5,
    img: 'https://i.pravatar.cc/48?img=44',
  },
];

const Stars = ({ count }) => (
  <div className="flex gap-0.5">
    {[...Array(5)].map((_, i) => (
      <svg
        key={i}
        className={`w-4 h-4 ${i < count ? 'text-yellow-400' : 'text-gray-300'}`}
        fill="currentColor"
        viewBox="0 0 20 20"
      >
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
    ))}
  </div>
);

const PAGES = Math.ceil(allTestimonials.length / 3);

const Testimonials = () => {
  const [page, setPage] = useState(0);
  const visible = allTestimonials.slice(page * 3, page * 3 + 3);

  return (
    <section className="bg-gray-100 rounded-3xl px-4 sm:px-8 md:px-10 py-8 sm:py-12 mt-4">

      {/* Tag – centered */}
      <div className="flex justify-center mb-4">
        <div className="flex items-center gap-2">
          <svg className="w-4 h-4 text-neon-dark" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2C12 2 8 4 8 8C8 10 9 11 9 13C9 15 7 16 7 18C7 20 9 22 12 22C15 22 17 20 17 18C17 16 15 15 15 13C15 11 16 10 16 8C16 4 12 2 12 2Z"/>
          </svg>
          <span className="text-neon-dark font-semibold text-xs tracking-[0.2em]">BETTER SMILES FOR A HEALTHIER LIFE</span>
        </div>
      </div>

      {/* Heading – centered */}
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-normal text-gray-900 text-center leading-[1.15] mb-8 sm:mb-12">
        Professional dental care<br className="hidden sm:inline" />you can trust
      </h2>

      {/* Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        {visible.map((t, i) => (
          <div key={i} className="bg-white rounded-3xl p-7 flex flex-col justify-between gap-6 min-h-72">
            {/* Quote + text */}
            <div>
              <svg className="w-8 h-8 text-gray-200 mb-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/>
              </svg>
              <p className="text-gray-600 text-sm leading-relaxed">{t.text}</p>
            </div>

            {/* Avatar + name + stars */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <img src={t.img} alt={t.name} className="w-12 h-12 rounded-full object-cover" />
                <div>
                  <p className="text-gray-900 text-sm font-semibold">{t.name}</p>
                  <span className="bg-neon-dark text-white text-[10px] font-bold tracking-widest px-2.5 py-0.5 rounded-full">
                    {t.role}
                  </span>
                </div>
              </div>
              <Stars count={t.stars} />
            </div>
          </div>
        ))}
      </div>

      {/* Pagination dots */}
      <div className="flex justify-center gap-2">
        {[...Array(PAGES)].map((_, i) => (
          <button
            key={i}
            onClick={() => setPage(i)}
            className={`rounded-full transition-all ${
              i === page ? 'bg-neon-dark w-6 h-3' : 'bg-gray-300 w-3 h-3'
            }`}
          />
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
