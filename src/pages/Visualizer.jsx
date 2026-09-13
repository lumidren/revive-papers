import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { MockupCanvas } from '../components/MockupCanvas';
import { Sparkles, Layers, ShieldCheck, Palette, ArrowRight } from 'lucide-react';

export const Visualizer = () => {
  const { lang, t, isRTL } = useLanguage();
  const isArabic = lang === 'ar';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-16">
      
      {/* Header */}
      <div className="max-w-3xl space-y-3">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-accent text-primary text-xs font-bold uppercase tracking-wider">
          <Sparkles className="w-3.5 h-3.5" />
          <span>{isArabic ? 'استوديو التصميم التفاعلي ٢٠٢٦' : 'Interactive 2026 Mockup Studio'}</span>
        </div>
        <h1 className="font-serif text-4xl sm:text-5xl font-bold text-foreground">
          {t.visualizer.title}
        </h1>
        <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
          {t.visualizer.subtitle}
        </p>
      </div>

      {/* Main Interactive Studio */}
      <MockupCanvas />

      {/* Artisan Finishes Explanation Grid */}
      <div className="space-y-6 pt-4">
        <h3 className="font-serif text-2xl font-bold text-foreground text-center">
          {isArabic ? 'تقنيات التشطيب الحرفي المتاحة' : 'Artisanal Finishing Techniques Available in Cairo'}
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          
          <div className="bg-card rounded-2xl p-5 border border-border space-y-2">
            <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center font-bold text-xs">
              01
            </div>
            <h4 className="font-serif text-base font-bold text-foreground">
              {isArabic ? 'الحفر الغائر (Blind Deboss)' : 'Blind Letterpress Deboss'}
            </h4>
            <p className="text-xs text-muted-foreground leading-relaxed">
              {isArabic
                ? 'ضغط ميكانيكي بقوالب نحاسية محفورة خصيصاً لشعارك، يبرز ملمس ألياف الورق دون استخدام أي أحبار.'
                : 'Deep mechanical impression using custom brass dies that celebrate paper tooth without synthetic inks.'}
            </p>
          </div>

          <div className="bg-card rounded-2xl p-5 border border-border space-y-2">
            <div className="w-8 h-8 rounded-lg bg-accent/30 text-amber-900 flex items-center justify-center font-bold text-xs">
              02
            </div>
            <h4 className="font-serif text-base font-bold text-foreground">
              {isArabic ? 'البصمة الذهبية (Hot Foil)' : 'Metallic Hot Foil Stamping'}
            </h4>
            <p className="text-xs text-muted-foreground leading-relaxed">
              {isArabic
                ? 'رقائق ذهبية أو نحاسية حرارية تعكس الضوء برقي شديد فوق الورق الخام غير المبيض.'
                : 'Lustrous gold and antique copper leaf stamping that creates radiant contrast against raw matte fibers.'}
            </p>
          </div>

          <div className="bg-card rounded-2xl p-5 border border-border space-y-2">
            <div className="w-8 h-8 rounded-lg bg-stone-200 text-stone-800 flex items-center justify-center font-bold text-xs">
              03
            </div>
            <h4 className="font-serif text-base font-bold text-foreground">
              {isArabic ? 'الحواف الريشية (Deckle Edge)' : 'Hand-Torn Deckle Edges'}
            </h4>
            <p className="text-xs text-muted-foreground leading-relaxed">
              {isArabic
                ? 'حواف معتقة غير منتظمة تصب يدوياً ورقة بورقة في أحواض الغمر التراثية.'
                : 'Feathered organic edges formed sheet-by-sheet in authentic traditional water vat molds.'}
            </p>
          </div>

          <div className="bg-card rounded-2xl p-5 border border-border space-y-2">
            <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold text-xs">
              04
            </div>
            <h4 className="font-serif text-base font-bold text-foreground">
              {isArabic ? 'أحبار الصويا النباتية' : 'Botanical Soy-Based Inks'}
            </h4>
            <p className="text-xs text-muted-foreground leading-relaxed">
              {isArabic
                ? 'أحبار نقية مستخلصة من زيوت النباتات والصويا، غير سامة ولا تعيق التحلل العضوي للورق.'
                : 'Zero petroleum pigments. 100% biodegradable vegetable inks that dissolve harmlessly back into the earth.'}
            </p>
          </div>

        </div>
      </div>

    </div>
  );
};
