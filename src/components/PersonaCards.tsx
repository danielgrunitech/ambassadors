import React from 'react';

interface PersonaCardsProps {
  onOpenApply: () => void;
}

export const PersonaCards: React.FC<PersonaCardsProps> = ({ onOpenApply }) => {
  return (
    <section id="personas" className="py-16 md:py-24 px-4 relative z-10 bg-[#F0F4FA] text-[#000000] border-b border-black/15">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-[1fr_2.5fr] gap-8 lg:gap-14 items-start relative z-10 text-right">
          {/* Header Column */}
          <div className="relative lg:sticky lg:top-24">
            <h2 className="font-poster text-5xl md:text-6xl mb-5 leading-[0.9] tracking-tight text-[#000000]">
              האם אתם אלו<br />
              <span className="text-[#3186FF]">
                שאנחנו מחפשים?
              </span>
            </h2>
            <p className="font-google-body text-[#000000] text-lg leading-relaxed mb-6">
              בכל קמפוס יש מי שמוביל שינוי. האם זה אתם?
            </p>
            <button
              onClick={onOpenApply}
              className="hidden lg:inline-flex items-center gap-2 text-sm font-google-heading font-bold bg-[#000000] hover:bg-[#3186FF] text-[#FFFFFF] px-5 py-2.5 rounded-[2px] transition-colors cursor-pointer mb-6"
            >
              <span>הגשת מועמדות עכשיו &larr;</span>
            </button>

            {/* Vertical Student Photo under Header - Square Corners */}
            <div className="mt-4 lg:mt-2 rounded-[2px] overflow-hidden border border-black/15 bg-[#FFFFFF]">
              <img
                src="/persona-student.jpg"
                alt="Gemini AI Study Buddy on Campus"
                className="w-full h-auto object-cover"
              />
            </div>
          </div>

          {/* 2x2 Persona Cards Grid - Flat #FFFFFF Blocks with 1px Gray Rules */}
          <div className="grid sm:grid-cols-2 gap-6 relative">
            {/* Card 1: The AI Enthusiast */}
            <div className="bg-[#FFFFFF] p-8 rounded-[2px] border border-black/15">
              <div className="text-xs font-google-body text-[#64748B] pb-3 mb-4 border-b border-black/10">
                חובב/ת ויוצר/ת ה-AI
              </div>
              <h3 className="font-poster text-3xl mb-5 text-[#000000] leading-[0.95]">
                THE AI ENTHUSIAST
              </h3>
              <ul className="font-google-body space-y-3 text-[#000000] text-sm sm:text-base leading-snug">
                <li className="pt-2 border-t border-black/10">
                  מרגישים בנוח לבנות, ליצור ולהשתמש במגוון כלי AI.
                </li>
                <li className="pt-2 border-t border-black/10">
                  סקרנים לחקור כלים, פונקציות ופיתוחים חדשים לפני כולם.
                </li>
                <li className="pt-2 border-t border-black/10">
                  AI לא מפחיד אתכם — הוא מרגש וכלי עוצמתי לעשייה.
                </li>
              </ul>
            </div>

            {/* Card 2: The Creative Thinker */}
            <div className="bg-[#FFFFFF] p-8 rounded-[2px] border border-black/15">
              <div className="text-xs font-google-body text-[#64748B] pb-3 mb-4 border-b border-black/10">
                החושב/ת היצירתי/ת
              </div>
              <h3 className="font-poster text-3xl mb-5 text-[#000000] leading-[0.95]">
                THE CREATIVE THINKER
              </h3>
              <ul className="font-google-body space-y-3 text-[#000000] text-sm sm:text-base leading-snug">
                <li className="pt-2 border-t border-black/10">
                  רואים אפשרויות היכן שאחרים רואים מגבלות.
                </li>
                <li className="pt-2 border-t border-black/10">
                  מעלים רעיונות שאנשים לא ידעו שהם צריכים.
                </li>
                <li className="pt-2 border-t border-black/10">
                  לא עוקבים אחרי טרנדים. מתחילים אותם.
                </li>
              </ul>
            </div>

            {/* Card 3: The Communicator */}
            <div className="bg-[#FFFFFF] p-8 rounded-[2px] border border-black/15">
              <div className="text-xs font-google-body text-[#64748B] pb-3 mb-4 border-b border-black/10">
                יוצר/ת התוכן והמחבר/ת
              </div>
              <h3 className="font-poster text-3xl mb-5 text-[#000000] leading-[0.95]">
                THE COMMUNICATOR
              </h3>
              <ul className="font-google-body space-y-3 text-[#000000] text-sm sm:text-base leading-snug">
                <li className="pt-2 border-t border-black/10">
                  יודעים ליצור תוכן סוחף ברשתות (LinkedIn, Instagram ועוד).
                </li>
                <li className="pt-2 border-t border-black/10">
                  שמחים לחלוק טיפים, תובנות והדרכות — כמעט כמו Influencer בקמפוס.
                </li>
                <li className="pt-2 border-t border-black/10">
                  אוהבים לחבר בין אנשים ולהפוך רעיונות מורכבים לפשוטים ונגישים.
                </li>
              </ul>
            </div>

            {/* Card 4: The Impact Maker */}
            <div className="bg-[#FFFFFF] p-8 rounded-[2px] border border-black/15">
              <div className="text-xs font-google-body text-[#64748B] pb-3 mb-4 border-b border-black/10">
                יוצר/ת האימפקט
              </div>
              <h3 className="font-poster text-3xl mb-5 text-[#000000] leading-[0.95]">
                THE IMPACT MAKER
              </h3>
              <ul className="font-google-body space-y-3 text-[#000000] text-sm sm:text-base leading-snug">
                <li className="pt-2 border-t border-black/10">
                  לא רק משתתפים — יוזמים.
                </li>
                <li className="pt-2 border-t border-black/10">
                  משפרים ומקדמים דברים.
                </li>
                <li className="pt-2 border-t border-black/10">
                  רוצים להשאיר את הקמפוס טוב יותר ממה שמצאתם אותו.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
