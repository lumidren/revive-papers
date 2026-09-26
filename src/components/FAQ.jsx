import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { ChevronDown, HelpCircle, MessageSquare } from 'lucide-react';

export const FAQ = () => {
  const { t, lang, isRTL } = useLanguage();
  const [openIndex, setOpenIndex] = useState(0); // first open by default

  const toggleItem = (idx) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section id="faq" className="py-16 sm:py-20 bg-card border-y border-border/80 scroll-mt-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>{t.faq.eyebrow}</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground">
            {t.faq.title}
          </h2>
          <p className="text-sm text-muted-foreground max-w-xl mx-auto leading-relaxed">
            {t.faq.description}
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-3">
          {t.faq.items.map((item, idx) => {
            const isOpen = openIndex === idx;

            return (
              <div
                key={idx}
                className="bg-background rounded-2xl border border-border overflow-hidden transition-all shadow-xs"
              >
                <button
                  onClick={() => toggleItem(idx)}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 font-serif text-base font-bold text-foreground hover:text-primary transition-colors"
                  style={{ textAlign: isRTL ? 'right' : 'left' }}
                >
                  <span className="flex-1">{item.q}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-muted-foreground transition-transform duration-200 shrink-0 ${
                      isOpen ? 'rotate-180 text-primary' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-muted-foreground leading-relaxed border-t border-border/40">
                    <p>{item.a}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Still have questions banner */}
        <div className="p-6 rounded-2xl bg-secondary/30 border border-secondary flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="space-y-0.5">
            <h4 className="font-serif text-sm font-bold text-foreground">
              {lang === 'ar' ? 'هل لديك استفسار آخر غير مذكور هنا؟' : 'Have a specific question not covered here?'}
            </h4>
            <p className="text-xs text-muted-foreground">
              {lang === 'ar' ? 'فريقنا متاح للرد الفوري على استفساراتك عبر واتساب' : 'Our studio team replies promptly on WhatsApp.'}
            </p>
          </div>

          <a
            href="https://wa.me/201202386180?text=Hello%20Revive%2C%20I%20have%20a%20question%20about%20your%20products."
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 rounded-full bg-primary text-primary-foreground text-xs font-bold hover:bg-primary-700 transition-colors flex items-center gap-1.5 shrink-0 shadow-sm"
          >
            <MessageSquare className="w-3.5 h-3.5 text-accent" />
            <span>{lang === 'ar' ? 'اسألنا مباشرة على واتساب' : 'Ask Us on WhatsApp'}</span>
          </a>
        </div>

      </div>
    </section>
  );
};
