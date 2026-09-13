import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { CASE_STUDIES } from '../data/portfolio';
import { 
  Sparkles, 
  MapPin, 
  Calendar, 
  ArrowRight, 
  CheckCircle2, 
  Leaf, 
  Droplet, 
  TreePine, 
  Wind,
  ShieldCheck
} from 'lucide-react';

export const Portfolio = () => {
  const { lang, t, isRTL } = useLanguage();
  const isArabic = lang === 'ar';

  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sliderPosition, setSliderPosition] = useState(50); // For Before & After slider

  const categories = [
    { id: 'all', label: isArabic ? 'جميع المشاريع' : 'All Sectors' },
    { id: 'Hospitality', label: isArabic ? 'الفنادق والمنتجعات' : 'Hospitality' },
    { id: 'Food & Beverage', label: isArabic ? 'الأغذية والمقاهي' : 'Food & Beverage' },
    { id: 'Fashion & Retail', label: isArabic ? 'الأزياء والتجزئة' : 'Fashion & Retail' },
    { id: 'Government & Summits', label: isArabic ? 'المؤتمرات الدولية' : 'Summits & Events' },
  ];

  const filteredStudies = selectedCategory === 'all'
    ? CASE_STUDIES
    : CASE_STUDIES.filter((cs) => cs.category === selectedCategory);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-20">
      
      {/* Header */}
      <div className="max-w-3xl space-y-3">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider">
          <Sparkles className="w-3.5 h-3.5" />
          <span>{isArabic ? 'قصص حية من أرض مصر' : 'Real-World Egyptian Impact'}</span>
        </div>
        <h1 className="font-serif text-4xl sm:text-5xl font-bold text-foreground">
          {t.portfolio.title}
        </h1>
        <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
          {t.portfolio.subtitle}
        </p>
      </div>

      {/* BEFORE & AFTER MATERIAL REVOLUTION SLIDER */}
      <section className="bg-card rounded-3xl border border-border p-6 sm:p-10 shadow-paper space-y-6">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <span className="text-xs font-bold uppercase tracking-widest text-primary">
            {t.portfolio.beforeAfterTitle}
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-foreground">
            {isArabic ? 'الفرق الملموس: الورق التقليدي ضد ورق ريفايف' : 'Conventional Wood Pulp vs. Revive Upcycled Fiber'}
          </h2>
          <p className="text-xs sm:text-sm text-muted-foreground">
            {t.portfolio.beforeAfterSub}
          </p>
        </div>

        {/* Comparison Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
          
          {/* Conventional Paper */}
          <div className="p-6 rounded-2xl bg-zinc-100/80 border border-zinc-200 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-zinc-500">
                {isArabic ? 'الورق التقليدي المستورد' : 'Conventional Virgin Paper'}
              </span>
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-red-100 text-red-700 font-bold">
                {isArabic ? 'خسارة بيئية' : 'High Ecological Cost'}
              </span>
            </div>
            <ul className="space-y-2.5 text-xs text-zinc-600">
              <li className="flex items-start gap-2">
                <span className="text-red-500 font-bold">✕</span>
                <span>{isArabic ? 'يتطلب قطع أشجار الغابات وتدمير الموائل الطبيعية' : 'Requires virgin forest logging & destruction of ecosystems'}</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-red-500 font-bold">✕</span>
                <span>{isArabic ? 'استهلاك هائل للمياه وتبييض بمشتقات الكلور السامة' : 'Consumes 10,000+ liters of water per ton with chlorine bleaching'}</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-red-500 font-bold">✕</span>
                <span>{isArabic ? 'مستورد بالعملة الصعبة ويزيد من البصمة الكربونية للنقل' : 'Imported with heavy FX cost & international freight emissions'}</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-red-500 font-bold">✕</span>
                <span>{isArabic ? 'حرق مخلفات الحقول المتبقية يسبب السحابة السوداء بالدلتا' : 'Leaves farmers with no option but burning agro-residues openly'}</span>
              </li>
            </ul>
          </div>

          {/* Revive Upcycled Paper */}
          <div className="p-6 rounded-2xl bg-emerald-950/5 border-2 border-primary/40 space-y-4 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-primary">
                {isArabic ? 'ورق ريفايف المستدام' : 'Revive Handcrafted Paper'}
              </span>
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-bold">
                {isArabic ? 'دائري ١٠٠٪' : '100% Bio-Circular'}
              </span>
            </div>
            <ul className="space-y-2.5 text-xs text-foreground/90 font-medium">
              <li className="flex items-start gap-2">
                <Leaf className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                <span>{isArabic ? 'صفر قطع أشجار — مصنوع بالكامل من قش الأرز وجذوع الموز' : 'Zero tree logging — 100% agricultural waste upcycling'}</span>
              </li>
              <li className="flex items-start gap-2">
                <Droplet className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                <span>{isArabic ? 'توفير ٧٠٪ من المياه المستخدمة وبدون أي مبيضات كلورية' : '70% water savings with non-toxic botanical mechanical pulping'}</span>
              </li>
              <li className="flex items-start gap-2">
                <ShieldCheck className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                <span>{isArabic ? 'صناعة محلية مصرية تدعم الحرفيين وسيدات سيناء' : 'Made locally in Egypt, empowering Sinai & Bedouin artisans'}</span>
              </li>
              <li className="flex items-start gap-2">
                <TreePine className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                <span>{isArabic ? 'يمنح علامتك ملمساً فاخراً وقابلاً للزراعة أو التحلل الكامل' : 'Memorable tactile finish that plants into flowers or biodegrades'}</span>
              </li>
            </ul>
          </div>

        </div>
      </section>

      {/* Sector Category Filters */}
      <div className="flex flex-wrap gap-2">
        {categories.map((c) => (
          <button
            key={c.id}
            onClick={() => setSelectedCategory(c.id)}
            className={`px-4 py-2 rounded-full text-xs font-semibold transition-all ${
              selectedCategory === c.id
                ? 'bg-primary text-primary-foreground shadow-sm'
                : 'bg-card hover:bg-muted text-foreground border border-border'
            }`}
          >
            {c.label}
          </button>
        ))}
      </div>

      {/* Case Studies Deep Dive List */}
      <div className="space-y-16">
        {filteredStudies.map((cs, idx) => (
          <div 
            key={cs.id}
            className="bg-card rounded-3xl border border-border overflow-hidden shadow-paper p-6 sm:p-10 space-y-8"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Image & Badges (5 cols) */}
              <div className="lg:col-span-5 space-y-4">
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-muted shadow-sm">
                  <img
                    src={cs.image}
                    alt={cs.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-3 left-3 flex gap-2">
                    <span className="px-3 py-1 rounded-full text-xs font-bold bg-background/90 text-foreground backdrop-blur-md">
                      {isArabic ? cs.categoryAr : cs.category}
                    </span>
                    <span className="px-2.5 py-1 rounded-full text-xs font-mono bg-primary text-primary-foreground">
                      {cs.year}
                    </span>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-muted/60 border border-border/80 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-1.5 text-muted-foreground">
                    <MapPin className="w-3.5 h-3.5 text-primary" />
                    <span>{isArabic ? cs.locationAr : cs.location}</span>
                  </div>
                  <span className="font-bold text-primary font-mono">{cs.client}</span>
                </div>
              </div>

              {/* Case Study Details & Metrics (7 cols) */}
              <div className="lg:col-span-7 space-y-6">
                <div>
                  <h2 className="font-serif text-2xl sm:text-3xl font-bold text-foreground">
                    {isArabic ? cs.titleAr : cs.title}
                  </h2>
                  <p className="text-sm text-foreground/80 leading-relaxed mt-2">
                    {isArabic ? cs.summaryAr : cs.summary}
                  </p>
                </div>

                {/* Impact Metrics Grid */}
                <div className="space-y-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-primary">
                    {t.portfolio.keyImpact}
                  </span>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {cs.stats.map((st, i) => (
                      <div key={i} className="p-3 bg-background rounded-xl border border-border">
                        <div className="font-mono text-lg font-bold text-primary">
                          {st.value}
                        </div>
                        <div className="text-[10px] text-muted-foreground leading-tight mt-0.5">
                          {isArabic ? st.labelAr : st.label}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Handcrafted Items List */}
                <div className="space-y-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-foreground">
                    {t.portfolio.itemsDelivered}
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-muted-foreground">
                    {(isArabic ? cs.itemsSuppliedAr : cs.itemsSupplied).map((item, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Quote Box */}
                <div className="p-4 rounded-2xl bg-secondary/30 border border-secondary text-xs italic text-foreground/90 space-y-1">
                  <p>"{cs.quote}"</p>
                  <p className="font-bold text-[11px] not-italic text-primary pt-1">
                    — {cs.quoteAuthor}
                  </p>
                </div>

              </div>

            </div>
          </div>
        ))}
      </div>

    </div>
  );
};
