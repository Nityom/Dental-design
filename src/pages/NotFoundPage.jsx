import React from 'react';
import { Link } from 'react-router-dom';
import { Home, ArrowRight, AlertCircle } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const NotFoundPage = () => {
  return (
    <div className="min-h-screen bg-white">
      <div className="fixed top-0 left-0 right-0 z-50 px-4">
        <div className="container mx-auto">
          <Navbar />
        </div>
      </div>

      <div className="container mx-auto px-4 pt-24 sm:pt-28 pb-6">
        <section className="bg-[#C8EDF0] rounded-3xl px-5 sm:px-10 py-14 mt-4 mb-4 text-center flex flex-col items-center">
          <div className="flex items-center gap-2 mb-4">
            <AlertCircle className="w-4 h-4 text-neon-dark" />
            <span className="text-neon-dark font-semibold text-xs tracking-[0.2em]">404 — PAGE NOT FOUND</span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 leading-tight max-w-xl">
            We couldn&apos;t find that page
          </h1>
          <p className="text-gray-600 mt-3 text-base max-w-lg">
            The link you followed may be outdated or mistyped. Explore our clinic pages below to find what you need.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/"
              className="inline-flex items-center gap-2 bg-neon-darker text-white font-semibold text-xs px-6 py-3 rounded-full hover:opacity-90 transition-opacity"
            >
              <Home className="w-4 h-4" />
              Back to Home
            </Link>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 bg-white text-neon-darker font-semibold text-xs px-6 py-3 rounded-full hover:bg-gray-50 transition-colors"
            >
              View Services
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/sitemap"
              className="inline-flex items-center gap-2 bg-white text-gray-800 font-semibold text-xs px-6 py-3 rounded-full hover:bg-gray-50 transition-colors"
            >
              View Sitemap
            </Link>
          </div>
        </section>

        <Footer />
      </div>
    </div>
  );
};

export default NotFoundPage;
