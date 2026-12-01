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
    <section id="faq" className="bg-[#F0F4FA] py-20 md:py-28 px-4 relative z-10">
      <div className="max-w-4xl mx-auto text-right">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="font-google-heading text-xs font-medium uppercase tracking-widest text-[#64748B] mb-3">
            FREQUENTLY ASKED QUESTIONS
          </div>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl mb-4 text-[#000000] leading-[1.02]">
            שאלות נפוצות{' '}
            <span className="text-[#3186FF]">(FAQ)</span>
          </h2>
          <p className="font-google-body text-[#475569] text-base sm:text-lg">
            כל מה שחשוב לדעת על תוכנית שגרירי Google Gemini בישראל
          </p>
        </div>

        {/* Categories Bar */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => {
                setSelectedCategory(cat.id);
                setOpenIndex(null);
              }}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-google-heading font-semibold transition-colors cursor-pointer border ${
                selectedCategory === cat.id
                  ? 'bg-[#000000] text-[#FFFFFF] border-[#000000]'
                  : 'bg-[#FFFFFF] text-[#334155] border-[#DCE4F0] hover:border-[#000000] hover:text-[#000000]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-3">
          {filteredFaqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className="bg-[#FFFFFF] rounded-2xl border border-[#DCE4F0] overflow-hidden"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="w-full p-5 sm:p-6 text-right flex items-center justify-between gap-4 font-google-heading font-semibold text-base sm:text-lg text-[#000000] hover:text-[#3186FF] transition-colors cursor-pointer"
                >
                  <span>{faq.question}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#64748B] shrink-0 transition-transform duration-200 ${
                      isOpen ? 'transform rotate-180 text-[#3186FF]' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-5 sm:px-6 pb-6 pt-4 font-google-body text-[#334155] text-sm sm:text-base leading-relaxed border-t border-[#E2E8F0]">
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
