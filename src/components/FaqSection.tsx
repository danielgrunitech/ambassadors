import React, { useState } from 'react';
import { FAQ_ITEMS } from '../data/content';
import { ChevronDown } from 'lucide-react';

export const FaqSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = [
    { id: 'all', label: 'הכל' },
    { id: 'general', label: 'כללי על התוכנית' },
    { id: 'eligibility', label: 'תנאי קבלה והתאמה' },
    { id: 'time', label: 'השקעת זמן ולימודים' },
    { id: 'benefits', label: 'הטבות והכשרות' },
  ];

  const filteredFaqs = selectedCategory === 'all'
    ? FAQ_ITEMS
    : FAQ_ITEMS.filter(f => f.category === selectedCategory);

  return (
    <section id="faq" className="py-16 md:py-24 px-4 relative z-10 bg-[#FFFFFF] text-[#000000] border-b border-black/15">
      <div className="max-w-4xl mx-auto text-right">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="font-poster text-5xl md:text-6xl mb-4 text-[#000000] leading-[0.9]">
            שאלות נפוצות{' '}
            <span className="text-[#3186FF]">
              (FAQ)
            </span>
          </h2>
          <p className="font-google-body text-[#000000] text-base sm:text-lg">
            כל מה שחשוב לדעת על תוכנית שגרירי Google Gemini בישראל
          </p>
        </div>

        {/* Categories Bar - Square Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => {
                setSelectedCategory(cat.id);
                setOpenIndex(null);
              }}
              className={`px-4 py-2 rounded-[2px] text-xs sm:text-sm font-google-heading font-semibold transition-colors cursor-pointer ${
                selectedCategory === cat.id
                  ? 'bg-[#3186FF] text-[#FFFFFF]'
                  : 'bg-[#F0F4FA] text-[#000000] border border-black/15 hover:bg-[#000000] hover:text-[#FFFFFF]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* FAQ Accordion List - Flat Blocks with 1px Rules */}
        <div className="space-y-3">
          {filteredFaqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className="bg-[#F0F4FA] rounded-[2px] border border-black/15 overflow-hidden"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="w-full p-5 sm:p-6 text-right flex items-center justify-between gap-4 font-google-heading font-bold text-base sm:text-lg text-[#000000] hover:text-[#3186FF] transition-colors cursor-pointer"
                >
                  <span>{faq.question}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#000000] shrink-0 transition-transform duration-200 ${
                      isOpen ? 'transform rotate-180 text-[#3186FF]' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-5 sm:px-6 pb-6 pt-4 font-google-body text-[#000000] text-sm sm:text-base leading-relaxed border-t border-black/15 bg-[#FFFFFF]">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
