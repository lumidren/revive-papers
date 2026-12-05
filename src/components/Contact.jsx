import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { MessageSquare, MapPin, Instagram } from 'lucide-react';

export const Contact = () => {
  const { t, lang } = useLanguage();
  const isArabic = lang === 'ar';

  return (
    <section id="contact" className="py-16 sm:py-20 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">

        <div className="max-w-3xl space-y-2">
          <span className="text-xs font-bold uppercase tracking-widest text-primary">
            {t.contact.eyebrow}
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground">
            {t.contact.title}
          </h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            {t.contact.description}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          {/* WhatsApp */}
          <div className="p-6 rounded-2xl bg-card border-2 border-primary/40 flex flex-col justify-between gap-5">
            <div className="space-y-2">
              <h3 className="flex items-center gap-2 font-serif text-lg font-bold text-foreground">
                <MessageSquare className="w-5 h-5 text-primary" />
                WhatsApp
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {isArabic ? 'لعروض الأسعار وإرسال الشعار والطلبات.' : 'For quotes, logo proofs and orders.'}
              </p>
              <p className="font-mono text-sm font-bold text-primary" dir="ltr">{t.brand.phone}</p>
            </div>
            <a
              href={t.brand.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3 px-4 rounded-xl bg-primary text-primary-foreground text-sm font-bold hover:bg-primary-700 transition-colors text-center"
            >
              {t.contact.ctaBtn}
            </a>
          </div>

          {/* Location and hours */}
          <div className="p-6 rounded-2xl bg-card border border-border space-y-2">
            <h3 className="flex items-center gap-2 font-serif text-lg font-bold text-foreground">
              <MapPin className="w-5 h-5 text-primary" />
              {isArabic ? 'الورش' : 'Workshops'}
            </h3>
            <ul className="space-y-1 text-sm text-muted-foreground">
              <li>{isArabic ? 'القاهرة: المعادي والقاهرة الجديدة' : 'Cairo: Maadi & New Cairo'}</li>
              <li>{isArabic ? 'جنوب سيناء: شرم الشيخ (مبادرة شرم الخضراء)' : 'South Sinai: Sharm El Sheikh (Green Sharm)'}</li>
            </ul>
            <p className="pt-3 mt-3 border-t border-border text-sm text-muted-foreground">{t.contact.hours}</p>
          </div>

          {/* Instagram */}
          <div className="p-6 rounded-2xl bg-card border border-border flex flex-col justify-between gap-5">
            <div className="space-y-2">
              <h3 className="flex items-center gap-2 font-serif text-lg font-bold text-foreground">
                <Instagram className="w-5 h-5 text-primary" />
                Instagram
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {isArabic ? 'صور وفيديوهات من الورشة وأحدث الطلبات.' : 'Photos and videos from the workshop and recent orders.'}
              </p>
              <p className="font-mono text-sm font-bold text-primary" dir="ltr">{t.brand.instagramHandle}</p>
            </div>
            <a
              href={t.brand.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3 px-4 rounded-xl border border-border text-foreground text-sm font-bold hover:bg-muted transition-colors text-center"
            >
              {isArabic ? 'افتح انستجرام' : 'Open Instagram'}
            </a>
          </div>

        </div>

        <p className="text-sm text-muted-foreground">
          <span className="font-semibold text-foreground">{t.contact.paymentsTitle}</span>{' '}
          {t.contact.payments.join(' · ')}
        </p>

      </div>
    </section>
  );
};
