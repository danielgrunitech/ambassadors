import React from 'react';
import { PROGRAM_BENEFITS } from '../data/content';

export const RewardsSection: React.FC = () => {
  const benefitMeta: Record<string, { badgeText: string; categoryCode: string }> = {
    'gemini-advanced': {
      badgeText: 'הטבת הדגל',
      categoryCode: '01 // GEMINI PRO & TRACKS',
    },
    'certification': {
      badgeText: 'מקפצה לקריירה',
      categoryCode: '02 // OFFICIAL TITLE & ALUMNI',
    },
    'weekly-seminars': {
      badgeText: '5 מפגשי הכשרה',
      categoryCode: '03 // 5 MASTERCLASSES',
    },
    'surprises-and-access': {
      badgeText: 'צוותי קמפוס (Pods)',
      categoryCode: '04 // CAMPUS PODS & FIELD',
    }
  };

  return (
    <section id="benefits" className="py-16 md:py-24 px-4 relative z-10 text-right bg-[#FFFFFF] text-[#000000] border-b border-black/15">
      {/* Target anchor for backwards compatibility if linked via #rewards */}
      <div id="rewards" className="absolute -top-20" />

      <div className="max-w-6xl mx-auto relative">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="text-xs font-google-body text-[#64748B] mb-4">
            עמודי התווך של התוכנית • ספרינט סמסטר ב' 2027
          </div>

          <h2 className="font-poster text-5xl sm:text-6xl md:text-7xl text-[#000000] mb-6 tracking-tight leading-[0.9]">
            <span>מה מקבלים שגרירי </span>
            <bdi dir="ltr" className="inline-block">
              <span className="text-[#3186FF]">GOOGLE STUDENT AMBASSADORS</span>
              <span className="text-[#000000]">?</span>
            </bdi>
          </h2>

          <p className="font-google-body text-[#000000] text-base sm:text-lg leading-relaxed max-w-2xl mx-auto font-normal">
            ספרינט ממוקד של 15 שבועות שמכין אתכם בול בזמן למשרות הקיץ: מנוי Gemini Pro, 5 מפגשי מאסטר-קלאס (מסלולי Tech ו-Non-Tech), עבודה בצוותי קמפוס (Pods), טייטל רשמי ל-LinkedIn ותעודת הוקרה מ-Google.
          </p>
        </div>

        {/* 4 Core Benefits Grid - Flat #F0F4FA Blocks with 1px Gray Rules */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PROGRAM_BENEFITS.map((benefit) => {
            const meta = benefitMeta[benefit.id] || benefitMeta['gemini-advanced'];

            return (
              <div
                key={benefit.id}
                className="bg-[#F0F4FA] rounded-[2px] p-8 sm:p-10 border border-black/15 flex flex-col justify-between"
              >
                <div>
                  {/* Small Gray Label & Badge Row */}
                  <div className="flex items-center justify-between gap-4 pb-4 mb-5 border-b border-black/10">
                    <span className="font-google-body text-xs text-[#64748B] tracking-wide uppercase">
                      {meta.categoryCode}
                    </span>
                    <span className="text-xs font-google-heading font-bold px-2.5 py-1 rounded-[2px] bg-[#FFFFFF] border border-black/15 text-[#000000]">
                      {meta.badgeText}
                    </span>
                  </div>

                  {/* Main Title */}
                  <h3 className="font-poster text-3xl sm:text-4xl text-[#000000] mb-4 tracking-tight leading-[0.95]">
                    {benefit.title}
                  </h3>

                  {/* Description */}
                  <p className="font-google-body text-[#000000] text-sm sm:text-base mb-6 leading-relaxed font-normal">
                    {benefit.description}
                  </p>

                  {/* Feature Points List separated by 1px Gray Rules */}
                  <div className="space-y-3 pt-4 border-t border-black/15">
                    {benefit.details.map((point, pIdx) => (
                      <div key={pIdx} className="flex items-start gap-3 pb-2 border-b border-black/5 last:border-b-0 last:pb-0">
                        <span className="font-google-heading font-bold text-[#3186FF] shrink-0">—</span>
                        <span className="font-google-body text-sm sm:text-[15px] text-[#000000] leading-snug">
                          {point}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Banner - Flat Black Block */}
        <div className="mt-10 bg-[#000000] text-[#FFFFFF] rounded-[2px] p-8 sm:p-10 border border-[#000000] flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-right">
            <h4 className="font-poster text-2xl sm:text-3xl text-[#FFFFFF] tracking-tight leading-[0.95]">
              למידה מעשית, נטוורקינג ומנהיגות בקמפוס
            </h4>
            <p className="font-google-body text-sm sm:text-base text-[#F0F4FA] max-w-2xl leading-relaxed font-normal">
              התוכנית מיועדת לסטודנטים שרוצים להשאיר חותם: לרכוש ידע מתקדם ישירות מחוקרי ומהנדסי Google, לבנות כלים עם Gemini API, ולהוביל קהילה טכנולוגית במוסד הלימודים.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <div className="px-4 py-2 rounded-[2px] bg-[#3186FF] text-[#FFFFFF] font-google-heading font-bold text-xs sm:text-sm">
              ללא עלות
            </div>
            <div className="px-4 py-2 rounded-[2px] bg-[#FFFFFF] text-[#000000] font-google-heading font-bold text-xs sm:text-sm">
              הסמכה רשמית
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
