import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { PROGRAM_STEPS } from '../data/content';

export const ProgramTimeline: React.FC = () => {
  const stepBadges = [
    'סרטון קצר (עד 2 דק\')',
    'שאלון קצר (ללא ראיונות)',
    'אירוע פתיחה במרץ',
    'ספרינט 15 שבועות (מרץ–יוני)',
    'סיום ביוני ותעודה'
  ];

  return (
    <section id="timeline" className="bg-[#000000] py-20 md:py-28 px-4 relative z-10">
      <div className="max-w-6xl mx-auto text-right">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="font-google-heading text-xs font-medium uppercase tracking-widest text-[#94A3B8] mb-4">
            מסלול המועמדות וההכשרה // 2026
          </div>

          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl mb-5 text-[#FFFFFF] leading-[1.02]">
            שלבי התוכנית{' '}
            <span className="text-[#3186FF]">בישראל</span>
          </h2>
          <p className="font-google-body text-[#CBD5E1] text-base sm:text-lg leading-relaxed max-w-2xl mx-auto font-normal">
            תהליך מיון קצר, מהיר וללא ראיונות או מרכזי הערכה מתישים — מוביל ישירות לספרינט סמסטר ב&apos; (מרץ–יוני 2027) שמסתיים לפני תקופת המבחנים.
          </p>
        </div>

        {/* Video Requirement Callout Banner — High-Contrast Gemini White Card */}
        <div className="max-w-3xl mx-auto mb-12 bg-[#F0F4FA] rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 text-right">
          <div className="flex-1">
            <div className="font-google-heading text-xs font-semibold uppercase tracking-widest text-[#3186FF] mb-2">
              דרישת חובה מקדימה
            </div>
            <h4 className="font-google-heading font-semibold text-lg sm:text-xl text-[#000000] mb-1.5 tracking-tight">
              הקלטת סרטון וידאו קצר (עד 2 דקות)
            </h4>
            <p className="font-google-body text-xs sm:text-sm text-[#334155] leading-relaxed font-normal">
              הצגה עצמית קצרה והדגמה פרקטית של טיפ או שימוש בכל כלי AI של Google לסטודנטים. את הקישור לסרטון תצרפו בשאלון הקצר (לוקח 3 דקות).
            </p>
          </div>
          <img
            src="/speaker-emoticon.png"
            alt="Nano Banana Megaphone Illustration"
            className="hidden sm:block w-20 h-20 object-contain shrink-0 pointer-events-none select-none"
          />
        </div>

        {/* 5 Steps Grid — Clean Editorial Dark Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {PROGRAM_STEPS.map((step, idx) => (
            <div
              key={idx}
              className="bg-[#111318] rounded-3xl p-6 sm:p-7 border border-white/15 flex flex-col justify-between"
            >
              <div>
                {/* Step Number & Meta */}
                <div className="flex items-baseline justify-between mb-4 pb-4 border-b border-white/10">
                  <span className="font-display text-4xl text-[#3186FF]">
                    {step.step}
                  </span>
                  <span className="text-[11px] font-google-heading font-medium text-[#94A3B8]">
                    שלב {idx + 1} מתוך 5
                  </span>
                </div>

                {/* Badge Tag */}
                <div className="mb-3">
                  <span className="inline-block text-[11px] font-google-heading font-medium px-3 py-1 rounded-full bg-white/10 text-[#F0F4FA]">
                    {stepBadges[idx]}
                  </span>
                </div>

                {/* Step Title — Normal-Width Google Sans */}
                <h4 className="font-google-heading font-semibold text-[#FFFFFF] text-base sm:text-[17px] mb-2 leading-snug tracking-tight">
                  {step.title}
                </h4>

                {/* Step Description */}
                <p className="font-google-body text-xs sm:text-[13px] text-[#CBD5E1] leading-relaxed font-normal">
                  {step.description}
                </p>
              </div>

              {/* Step Footer */}
              <div className="pt-4 mt-6 border-t border-white/10 flex items-center justify-between text-[11px] font-google-heading font-medium text-[#94A3B8]">
                <span>0{idx + 1} / 05</span>
                {idx < 4 && (
                  <ArrowLeft className="w-3.5 h-3.5 text-[#3186FF] hidden lg:block" />
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
