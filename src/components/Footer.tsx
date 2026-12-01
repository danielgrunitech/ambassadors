import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { GoogleGIcon } from './GeminiLogo';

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
    <footer className="bg-[#000000] text-[#FFFFFF] pt-16 pb-12 px-4 text-right">
      <div className="max-w-5xl mx-auto">
        {/* Pre-footer Action Card - Bold Flat Blue Block */}
        <div className="bg-[#3186FF] rounded-[2px] p-8 md:p-14 text-center mb-12">
          <h3 className="font-poster text-4xl sm:text-6xl text-[#FFFFFF] mb-8 tracking-tight leading-[0.9]">
            הקמפוס שלך מחכה למובילים הבאים
          </h3>
          <button
            onClick={onOpenApply}
            className="bg-[#000000] hover:bg-[#FFFFFF] text-[#FFFFFF] hover:text-[#000000] px-8 py-4 rounded-[2px] font-google-heading text-base font-bold transition-colors inline-flex items-center gap-2 cursor-pointer"
          >
            <span>להגשת מועמדות</span>
            <ArrowLeft className="w-4 h-4" />
          </button>
        </div>

        {/* Footer Brand & Legal */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-google-body text-[#F0F4FA]/70 pt-6 border-t border-white/15">
          <div className="flex items-center gap-3">
            {/* Brand Pill Badge (Only allowed pill shape per YMC toolkit) */}
            <div className="inline-flex items-center gap-2 bg-[#FFFFFF] text-[#000000] rounded-full px-3 py-1">
              <GoogleGIcon size={14} />
              <span className="font-google-heading font-medium text-xs">Google Student Ambassador</span>
            </div>
            <span className="text-white/40">•</span>
            <span>© 2026 כל הזכויות שמורות.</span>
          </div>

          <div className="flex flex-wrap items-center justify-center sm:justify-end gap-3 sm:gap-4 text-[#F0F4FA]/80">
            <button
              onClick={() => {
                const contactEl = document.querySelector('#contact');
                if (contactEl) contactEl.scrollIntoView({ behavior: 'smooth' });
              }}
              className="hover:text-[#3186FF] transition-colors cursor-pointer"
            >
              צור קשר
            </button>
            <span>•</span>
            <button
              onClick={onOpenAccessibility}
              className="hover:text-[#3186FF] transition-colors cursor-pointer"
            >
              הצהרת נגישות
            </button>
            <span>•</span>
            <button
              onClick={onOpenPrivacy}
              className="hover:text-[#3186FF] transition-colors cursor-pointer"
            >
              מדיניות פרטיות
            </button>
            <span>•</span>
            <button
              onClick={onOpenTerms}
              className="hover:text-[#3186FF] transition-colors cursor-pointer"
            >
              תנאי שימוש
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
