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
    <section id="contact" className="py-16 md:py-24 px-4 relative z-10 text-right bg-[#F0F4FA] text-[#000000]">
      <div className="max-w-5xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="text-xs font-google-body text-[#64748B] mb-3">
            צוות התוכנית כאן בשבילכם
          </div>

          <h2 className="font-poster text-5xl md:text-6xl mb-4 text-[#000000] tracking-tight leading-[0.9]">
            יצירת קשר{' '}
            <span className="text-[#3186FF]">
              ושאלות
            </span>
          </h2>
          <p className="font-google-body text-[#000000] text-base sm:text-lg leading-relaxed">
            יש לכם שאלה בנוגע לתהליך המיון, סרטון ההיכרות או תוכנית השגרירים? נשמח לעזור.
          </p>
        </div>

        {/* 3 Contact Cards Grid - Flat #FFFFFF Blocks with Small Gray Labels */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1: Direct Email */}
          <div className="bg-[#FFFFFF] rounded-[2px] p-6 sm:p-7 border border-black/15 flex flex-col justify-between">
            <div>
              <div className="text-xs font-google-body text-[#64748B] pb-3 mb-4 border-b border-black/10">
                01 // דואר אלקטרוני
              </div>
              <h3 className="font-poster text-2xl text-[#000000] mb-3 leading-[0.95]">
                פניות בדוא"ל
              </h3>
              <p className="font-google-body text-[#000000] text-xs sm:text-sm leading-relaxed mb-6">
                לכל שאלה טכנית, בירור לגבי המועמדות או תיאום מיוחד מול צוות התוכנית.
              </p>
            </div>

            <div className="pt-4 border-t border-black/10">
              <a
                href="mailto:Google.ambassadors@grunitech.com"
                className="w-full py-2.5 px-3 rounded-[2px] bg-[#3186FF] hover:bg-[#000000] text-[#FFFFFF] text-xs font-google-heading font-semibold transition-colors inline-flex items-center justify-center gap-2 break-all"
              >
                <bdi dir="ltr">Google.ambassadors@grunitech.com</bdi>
              </a>
            </div>
          </div>

          {/* Card 2: FAQ Anchor */}
          <div className="bg-[#FFFFFF] rounded-[2px] p-6 sm:p-7 border border-black/15 flex flex-col justify-between">
            <div>
              <div className="text-xs font-google-body text-[#64748B] pb-3 mb-4 border-b border-black/10">
                02 // שאלות ותשובות
              </div>
              <h3 className="font-poster text-2xl text-[#000000] mb-3 leading-[0.95]">
                שאלות ותשובות נפוצות
              </h3>
              <p className="font-google-body text-[#000000] text-xs sm:text-sm leading-relaxed mb-6">
                ריכזנו תשובות מפורטות על שעות ההתחייבות בסמסטר ב', תנאי הסף, מנוי Gemini Pro והעבודה בצוותי קמפוס (Pods).
              </p>
            </div>

            <div className="pt-4 border-t border-black/10">
              <button
                type="button"
                onClick={handleFaqScroll}
                className="w-full py-2.5 px-4 rounded-[2px] bg-[#000000] hover:bg-[#3186FF] text-[#FFFFFF] text-xs font-google-heading font-bold transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>לצפייה בכל השאלות הנפוצות</span>
                <ArrowLeft className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Card 3: Accessibility Support */}
          <div className="bg-[#FFFFFF] rounded-[2px] p-6 sm:p-7 border border-black/15 flex flex-col justify-between">
            <div>
              <div className="text-xs font-google-body text-[#64748B] pb-3 mb-4 border-b border-black/10">
                03 // נגישות
              </div>
              <h3 className="font-poster text-2xl text-[#000000] mb-3 leading-[0.95]">
                התאמות ונגישות
              </h3>
              <p className="font-google-body text-[#000000] text-xs sm:text-sm leading-relaxed mb-6">
                אנו מחויבים להנגשה מלאה. מועמדים הזקוקים לחלופה נגישה או התאמות מוזמנים לפנות אלינו.
              </p>
            </div>

            <div className="pt-4 border-t border-black/10">
              <button
                type="button"
                onClick={onOpenAccessibility}
                className="w-full py-2.5 px-4 rounded-[2px] bg-[#000000] hover:bg-[#3186FF] text-[#FFFFFF] text-xs font-google-heading font-bold transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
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
