import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { GoogleGIcon } from './GeminiLogo';

interface HeroProps {
  onOpenApply: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenApply }) => {
  return (
    <section className="pt-32 pb-20 md:pt-44 md:pb-28 px-4 relative z-10 text-center bg-[#FFFFFF] border-b border-black/15">
      <div className="max-w-5xl mx-auto relative z-10">
        {/* Main Title - Poster Scale Google Sans Flex Condensed Bold */}
        <h1 className="font-poster text-6xl sm:text-7xl md:text-8xl lg:text-[7.5rem] text-[#000000] leading-[0.88] mb-8 tracking-tight">
          GOOGLE STUDENT<br />
          AMBASSADORS <span className="text-[#3186FF]">2027</span>
        </h1>

        {/* Narrative - Google Sans Regular */}
        <p className="font-google-body text-xl md:text-2xl text-[#000000] mb-10 font-normal leading-relaxed max-w-3xl mx-auto">
          הקול של הקמפוס בעידן ה-AI: בואו ליצור תוכן סוחף, להוביל קהילה ולהפוך את ה-AI לכלי הלמידה היומיומי של הסטודנטים. ההרשמה לנבחרת השגרירים של Google נפתחה
        </p>

        {/* Square-ish Solid CTA Button */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={onOpenApply}
            className="w-full sm:w-auto bg-[#3186FF] hover:bg-[#000000] text-[#FFFFFF] px-9 py-4 rounded-[2px] font-google-heading text-lg font-bold transition-colors inline-flex items-center justify-center gap-3 cursor-pointer"
          >
            <span>להגשת מועמדות לנבחרת השגרירים</span>
            <ArrowLeft className="w-5 h-5" />
          </button>
        </div>

        {/* Flat Deadline Banner */}
        <div className="mt-6 inline-flex items-center gap-2 px-4 py-2 rounded-[2px] bg-[#F0F4FA] border border-black/15 text-[#000000] text-xs sm:text-sm font-google-body font-medium">
          <span>מועד אחרון להגשת מועמדות: 1 בפברואר 2027</span>
        </div>

        {/* Brand Lockup Pill (Only allowed pill shape per YMC toolkit) */}
        <div className="mt-14 pt-8 border-t border-black/15 flex items-center justify-center">
          <div className="inline-flex items-center gap-2.5 bg-[#FFFFFF] border border-black/15 rounded-full px-4 py-1.5 text-sm">
            <GoogleGIcon size={16} />
            <span className="font-google-heading text-[#000000] font-medium">
              Google Student Ambassador Program
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
