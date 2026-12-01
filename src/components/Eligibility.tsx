import React from 'react';
import { ELIGIBILITY_POINTS, WHAT_SETS_YOU_APART } from '../data/content';

export const Eligibility: React.FC = () => {
  return (
    <section id="eligibility" className="py-16 md:py-24 px-4 relative z-10 bg-[#F0F4FA] text-[#000000] border-b border-black/15">
      <div className="max-w-4xl mx-auto text-right">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="font-poster text-5xl md:text-6xl mb-4 text-[#000000] leading-[0.9]">
            האם אתם מתאימים{' '}
            <span className="text-[#3186FF]">
              לתוכנית?
            </span>
          </h2>
          <p className="font-google-body text-[#000000] text-base sm:text-lg">
            מיועד לסטודנטים לתואר ראשון משנה ב' ומעלה מכלל הפקולטות (טכנולוגיות ולא-טכנולוגיות)
          </p>
        </div>

        <div className="space-y-6">
          {/* Eligibility Box - Flat White Block */}
          <div className="bg-[#FFFFFF] rounded-[2px] p-6 md:p-8 border border-black/15">
            <div className="text-xs font-google-body text-[#64748B] pb-3 mb-4 border-b border-black/10">
              דרישות התוכנית
            </div>
            <h3 className="font-poster text-2xl sm:text-3xl mb-5 text-[#000000] leading-[0.95]">
              קריטריוני סף
            </h3>
            <ul className="font-google-body space-y-3 text-[#000000] text-[15px] leading-relaxed">
              {ELIGIBILITY_POINTS.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3 pb-2.5 border-b border-black/10 last:border-b-0 last:pb-0">
                  <span className="font-google-heading font-bold text-[#3186FF] shrink-0">—</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* What Sets You Apart Box - Flat Blue Block */}
          <div className="bg-[#3186FF] text-[#FFFFFF] rounded-[2px] p-6 md:p-8 border border-[#3186FF]">
            <div className="text-xs font-google-body text-[#FFFFFF]/80 pb-3 mb-4 border-b border-white/20">
              יתרון משמעותי
            </div>
            <h3 className="font-poster text-2xl sm:text-3xl mb-5 text-[#FFFFFF] leading-[0.95]">
              מה שם אתכם צעד אחד קדימה?
            </h3>
            <ul className="font-google-body space-y-3 text-[#FFFFFF] text-[15px] leading-relaxed">
              {WHAT_SETS_YOU_APART.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3 pb-2.5 border-b border-white/15 last:border-b-0 last:pb-0">
                  <span className="font-google-heading font-bold text-[#000000] shrink-0">—</span>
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
