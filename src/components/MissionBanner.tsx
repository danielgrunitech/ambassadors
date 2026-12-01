import React from 'react';

export const MissionBanner: React.FC = () => {
  const images = [
    { src: '/carousel-3.jpg', alt: 'Gemini for University Life', position: 'object-center' },
    { src: '/carousel-4.jpg', alt: 'Ambassador Influencer Workshop', position: 'object-center' }
  ];

  return (
    <section id="about" className="py-16 md:py-24 px-4 relative z-10 bg-[#3186FF] text-[#FFFFFF] border-b border-black/15">
      <div className="max-w-5xl mx-auto text-center">
        {/* Heading */}
        <h2 className="font-poster text-4xl sm:text-6xl md:text-7xl mb-6 text-[#FFFFFF] leading-[0.9] tracking-tight">
          מבט אל תוכנית Google Student Ambassadors
        </h2>

        {/* Text */}
        <p className="font-google-body text-[#FFFFFF] max-w-3xl mx-auto mb-5 text-base sm:text-lg leading-relaxed">
          Google Student Ambassadors היא תוכנית הכשרה והובלה קהילתית רשמית של Google בישראל, המיועדת לסטודנטים וסטודנטיות לתואר ראשון (משנה ב' ומעלה) המבקשים להוביל חדשנות דיגיטלית בקמפוס שלהם. התוכנית מחברת בין עולמות הבינה המלאכותית לבין יצירת תוכן, סטוריטלינג והובלת קהילה – בספרינט ממוקד של 15 שבועות רצופים לאורך סמסטר ב' של שנת הלימודים תשפ"ז (ממרץ עד סוף יוני 2027, לפני תקופת המבחנים).
        </p>

        <p className="font-google-heading font-bold text-sm sm:text-base text-[#FFFFFF] bg-[#000000] inline-block px-4 py-1.5 rounded-[2px] mb-12">
          מספר המקומות בתוכנית מוגבל
        </p>

        {/* Image Grid - Square Corners, Flat Rules */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {images.map((img, idx) => (
            <div key={idx} className="aspect-[4/3] rounded-[2px] overflow-hidden border border-[#000000]/20 bg-[#000000]">
              <img
                src={img.src}
                alt={img.alt}
                className={`w-full h-full object-cover ${img.position}`}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
