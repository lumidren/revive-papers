import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { responsiveImg } from '../utils/images';
import { Globe2, Users, Sparkles, CheckCircle2 } from 'lucide-react';

export const Story = () => {
  const { t, lang, isRTL } = useLanguage();

  const pillarIcons = [
    <Globe2 className="w-5 h-5 text-primary" />,
    <Users className="w-5 h-5 text-amber-800" />,
    <Sparkles className="w-5 h-5 text-accent-foreground" />
  ];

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
          <div className="lg:col-span-7 space-y-5 text-xs sm:text-sm text-foreground/80 leading-relaxed">
            <p className="p-4 rounded-2xl bg-background border border-border">
              {t.story.p1}
            </p>
            <p className="p-4 rounded-2xl bg-background border border-border">
              {t.story.p2}
            </p>

            {/* 3 Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
              {t.story.pillars.map((pillar, i) => (
                <div key={i} className="p-4 rounded-xl bg-background border border-border space-y-2">
                  <div className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center">
                    {pillarIcons[i]}
                  </div>
                  <h4 className="font-serif text-xs font-bold text-foreground">
                    {pillar.title}
                  </h4>
                  <p className="text-[11px] text-muted-foreground leading-snug">
                    {pillar.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Photo Showcase (5 cols) */}
          <div className="lg:col-span-5 space-y-3">
            <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-paper border border-border bg-muted">
              <img
                {...responsiveImg('https://images.unsplash.com/photo-1586075010923-2dd4570fb338?auto=format&fit=crop&w=800&q=80', '(min-width: 1280px) 520px, (min-width: 1024px) 40vw, 100vw', [400, 640, 1040])}
                width={1040}
                height={780}
                alt="Handcrafted Paper in Egypt"
                className="w-full h-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <div className="absolute bottom-4 inset-x-4 text-white text-xs space-y-0.5">
                <span className="font-serif font-bold text-sm block">Green Sharm Initiative</span>
                <span className="text-[11px] text-white/80">Empowering Bedouin women craftswomen in South Sinai</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
