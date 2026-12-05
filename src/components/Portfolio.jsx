import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { responsiveImg } from '../utils/images';
import { ArrowUpRight } from 'lucide-react';

export const Portfolio = () => {
  const { t } = useLanguage();

  return (
    <section id="portfolio" className="py-16 sm:py-20 bg-card border-y border-border/80 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">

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

        {/* Real orders, photographed in the workshop */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {t.portfolio.projects.map((proj) => (
            <article key={proj.image} className="bg-background rounded-2xl border border-border overflow-hidden flex flex-col">
              <div className="aspect-[4/3] overflow-hidden bg-muted">
                <img
                  {...responsiveImg(proj.image, '(min-width: 1280px) 400px, (min-width: 768px) 33vw, 100vw')}
                  width={960}
                  height={720}
                  alt={proj.name}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>

              <div className="p-5 space-y-1.5 flex-1">
                <p className="text-xs font-semibold text-primary">{proj.category}</p>
                <h3 className="font-serif text-lg font-bold text-foreground">{proj.name}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{proj.desc}</p>
              </div>

              <div className="px-5 pb-5">
                <a
                  href={`https://wa.me/201202386180?text=${encodeURIComponent(t.portfolio.inquireMessage.replace('{name}', proj.name))}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline"
                >
                  <span>{t.portfolio.inquire}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 rtl:-scale-x-100" />
                </a>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
};
