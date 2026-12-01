import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, Search, Check } from 'lucide-react';

interface CustomSelectProps {
  label: string;
  required?: boolean;
  value: string;
  onChange: (value: string) => void;
  options: string[];
  placeholder: string;
  error?: string;
  searchable?: boolean;
  icon?: React.ReactNode;
}

export const CustomSelect: React.FC<CustomSelectProps> = ({
  label,
  required = false,
  value,
  onChange,
  options,
  placeholder,
  error,
  searchable = false,
  icon
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const filteredOptions = searchable
    ? options.filter((opt) => opt.toLowerCase().includes(searchQuery.toLowerCase()))
    : options;

  return (
    <div className="relative text-right font-google-body" ref={dropdownRef}>
      <label className="block text-sm font-google-heading font-semibold text-[#000000] mb-1.5">
        {label} {required && <span className="text-[#3186FF] font-bold">*</span>}
      </label>

      {/* Trigger Button */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={`w-full px-4 py-3 rounded-[2px] border text-right text-sm transition-colors flex items-center justify-between gap-3 cursor-pointer ${
          isOpen
            ? 'bg-[#FFFFFF] border-[#3186FF] text-[#000000]'
            : error
            ? 'bg-[#F0F4FA] border-[#000000] text-[#000000]'
            : 'bg-[#F0F4FA] hover:bg-[#FFFFFF] border-black/20 hover:border-[#000000] text-[#000000]'
        }`}
      >
        <div className="flex items-center gap-2.5 truncate">
          {icon && <span className="text-[#64748B] shrink-0">{icon}</span>}
          <span className={`truncate ${value ? 'text-[#000000] font-medium' : 'text-[#64748B]'}`}>
            {value || placeholder}
          </span>
        </div>

        <ChevronDown
          className={`w-4 h-4 text-[#000000] shrink-0 transition-transform duration-150 ${
            isOpen ? 'transform rotate-180 text-[#3186FF]' : ''
          }`}
        />
      </button>

      {error && <p className="text-xs text-[#000000] bg-[#F0F4FA] border-r-2 border-[#3186FF] px-2 py-1 mt-1.5 font-medium">{error}</p>}

      {/* Dropdown Menu */}
      {isOpen && (
        <div className="absolute z-50 mt-1 w-full bg-[#FFFFFF] rounded-[2px] border border-[#000000] overflow-hidden text-right">
          {/* Search Box */}
          {searchable && (
            <div className="p-2 border-b border-black/15 bg-[#F0F4FA] sticky top-0 z-10">
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-[#64748B] absolute right-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="חיפוש באפשרויות..."
                  className="w-full pr-8 pl-3 py-1.5 text-xs bg-[#FFFFFF] text-[#000000] rounded-[2px] border border-black/20 focus:outline-none focus:border-[#3186FF] placeholder-[#64748B]"
                  autoFocus
                />
              </div>
            </div>
          )}

          {/* Options List */}
          <div className="max-h-56 overflow-y-auto p-1 space-y-0.5">
            {filteredOptions.length === 0 ? (
              <div className="py-4 text-center text-xs text-[#64748B]">
                לא נמצאו תוצאות תואמות
              </div>
            ) : (
              filteredOptions.map((option, idx) => {
                const isSelected = value === option;
                return (
                  <div
                    key={idx}
                    onClick={() => {
                      onChange(option);
                      setIsOpen(false);
                      setSearchQuery('');
                    }}
                    className={`px-3.5 py-2.5 rounded-[2px] cursor-pointer text-xs sm:text-sm transition-colors flex items-center justify-between ${
                      isSelected
                        ? 'bg-[#3186FF] text-[#FFFFFF] font-bold'
                        : 'hover:bg-[#F0F4FA] text-[#000000]'
                    }`}
                  >
                    <span className="truncate">{option}</span>
                    {isSelected && <Check className="w-4 h-4 text-[#FFFFFF] shrink-0" />}
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
};
