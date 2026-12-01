import React, { useState } from 'react';
import { Menu, X, ArrowLeft, ClipboardList } from 'lucide-react';
import { GoogleGIcon } from './GeminiLogo';

interface NavbarProps {
  onOpenApply: () => void;
  onOpenSubmissions: () => void;
  submissionsCount: number;
  isAdmin: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenApply,
  onOpenSubmissions,
  submissionsCount,
  isAdmin
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: 'על התוכנית', href: '#about' },
    { label: 'למי זה מתאים?', href: '#personas' },
    { label: 'מה מקבלים?', href: '#benefits' },
    { label: 'שלבי התוכנית', href: '#timeline' },
    { label: 'תנאי סף', href: '#eligibility' },
    { label: 'שאלות נפוצות', href: '#faq' },
    { label: 'צור קשר', href: '#contact' },
  ];

  const handleNavClick = (href: string) => {
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 bg-[#FFFFFF] z-50 border-b border-[#E2E8F0]">
      {/* Official 4-Color Google Hairline Bar (Page 1 Cover Accent) */}
      <div className="h-[3px] w-full bg-gradient-to-r from-[#4285F4] via-[#EA4335] via-[#FBBC04] to-[#34A853]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Official Primary Logo Lockup - Light Mode (Page 3 of Visual Identity) */}
        <div className="flex items-center gap-3">
          <a href="#" className="flex items-center gap-2.5" dir="ltr">
            <GoogleGIcon size={22} />
            <span className="font-google-heading font-medium text-[#000000] text-base sm:text-[17px] tracking-tight whitespace-nowrap">
              Google Student Ambassadors
            </span>
          </a>
          <span className="bg-[#F0F4FA] text-[#3186FF] text-xs font-google-heading font-semibold px-2.5 py-0.5 rounded-full hidden sm:inline-flex items-center">
            ישראל
          </span>
        </div>

        {/* Desktop Nav Links */}
        <div className="hidden lg:flex items-center gap-7">
          {navLinks.map((link) => (
            <button
              key={link.href}
              onClick={() => handleNavClick(link.href)}
              className="font-google-heading text-sm font-medium text-[#475569] hover:text-[#000000] transition-colors cursor-pointer"
            >
              {link.label}
            </button>
          ))}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3">
          {/* Admin Panel Trigger (Only in admin mode) */}
          {isAdmin && (
            <button
              onClick={onOpenSubmissions}
              title="פאנל ניהול (מנהל בלבד)"
              className="relative p-2 rounded-full text-[#3186FF] bg-[#F0F4FA] hover:bg-[#3186FF] hover:text-[#FFFFFF] transition-colors border border-[#DCE4F0] cursor-pointer"
            >
              <ClipboardList className="w-4 h-4" />
              {submissionsCount > 0 && (
                <span className="absolute -top-1 -left-1 bg-[#000000] text-[#FFFFFF] text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                  {submissionsCount}
                </span>
              )}
            </button>
          )}

          {/* Primary CTA Button */}
          <button
            onClick={onOpenApply}
            className="bg-[#000000] hover:bg-[#3186FF] text-[#FFFFFF] px-5 sm:px-6 py-2 rounded-full font-google-heading text-sm font-semibold transition-colors inline-flex items-center gap-2 cursor-pointer"
          >
            <span>הגשת מועמדות</span>
            <ArrowLeft className="w-4 h-4" />
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-full text-[#000000] hover:bg-[#F0F4FA] transition-colors cursor-pointer"
            aria-label="תפריט"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#FFFFFF] border-b border-[#E2E8F0] px-6 py-5 text-right">
          <div className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                className="font-google-heading text-sm font-medium text-[#334155] hover:text-[#000000] py-1.5 text-right cursor-pointer"
              >
                {link.label}
              </button>
            ))}
            <div className="pt-3 border-t border-[#E2E8F0] flex flex-col gap-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenApply();
                }}
                className="w-full bg-[#3186FF] hover:bg-[#000000] text-[#FFFFFF] py-2.5 rounded-full font-google-heading text-sm font-semibold transition-colors cursor-pointer"
              >
                הגשת מועמדות לשגרירות 2026
              </button>
              {isAdmin && (
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenSubmissions();
                  }}
                  className="text-xs text-[#3186FF] py-1 cursor-pointer"
                >
                  פאנל מנהל ({submissionsCount})
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};
