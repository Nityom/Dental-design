import React from 'react';
import { ArrowRight } from 'lucide-react';

const steps = [
  {
    title: 'Deliver High Quality Care',
    description: 'Providing dental treatments with international standards and skilled professionals.',
    imgPosition: 'object-center',
  },
  {
    title: 'Advanced Technology',
    description: 'State-of-the-art equipment for accurate and safe treatments.',
    imgPosition: 'object-top',
  },
  {
    title: 'Patient Comfort First',
    description: 'A relaxing, hygienic, and welcoming environment for stress-free visits.',
    imgPosition: 'object-left',
  },
  {
    title: 'Flexible Scheduling',
    description: 'Easy online booking and convenient appointment options.',
    imgPosition: 'object-right',
  },
];

const Process = () => {
  return (
    <section className="bg-gray-100 rounded-3xl px-12 py-12 mt-4">

      {/* Tag — centered */}
      <div className="flex justify-center mb-4">
        <div className="flex items-center gap-2">
          <svg className="w-4 h-4 text-neon-dark" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2C12 2 8 4 8 8C8 10 9 11 9 13C9 15 7 16 7 18C7 20 9 22 12 22C15 22 17 20 17 18C17 16 15 15 15 13C15 11 16 10 16 8C16 4 12 2 12 2Z"/>
          </svg>
          <span className="text-neon-dark font-semibold text-xs tracking-[0.2em]">OUR PROCESS</span>
        </div>
      </div>

      {/* Heading — centered */}
      <h2 className="text-5xl font-normal text-gray-900 text-center leading-[1.15] mx-auto mb-12">
        Creating healthy and confident<br />smiles through professional
      </h2>

      {/* Process rows */}
      <div className="flex flex-col">
        {steps.map((step, i) => (
          <div key={i}>
            {/* Row */}
            <div className="grid grid-cols-[260px_1fr_1fr_56px] gap-8 items-center py-8">

              {/* Image */}
              <div className="rounded-2xl overflow-hidden h-36 shrink-0">
                <img
                  src="/image.png"
                  alt={step.title}
                  className={`w-full h-full object-cover ${step.imgPosition}`}
                />
              </div>

              {/* Title */}
              <h3 className="text-3xl font-normal text-gray-900 leading-tight">
                {step.title}
              </h3>

              {/* Description */}
              <p className="text-gray-500 text-sm leading-relaxed max-w-xs">
                {step.description}
              </p>

              {/* Arrow button */}
              <div className="bg-neon-dark rounded-full w-14 h-14 flex items-center justify-center shrink-0 cursor-pointer hover:bg-neon-darker transition-all">
                <ArrowRight className="w-5 h-5 text-white" />
              </div>
            </div>

            {/* Divider — not after last item */}
            {i < steps.length - 1 && (
              <div className="border-t border-gray-300" />
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

export default Process;
