import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Leaf, Droplet, TreePine, Recycle, FileCheck2, ArrowRight } from 'lucide-react';

export const Impact = () => {
  const { t, lang, isRTL } = useLanguage();

  const metricIcons = [
    <Leaf className="w-5 h-5 text-amber-700" />,
    <Droplet className="w-5 h-5 text-sky-600" />,
    <TreePine className="w-5 h-5 text-green-700" />,
    <Recycle className="w-5 h-5 text-primary" />
  ];

  const handleRequestCertificate = () => {
    const isArabic = lang === 'ar';
    const text = isArabic
      ? `أهلاً ريفايف! 🌿 أود الاستفسار عن الحصول على شهادة الأثر البيئي الرسمية (Official ESG Sustainability Certificate) لشركتنا عند طلب كميات من الورق المستدام.`
      : `Hi Revive! 🌿 I would like to inquire about receiving an Official ESG Sustainability Certificate for our enterprise packaging order.`;
    window.open(`https://wa.me/201202386180?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <section id="impact" className="py-16 sm:py-20 bg-card border-y border-border/80 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Section Header */}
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

        {/* 4 Core Metrics Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {t.impact.metrics.map((metric, i) => (
            <div
              key={i}
              className="p-6 rounded-2xl bg-background border border-border space-y-3 flex flex-col justify-between"
            >
              <div className="w-10 h-10 rounded-xl bg-muted flex items-center justify-center">
                {metricIcons[i]}
              </div>
              <div>
                <div className="font-mono text-2xl sm:text-3xl font-extrabold text-foreground">
                  {metric.value}
                </div>
                <h4 className="text-xs font-bold text-primary mt-1">
                  {metric.title}
                </h4>
                <p className="text-[11px] text-muted-foreground mt-0.5 leading-snug">
                  {metric.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* ESG Certificate Banner */}
        <div className="p-6 rounded-2xl bg-emerald-950/5 border border-primary/20 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-center sm:text-left">
            <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0">
              <FileCheck2 className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs sm:text-sm font-bold text-foreground">
                {t.impact.whatsappCertificateText}
              </p>
              <p className="text-[11px] text-muted-foreground">
                {lang === 'ar' ? 'تقرير رسمي بالأرقام موثق لإدراجه في ملفات الاستدامة للشركات' : 'Audited carbon and waste diversion documentation for annual filings'}
              </p>
            </div>
          </div>

          <button
            onClick={handleRequestCertificate}
            className="px-5 py-2.5 rounded-full bg-primary text-primary-foreground text-xs font-bold hover:bg-primary-700 transition-colors shrink-0 shadow-sm flex items-center gap-1.5 active:scale-95"
          >
            <span>{lang === 'ar' ? 'طلب التقرير' : 'Inquire on WhatsApp'}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </section>
  );
};
