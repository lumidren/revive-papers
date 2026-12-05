import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { ArrowRight, MessageSquare } from 'lucide-react';
import { PRODUCTS_PAGE_HREF } from '../utils/links';

export const Hero = () => {
  const { t, isRTL } = useLanguage();

  return (
    <section className="relative pt-12 sm:pt-20 pb-16 overflow-hidden">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-3xl mx-auto text-center space-y-8">

          {/* Headline with unskewed Arabic styling */}
          <div className="space-y-2">
            <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl font-extrabold text-foreground tracking-tight leading-[1.1]">
              <span className="block">{t.hero.titleLine1}</span>
              <span className={`block text-primary ${isRTL ? 'font-bold not-italic' : 'italic font-normal'}`}>
                {t.hero.titleLine2}
              </span>
            </h1>
          </div>

          {/* Subtitle */}
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto font-sans">
            {t.hero.description}
          </p>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-2">
            <a
              href={PRODUCTS_PAGE_HREF}
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-primary text-primary-foreground font-bold text-sm sm:text-base hover:bg-primary-700 transition-colors flex items-center justify-center gap-2"
            >
              <span>{t.hero.ctaPrimary}</span>
              <ArrowRight className="w-4 h-4 rtl:rotate-180" />
            </a>

            <a
              href="https://wa.me/201202386180?text=Hello%20Revive%2C%20I%20am%20interested%20in%20your%20handcrafted%20paper%20products."
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-8 py-4 rounded-full border-2 border-primary text-primary font-bold text-sm sm:text-base hover:bg-primary/5 transition-all flex items-center justify-center gap-2"
            >
              <MessageSquare className="w-4 h-4 text-accent" />
              <span>{t.hero.ctaSecondary}</span>
            </a>
          </div>

          {/* Key facts */}
          <dl className="pt-8 grid grid-cols-2 sm:grid-cols-4 gap-x-4 gap-y-6 border-t border-border/80 text-center">
            {t.hero.stats.map((stat) => (
              <div key={stat.label}>
                <dt className="sr-only">{stat.label}</dt>
                <dd className="font-serif text-xl sm:text-2xl font-bold text-foreground">{stat.value}</dd>
                <dd className="text-xs text-muted-foreground mt-1 leading-snug">{stat.label}</dd>
              </div>
            ))}
          </dl>

        </div>
      </div>
    </section>
  );
};
