import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { MessageSquare, MapPin, Clock, Phone, Layers, ArrowRight, Instagram, CreditCard } from 'lucide-react';

export const Contact = () => {
  const { t, lang, isRTL } = useLanguage();

  return (
    <section id="contact" className="py-16 sm:py-20 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header */}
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

        {/* Contact Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* WhatsApp Direct Card */}
          <div className="p-6 rounded-3xl bg-emerald-950/5 border-2 border-primary/40 space-y-4 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center">
                <MessageSquare className="w-5 h-5 text-emerald-700" />
              </div>
              <h3 className="font-serif text-lg font-bold text-foreground">
                WhatsApp Studio
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {lang === 'ar' ? 'أسرع طريقة للحصول على عرض سعر فوري أو إرسال الشعار للتنفيذ.' : 'Direct chat with our production team for instant quotes and proofing.'}
              </p>
              <div className="font-mono text-sm font-bold text-primary">
                +20 120 238 6180
              </div>
            </div>

            <a
              href="https://wa.me/201202386180"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3 px-4 rounded-xl bg-primary text-primary-foreground text-xs font-bold hover:bg-primary-700 transition-colors flex items-center justify-center gap-2 shadow-sm"
            >
              <MessageSquare className="w-4 h-4 text-accent" />
              <span>{t.contact.ctaBtn}</span>
            </a>
          </div>

          {/* Location & Studios */}
          <div className="p-6 rounded-3xl bg-card border border-border space-y-4">
            <div className="w-10 h-10 rounded-2xl bg-muted flex items-center justify-center text-primary">
              <MapPin className="w-5 h-5" />
            </div>
            <h3 className="font-serif text-lg font-bold text-foreground">
              {lang === 'ar' ? 'مقر الاستوديو والمطابع' : 'Studios & Workshops'}
            </h3>
            <div className="space-y-2 text-xs text-muted-foreground">
              <p className="font-semibold text-foreground">{t.contact.location}</p>
              <p>{lang === 'ar' ? '• ورشة القاهرة: المعادي والقاهرة الجديدة' : '• Cairo Hub: Maadi & New Cairo'}</p>
              <p>{lang === 'ar' ? '• معمل سيناء: شرم الشيخ (مبادرة شرم الخضراء)' : '• Sinai Workshop: Sharm El Sheikh (Green Sharm)'}</p>
            </div>
            <div className="pt-2 text-xs text-muted-foreground flex items-center gap-2 border-t border-border">
              <Clock className="w-4 h-4 text-primary shrink-0" />
              <span>{t.contact.hours}</span>
            </div>
          </div>

          {/* Instagram & Swatch Kit Order */}
          <div className="p-6 rounded-3xl bg-accent/20 border border-accent/40 space-y-4 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-2xl bg-accent text-accent-foreground flex items-center justify-center">
                <Instagram className="w-5 h-5 text-pink-700" />
              </div>
              <h3 className="font-serif text-lg font-bold text-foreground">
                Instagram Studio
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {lang === 'ar' 
                  ? 'شاهد فيديوهات عملية التصنيع اليدوي ونماذج حية لأحدث علب الهدايا وكروت البذور.'
                  : 'Follow our daily papermaking process and recent packaging highlights in Egypt.'}
              </p>
              <a
                href={t.brand.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-xs font-bold text-primary hover:underline block"
              >
                {t.brand.instagramHandle}
              </a>
            </div>

            <a
              href={t.brand.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3 px-4 rounded-xl bg-pink-700 text-white text-xs font-bold hover:bg-pink-800 transition-colors flex items-center justify-center gap-2 shadow-sm"
            >
              <Instagram className="w-4 h-4" />
              <span>{lang === 'ar' ? 'متابعة الحساب على انستجرام' : 'Visit @revive_papers'}</span>
            </a>
          </div>

        </div>

        {/* Accepted Payment Methods in Egypt */}
        <div className="p-6 rounded-3xl bg-card border border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0">
              <CreditCard className="w-4 h-4" />
            </div>
            <span className="text-xs sm:text-sm font-bold text-foreground">
              {t.contact.paymentsTitle}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {t.contact.payments.map((pm, i) => (
              <span
                key={i}
                className="px-3.5 py-1.5 rounded-full text-xs font-medium bg-muted text-foreground border border-border/80"
              >
                {pm}
              </span>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
