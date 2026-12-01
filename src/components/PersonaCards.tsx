import React from 'react';

interface PersonaCardsProps {
  onOpenApply: () => void;
}

export const PersonaCards: React.FC<PersonaCardsProps> = ({ onOpenApply }) => {
  return (
    <section id="personas" className="bg-[#FFFFFF] py-20 md:py-28 px-4 relative z-10">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-[1fr_2.2fr] gap-10 lg:gap-14 items-start relative z-10 text-right">
          {/* Header Column */}
          <div className="relative lg:sticky lg:top-24">
            <div className="font-google-heading text-xs font-medium uppercase tracking-widest text-[#64748B] mb-3">
              WHO WE&apos;RE LOOKING FOR
            </div>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl mb-5 leading-[1.02] text-[#000000]">
              האם אתם אלו<br />
              <span className="text-[#3186FF]">שאנחנו מחפשים?</span>
            </h2>
            <p className="font-google-body text-[#475569] text-lg leading-relaxed mb-7">
              בכל קמפוס יש מי שמוביל שינוי. האם זה אתם?
            </p>
            <button
              onClick={onOpenApply}
              className="hidden lg:inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#000000] hover:bg-[#3186FF] text-[#FFFFFF] text-sm font-google-heading font-semibold transition-colors cursor-pointer mb-8"
            >
              <span>הגשת מועמדות עכשיו &larr;</span>
            </button>

            {/* Vertical Student Photo under Header */}
            <div className="mt-4 lg:mt-2 rounded-3xl overflow-hidden border border-[#E2E8F0] bg-[#F0F4FA]">
              <img
                src="/persona-student.jpg"
                alt="Gemini AI Study Buddy on Campus"
                className="w-full h-auto object-cover"
              />
            </div>
          </div>

          {/* 2x2 Persona Cards Grid — Gemini White Editorial Cards (Pages 35–41) */}
          <div className="grid sm:grid-cols-2 gap-6 relative">
            {/* Card 1: The AI Enthusiast */}
            <div className="bg-[#F0F4FA] p-8 rounded-3xl flex flex-col justify-between">
              <div>
                <div className="font-google-heading text-xs font-medium text-[#64748B] mb-2">
                  01 // Persona
                </div>
                <h3 className="font-google-heading font-semibold text-2xl mb-1 text-[#000000] leading-tight">
                  The AI Enthusiast
                </h3>
                <div className="font-google-heading text-xs font-semibold text-[#3186FF] pb-5 mb-5 border-b border-[#DCE4F0]">
                  חובב/ת ויוצר/ת ה-AI
                </div>
                <ul className="font-google-body space-y-3.5 text-[#1E293B] text-sm sm:text-[15px] leading-relaxed">
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#3186FF] mt-2 shrink-0" />
                    <span>מרגישים בנוח לבנות, ליצור ולהשתמש במגוון כלי AI.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#3186FF] mt-2 shrink-0" />
                    <span>סקרנים לחקור כלים, פונקציות ופיתוחים חדשים לפני כולם.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#3186FF] mt-2 shrink-0" />
                    <span>AI לא מפחיד אתכם — הוא מרגש וכלי עוצמתי לעשייה.</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Card 2: The Creative Thinker */}
            <div className="bg-[#F0F4FA] p-8 rounded-3xl flex flex-col justify-between">
              <div>
                <div className="font-google-heading text-xs font-medium text-[#64748B] mb-2">
                  02 // Persona
                </div>
                <h3 className="font-google-heading font-semibold text-2xl mb-1 text-[#000000] leading-tight">
                  The Creative Thinker
                </h3>
                <div className="font-google-heading text-xs font-semibold text-[#3186FF] pb-5 mb-5 border-b border-[#DCE4F0]">
                  החושב/ת היצירתי/ת
                </div>
                <ul className="font-google-body space-y-3.5 text-[#1E293B] text-sm sm:text-[15px] leading-relaxed">
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#000000] mt-2 shrink-0" />
                    <span>רואים אפשרויות היכן שאחרים רואים מגבלות.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#000000] mt-2 shrink-0" />
                    <span>מעלים רעיונות שאנשים לא ידעו שהם צריכים.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#000000] mt-2 shrink-0" />
                    <span>לא עוקבים אחרי טרנדים. מתחילים אותם.</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Card 3: The Communicator */}
            <div className="bg-[#F0F4FA] p-8 rounded-3xl flex flex-col justify-between">
              <div>
                <div className="font-google-heading text-xs font-medium text-[#64748B] mb-2">
                  03 // Persona
                </div>
                <h3 className="font-google-heading font-semibold text-2xl mb-1 text-[#000000] leading-tight">
                  The Communicator
                </h3>
                <div className="font-google-heading text-xs font-semibold text-[#3186FF] pb-5 mb-5 border-b border-[#DCE4F0]">
                  יוצר/ת התוכן והמחבר/ת
                </div>
                <ul className="font-google-body space-y-3.5 text-[#1E293B] text-sm sm:text-[15px] leading-relaxed">
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#3186FF] mt-2 shrink-0" />
                    <span>יודעים ליצור תוכן סוחף ברשתות (LinkedIn, Instagram ועוד).</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#3186FF] mt-2 shrink-0" />
                    <span>שמחים לחלוק טיפים, תובנות והדרכות — כמעט כמו Influencer בקמפוס.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#3186FF] mt-2 shrink-0" />
                    <span>אוהבים לחבר בין אנשים ולהפוך רעיונות מורכבים לפשוטים ונגישים.</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Card 4: The Impact Maker */}
            <div className="bg-[#F0F4FA] p-8 rounded-3xl flex flex-col justify-between">
              <div>
                <div className="font-google-heading text-xs font-medium text-[#64748B] mb-2">
                  04 // Persona
                </div>
                <h3 className="font-google-heading font-semibold text-2xl mb-1 text-[#000000] leading-tight">
                  The Impact Maker
                </h3>
                <div className="font-google-heading text-xs font-semibold text-[#3186FF] pb-5 mb-5 border-b border-[#DCE4F0]">
                  יוצר/ת האימפקט
                </div>
                <ul className="font-google-body space-y-3.5 text-[#1E293B] text-sm sm:text-[15px] leading-relaxed">
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#000000] mt-2 shrink-0" />
                    <span>לא רק משתתפים — יוזמים.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#000000] mt-2 shrink-0" />
                    <span>משפרים ומקדמים דברים.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#000000] mt-2 shrink-0" />
                    <span>רוצים להשאיר את הקמפוס טוב יותר ממה שמצאתם אותו.</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
