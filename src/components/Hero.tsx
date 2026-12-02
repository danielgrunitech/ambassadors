import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { GoogleGIcon } from './GeminiLogo';

interface HeroProps {
  onOpenApply: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenApply }) => {
  return (
    <section className="pt-28 pb-12 md:pt-40 md:pb-16 px-4 relative z-10 text-center overflow-hidden">
      {/* 3D Floating Emoticons matching Google Brand Toolkit */}
      <img
        src="/music-emoticon.png"
        alt="Music"
        className="absolute top-16 left-4 md:left-24 w-24 h-24 md:w-36 md:h-36 object-contain opacity-95 drop-shadow-[0_20px_40px_rgba(49,134,255,0.25)] pointer-events-none animate-pulse"
        style={{ animationDuration: '4s' }}
      />
      <img
        src="/star-emoticon.png"
        alt="Star"
        className="absolute top-12 right-4 md:right-28 w-28 h-28 md:w-40 md:h-40 object-contain opacity-95 drop-shadow-[0_20px_40px_rgba(251,188,4,0.25)] pointer-events-none animate-pulse"
        style={{ animationDuration: '5s' }}
      />
      <img
        src="/nb-grad-cap.png"
        alt="Graduation Cap"
        className="hidden md:block absolute bottom-10 left-8 lg:left-24 w-24 h-24 lg:w-32 lg:h-32 object-contain opacity-90 drop-shadow-[0_20px_40px_rgba(49,134,255,0.25)] pointer-events-none -rotate-12"
      />
      <img
        src="/nb-laptop.png"
        alt="Laptop"
        className="hidden md:block absolute bottom-10 right-8 lg:right-24 w-24 h-24 lg:w-32 lg:h-32 object-contain opacity-90 drop-shadow-[0_20px_40px_rgba(255,255,255,0.15)] pointer-events-none rotate-12"
      />

      <div className="max-w-4xl mx-auto relative z-10">
        {/* Main Title - Google Sans Flex */}
        <h1 className="font-google-heading font-black text-5xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tight text-white leading-[1.08] mb-6">
          Google Student<br />
          Ambassadors <span className="text-[#3186FF]">2027</span>
        </h1>

        {/* Narrative - Google Sans Regular */}
        <p className="font-google-body text-xl md:text-2xl text-gray-200 mb-10 font-normal leading-relaxed max-w-2xl mx-auto">
          הקול של הקמפוס בעידן ה-AI: בואו ליצור תוכן סוחף, להוביל קהילה ולהפוך את ה-AI לכלי הלמידה היומיומי של הסטודנטים. ההרשמה לנבחרת השגרירים של Google נפתחה
        </p>

        {/* Clean Signature Blue Pill Button */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={onOpenApply}
            className="w-full sm:w-auto bg-[#3186FF] hover:bg-[#2563EB] text-white px-9 py-4 rounded-full font-google-heading text-lg font-bold transition-all shadow-[0_10px_30px_rgba(49,134,255,0.35)] hover:shadow-[0_15px_40px_rgba(49,134,255,0.5)] inline-flex items-center justify-center gap-3 active:scale-95 cursor-pointer"
          >
            <span>להגשת מועמדות לנבחרת השגרירים</span>
            <ArrowLeft className="w-5 h-5" />
          </button>
        </div>

        {/* Deadline Note */}
        <p className="mt-5 text-sm font-google-body font-normal text-gray-400">
          מועד אחרון להגשת מועמדות: 1 בפברואר 2027
        </p>

        {/* Dark Mode Bottom Sub-Lockup */}
        <div className="mt-14 pt-8 border-t border-white/10 flex items-center justify-center gap-2.5 text-gray-400 text-sm">
          <div className="w-5 h-5 rounded-full bg-white/10 flex items-center justify-center p-0.5">
            <GoogleGIcon size={14} />
          </div>
          <span className="font-google-heading text-gray-300 font-medium">
            Google Student Ambassador Program
          </span>
        </div>
      </div>
    </section>
  );
};
