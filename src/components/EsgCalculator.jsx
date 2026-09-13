import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { 
  Leaf, 
  Droplet, 
  CloudRain, 
  TreePine, 
  FileCheck2, 
  ArrowRight, 
  Sparkles,
  TrendingUp
} from 'lucide-react';
import confetti from 'canvas-confetti';

export const EsgCalculator = () => {
  const { t, lang, isRTL } = useLanguage();
  const [units, setUnits] = useState(2500);

  // Dynamic lifecycle formulas
  const wasteKg = (units * 0.12).toFixed(1);
  const wasteTons = (units * 0.12 / 1000).toFixed(2);
  const waterLiters = Math.round(units * 4.5).toLocaleString();
  const co2Kg = Math.round(units * 0.18).toLocaleString();
  const treesSpared = Math.max(1, Math.floor(units / 450));

  const handleSliderChange = (e) => {
    const val = parseInt(e.target.value, 10);
    setUnits(val);
    if (val >= 25000 && val % 10000 === 0) {
      confetti({
        particleCount: 35,
        spread: 60,
        origin: { y: 0.8 },
        colors: ['#1b451e', '#e4d6ba', '#4ade80']
      });
    }
  };

  const setPreset = (val) => {
    setUnits(val);
    if (val >= 20000) {
      confetti({
        particleCount: 40,
        spread: 70,
        origin: { y: 0.8 },
        colors: ['#1b451e', '#e4d6ba', '#22c55e']
      });
    }
  };

  const handleRequestReport = () => {
    const isArabic = lang === 'ar';
    const message = isArabic
      ? `أهلاً ريفايف! 🌿 أود طلب تقرير استدامة بيئية رسمي (Official ESG Impact Report) لحجم طلب تقديري يبلغ ${units.toLocaleString()} قطعة.\n\n` +
        `الأثر المحسوب:\n` +
        `• إنقاذ ${units >= 10000 ? wasteTons + ' طن' : wasteKg + ' كجم'} من المخلفات الزراعية من الحرق\n` +
        `• توفير ${waterLiters} لتر مياه نقية\n` +
        `• منع ${co2Kg} كجم انبعاثات كربونية\n` +
        `• الحفاظ على ${treesSpared} شجرة كاملة النمو\n\n` +
        `برجاء إرسال تفاصيل الأسعار ونموذج التقرير المعتمد.`
      : `Hi Revive! 🌿 I'd like to request an Official ESG Impact Report for an estimated order of ${units.toLocaleString()} units.\n\n` +
        `Simulated Impact Metrics:\n` +
        `• Waste Diverted: ${units >= 10000 ? wasteTons + ' tons' : wasteKg + ' kg'}\n` +
        `• Clean Water Saved: ${waterLiters} Liters\n` +
        `• CO₂e Avoided: ${co2Kg} kg\n` +
        `• Trees Spared: ${treesSpared} Trees\n\n` +
        `Please provide details on pricing, verification credentials, and delivery.`;

    window.open(`https://wa.me/201202386180?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <section className="relative py-16 sm:py-24 bg-card rounded-3xl border-2 border-primary/20 p-6 sm:p-10 shadow-paper-lg overflow-hidden">
      {/* Background organic leaf blur */}
      <div className="absolute -top-24 -right-24 w-80 h-80 bg-accent/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-primary/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-4xl mx-auto space-y-10">
        
        {/* Header */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-primary" />
            <span>{t.esg.eyebrow}</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground">
            {t.esg.title}
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground max-w-xl mx-auto">
            {t.esg.description}
          </p>
        </div>

        {/* Volume Slider Section */}
        <div className="bg-background rounded-2xl p-6 sm:p-8 border border-border space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <label htmlFor="order-volume-slider" className="text-sm font-semibold text-foreground">
                {t.esg.sliderLabel}
              </label>
              <p className="text-xs text-muted-foreground mt-0.5">
                {lang === 'ar' ? 'اسحب المؤشر أو اختر من الكميات الشائعة' : 'Drag the slider or choose a quick preset'}
              </p>
            </div>
            
            <div className="flex items-baseline gap-2 bg-primary/5 px-4 py-2 rounded-xl border border-primary/20">
              <span className="font-mono text-3xl font-extrabold text-primary">
                {units.toLocaleString()}
              </span>
              <span className="text-xs font-semibold text-muted-foreground">
                {t.esg.units}
              </span>
            </div>
          </div>

          {/* Interactive Range Slider */}
          <div className="space-y-2">
            <input
              id="order-volume-slider"
              type="range"
              min="200"
              max="50000"
              step="100"
              value={units}
              onChange={handleSliderChange}
              className="w-full h-3 bg-muted rounded-lg appearance-none cursor-pointer accent-primary focus:outline-none"
              aria-label="Order volume slider"
            />
            <div className="flex justify-between text-[11px] text-muted-foreground font-mono">
              <span>200</span>
              <span>10,000</span>
              <span>25,000</span>
              <span>50,000 {t.esg.units}</span>
            </div>
          </div>

          {/* Quick Presets */}
          <div className="flex flex-wrap items-center gap-2 pt-2">
            <span className="text-xs text-muted-foreground font-medium mr-1">
              {lang === 'ar' ? 'كميات شائعة:' : 'Quick Presets:'}
            </span>
            {[500, 1000, 2500, 5000, 15000, 30000].map((preset) => (
              <button
                key={preset}
                onClick={() => setPreset(preset)}
                className={`px-3 py-1 rounded-lg text-xs font-mono transition-all ${
                  units === preset
                    ? 'bg-primary text-primary-foreground font-bold shadow-sm'
                    : 'bg-muted hover:bg-accent/40 text-foreground border border-border'
                }`}
              >
                {preset.toLocaleString()}
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic Impact Counters Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          
          {/* Waste Saved */}
          <div className="bg-background rounded-2xl p-5 border border-border hover:border-primary/40 transition-all flex flex-col justify-between space-y-3">
            <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-800 flex items-center justify-center">
              <Leaf className="w-5 h-5 text-amber-700" />
            </div>
            <div>
              <div className="font-mono text-2xl sm:text-3xl font-bold text-foreground">
                {units >= 10000 ? `${wasteTons} Tons` : `${wasteKg} kg`}
              </div>
              <p className="text-xs font-bold text-primary mt-1">
                {t.esg.statWaste}
              </p>
              <p className="text-[11px] text-muted-foreground mt-0.5 leading-tight">
                {t.esg.statWasteSub}
              </p>
            </div>
          </div>

          {/* Clean Water Conserved */}
          <div className="bg-background rounded-2xl p-5 border border-border hover:border-primary/40 transition-all flex flex-col justify-between space-y-3">
            <div className="w-10 h-10 rounded-xl bg-sky-50 text-sky-800 flex items-center justify-center">
              <Droplet className="w-5 h-5 text-sky-600" />
            </div>
            <div>
              <div className="font-mono text-2xl sm:text-3xl font-bold text-foreground">
                {waterLiters} L
              </div>
              <p className="text-xs font-bold text-primary mt-1">
                {t.esg.statWater}
              </p>
              <p className="text-[11px] text-muted-foreground mt-0.5 leading-tight">
                {t.esg.statWaterSub}
              </p>
            </div>
          </div>

          {/* CO2 Emissions Prevented */}
          <div className="bg-background rounded-2xl p-5 border border-border hover:border-primary/40 transition-all flex flex-col justify-between space-y-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-800 flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-emerald-700" />
            </div>
            <div>
              <div className="font-mono text-2xl sm:text-3xl font-bold text-foreground">
                {co2Kg} kg
              </div>
              <p className="text-xs font-bold text-primary mt-1">
                {t.esg.statCo2}
              </p>
              <p className="text-[11px] text-muted-foreground mt-0.5 leading-tight">
                {t.esg.statCo2Sub}
              </p>
            </div>
          </div>

          {/* Trees Spared */}
          <div className="bg-background rounded-2xl p-5 border border-border hover:border-primary/40 transition-all flex flex-col justify-between space-y-3">
            <div className="w-10 h-10 rounded-xl bg-green-50 text-green-800 flex items-center justify-center">
              <TreePine className="w-5 h-5 text-green-700" />
            </div>
            <div>
              <div className="font-mono text-2xl sm:text-3xl font-bold text-foreground">
                {treesSpared} {lang === 'ar' ? 'شجرة' : 'Trees'}
              </div>
              <p className="text-xs font-bold text-primary mt-1">
                {t.esg.statTrees}
              </p>
              <p className="text-[11px] text-muted-foreground mt-0.5 leading-tight">
                {t.esg.statTreesSub}
              </p>
            </div>
          </div>

        </div>

        {/* ESG Certificate WhatsApp CTA */}
        <div className="bg-gradient-to-r from-primary-800 to-primary-900 rounded-2xl p-6 sm:p-8 text-primary-foreground flex flex-col sm:flex-row items-center justify-between gap-6 shadow-paper">
          <div className="space-y-2 text-center sm:text-left">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-accent">
              <FileCheck2 className="w-4 h-4" />
              <span>{lang === 'ar' ? 'شهادة الأثر البيئي المعتمدة' : 'Official Verified ESG Disclosure'}</span>
            </div>
            <h3 className="font-serif text-xl sm:text-2xl font-bold">
              {lang === 'ar' 
                ? `طلب تقرير الاستدامة لـ ${units.toLocaleString()} قطعة`
                : `Official ESG Certificate for ${units.toLocaleString()} units`}
            </h3>
            <p className="text-xs sm:text-sm text-primary-foreground/80 max-w-lg">
              {lang === 'ar'
                ? 'نوفر تقريراً معتمداً بالأرقام يمكنك إدراجه في تقرير الاستدامة السنوي لشركتك وإبرازه للمستثمرين والعملاء.'
                : 'Receive a verifiable impact badge & audited carbon balance report for your enterprise ESG annual filings.'}
            </p>
          </div>

          <button
            onClick={handleRequestReport}
            className="w-full sm:w-auto px-6 py-3.5 rounded-full bg-accent text-accent-foreground font-bold text-xs sm:text-sm hover:bg-accent-200 transition-all shadow-paper flex items-center justify-center gap-2 shrink-0 group active:scale-95"
          >
            <span>{t.esg.whatsappBtn}</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

      </div>
    </section>
  );
};
