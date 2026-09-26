import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Sparkles, MessageSquare, SunMedium, Layers, CheckCircle2 } from 'lucide-react';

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

        {/* 3 Finishes Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {t.custom.finishes.map((finish, i) => (
            <div
              key={i}
              className="p-6 rounded-2xl bg-card border border-border space-y-3 shadow-xs hover:border-primary/40 transition-colors"
            >
              <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary font-mono text-xs font-bold flex items-center justify-center">
                0{i + 1}
              </div>
              <h3 className="font-serif text-base font-bold text-foreground">
                {finish.title}
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {finish.desc}
              </p>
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
