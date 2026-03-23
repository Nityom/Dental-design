import React from 'react'
import { Link } from 'react-router-dom'

const topicalClusters = [
  {
    title: 'Root Canal Treatment in Jhusi, Prayagraj',
    description:
      'We provide diagnosis-led root canal treatment focused on pain relief, infection control, and long-term tooth preservation with modern endodontic care.',
    to: '/services',
    cta: 'Explore Root Canal Services',
  },
  {
    title: 'Dental Implants and Missing Tooth Replacement',
    description:
      'Our implant workflow includes clinical assessment, digital planning, implant placement, and crown restoration to help restore bite function and natural esthetics.',
    to: '/services',
    cta: 'View Implant Options',
  },
  {
    title: 'Braces, Alignment, and Smile Correction',
    description:
      'We offer orthodontic planning for crowded, spaced, and misaligned teeth, helping patients improve oral function, facial balance, and smile confidence.',
    to: '/services',
    cta: 'Check Orthodontic Care',
  },
  {
    title: 'Preventive Family Dentistry and Regular Checkups',
    description:
      'From scaling and polishing to cavity prevention and oral hygiene guidance, our preventive care plans are designed for children, adults, and senior patients.',
    to: '/contact',
    cta: 'Book Preventive Checkup',
  },
]

export default function TopicalSeo() {
  return (
    <section className="bg-white border border-gray-200 rounded-3xl px-5 sm:px-8 md:px-10 py-8 sm:py-10 mt-4">
      <div className="flex items-center gap-2 mb-3">
        <img src="/ekdant_logo-black.png" alt="Ekdant Logo" className="w-8 h-8 object-contain" />
        <span className="text-neon-dark font-semibold text-xs tracking-[0.2em]">DENTAL TOPICS WE COVER</span>
      </div>

      <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-gray-900 leading-tight mb-3">
        Trusted Dental Care Topics in Jhusi, Prayagraj
      </h2>
      <p className="text-gray-600 text-sm sm:text-base leading-relaxed max-w-4xl mb-6">
        Ekdant Dental Clinic helps patients understand treatment choices through clear diagnosis, transparent planning, and practical guidance. These topic clusters make it easy to find the right treatment path for pain relief, smile correction, preventive care, and long-term oral health.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {topicalClusters.map((topic) => (
          <article key={topic.title} className="rounded-2xl bg-gray-50 border border-gray-100 p-5">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">{topic.title}</h3>
            <p className="text-gray-600 text-sm leading-relaxed mb-4">{topic.description}</p>
            <Link to={topic.to} className="text-neon-darker text-sm font-semibold hover:underline">
              {topic.cta}
            </Link>
          </article>
        ))}
      </div>

      <p className="text-gray-500 text-sm mt-6">
        Looking for complete details? Visit our <Link to="/services" className="text-neon-darker font-semibold hover:underline">Services page</Link> or contact us directly through the <Link to="/contact" className="text-neon-darker font-semibold hover:underline">Appointment page</Link>.
      </p>
    </section>
  )
}
