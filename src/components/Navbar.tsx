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
    <nav aria-label="ניווט ראשי" className="fixed top-0 left-0 right-0 bg-black z-50 border-b border-white/10">
      {/* Skip to Main Content Link for Keyboard & Screen Reader Users */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:right-4 focus:z-[100] focus:bg-[#3186FF] focus:text-white focus:px-4 focus:py-2 focus:rounded-full focus:text-sm focus:font-google-body focus:font-semibold"
      >
        דלג לתוכן הראשי
      </a>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand Logo */}
        <div className="flex items-center">
          <a href="#" className="flex items-center gap-2.5" dir="ltr">
            <GoogleGIcon size={20} />
            <span className="font-google-body font-medium text-white text-base tracking-normal">
              Google Student Ambassadors
            </span>
          </a>
        </div>

        {/* Desktop Nav Links */}
        <div className="hidden lg:flex items-center gap-7">
          {navLinks.map((link) => (
            <button
              key={link.href}
              onClick={() => handleNavClick(link.href)}
              className="font-google-body text-sm font-normal text-gray-300 hover:text-white transition-colors cursor-pointer"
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
              className="relative p-2 rounded-full text-[#3186FF] bg-blue-950/40 hover:bg-blue-900/60 transition-colors border border-blue-500/30"
            >
              <ClipboardList className="w-4 h-4" />
              {submissionsCount > 0 && (
                <span className="absolute -top-1 -left-1 bg-red-500 text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                  {submissionsCount}
                </span>
              )}
            </button>
          )}

          {/* Primary CTA Button */}
          <button
            onClick={onOpenApply}
            className="bg-[#3186FF] hover:bg-[#2563EB] text-white px-5 py-2 rounded-full font-google-body text-sm font-medium transition-colors inline-flex items-center gap-2 cursor-pointer"
          >
            <span>הגשת מועמדות</span>
            <ArrowLeft className="w-4 h-4" />
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-white/10"
            aria-label={mobileMenuOpen ? 'סגירת תפריט' : 'פתיחת תפריט'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div id="mobile-nav-menu" className="lg:hidden bg-[#0B0C0E] border-b border-white/10 px-6 py-4 shadow-2xl text-right">
          <div className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                className="font-google-heading text-sm font-medium text-gray-300 hover:text-white py-1.5 text-right"
              >
                {link.label}
              </button>
            ))}
            <div className="pt-2 border-t border-white/10 flex flex-col gap-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenApply();
                }}
                className="w-full bg-[#3186FF] text-white py-2.5 rounded-full font-google-heading text-sm font-bold"
              >
                הגשת מועמדות לשגרירות 2026
              </button>
              {isAdmin && (
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenSubmissions();
                  }}
                  className="text-xs text-blue-400 py-1"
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
