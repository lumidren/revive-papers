import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { responsiveImg } from '../utils/images';

export const Story = () => {
  const { t, lang } = useLanguage();
  const isArabic = lang === 'ar';

  return (
    <section id="about" className="py-16 sm:py-20 bg-card border-y border-border/80 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Section Header */}
        <div className="max-w-3xl space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-primary">
            {t.story.eyebrow}
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground">
            {t.story.title}
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            {t.story.lead}
          </p>
        </div>

        {/* Narrative & Photo Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Text Description (7 cols) */}
          <div className="lg:col-span-7 space-y-5 text-sm sm:text-base text-foreground/80 leading-relaxed">
            <p>{t.story.p1}</p>
            <p>{t.story.p2}</p>

            {/* Three points */}
            <ul className="grid grid-cols-1 sm:grid-cols-3 gap-5 pt-4 border-t border-border">
              {t.story.pillars.map((pillar) => (
                <li key={pillar.title} className="space-y-1">
                  <h3 className="font-serif text-sm font-bold text-foreground">{pillar.title}</h3>
                  <p className="text-xs text-muted-foreground leading-snug">{pillar.desc}</p>
                </li>
              ))}
            </ul>
          </div>

          {/* Photo Showcase (5 cols) */}
          <div className="lg:col-span-5 space-y-3">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-border bg-muted">
              <img
                {...responsiveImg('images/products/hotel-bundle-2-{w}.webp', '(min-width: 1280px) 520px, (min-width: 1024px) 40vw, 100vw')}
                width={960}
                height={720}
                alt={isArabic ? 'منتجات ورق ريفايف على طاولة الورشة' : 'Revive paper products on the workshop table'}
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
