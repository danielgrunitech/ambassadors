import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { GoogleGIcon } from './GeminiLogo';

interface HeroProps {
  onOpenApply: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenApply }) => {
  return (
    <section className="hero-gemini-surface pt-36 pb-20 md:pt-48 md:pb-28 px-4 relative z-10 text-center overflow-hidden">
      {/* Official Nano Banana 3D Illustrations — Placed cleanly with breathing room (Pages 12, 25–32) */}
      <img
        src="/music-emoticon.png"
        alt="Nano Banana 3D Illustration"
        className="hidden lg:block absolute top-32 left-10 xl:left-24 w-32 h-32 xl:w-40 xl:h-40 object-contain pointer-events-none select-none"
      />
      <img
        src="/star-emoticon.png"
        alt="Nano Banana Gemini Star"
        className="hidden lg:block absolute top-28 right-10 xl:right-24 w-36 h-36 xl:w-44 xl:h-44 object-contain pointer-events-none select-none"
      />

      <div className="max-w-4xl mx-auto relative z-10">
        {/* Main Display Title — Google Sans Flex Condensed Poster Scale (Page 10 & 28) */}
        <h1 className="font-display text-6xl sm:text-7xl md:text-8xl lg:text-[6.25rem] text-[#FFFFFF] uppercase mb-7" dir="ltr">
          Google Student<br />
          Ambassadors <span className="text-[#3186FF]">2027</span>
        </h1>

        {/* Narrative — Google Sans Regular */}
        <p className="font-google-body text-lg sm:text-xl md:text-2xl text-[#F0F4FA] mb-10 font-normal leading-relaxed max-w-2xl mx-auto">
          הקול של הקמפוס בעידן ה-AI: בואו ליצור תוכן סוחף, להוביל קהילה ולהפוך את ה-AI לכלי הלמידה היומיומי של הסטודנטים. ההרשמה לנבחרת השגרירים של Google נפתחה
        </p>

        {/* Primary CTA Button — Solid Signature Blue */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={onOpenApply}
            className="w-full sm:w-auto bg-[#3186FF] hover:bg-[#1D6FE5] text-[#FFFFFF] px-9 py-4 rounded-full font-google-heading text-base sm:text-lg font-semibold transition-colors inline-flex items-center justify-center gap-3 cursor-pointer"
          >
            <span>להגשת מועמדות לנבחרת השגרירים</span>
            <ArrowLeft className="w-5 h-5" />
          </button>
        </div>

        {/* Clean Deadline Label */}
        <div className="mt-6 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#111318] border border-white/15 text-[#F0F4FA] text-xs sm:text-sm font-google-heading font-medium">
          <span>מועד אחרון להגשת מועמדות: 1 בפברואר 2027</span>
        </div>

        {/* Official White Pill Lockup over Expressive Dark Surface (Pages 32 & 50) */}
        <div className="mt-14 pt-8 border-t border-white/15 flex items-center justify-center">
          <div className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-[#FFFFFF]" dir="ltr">
            <GoogleGIcon size={18} />
            <span className="font-google-heading text-[#000000] text-sm font-medium tracking-tight">
              Google Student Ambassador Program
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
