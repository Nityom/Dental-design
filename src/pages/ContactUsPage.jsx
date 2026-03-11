import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Instagram, ArrowRight, CheckCircle, Star } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

/* ── Time slots: 10:30 AM – 8:00 PM in 30-min steps ── */
const generateTimeSlots = () => {
  const slots = [];
  const start = { h: 10, m: 30 };
  const end = { h: 20, m: 0 };
  let { h, m } = start;
  while (h < end.h || (h === end.h && m <= end.m)) {
    const period = h < 12 ? 'AM' : 'PM';
    const displayH = h > 12 ? h - 12 : h === 0 ? 12 : h;
    slots.push(`${displayH}:${m === 0 ? '00' : m} ${period}`);
    m += 30;
    if (m >= 60) { m = 0; h += 1; }
  }
  return slots;
};
const TIME_SLOTS = generateTimeSlots();

const DENTAL_PROBLEMS = [
  'General Checkup / Registration',
  'Teeth Cleaning / Scaling',
  'Teeth Whitening / Bleaching',
  'Cavity Filling (Composite / GIC)',
  'Root Canal Treatment (RCT)',
  'Crown (PFM / Zirconia / Metal)',
  'Tooth Extraction',
  'Surgical Extraction',
  'Dental Implant',
  'Dentures (RPD / CD / Flexible)',
  'Gutkha & Tobacco Stain Removal',
  'Teeth Sensitivity',
  'Gum Problems / Bleeding Gums',
  'Broken / Chipped Tooth',
  'Others',
];

const WHATSAPP_NUMBER = '919415252552';

