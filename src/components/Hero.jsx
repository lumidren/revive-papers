import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Leaf, ArrowRight, MessageSquare, Sparkles } from 'lucide-react';

export const Hero = () => {
  const { t, lang, isRTL } = useLanguage();

  return (
    <section className="relative pt-12 sm:pt-20 pb-16 overflow-hidden">
      {/* Background ambient accents */}
      <div className="absolute top-0 right-1/4 w-80 h-80 bg-accent/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-3xl mx-auto text-center space-y-8">
          
          {/* Top Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-bold border border-primary/20 backdrop-blur-sm">
            <Leaf className="w-4 h-4 text-primary" />
            <span>{t.hero.badge}</span>
          </div>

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
              href="#products"
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-primary text-primary-foreground font-bold text-sm sm:text-base hover:bg-primary-700 transition-all shadow-paper-lg flex items-center justify-center gap-2 group active:scale-95"
            >
              <span>{t.hero.ctaPrimary}</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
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

          {/* Quick Stats Ribbon */}
          <div className="pt-10 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 border-t border-border/80 text-center">
            {t.hero.stats.map((stat, i) => (
              <div key={i} className="p-3 bg-card/80 backdrop-blur-sm rounded-2xl border border-border/60">
                <div className="font-mono text-xl sm:text-2xl font-extrabold text-primary">
                  {stat.value}
                </div>
                <div className="text-[11px] font-semibold text-muted-foreground mt-0.5">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};
