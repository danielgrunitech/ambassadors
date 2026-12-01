import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { GoogleGIcon, GeminiSparkleMark } from './GeminiLogo';

interface FooterProps {
  onOpenApply: () => void;
  onOpenPrivacy?: () => void;
  onOpenTerms?: () => void;
  onOpenAccessibility?: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onOpenApply,
  onOpenPrivacy,
  onOpenTerms,
  onOpenAccessibility
}) => {
  return (
    <footer className="bg-[#000000] pt-16 pb-12 px-4 text-right">
      <div className="max-w-5xl mx-auto">
        {/* Pre-footer Action Card — Official Core Gemini Gradient with White 4-Point Sparkle */}
        <div className="bg-core-gemini-gradient rounded-3xl p-8 sm:p-12 md:p-14 text-center mb-12 relative overflow-hidden">
          <div className="flex justify-center mb-5">
            <GeminiSparkleMark size={28} fill="#FFFFFF" />
          </div>

          <h3 className="font-display text-3xl sm:text-5xl text-[#FFFFFF] mb-8 leading-[1.02]">
            הקמפוס שלך מחכה למובילים הבאים
          </h3>
          <button
            onClick={onOpenApply}
            className="bg-[#000000] hover:bg-[#FFFFFF] text-[#FFFFFF] hover:text-[#000000] px-9 py-3.5 rounded-full font-google-heading text-base font-semibold transition-colors inline-flex items-center gap-2 cursor-pointer"
          >
            <span>להגשת מועמדות</span>
            <ArrowLeft className="w-4 h-4" />
          </button>
        </div>

        {/* Footer Brand & Legal — Official Dark Mode Primary Lockup (Page 3) */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-google-body text-[#94A3B8] pt-6 border-t border-white/15">
          <div className="flex items-center gap-3 flex-wrap justify-center sm:justify-start">
            <div className="flex items-center gap-2" dir="ltr">
              <GoogleGIcon size={18} />
              <span className="font-google-heading text-[#FFFFFF] font-medium text-sm">
                Google Student Ambassador
              </span>
            </div>
            <span className="text-white/30">•</span>
            <span>© 2026 כל הזכויות שמורות.</span>
          </div>

          <div className="flex flex-wrap items-center justify-center sm:justify-end gap-3 sm:gap-4 text-[#94A3B8]">
            <button
              onClick={() => {
                const contactEl = document.querySelector('#contact');
                if (contactEl) contactEl.scrollIntoView({ behavior: 'smooth' });
              }}
              className="hover:text-[#FFFFFF] transition-colors cursor-pointer"
            >
              צור קשר
            </button>
            <span>•</span>
            <button
              onClick={onOpenAccessibility}
              className="hover:text-[#FFFFFF] transition-colors cursor-pointer"
            >
              הצהרת נגישות
            </button>
            <span>•</span>
            <button
              onClick={onOpenPrivacy}
              className="hover:text-[#FFFFFF] transition-colors cursor-pointer"
            >
              מדיניות פרטיות
            </button>
            <span>•</span>
            <button
              onClick={onOpenTerms}
              className="hover:text-[#FFFFFF] transition-colors cursor-pointer"
            >
              תנאי שימוש
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
