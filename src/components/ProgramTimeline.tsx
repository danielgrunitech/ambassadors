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
    <section id="timeline" className="py-16 md:py-24 px-4 relative z-10 bg-[#000000] text-[#FFFFFF] border-b border-black/15">
      <div className="max-w-6xl mx-auto text-right">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="text-xs font-google-body text-[#F0F4FA]/70 mb-4">
            מסלול המועמדות וההכשרה • 2026
          </div>

          <h2 className="font-poster text-5xl sm:text-6xl md:text-7xl mb-5 text-[#FFFFFF] tracking-tight leading-[0.9]">
            שלבי התוכנית{' '}
            <span className="text-[#3186FF]">
              בישראל
            </span>
          </h2>
          <p className="font-google-body text-[#F0F4FA] text-base sm:text-lg leading-relaxed max-w-2xl mx-auto font-normal">
            תהליך מיון קצר, מהיר וללא ראיונות או מרכזי הערכה מתישים — מוביל ישירות לספרינט סמסטר ב' (מרץ–יוני 2027) שמסתיים לפני תקופת המבחנים.
          </p>
        </div>

        {/* Video Requirement Callout Banner - Flat White Block */}
        <div className="max-w-3xl mx-auto mb-12 bg-[#FFFFFF] text-[#000000] border border-white/20 rounded-[2px] p-6 sm:p-8 text-right">
          <div className="text-xs font-google-body text-[#64748B] pb-2 mb-3 border-b border-black/15">
            דרישת חובה מקדימה
          </div>
          <h4 className="font-poster text-2xl sm:text-3xl text-[#000000] mb-2 tracking-tight leading-[0.95]">
            הקלטת סרטון וידאו קצר (עד 2 דקות)
          </h4>
          <p className="font-google-body text-sm text-[#000000] leading-relaxed font-normal">
            הצגה עצמית קצרה והדגמה פרקטית של טיפ או שימוש בכל כלי AI של Google לסטודנטים. את הקישור לסרטון תצרפו בשאלון הקצר (לוקח 3 דקות).
          </p>
        </div>

        {/* 5 Steps Grid - Flat Black Blocks with 1px Rules */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {PROGRAM_STEPS.map((step, idx) => (
            <div
              key={idx}
              className="bg-[#000000] rounded-[2px] p-6 border border-white/25 flex flex-col justify-between"
            >
              <div>
                {/* Small Gray Label & Step Number */}
                <div className="flex items-center justify-between pb-3 mb-4 border-b border-white/15">
                  <span className="font-poster text-2xl text-[#3186FF]">
                    {step.step}
                  </span>
                  <span className="text-[11px] font-google-body text-[#F0F4FA]/70">
                    {stepBadges[idx]}
                  </span>
                </div>

                {/* Step Title in White */}
                <h4 className="font-google-heading font-bold text-white text-base sm:text-lg mb-2.5 leading-snug tracking-tight">
                  {step.title}
                </h4>

                {/* Step Description */}
                <p className="font-google-body text-xs sm:text-[13px] text-[#F0F4FA]/85 leading-relaxed font-normal">
                  {step.description}
                </p>
              </div>

              {/* Step Footer */}
              <div className="pt-4 mt-6 border-t border-white/15 flex items-center justify-between text-[11px] font-google-body text-[#F0F4FA]/60">
                <span>שלב {idx + 1} מתוך 5</span>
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
