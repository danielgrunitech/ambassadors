import React from 'react';
import { GeminiSparkleMark } from './GeminiLogo';

export const MissionBanner: React.FC = () => {
  const images = [
    { src: '/carousel-3.jpg', alt: 'Gemini for University Life', position: 'object-center' },
    { src: '/carousel-4.jpg', alt: 'Ambassador Influencer Workshop', position: 'object-center' }
  ];

  return (
    <section id="about" className="bg-[#3186FF] py-16 md:py-24 px-4 relative z-10 overflow-hidden">
      {/* Official White 4-Point Gemini Sparkle in Corner of Blue Section (Pages 2, 7, 9, 22, 56) */}
      <div className="max-w-6xl mx-auto relative">
        <div className="flex items-center justify-between mb-8">
          <span className="font-google-heading text-xs font-medium uppercase tracking-widest text-[#FFFFFF]/80">
            01 // על התוכנית
          </span>
          <GeminiSparkleMark size={26} fill="#FFFFFF" />
        </div>

        <div className="max-w-5xl mx-auto text-center relative">
          {/* Heading */}
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl mb-6 text-[#FFFFFF] leading-[1.05]">
            מבט אל תוכנית{' '}
            <bdi dir="ltr" className="inline-block">
              Google Student Ambassadors
            </bdi>
          </h2>

          {/* Text */}
          <p className="font-google-body text-[#FFFFFF]/95 max-w-3xl mx-auto mb-5 text-base sm:text-lg leading-relaxed">
            Google Student Ambassadors היא תוכנית הכשרה והובלה קהילתית רשמית של Google בישראל, המיועדת לסטודנטים וסטודנטיות לתואר ראשון (משנה ב' ומעלה) המבקשים להוביל חדשנות דיגיטלית בקמפוס שלהם. התוכנית מחברת בין עולמות הבינה המלאכותית לבין יצירת תוכן, סטוריטלינג והובלת קהילה – בספרינט ממוקד של 15 שבועות רצופים לאורך סמסטר ב' של שנת הלימודים תשפ"ז (ממרץ עד סוף יוני 2027, לפני תקופת המבחנים).
          </p>

          <div className="inline-flex items-center px-5 py-2 rounded-full bg-[#000000] text-[#FFFFFF] font-google-heading font-semibold text-xs sm:text-sm mb-12">
            מספר המקומות בתוכנית מוגבל
          </div>

          {/* Image Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {images.map((img, idx) => (
              <div key={idx} className="aspect-[4/3] rounded-3xl overflow-hidden border border-white/25 bg-[#000000]">
                <img
                  src={img.src}
                  alt={img.alt}
                  className={`w-full h-full object-cover ${img.position}`}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
