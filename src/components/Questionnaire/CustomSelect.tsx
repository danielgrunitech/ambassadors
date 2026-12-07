import React, { useState, useRef, useEffect, useId } from 'react';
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
  const [activeIndex, setActiveIndex] = useState<number>(-1);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const uid = useId();
  const labelId = `${uid}-label`;
  const triggerId = `${uid}-trigger`;
  const listboxId = `${uid}-listbox`;
  const errorId = `${uid}-error`;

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

  const selectOption = (option: string) => {
    onChange(option);
    setIsOpen(false);
    setSearchQuery('');
    setActiveIndex(-1);
    triggerRef.current?.focus();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!isOpen) {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp' || e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        setIsOpen(true);
        const currentIdx = filteredOptions.indexOf(value);
        setActiveIndex(currentIdx >= 0 ? currentIdx : 0);
      }
      return;
    }

    if (e.key === 'Escape') {
      e.preventDefault();
      e.stopPropagation();
      setIsOpen(false);
      triggerRef.current?.focus();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1 < filteredOptions.length ? prev + 1 : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) => (prev - 1 >= 0 ? prev - 1 : filteredOptions.length - 1));
    } else if (e.key === 'Enter' && activeIndex >= 0 && activeIndex < filteredOptions.length) {
      e.preventDefault();
      selectOption(filteredOptions[activeIndex]);
    }
  };

  return (
    <div className="relative text-right font-google-body" ref={dropdownRef} onKeyDown={handleKeyDown}>
      <label id={labelId} htmlFor={triggerId} className="block text-sm font-google-heading font-medium text-gray-800 mb-1.5">
        {label} {required && <span className="text-[#EA4335] font-bold" aria-hidden="true">*</span>}
      </label>

      {/* Trigger Button */}
      <button
        ref={triggerRef}
        id={triggerId}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-controls={isOpen ? listboxId : undefined}
        aria-labelledby={labelId}
        aria-required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        onClick={() => setIsOpen(!isOpen)}
        className={`w-full px-4 py-3 rounded-2xl border text-right text-sm transition-all duration-150 flex items-center justify-between gap-3 cursor-pointer ${
          isOpen
            ? 'bg-white border-[#1a73e8] ring-4 ring-blue-500/10 shadow-md text-gray-900'
            : error
            ? 'bg-red-50 border-[#EA4335] text-gray-900'
            : 'bg-gray-50 hover:bg-white border-gray-300 hover:border-gray-400 text-gray-900'
        }`}
      >
        <div className="flex items-center gap-2.5 truncate">
          {icon && <span className="text-gray-500 shrink-0" aria-hidden="true">{icon}</span>}
          <span className={`truncate ${value ? 'text-gray-900 font-medium' : 'text-gray-500'}`}>
            {value || placeholder}
          </span>
        </div>

        <ChevronDown
          aria-hidden="true"
          className={`w-4 h-4 text-gray-500 shrink-0 transition-transform duration-200 ${
            isOpen ? 'transform rotate-180 text-[#1a73e8]' : ''
          }`}
        />
      </button>

      {error && (
        <p id={errorId} role="alert" className="text-xs text-[#EA4335] mt-1.5 font-medium">
          {error}
        </p>
      )}

      {/* Dropdown Menu */}
      {isOpen && (
        <div className="absolute z-50 mt-1.5 w-full bg-white rounded-2xl border border-gray-200 shadow-2xl overflow-hidden animate-in fade-in slide-in-from-top-1 duration-150 text-right">
          {/* Search Box */}
          {searchable && (
            <div className="p-2 border-b border-gray-100 bg-gray-50 sticky top-0 z-10">
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2" aria-hidden="true" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setActiveIndex(0);
                  }}
                  aria-label={`חיפוש ב${label}`}
                  placeholder="חיפוש באפשרויות..."
                  className="w-full pr-8 pl-3 py-1.5 text-xs bg-white text-gray-900 rounded-lg border border-gray-300 focus:outline-none focus:border-[#1a73e8] focus:ring-1 focus:ring-blue-500/30 placeholder-gray-500"
                  autoFocus
                />
              </div>
            </div>
          )}

          {/* Options List */}
          <div
            id={listboxId}
            role="listbox"
            aria-labelledby={labelId}
            className="max-h-56 overflow-y-auto p-1.5 space-y-0.5"
          >
            {filteredOptions.length === 0 ? (
              <div className="py-4 text-center text-xs text-gray-500" role="status">
                לא נמצאו תוצאות תואמות
              </div>
            ) : (
              filteredOptions.map((option, idx) => {
                const isSelected = value === option;
                const isFocused = activeIndex === idx;
                return (
                  <button
                    key={idx}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    onClick={() => selectOption(option)}
                    className={`w-full text-right px-3.5 py-2.5 rounded-xl cursor-pointer text-xs sm:text-sm transition-colors flex items-center justify-between ${
                      isSelected
                        ? 'bg-blue-50 text-[#1a73e8] font-bold border border-blue-200'
                        : isFocused
                        ? 'bg-gray-100 text-gray-900'
                        : 'hover:bg-gray-100 text-gray-800'
                    }`}
                  >
                    <span className="truncate">{option}</span>
                    {isSelected && <Check className="w-4 h-4 text-[#1a73e8] shrink-0" aria-hidden="true" />}
                  </button>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
};
