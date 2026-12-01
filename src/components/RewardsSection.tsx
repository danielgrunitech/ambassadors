import React from 'react';
import { Check, ArrowLeft } from 'lucide-react';
import { PROGRAM_BENEFITS } from '../data/content';

export const RewardsSection: React.FC = () => {
  const benefitConfig: Record<
    string,
    {
      badgeText: string;
      categoryCode: string;
      isFeatured?: boolean;
    }
  > = {
    'gemini-advanced': {
      badgeText: 'הטבת הדגל',
      categoryCode: '01 // GEMINI PRO & TRACKS',
      isFeatured: true
    },
    'certification': {
      badgeText: 'מקפצה לקריירה',
      categoryCode: '02 // OFFICIAL TITLE & ALUMNI'
    },
    'weekly-seminars': {
      badgeText: '5 מפגשי הכשרה',
      categoryCode: '03 // 5 MASTERCLASSES'
    },
    'surprises-and-access': {
      badgeText: 'צוותי קמפוס (Pods)',
      categoryCode: '04 // CAMPUS PODS & FIELD'
    }
  };

  return (
    <section id="benefits" className="bg-[#F0F4FA] py-20 md:py-28 px-4 relative z-10 text-right">
      {/* Target anchor for backwards compatibility if linked via #rewards */}
      <div id="rewards" className="absolute -top-20" />

      <div className="max-w-6xl mx-auto relative">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="font-google-heading text-xs font-medium uppercase tracking-widest text-[#64748B] mb-4">
            עמודי התווך של התוכנית // ספרינט סמסטר ב&apos; 2027
          </div>

          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl text-[#000000] mb-5 leading-[1.05]">
            <span>מה מקבלים שגרירי </span>
            <bdi dir="ltr" className="inline-block whitespace-nowrap">
              <span className="text-[#000000]">Google </span>
              <span className="text-[#3186FF]">Student Ambassadors</span>
              <span className="text-[#000000]">?</span>
            </bdi>
          </h2>

          <p className="font-google-body text-[#475569] text-base sm:text-lg leading-relaxed max-w-2xl mx-auto font-normal">
            ספרינט ממוקד של 15 שבועות שמכין אתכם בול בזמן למשרות הקיץ: מנוי Gemini Pro, 5 מפגשי מאסטר-קלאס (מסלולי Tech ו-Non-Tech), עבודה בצוותי קמפוס (Pods), טייטל רשמי ל-LinkedIn ותעודת הוקרה מ-Google.
          </p>
        </div>

        {/* 4 Core Benefits Grid — Crisp Pure White Editorial Cards on Gemini White */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {PROGRAM_BENEFITS.map((benefit) => {
            const config = benefitConfig[benefit.id] || benefitConfig['gemini-advanced'];

            return (
              <div
                key={benefit.id}
                className="bg-[#FFFFFF] rounded-3xl p-8 sm:p-10 border border-[#DCE4F0] flex flex-col justify-between"
              >
                <div>
                  {/* Card Top Meta Row */}
                  <div className="flex items-center justify-between gap-4 mb-5">
                    <span className="font-google-heading font-medium text-xs tracking-wider uppercase text-[#64748B]">
                      {config.categoryCode}
                    </span>

                    <span
                      className={`inline-flex items-center px-3.5 py-1 rounded-full text-xs font-google-heading font-semibold ${
                        config.isFeatured
                          ? 'bg-[#3186FF] text-[#FFFFFF]'
                          : 'bg-[#F0F4FA] text-[#000000]'
                      }`}
                    >
                      {config.badgeText}
                    </span>
                  </div>

                  {/* Card Title — Normal-Width Google Sans */}
                  <h3 className="font-google-heading font-semibold text-2xl sm:text-[26px] text-[#000000] mb-3 tracking-tight leading-snug">
                    {benefit.title}
                  </h3>

                  {/* Description — Google Sans Regular */}
                  <p className="font-google-body text-[#475569] text-sm sm:text-base mb-6 leading-relaxed font-normal">
                    {benefit.description}
                  </p>

                  {/* Feature Points List separated by 1px hairline rule */}
                  <div className="space-y-3.5 pt-5 border-t border-[#E2E8F0] mb-6">
                    {benefit.details.map((point, pIdx) => (
                      <div key={pIdx} className="flex items-start gap-3">
                        <Check className="w-4 h-4 text-[#3186FF] shrink-0 mt-1" strokeWidth={2.5} />
                        <span className="font-google-body text-sm sm:text-[15px] text-[#1E293B] leading-snug">
                          {point}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Optional Action / Link */}
                {benefit.link && (
                  <div className="pt-4 border-t border-[#E2E8F0]">
                    <a
                      href={benefit.link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#000000] hover:bg-[#3186FF] text-xs sm:text-sm font-google-heading font-semibold text-[#FFFFFF] transition-colors cursor-pointer"
                    >
                      <span>{benefit.link.text}</span>
                      <ArrowLeft className="w-4 h-4" />
                    </a>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Bottom Banner — Pure Black Editorial Ribbon */}
        <div className="mt-10 bg-[#000000] rounded-3xl p-8 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-right">
            <div className="font-google-heading text-xs font-medium uppercase tracking-widest text-[#94A3B8]">
              PROGRAM SUMMARY
            </div>
            <h4 className="font-google-heading font-semibold text-xl sm:text-2xl text-[#FFFFFF] tracking-tight">
              למידה מעשית, נטוורקינג ומנהיגות בקמפוס
            </h4>
            <p className="font-google-body text-sm sm:text-base text-[#CBD5E1] max-w-2xl leading-relaxed font-normal">
              התוכנית מיועדת לסטודנטים שרוצים להשאיר חותם: לרכוש ידע מתקדם ישירות מחוקרי ומהנדסי Google, לבנות כלים עם Gemini API, ולהוביל קהילה טכנולוגית במוסד הלימודים.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <div className="px-4 py-2 rounded-full bg-[#3186FF] text-[#FFFFFF] font-google-heading font-semibold text-xs sm:text-sm">
              ללא עלות
            </div>
            <div className="px-4 py-2 rounded-full bg-[#FFFFFF] text-[#000000] font-google-heading font-semibold text-xs sm:text-sm">
              הסמכה רשמית
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