const ContactUsPage = () => {
  const [form, setForm] = useState({ name: '', phone: '', date: '', time: '', problem: '' });
  const [sent, setSent] = useState(false);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: '' });
  };

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Please enter your full name.';
    if (!form.phone.trim() || !/^[6-9]\d{9}$/.test(form.phone.replace(/\s/g, '')))
      e.phone = 'Enter a valid 10-digit Indian mobile number.';
    if (!form.date) e.date = 'Please select an appointment date.';
    if (!form.time) e.time = 'Please select an appointment time.';
    if (!form.problem) e.problem = 'Please select your dental concern.';
    return e;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }

    const msg =
      `Hello Ekdant Dental Clinic! \nI would like to book an appointment.\n\n` +
      `*Name:* ${form.name}\n` +
      `*Phone:* ${form.phone}\n` +
      `*Date:* ${form.date}\n` +
      `*Time:* ${form.time}\n` +
      `*Dental Problem:* ${form.problem}`;

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    setSent(true);
  };

  const inputCls = (field) =>
    `w-full border rounded-xl px-4 py-3 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-neon-dark transition bg-white ${errors[field] ? 'border-red-400' : 'border-gray-200'}`;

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
            <img src="/ekdant_logo-black.png" alt="Ekdant Logo" className="w-8 h-8 object-contain" />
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
                    Andawa Tiraha, Sahson Road,<br />beside Bikaner Mishthan Bhandar, Andawa,<br />Jhusi, Prayagraj – 211019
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
                  <p className="text-gray-900 font-semibold text-sm mb-1">Email</p>
                  <div className="flex flex-col gap-1">
                    <a href="mailto:drlalit@ekdantdentalclinics.com" className="text-neon-darker font-semibold text-sm hover:underline break-all">
                      drlalit@ekdantdentalclinics.com
                    </a>
                    <a href="mailto:ankita@ekdantdentalclinics.com" className="text-neon-darker font-semibold text-sm hover:underline break-all">
                      ankita@ekdantdentalclinics.com
                    </a>
                  </div>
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

              {/* Google Review Link */}
              <div className="pt-2">
                <a 
                  href="https://search.google.com/local/writereview?placeid=ChIJd2eRyxBLhTkRivpuTVEg0bM" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3.5 bg-neon-dark px-5 py-3.5 rounded-2xl hover:bg-neon-darker transition-colors"
                >
                  <div className="w-10 h-10 rounded-xl bg-white/20 p-1 flex items-center justify-center shrink-0">
                    <div className="w-full h-full bg-white rounded-lg flex items-center justify-center shadow-sm">
                      <Star className="w-[18px] h-[18px] fill-[#FFC107] text-[#FFC107]" />
                    </div>
                  </div>
                  <div className="flex flex-col items-start text-left">
                    <span className="text-white/80 text-[11px] font-bold tracking-widest uppercase mb-0.5">Write A Review</span>
                    <span className="text-white font-semibold text-[15px] leading-tight flex items-center gap-1.5">
                      Share Your Experience 
                    </span>
                  </div>
                </a>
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
          <div className="bg-white border border-gray-100 rounded-3xl shadow-sm overflow-hidden">
            {sent ? (
              <div className="flex flex-col items-center justify-center gap-5 py-16 px-8 text-center">
                <div className="w-20 h-20 rounded-full bg-[#C8EDF0] flex items-center justify-center">
                  <CheckCircle className="w-10 h-10 text-neon-dark" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Booking Sent!</h3>
                  <p className="text-gray-500 text-sm max-w-xs leading-relaxed">
                    Your appointment request has been sent via WhatsApp. We will confirm your slot shortly.
                  </p>
                </div>
                <button
                  onClick={() => setSent(false)}
                  className="bg-neon-dark text-white px-8 py-3 rounded-full text-xs font-semibold tracking-widest hover:bg-neon-darker transition-all"
                >
                  BOOK ANOTHER
                </button>
              </div>
            ) : (
              <>
                {/* Form header strip */}
                <div className="bg-[#C8EDF0] px-6 sm:px-8 py-6">
                  <h2 className="text-xl font-bold text-gray-900">Book an Appointment</h2>
                  <p className="text-gray-600 text-sm mt-1">Fill in the details below and we'll confirm via WhatsApp.</p>
                </div>

                <form onSubmit={handleSubmit} className="px-6 sm:px-8 py-7 flex flex-col gap-5" noValidate>

                  {/* Full Name */}
                  <div className="flex flex-col gap-1">
                    <label className="text-xs font-bold text-gray-700 tracking-widest">
                      FULL NAME <span className="text-neon-dark">*</span>
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Enter your name"
                      className={inputCls('name')}
                    />
                    {errors.name && <p className="text-red-500 text-xs">{errors.name}</p>}
                  </div>

                  {/* Phone Number */}
                  <div className="flex flex-col gap-1">
                    <label className="text-xs font-bold text-gray-700 tracking-widest">
                      PHONE NUMBER <span className="text-neon-dark">*</span>
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="Enter your phone number"
                      className={inputCls('phone')}
                      maxLength={10}
                    />
                    {errors.phone && <p className="text-red-500 text-xs">{errors.phone}</p>}
                  </div>

                  {/* Date + Time side by side */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1">
                      <label className="text-xs font-bold text-gray-700 tracking-widest">
                        DATE <span className="text-neon-dark">*</span>
                      </label>
                      <input
                        type="date"
                        name="date"
                        value={form.date}
                        onChange={handleChange}
                        min={new Date().toISOString().split('T')[0]}
                        className={inputCls('date')}
                      />
                      {errors.date && <p className="text-red-500 text-xs">{errors.date}</p>}
                    </div>
                    <div className="flex flex-col gap-1">
                      <label className="text-xs font-bold text-gray-700 tracking-widest">
                        TIME <span className="text-neon-dark">*</span>
                      </label>
                      <select
                        name="time"
                        value={form.time}
                        onChange={handleChange}
                        className={inputCls('time')}
                      >
                        <option value="">Select Time</option>
                        {TIME_SLOTS.map((t) => (
                          <option key={t} value={t}>{t}</option>
                        ))}
                      </select>
                      {errors.time && <p className="text-red-500 text-xs">{errors.time}</p>}
                    </div>
                  </div>

                  {/* Dental Problem */}
                  <div className="flex flex-col gap-1">
                    <label className="text-xs font-bold text-gray-700 tracking-widest">
                      DENTAL PROBLEM <span className="text-neon-dark">*</span>
                    </label>
                    <select
                      name="problem"
                      value={form.problem}
                      onChange={handleChange}
                      className={inputCls('problem')}
                    >
                      <option value="">Select your concern</option>
                      {DENTAL_PROBLEMS.map((p) => (
                        <option key={p} value={p}>{p}</option>
                      ))}
                    </select>
                    {errors.problem && <p className="text-red-500 text-xs">{errors.problem}</p>}
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-neon-dark text-white py-3.5 rounded-xl font-bold text-sm tracking-widest hover:bg-neon-darker transition-all mt-1 flex items-center justify-center gap-3"
                  >
                    BOOK NOW
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <p className="text-center text-gray-400 text-xs">
                    We will send a confirmation on WhatsApp
                  </p>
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
