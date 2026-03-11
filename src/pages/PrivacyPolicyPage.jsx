import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { ShieldCheck } from 'lucide-react';

const sections = [
  {
    title: 'Information We Collect',
    content: `When you use our website or contact us for appointments, we may collect the following information:
• Your name, phone number, and email address submitted via contact forms
• Appointment details and queries you share with us
• Technical data such as browser type and pages visited (collected anonymously through standard web analytics)
We do not collect sensitive medical or financial information through this website.`,
  },
  {
    title: 'How We Use Your Information',
    content: `The information you provide is used solely to:
• Respond to your appointment requests and enquiries
• Send you appointment confirmations or reminders
• Improve our website and services
We do not use your information for unsolicited marketing or share it with third-party advertisers.`,
  },
  {
    title: 'Data Sharing',
    content: `We respect your privacy. We do not sell, trade, or rent your personal information to third parties. Information may only be shared in the following circumstances:
• With clinic staff strictly for appointment and treatment coordination
• If required by law or a government authority
• With trusted service providers who help operate our website, bound by confidentiality agreements`,
  },
  {
    title: 'Data Security',
    content: `We take reasonable precautions to protect your personal information. Our website uses standard security measures to prevent unauthorised access. However, no data transmission over the internet can be guaranteed 100% secure, and we encourage you to contact us directly for sensitive communications.`,
  },
  {
    title: 'Cookies',
    content: `Our website may use cookies to enhance your browsing experience. Cookies are small files stored on your device that help us understand how visitors use our site. You can choose to disable cookies through your browser settings, though this may affect some website functionality.`,
  },
  {
    title: 'Third-Party Links',
    content: `Our website may contain links to external sites (such as Google Maps or Instagram). We are not responsible for the privacy practices or content of those external sites. We encourage you to review their respective privacy policies.`,
  },
  {
    title: 'Your Rights',
    content: `You have the right to:
• Request access to the personal information we hold about you
• Request correction of inaccurate information
• Request deletion of your data from our records
To exercise any of these rights, please contact us at drlalit@ekdantdentalclinics.com or call 094152 52552.`,
  },
  {
    title: 'Changes to This Policy',
    content: `We may update this Privacy Policy from time to time. Any changes will be reflected on this page with an updated date. Continued use of our website after changes constitutes acceptance of the revised policy.`,
  },
];

const PrivacyPolicyPage = () => {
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
            <ShieldCheck className="w-4 h-4 text-neon-dark" />
            <span className="text-neon-dark font-semibold text-xs tracking-[0.2em]">LEGAL</span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
            Privacy Policy
          </h1>
          <p className="text-gray-600 mt-3 text-sm max-w-lg">
            Effective Date: March 2026 &nbsp;|&nbsp; Ekdant Dental Clinic, Jhusi, Uttar Pradesh
          </p>
          <p className="text-gray-600 mt-2 text-base max-w-2xl">
            At Ekdant Dental Clinic, we are committed to protecting your privacy. This policy explains how we collect, use, and safeguard your personal information when you visit our website or contact us.
          </p>
        </section>

        {/* Sections */}
        <section className="bg-white border border-gray-200 rounded-3xl px-5 sm:px-10 py-10 mb-4">
          <div className="flex flex-col gap-8">
            {sections.map((s, i) => (
              <div key={i} className="border-b border-gray-100 last:border-0 pb-8 last:pb-0">
                <div className="flex items-start gap-3 mb-3">
                  <span className="w-7 h-7 rounded-full bg-[#C8EDF0] text-neon-darker font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                    {i + 1}
                  </span>
                  <h2 className="text-gray-900 font-bold text-lg">{s.title}</h2>
                </div>
                <p className="text-gray-600 text-sm leading-relaxed whitespace-pre-line pl-10">
                  {s.content}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section className="bg-neon-darker rounded-3xl px-5 sm:px-10 py-8 mb-4">
          <h2 className="text-white font-bold text-lg mb-1">Questions about this policy?</h2>
          <p className="text-white/70 text-sm mb-4">Contact us and we'll be happy to clarify.</p>
          <div className="flex flex-col sm:flex-row gap-3">
            <a href="mailto:drlalit@ekdantdentalclinics.com" className="bg-white text-neon-darker font-semibold text-xs px-5 py-2.5 rounded-full hover:bg-opacity-90 transition-all w-fit">
              drlalit@ekdantdentalclinics.com
            </a>
            <a href="tel:+919415252552" className="bg-white/20 text-white font-semibold text-xs px-5 py-2.5 rounded-full hover:bg-white/30 transition-all w-fit">
              094152 52552
            </a>
          </div>
        </section>

        <Footer />
      </div>
    </div>
  );
};

export default PrivacyPolicyPage;
