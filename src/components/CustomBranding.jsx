import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { responsiveImg } from '../utils/images';
import { MessageSquare } from 'lucide-react';

export const CustomBranding = () => {
  const { t, lang } = useLanguage();

  const handleSendLogoWhatsApp = () => {
    const isArabic = lang === 'ar';
    const text = isArabic
      ? `أهلاً ريفايف، أود إرسال شعارنا للحصول على بروفة رقمية على ورقكم.`
      : `Hi Revive, I would like to send our logo for a digital proof on your paper.`;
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

        {/* Finishes */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {t.custom.finishes.map((finish, i) => (
            <div
              key={i}
              className="bg-card rounded-2xl border border-border overflow-hidden flex flex-col"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-muted">
                <img
                  {...responsiveImg(finish.image, '(min-width: 1280px) 400px, (min-width: 768px) 33vw, 100vw')}
                  width={640}
                  height={400}
                  alt={finish.title}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>

              <div className="p-5 space-y-1.5">
                <h3 className="font-serif text-lg font-bold text-foreground">{finish.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{finish.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Send Logo WhatsApp Callout */}
        <div className="p-6 sm:p-8 rounded-2xl bg-primary text-primary-foreground flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center sm:text-start max-w-xl">
            <h3 className="font-serif text-2xl sm:text-3xl font-bold">
              {t.custom.ctaTitle}
            </h3>
            <p className="text-xs sm:text-sm text-primary-foreground/80 leading-relaxed">
              {t.custom.ctaSubtitle}
            </p>
          </div>

          <button
            onClick={handleSendLogoWhatsApp}
            className="px-8 py-3.5 rounded-full bg-accent text-accent-foreground font-bold text-xs sm:text-sm hover:bg-accent-200 transition-colors flex items-center gap-2 shrink-0"
          >
            <MessageSquare className="w-4 h-4 text-primary" />
            <span>{t.custom.ctaBtn}</span>
          </button>
        </div>

      </div>
    </section>
  );
};
