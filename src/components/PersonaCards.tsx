import React from 'react';

export const PersonaCards: React.FC = () => {
  return (
    <section id="personas" className="py-10 md:py-12 px-4 relative z-10">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-[1fr_2.5fr] gap-8 lg:gap-14 items-center relative z-10 text-right">
          {/* Header Column */}
          <div className="relative">
            <h2 className="font-google-heading font-black text-4xl md:text-5xl leading-[1.15] tracking-tight text-white">
              בכל קמפוס יש מי שמוביל שינוי.{' '}
              <span style={{ backgroundImage: "linear-gradient(to right, #4285F4, #EA4335, #FBBC04, #34A853)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                האם זה אתם?
              </span>
            </h2>
          </div>

          {/* 2x2 Persona Cards Grid */}
          <div className="grid sm:grid-cols-2 gap-6 relative">
            {/* Card 1 */}
            <div className="bg-[#131722] p-8 rounded-3xl shadow-xl border border-[#3186FF]/30 relative z-10 transition-transform duration-200 hover:-translate-y-1">
              <img
                src="/smile-dark-emoticon.png"
                alt="Smile"
                className="absolute -top-16 left-4 md:-top-20 md:left-8 w-20 h-20 md:w-28 md:h-28 z-20 drop-shadow-2xl transform -rotate-12 hidden md:block object-contain pointer-events-none"
              />
              <h3 className="font-google-heading font-bold text-2xl mb-4 text-white leading-tight">
                חובבי ויוצרי ה-AI
              </h3>
              <p className="font-google-body text-gray-300 text-sm sm:text-base leading-relaxed">
                סקרנים ויוזמים שאוהבים לבנות, לחקור ולשלב כלי AI מתקדמים ככלי עוצמתי לעשייה עוד לפני כולם.
              </p>
            </div>

            {/* Card 2 */}
            <div className="bg-[#181512] p-8 rounded-3xl shadow-xl border border-amber-500/30 relative z-10 transition-transform duration-200 hover:-translate-y-1">
              <img
                src="/nb-lightbulb.png"
                alt="Creative Lightbulb"
                className="absolute -top-10 left-4 md:-top-12 md:left-6 w-16 h-16 md:w-20 md:h-20 z-20 drop-shadow-2xl transform rotate-6 hidden md:block object-contain pointer-events-none"
              />
              <h3 className="font-google-heading font-bold text-2xl mb-4 text-white leading-tight">
                החושבים היצירתיים
              </h3>
              <p className="font-google-body text-gray-300 text-sm sm:text-base leading-relaxed">
                רואים הזדמנויות במקום שאחרים רואים מגבלות, מעלים רעיונות שאנשים לא ידעו שהם צריכים, ולא עוקבים אחרי טרנדים אלא מתחילים אותם.
              </p>
            </div>

            {/* Card 3 */}
            <div className="bg-[#111A14] p-8 rounded-3xl shadow-xl border border-emerald-500/30 relative z-10 transition-transform duration-200 hover:-translate-y-1">
              <img
                src="/speaker-emoticon.png"
                alt="Speaker"
                className="absolute -bottom-16 -right-12 md:-right-16 w-32 h-32 md:w-36 md:h-36 z-20 drop-shadow-2xl transform rotate-12 hidden md:block object-contain pointer-events-none"
              />
              <h3 className="font-google-heading font-bold text-2xl mb-4 text-white leading-tight">
                יוצרי התוכן והמחברים
              </h3>
              <p className="font-google-body text-gray-300 text-sm sm:text-base leading-relaxed">
                יוצרים תוכן סוחף ברשתות, חולקים טיפים והדרכות כמעט כמו Influencer בקמפוס, והופכים רעיונות מורכבים לפשוטים ונגישים שמחברים בין אנשים.
              </p>
            </div>

            {/* Card 4 */}
            <div className="bg-[#181320] p-8 rounded-3xl shadow-xl border border-purple-500/30 relative z-10 transition-transform duration-200 hover:-translate-y-1">
              <img
                src="/nb-trophy.png"
                alt="Trophy"
                className="absolute -bottom-8 left-4 md:-bottom-10 md:left-6 w-16 h-16 md:w-20 md:h-20 z-20 drop-shadow-2xl transform -rotate-6 hidden md:block object-contain pointer-events-none"
              />
              <h3 className="font-google-heading font-bold text-2xl mb-4 text-white leading-tight">
                יוצרי האימפקט
              </h3>
              <p className="font-google-body text-gray-300 text-sm sm:text-base leading-relaxed">
                יוזמים ולא רק משתתפים, משפרים ומקדמים דברים, ורוצים להשאיר את הקמפוס טוב יותר ממה שמצאו אותו.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
