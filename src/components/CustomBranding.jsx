import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { responsiveImg } from '../utils/images';
import { Sparkles, MessageSquare, CheckCircle2 } from 'lucide-react';

export const CustomBranding = () => {
  const { t, lang, isRTL } = useLanguage();

  const handleSendLogoWhatsApp = () => {
    const isArabic = lang === 'ar';
    const text = isArabic
      ? `أهلاً ريفايف! 🎨 أود إرسال شعار شركتي لمعاينة شكله مطبوعاً أو محفوراً بالحفر الغائر على ورقكم المستدام.`
      : `Hi Revive! 🎨 I would like to send our brand logo to preview how it looks debossed / printed on your handcrafted paper.`;
    window.open(`https://wa.me/201202386180?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <section id="custom" className="py-16 sm:py-20 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header */}
        <div className="max-w-3xl space-y-2">
          <span className="text-xs font-bold uppercase tracking-widest text-primary">
            {t.custom.eyebrow}
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground">
            {t.custom.title}
          </h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            {t.custom.description}
          </p>
        </div>

        {/* 3 Visual Finishes Cards with Real Photos */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {t.custom.finishes.map((finish, i) => (
            <div
              key={i}
              className="bg-card rounded-3xl border border-border overflow-hidden shadow-paper hover:shadow-paper-lg transition-all flex flex-col justify-between group"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-muted">
                <img
                  {...responsiveImg(finish.image, '(min-width: 1280px) 400px, (min-width: 768px) 33vw, 100vw')}
                  width={640}
                  height={400}
                  alt={finish.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-[10px] font-bold bg-primary text-primary-foreground shadow-sm">
                  {finish.badge}
                </span>
                <span className="absolute top-3 right-3 px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-background/90 text-foreground">
                  0{i + 1}
                </span>
              </div>

              <div className="p-6 space-y-2 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-serif text-lg font-bold text-foreground group-hover:text-primary transition-colors">
                    {finish.title}
                  </h3>
                  <p className="text-xs text-muted-foreground leading-relaxed mt-1.5">
                    {finish.desc}
                  </p>
                </div>

                <div className="pt-3 border-t border-border/60 flex items-center gap-1.5 text-[11px] font-semibold text-primary">
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                  <span>{lang === 'ar' ? 'متاح للتنفيذ على جميع المنتجات' : 'Available across all product packaging'}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Send Logo WhatsApp Callout */}
        <div className="p-8 sm:p-10 rounded-3xl bg-primary text-primary-foreground flex flex-col sm:flex-row items-center justify-between gap-6 shadow-paper">
          <div className="space-y-2 text-center sm:text-left max-w-xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-accent text-primary text-xs font-bold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{lang === 'ar' ? 'معاينة مجانية لشعارك' : 'Free Digital Proof'}</span>
            </div>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold">
              {t.custom.ctaTitle}
            </h3>
            <p className="text-xs sm:text-sm text-primary-foreground/80 leading-relaxed">
              {t.custom.ctaSubtitle}
            </p>
          </div>

          <button
            onClick={handleSendLogoWhatsApp}
            className="px-8 py-3.5 rounded-full bg-accent text-accent-foreground font-bold text-xs sm:text-sm hover:bg-accent-200 transition-all shadow-paper flex items-center gap-2 shrink-0 active:scale-95"
          >
            <MessageSquare className="w-4 h-4 text-primary" />
            <span>{t.custom.ctaBtn}</span>
          </button>
        </div>

      </div>
    </section>
  );
};
