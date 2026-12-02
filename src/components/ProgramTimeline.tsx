import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { PROGRAM_STEPS } from '../data/content';

export const ProgramTimeline: React.FC = () => {
  const stepBadges = [
    'סרטון קצר (עד 2 דק\')',
    'שאלון קצר',
    'אירוע פתיחה במרץ'
  ];

  const stepIcons = [
    <img src="/nb-retro-pc.png" alt="Video Intro" className="w-8 h-8 object-contain" />,
    <img src="/nb-books.png" alt="Application Form" className="w-8 h-8 object-contain" />,
    <img src="/nb-keychain.png" alt="Welcome Event" className="w-8 h-8 object-contain" />
  ];

  return (
    <section id="timeline" className="py-10 md:py-12 px-4 relative z-10">
      <div className="max-w-6xl mx-auto text-right">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="font-google-heading font-black text-4xl sm:text-5xl md:text-6xl text-white tracking-tight leading-[1.15]">
            שלבי הקבלה{' '}
            <span className="text-google-quad">
              לתוכנית
            </span>
          </h2>
        </div>

        {/* 3 Steps Grid - Consistent Black Box Aesthetic with White Text */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {PROGRAM_STEPS.map((step, idx) => (
            <div
              key={idx}
              className="bg-[#16171B] rounded-3xl p-6 sm:p-7 shadow-xl hover:shadow-2xl border border-white/10 hover:border-white/25 transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between overflow-hidden group"
            >
              <div>
                {/* Step Top Bar: Squircle Number + Matching Icon */}
                <div className="flex items-center justify-between mb-5">
                  <div className="w-11 h-11 rounded-2xl bg-white/[0.08] text-white font-google-heading font-black text-base flex items-center justify-center border border-white/10 group-hover:scale-105 group-hover:border-white/20 transition-all">
                    {step.step}
                  </div>
                  <div className="w-10 h-10 rounded-2xl bg-white/[0.04] border border-white/10 flex items-center justify-center text-white/90 shadow-xs">
                    {stepIcons[idx]}
                  </div>
                </div>

                {/* Badge Chip */}
                <div className="mb-3">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-google-heading font-bold px-3 py-0.5 rounded-full bg-white/[0.06] text-gray-200 border border-white/10">
                    <span className="w-1.5 h-1.5 rounded-full bg-white/70" />
                    <span>{stepBadges[idx]}</span>
                  </span>
                </div>

                {/* Step Title in White */}
                <h4 className="font-google-heading font-black text-white text-base sm:text-[17px] mb-2 leading-snug tracking-tight">
                  {step.title}
                </h4>

                {/* Step Description in Light Gray */}
                <p className="font-google-body text-xs sm:text-[13px] text-gray-300 leading-relaxed font-normal">
                  {step.description}
                </p>
              </div>

              {/* Step Footer */}
              <div className="pt-4 mt-6 border-t border-white/10 flex items-center justify-between text-[11px] font-google-heading font-bold text-gray-400">
                <span>שלב {idx + 1} מתוך 3</span>
                {idx < 2 && (
                  <ArrowLeft className="w-3.5 h-3.5 opacity-60 text-gray-400 group-hover:text-white group-hover:-translate-x-1 transition-all hidden md:block" />
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
