import React from 'react';

interface GeminiLogoProps {
  className?: string;
  size?: number;
  showText?: boolean;
}

/* Official Flat 4-Point Gemini Sparkle Mark (for blue dividers & brand accents) */
export const GeminiSparkleMark: React.FC<{ size?: number; fill?: string; className?: string }> = ({
  size = 24,
  fill = '#FFFFFF',
  className = ''
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M12 1.5C12.35 7.2 16.8 11.65 22.5 12C16.8 12.35 12.35 16.8 12 22.5C11.65 16.8 7.2 12.35 1.5 12C7.2 11.65 11.65 7.2 12 1.5Z"
      fill={fill}
    />
  </svg>
);

export const GeminiSparkle: React.FC<{ size?: number; className?: string }> = ({ size = 24, className = '' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="coreGeminiSparkleGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#1558D6" />
        <stop offset="55%" stopColor="#3186FF" />
        <stop offset="100%" stopColor="#53A2FF" />
      </linearGradient>
    </defs>
    <path
      d="M12 2C12.3 7.2 16.8 11.7 22 12C16.8 12.3 12.3 16.8 12 22C11.7 16.8 7.2 12.3 2 12C7.2 11.7 11.7 7.2 12 2Z"
      fill="url(#coreGeminiSparkleGrad)"
    />
  </svg>
);

/* Official Full-Color Google G (Preferred across all applications per Visual Identity Pages 3-5) */
export const GoogleGIcon: React.FC<{ size?: number }> = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path
      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      fill="#4285F4"
    />
    <path
      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      fill="#34A853"
    />
    <path
      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
      fill="#FBBC05"
    />
    <path
      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
      fill="#EA4335"
    />
  </svg>
);

export const GeminiLogo: React.FC<GeminiLogoProps> = ({ size = 28, showText = true, className = '' }) => {
  return (
    <div className={`flex items-center gap-2.5 select-none ${className}`}>
      <div className="relative flex items-center justify-center">
        <GeminiSparkle size={size} />
      </div>
      {showText && (
        <div className="flex flex-col text-right">
          <div className="flex items-center gap-1.5 font-semibold tracking-tight text-[#000000] leading-none">
            <span className="text-lg md:text-xl font-google-heading">Google Gemini</span>
            <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-[#F0F4FA] text-[#3186FF]">
              ישראל
            </span>
          </div>
          <span className="text-[11px] font-medium text-[#64748B] tracking-wide mt-0.5">
            תוכנית שגרירי סטודנטים 2026
          </span>
        </div>
      )}
    </div>
  );
};
