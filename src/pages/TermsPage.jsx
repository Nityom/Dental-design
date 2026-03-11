import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { FileText } from 'lucide-react';

const sections = [
  {
    title: 'Acceptance of Terms',
    content: `By accessing and using the Ekdant Dental Clinic website, you agree to be bound by these Terms & Conditions. If you do not agree with any part of these terms, please do not use our website. These terms apply to all visitors, users, and anyone who accesses our website.`,
  },
  {
    title: 'Website Use',
    content: `This website is provided for general informational purposes about Ekdant Dental Clinic's services, team, and contact details. You agree to use this website only for lawful purposes and in a manner that does not infringe the rights of others. You must not:
• Attempt to gain unauthorised access to any part of our website
• Use the website to transmit any harmful, offensive, or unlawful content
• Reproduce or redistribute any content without our written permission`,
  },
  {
    title: 'Medical Disclaimer',
    content: `The content on this website is for general information only and is not a substitute for professional dental advice, diagnosis, or treatment. Always seek the advice of a qualified dental professional regarding any dental condition or treatment. Ekdant Dental Clinic is not liable for any decisions made based solely on information from this website.`,
  },
  {
    title: 'Appointments & Services',
    content: `Appointment requests submitted via our contact form are subject to availability and confirmation by the clinic. We reserve the right to reschedule or cancel appointments with reasonable notice. Treatment prices listed on this website are indicative and may vary based on individual patient requirements and clinical assessment.`,
  },
  {
    title: 'Intellectual Property',
    content: `All content on this website, including text, images, logos, and graphics, is the property of Ekdant Dental Clinic or its content providers and is protected by applicable intellectual property laws. You may not reproduce, distribute, or create derivative works without our prior written consent.`,
  },
  {
    title: 'Third-Party Links',
    content: `Our website may contain links to third-party websites such as Google Maps, Instagram, or other platforms. These links are provided for your convenience only. Ekdant Dental Clinic has no control over the content of those sites and accepts no responsibility for them or for any loss or damage that may arise from your use of them.`,
  },
  {
    title: 'Limitation of Liability',
    content: `To the fullest extent permitted by law, Ekdant Dental Clinic shall not be liable for any loss or damage arising from your use of this website, including but not limited to direct, indirect, or consequential damages. This includes any inaccuracies in information provided on the website.`,
  },
  {
    title: 'Privacy',
    content: `Your use of this website is also governed by our Privacy Policy, which is incorporated into these Terms & Conditions by reference. Please review our Privacy Policy to understand our practices.`,
  },
  {
    title: 'Changes to Terms',
    content: `We reserve the right to modify these Terms & Conditions at any time. Changes will be posted on this page with an updated effective date. Your continued use of the website after any changes constitutes your acceptance of the new terms.`,
  },
  {
    title: 'Governing Law',
    content: `These Terms & Conditions are governed by the laws of India. Any disputes arising in connection with these terms shall be subject to the exclusive jurisdiction of the courts in Uttar Pradesh, India.`,
  },
];

const TermsPage = () => {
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
            <FileText className="w-4 h-4 text-neon-dark" />
            <span className="text-neon-dark font-semibold text-xs tracking-[0.2em]">LEGAL</span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
            Terms & Conditions
          </h1>
          <p className="text-gray-600 mt-3 text-sm max-w-lg">
            Effective Date: March 2026 &nbsp;|&nbsp; Ekdant Dental Clinic, Jhusi, Uttar Pradesh
          </p>
          <p className="text-gray-600 mt-2 text-base max-w-2xl">
            Please read these Terms & Conditions carefully before using the Ekdant Dental Clinic website. These terms set out the rules for using our website and services.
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
          <h2 className="text-white font-bold text-lg mb-1">Have a question about these terms?</h2>
          <p className="text-white/70 text-sm mb-4">Reach out and we'll be happy to help.</p>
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

export default TermsPage;
