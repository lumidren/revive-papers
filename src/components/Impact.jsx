import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { ArrowUpRight } from 'lucide-react';

export const Impact = () => {
  const { t, lang } = useLanguage();
  const isArabic = lang === 'ar';

  const esgText = isArabic
    ? 'أهلاً ريفايف، أحتاج أرقام الأثر البيئي لطلبنا لإضافتها في تقرير ESG.'
    : 'Hi Revive, I need impact figures for our order to include in an ESG report.';

  return (
    <section id="impact" className="py-16 sm:py-20 bg-card border-y border-border/80 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">

        <div className="max-w-3xl space-y-2">
          <span className="text-xs font-bold uppercase tracking-widest text-primary">
            {t.impact.eyebrow}
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground">
            {t.impact.title}
          </h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            {t.impact.description}
          </p>
        </div>

        <dl className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-8">
          {t.impact.metrics.map((metric) => (
            <div key={metric.title} className="border-t-2 border-primary/70 pt-4">
              <dd className="font-serif text-2xl sm:text-3xl font-bold text-foreground">{metric.value}</dd>
              <dt className="text-sm font-semibold text-foreground mt-1">{metric.title}</dt>
              <dd className="text-xs text-muted-foreground mt-1 leading-snug">{metric.desc}</dd>
            </div>
          ))}
        </dl>

        <p className="text-sm text-muted-foreground">
          {t.impact.whatsappCertificateText}{' '}
          <a
            href={`https://wa.me/201202386180?text=${encodeURIComponent(esgText)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-semibold text-primary hover:underline"
          >
            {isArabic ? 'اسألنا على واتساب' : 'Ask us on WhatsApp'}
            <ArrowUpRight className="w-3.5 h-3.5 rtl:-scale-x-100" />
          </a>
        </p>

      </div>
    </section>
  );
};
