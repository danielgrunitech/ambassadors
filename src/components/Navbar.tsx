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
    <nav className="fixed top-0 left-0 right-0 bg-[#FFFFFF] z-50 border-b border-black/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand Logo Pill Badge (Only allowed pill shape per YMC toolkit) */}
        <div className="flex items-center gap-3">
          <a
            href="#"
            className="inline-flex items-center gap-2.5 bg-[#F0F4FA] border border-black/15 rounded-full px-3.5 py-1.5"
          >
            <GoogleGIcon size={18} />
            <span className="font-google-heading font-semibold text-black text-sm sm:text-base tracking-tight">
              Google Student Ambassadors
            </span>
          </a>
          <span className="bg-[#F0F4FA] text-black text-xs font-google-heading font-semibold px-2.5 py-1 rounded-[2px] border border-black/15 hidden sm:inline-flex items-center">
            ישראל
          </span>
        </div>

        {/* Desktop Nav Links */}
        <div className="hidden lg:flex items-center gap-7">
          {navLinks.map((link) => (
            <button
              key={link.href}
              onClick={() => handleNavClick(link.href)}
              className="font-google-body text-sm font-medium text-black hover:text-[#3186FF] transition-colors cursor-pointer"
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
              className="relative p-2 rounded-[2px] text-black bg-[#F0F4FA] hover:bg-[#3186FF] hover:text-white transition-colors border border-black/15"
            >
              <ClipboardList className="w-4 h-4" />
              {submissionsCount > 0 && (
                <span className="absolute -top-1 -left-1 bg-[#3186FF] text-white text-[10px] font-bold rounded-[2px] w-4 h-4 flex items-center justify-center">
                  {submissionsCount}
                </span>
              )}
            </button>
          )}

          {/* Primary CTA Button */}
          <button
            onClick={onOpenApply}
            className="bg-[#000000] hover:bg-[#3186FF] text-white px-5 sm:px-6 py-2.5 rounded-[2px] font-google-heading text-sm font-bold transition-colors inline-flex items-center gap-2 cursor-pointer"
          >
            <span>הגשת מועמדות</span>
            <ArrowLeft className="w-4 h-4" />
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-1.5 rounded-[2px] text-black hover:bg-[#F0F4FA] border border-black/15"
            aria-label="תפריט"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#FFFFFF] border-b border-black/15 px-6 py-4 text-right">
          <div className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                className="font-google-body text-sm font-medium text-black hover:text-[#3186FF] py-1.5 text-right border-b border-black/10"
              >
                {link.label}
              </button>
            ))}
            <div className="pt-2 flex flex-col gap-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenApply();
                }}
                className="w-full bg-[#3186FF] hover:bg-black text-white py-2.5 rounded-[2px] font-google-heading text-sm font-bold transition-colors"
              >
                הגשת מועמדות לשגרירות 2026
              </button>
              {isAdmin && (
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenSubmissions();
                  }}
                  className="text-xs text-[#3186FF] py-1"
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
