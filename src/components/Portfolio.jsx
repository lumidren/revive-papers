import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { responsiveImg } from '../utils/images';
import { ArrowUpRight } from 'lucide-react';

export const Portfolio = () => {
  const { t, lang, isRTL } = useLanguage();

  return (
    <section id="portfolio" className="py-16 sm:py-20 bg-card border-y border-border/80 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header */}
        <div className="max-w-3xl space-y-2">
          <span className="text-xs font-bold uppercase tracking-widest text-primary">
            {t.portfolio.eyebrow}
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground">
            {t.portfolio.title}
          </h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            {t.portfolio.description}
          </p>
        </div>

        {/* 3 Showcase Projects */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {t.portfolio.projects.map((proj, i) => (
            <div
              key={i}
              className="bg-background rounded-3xl border border-border overflow-hidden hover:shadow-paper-lg transition-all group flex flex-col justify-between"
            >
              <div>
                <div className="relative aspect-[16/10] overflow-hidden bg-muted">
                  <img
                    {...responsiveImg(proj.image, '(min-width: 1280px) 400px, (min-width: 768px) 33vw, 100vw')}
                    width={640}
                    height={400}
                    alt={proj.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-[10px] font-bold bg-background/90 text-foreground backdrop-blur-md">
                    {proj.category}
                  </span>
                </div>

                <div className="p-5 space-y-2">
                  <h3 className="font-serif text-lg font-bold text-foreground group-hover:text-primary transition-colors">
                    {proj.name}
                  </h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {proj.desc}
                  </p>
                </div>
              </div>

              <div className="px-5 pb-5">
                <a
                  href={`https://wa.me/201202386180?text=Hi%20Revive%2C%20I%20saw%20your%20work%20for%20${encodeURIComponent(proj.name)}%20and%20want%20something%20similar.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline"
                >
                  <span>{lang === 'ar' ? 'طلب مواصفات مشابهة' : 'Inquire for similar project'}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
