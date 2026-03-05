import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Instagram, ArrowRight, CheckCircle } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const ContactUsPage = () => {
  const [form, setForm] = useState({ name: '', phone: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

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
            <span className="text-neon-dark font-semibold text-xs tracking-[0.2em]">CONTACT US</span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 leading-tight max-w-xl">
            We'd Love to Hear from You
          </h1>
          <p className="text-gray-600 mt-3 text-base max-w-lg">
            Book an appointment, ask a question, or simply get in touch. Our team is ready to help.
          </p>
        </section>

        {/* Main content grid */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-4 mb-4">

          {/* Contact Info Cards */}
          <div className="flex flex-col gap-4">

            {/* Clinic Details */}
            <div className="bg-gray-100 rounded-3xl px-5 sm:px-8 py-8 flex flex-col gap-5">
              <h2 className="text-xl font-bold text-gray-900">Ekdant Dental Clinic</h2>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-neon-dark flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-gray-900 font-semibold text-sm">Address</p>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    Gol Chauraha, Kataka Bypass,<br />Andawa Rd, Jhusi,<br />Uttar Pradesh – 211019
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-neon-dark flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-gray-900 font-semibold text-sm">Phone</p>
                  <a href="tel:+919415252552" className="text-neon-darker font-semibold text-sm hover:underline">
                    094152 52552
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-neon-dark flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-gray-900 font-semibold text-sm">Email</p>
                  <a href="mailto:singhlalit347@gmail.com" className="text-neon-darker font-semibold text-sm hover:underline">
                    singhlalit347@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-neon-dark flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-gray-900 font-semibold text-sm">Clinic Hours</p>
                  <div className="mt-1 space-y-0.5">
                    <div className="flex justify-between gap-6">
                      <span className="text-gray-500 text-xs">Mon – Sat</span>
                      <span className="text-neon-darker font-bold text-xs">10:30 AM – 8:00 PM</span>
                    </div>
                    <div className="flex justify-between gap-6">
                      <span className="text-gray-500 text-xs">Sunday</span>
                      <span className="text-neon-darker font-bold text-xs">10:30 AM – 2:00 PM</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-neon-dark flex items-center justify-center shrink-0">
                  <Instagram className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-gray-900 font-semibold text-sm">Instagram</p>
                  <a
                    href="https://www.instagram.com/ekdant41"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-neon-darker font-semibold text-sm hover:underline"
                  >
                    @ekdant41
                  </a>
                </div>
              </div>
            </div>

            {/* Working Hours Banner */}
            <div className="bg-neon-darker rounded-3xl px-5 sm:px-8 py-6 flex items-center justify-between">
              <div>
                <p className="text-white/70 text-xs font-semibold tracking-widest mb-1">OPEN DAILY</p>
                <p className="text-white text-2xl font-bold">10:30 AM – 8:00 PM</p>
                <p className="text-white/70 text-xs mt-1">Sun: 10:30 AM – 2:00 PM &nbsp;|&nbsp; Walk-ins welcome</p>
              </div>
              <a
                href="tel:+919415252552"
                className="bg-white text-neon-darker pl-5 pr-3 py-2.5 rounded-full font-semibold text-xs tracking-widest flex items-center gap-2 hover:bg-opacity-90 transition-all shrink-0"
              >
                CALL NOW
                <div className="bg-neon-dark rounded-full p-1.5">
                  <ArrowRight className="w-3.5 h-3.5 text-white" />
                </div>
              </a>
            </div>
          </div>

          {/* Appointment Form */}
          <div className="bg-white border border-gray-200 rounded-3xl px-5 sm:px-8 py-8">
            {sent ? (
              <div className="flex flex-col items-center justify-center h-full gap-4 py-10 text-center">
                <CheckCircle className="w-14 h-14 text-neon-dark" />
                <h3 className="text-xl font-bold text-gray-900">Thank You!</h3>
                <p className="text-gray-600 text-sm max-w-xs">
                  Your message has been received. We will contact you shortly to confirm your appointment.
                </p>
                <button
                  onClick={() => setSent(false)}
                  className="mt-2 bg-neon-dark text-white px-6 py-2.5 rounded-full text-xs font-semibold tracking-widest hover:bg-neon-darker transition-all"
                >
                  SEND ANOTHER
                </button>
              </div>
            ) : (
              <>
                <h2 className="text-xl font-bold text-gray-900 mb-1">Book an Appointment</h2>
                <p className="text-gray-500 text-sm mb-6">Fill in your details and we'll get back to you.</p>
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                  <div>
                    <label className="text-xs font-semibold text-gray-500 tracking-wide mb-1 block">FULL NAME</label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={form.name}
                      onChange={handleChange}
                      placeholder="e.g. Rahul Kumar"
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-neon-dark transition"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-gray-500 tracking-wide mb-1 block">PHONE NUMBER</label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="e.g. 98765 43210"
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-neon-dark transition"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-gray-500 tracking-wide mb-1 block">EMAIL (OPTIONAL)</label>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="yourname@email.com"
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-neon-dark transition"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-gray-500 tracking-wide mb-1 block">MESSAGE / TREATMENT NEEDED</label>
                    <textarea
                      name="message"
                      rows={4}
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Describe your dental concern or preferred appointment time..."
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-neon-dark transition resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="bg-neon-dark text-white pl-6 pr-3 py-3 rounded-full font-semibold text-xs tracking-widest flex items-center justify-center gap-3 hover:bg-neon-darker transition-all"
                  >
                    SEND MESSAGE
                    <div className="bg-white rounded-full p-1.5">
                      <ArrowRight className="w-4 h-4 text-neon-dark" />
                    </div>
                  </button>
                </form>
              </>
            )}
          </div>
        </div>

        {/* Google Maps */}
        <section className="rounded-3xl overflow-hidden mb-4 h-80 sm:h-96 shadow-sm border border-gray-200">
          <iframe
            title="Ekdant Dental Clinic Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3601!2d81.9356254!3d25.428193!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39854b10cb916777%3A0xb3d120514d6efa8a!2sEKDANT%20DENTAL%20CLINIC!5e0!3m2!1sen!2sin!4v1709640000000!5m2!1sen!2sin"
            className="w-full h-full"
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </section>

        {/* Get Direction CTA */}
        <div className="flex justify-center mb-4">
          <a
            href="https://www.google.com/maps/place/EKDANT+DENTAL+CLINIC/@25.428193,81.9339412,18z/data=!4m6!3m5!1s0x39854b10cb916777:0xb3d120514d6efa8a!8m2!3d25.428193!4d81.9356254!16s%2Fg%2F11qn60y5q0?entry=ttu&g_ep=EgoyMDI2MDMwMi4wIKXMDSoASAFQAw%3D%3D"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-neon-dark text-white pl-6 pr-3 py-3 rounded-full font-semibold text-xs tracking-widest flex items-center gap-3 hover:bg-neon-darker transition-all"
          >
            GET DIRECTIONS
            <div className="bg-white rounded-full p-1.5">
              <MapPin className="w-4 h-4 text-neon-dark" />
            </div>
          </a>
        </div>

        <Footer />
      </div>
    </div>
  );
};

export default ContactUsPage;
