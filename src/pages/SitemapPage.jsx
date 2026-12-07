import React from 'react';
import { Link } from 'react-router-dom';
import { Map, ArrowRight, ExternalLink } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const pageGroups = [
  {
    title: 'Main Pages',
    links: [
      {
        label: 'Home',
        to: '/',
        description: 'Overview of Ekdant Dental Clinic in Jhusi, Prayagraj, clinic highlights, and patient care approach.',
      },
      {
        label: 'About Us',
        to: '/about',
        description: 'Meet Dr. Lalit Singh and our clinical team, sterilization standards, and clinic story.',
      },
      {
        label: 'Services',
        to: '/services',
        description: 'Explore dental treatments including root canal therapy, implants, braces, crowns, and scaling.',
      },
      {
        label: 'Treatments Gallery',
        to: '/gallery',
        description: 'View treatment outcomes, clinic care moments, and community dental camp highlights.',
      },
      {
        label: 'Contact & Appointments',
        to: '/contact',
        description: 'Book an appointment, view clinic hours, phone number, email, and directions in Andawa, Jhusi.',
      },
    ],
  },
  {
    title: 'Information & Legal',
    links: [
      {
        label: 'Privacy Policy',
        to: '/privacy-policy',
        description: 'How Ekdant Dental Clinic handles website inquiries, contact details, and patient privacy.',
      },
      {
        label: 'Terms & Conditions',
        to: '/terms',
        description: 'Website usage terms, medical disclaimer, and appointment policies.',
      },
      {
        label: 'HTML Sitemap',
        to: '/sitemap',
        description: 'Complete directory of pages available on ekdantdentalclinics.com.',
      },
    ],
  },
];

const SitemapPage = () => {
  return (
    <div className="min-h-screen bg-white">
      <div className="fixed top-0 left-0 right-0 z-50 px-4">
        <div className="container mx-auto">
          <Navbar />
        </div>
      </div>

      <div className="container mx-auto px-4 pt-24 sm:pt-28 pb-6">
        {/* Header */}
        <section className="bg-[#C8EDF0] rounded-3xl px-5 sm:px-10 py-10 mt-4 mb-4">
          <div className="flex items-center gap-2 mb-4">
            <Map className="w-4 h-4 text-neon-dark" />
            <span className="text-neon-dark font-semibold text-xs tracking-[0.2em]">NAVIGATION</span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
            Website Sitemap
          </h1>
          <p className="text-gray-600 mt-3 text-base max-w-2xl">
            Browse all pages on Ekdant Dental Clinic or access our machine-readable XML sitemap for search engines.
          </p>
          <div className="mt-5">
            <a
              href="/sitemap.xml"
              className="inline-flex items-center gap-2 bg-neon-darker text-white font-semibold text-xs px-5 py-2.5 rounded-full hover:opacity-90 transition-opacity"
            >
              View XML Sitemap (/sitemap.xml)
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </section>

        {/* Route Groups */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4">
          {pageGroups.map((group) => (
            <div key={group.title} className="bg-white border border-gray-200 rounded-3xl px-5 sm:px-8 py-8">
              <h2 className="text-gray-900 font-bold text-xl mb-5">{group.title}</h2>
              <ul className="space-y-4">
                {group.links.map((item) => (
                  <li key={item.to} className="border-b border-gray-100 last:border-0 pb-4 last:pb-0">
                    <Link
                      to={item.to}
                      className="group inline-flex items-center gap-2 text-neon-darker font-semibold text-base hover:underline"
                    >
                      <span>{item.label}</span>
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                    </Link>
                    <p className="text-gray-600 text-sm mt-1">{item.description}</p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        {/* External Clinic Blog */}
        <section className="bg-neon-darker rounded-3xl px-5 sm:px-10 py-8 mb-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h2 className="text-white font-bold text-lg mb-1">Dental Health Blog</h2>
            <p className="text-white/70 text-sm">
              Read oral hygiene guides, dental care tips, and treatment insights on our blog subdomain.
            </p>
          </div>
          <a
            href="https://blog.ekdantdentalclinics.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-white text-neon-darker font-semibold text-xs px-5 py-2.5 rounded-full hover:bg-opacity-90 transition-all w-fit shrink-0"
          >
            Visit Blog
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </section>

        <Footer />
      </div>
    </div>
  );
};

export default SitemapPage;
