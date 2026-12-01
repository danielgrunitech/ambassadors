import React from 'react';
import { ArrowLeft } from 'lucide-react';

interface ContactSectionProps {
  onOpenAccessibility: () => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  onOpenAccessibility
}) => {
  const handleFaqScroll = () => {
    const faqElement = document.querySelector('#faq');
    if (faqElement) {
      faqElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="contact" className="bg-[#FFFFFF] py-20 md:py-28 px-4 relative z-10 text-right">
      <div className="max-w-5xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="font-google-heading text-xs font-medium uppercase tracking-widest text-[#64748B] mb-3">
            צוות התוכנית כאן בשבילכם
          </div>

          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl mb-4 text-[#000000] leading-[1.02]">
            יצירת קשר{' '}
            <span className="text-[#3186FF]">ושאלות</span>
          </h2>
          <p className="font-google-body text-[#475569] text-base sm:text-lg leading-relaxed">
            יש לכם שאלה בנוגע לתהליך המיון, סרטון ההיכרות או תוכנית השגרירים? נשמח לעזור.
          </p>
        </div>

        {/* 3 Contact Cards Grid — Gemini White Editorial Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1: Direct Email */}
          <div className="bg-[#F0F4FA] rounded-3xl p-7 sm:p-8 border border-[#DCE4F0] flex flex-col justify-between">
            <div>
              <div className="font-google-heading text-xs font-medium uppercase tracking-widest text-[#64748B] mb-3">
                01 // EMAIL
              </div>
              <h3 className="font-google-heading font-semibold text-xl text-[#000000] pb-4 mb-4 border-b border-[#DCE4F0]">
                פניות בדוא&quot;ל
              </h3>
              <p className="font-google-body text-[#475569] text-sm leading-relaxed mb-6">
                לכל שאלה טכנית, בירור לגבי המועמדות או תיאום מיוחד מול צוות התוכנית.
              </p>
            </div>

            <div className="pt-4 border-t border-[#DCE4F0]">
              <a
                href="mailto:Google.ambassadors@grunitech.com"
                className="w-full py-2.5 px-4 rounded-full bg-[#3186FF] hover:bg-[#000000] text-[#FFFFFF] text-xs font-google-heading font-semibold transition-colors inline-flex items-center justify-center gap-2 break-all"
              >
                <bdi dir="ltr">Google.ambassadors@grunitech.com</bdi>
              </a>
            </div>
          </div>

          {/* Card 2: FAQ Anchor */}
          <div className="bg-[#F0F4FA] rounded-3xl p-7 sm:p-8 border border-[#DCE4F0] flex flex-col justify-between">
            <div>
              <div className="font-google-heading text-xs font-medium uppercase tracking-widest text-[#64748B] mb-3">
                02 // FAQ
              </div>
              <h3 className="font-google-heading font-semibold text-xl text-[#000000] pb-4 mb-4 border-b border-[#DCE4F0]">
                שאלות ותשובות נפוצות
              </h3>
              <p className="font-google-body text-[#475569] text-sm leading-relaxed mb-6">
                ריכזנו תשובות מפורטות על שעות ההתחייבות בסמסטר ב&apos;, תנאי הסף, מנוי Gemini Pro והעבודה בצוותי קמפוס (Pods).
              </p>
            </div>

            <div className="pt-4 border-t border-[#DCE4F0]">
              <button
                type="button"
                onClick={handleFaqScroll}
                className="w-full py-2.5 px-4 rounded-full bg-[#000000] hover:bg-[#3186FF] text-[#FFFFFF] text-xs font-google-heading font-semibold transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>לצפייה בכל השאלות הנפוצות</span>
                <ArrowLeft className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Card 3: Accessibility Support */}
          <div className="bg-[#F0F4FA] rounded-3xl p-7 sm:p-8 border border-[#DCE4F0] flex flex-col justify-between">
            <div>
              <div className="font-google-heading text-xs font-medium uppercase tracking-widest text-[#64748B] mb-3">
                03 // ACCESSIBILITY
              </div>
              <h3 className="font-google-heading font-semibold text-xl text-[#000000] pb-4 mb-4 border-b border-[#DCE4F0]">
                התאמות ונגישות
              </h3>
              <p className="font-google-body text-[#475569] text-sm leading-relaxed mb-6">
                אנו מחויבים להנגשה מלאה. מועמדים הזקוקים לחלופה נגישה או התאמות מוזמנים לפנות אלינו.
              </p>
            </div>

            <div className="pt-4 border-t border-[#DCE4F0]">
              <button
                type="button"
                onClick={onOpenAccessibility}
                className="w-full py-2.5 px-4 rounded-full bg-[#000000] hover:bg-[#3186FF] text-[#FFFFFF] text-xs font-google-heading font-semibold transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>לצפייה בהצהרת הנגישות המלאה</span>
                <ArrowLeft className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
