import React from 'react';
import { ELIGIBILITY_POINTS, WHAT_SETS_YOU_APART } from '../data/content';

export const Eligibility: React.FC = () => {
  return (
    <section id="eligibility" className="bg-[#FFFFFF] py-20 md:py-28 px-4 relative z-10">
      <div className="max-w-5xl mx-auto text-right">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="font-google-heading text-xs font-medium uppercase tracking-widest text-[#64748B] mb-3">
            ELIGIBILITY CRITERIA
          </div>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl mb-4 text-[#000000] leading-[1.02]">
            האם אתם מתאימים{' '}
            <span className="text-[#3186FF]">לתוכנית?</span>
          </h2>
          <p className="font-google-body text-[#475569] text-base sm:text-lg leading-relaxed">
            מיועד לסטודנטים לתואר ראשון משנה ב&apos; ומעלה מכלל הפקולטות (טכנולוגיות ולא-טכנולוגיות)
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {/* Eligibility Box — Gemini White Card */}
          <div className="bg-[#F0F4FA] rounded-3xl p-8 md:p-10 border border-[#DCE4F0]">
            <div className="font-google-heading text-xs font-medium uppercase tracking-widest text-[#64748B] mb-2">
              01 // REQUIREMENTS
            </div>
            <h3 className="font-google-heading font-semibold text-2xl pb-5 mb-6 text-[#000000] border-b border-[#DCE4F0]">
              קריטריוני סף
            </h3>
            <ul className="font-google-body space-y-3.5 text-[#1E293B] list-disc list-inside text-[15px] leading-relaxed">
              {ELIGIBILITY_POINTS.map((item, idx) => (
                <li key={idx}>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* What Sets You Apart Box — Official Core Gemini Gradient */}
          <div className="bg-core-gemini-gradient rounded-3xl p-8 md:p-10 text-[#FFFFFF]">
            <div className="font-google-heading text-xs font-medium uppercase tracking-widest text-[#FFFFFF]/80 mb-2">
              02 // WHAT SETS YOU APART
            </div>
            <h3 className="font-google-heading font-semibold text-2xl pb-5 mb-6 text-[#FFFFFF] border-b border-white/25">
              מה שם אתכם צעד אחד קדימה?
            </h3>
            <ul className="font-google-body space-y-3.5 text-[#FFFFFF]/95 list-disc list-inside text-[15px] leading-relaxed">
              {WHAT_SETS_YOU_APART.map((item, idx) => (
                <li key={idx}>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};
