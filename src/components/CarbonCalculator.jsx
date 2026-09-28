import React, { useState, useMemo } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { 
  Wind, 
  Droplets, 
  Leaf, 
  TreePine, 
  Sparkles, 
  ArrowRight, 
  FileCheck2, 
  Plus, 
  Minus,
  CheckCircle2,
  ExternalLink,
  Info
} from 'lucide-react';

export const CarbonCalculator = () => {
  const { t, lang, isRTL } = useLanguage();
  const [volume, setVolume] = useState(500);

  // Exact baseline factors matching Revive Papers & manus.space:
  // wastePerUnit = 0.0250 kg (25g per unit)
  // waterPerUnit = 1.5000 L (1.5L per unit)
  // co2PerUnit = 0.0150 kg (15g per unit)
  // treeFactor = 0.0008 (approx 1 mature tree saved per 1250 units)
  const impact = useMemo(() => {
    const v = Math.max(1, volume || 0);
    const waste = (v * 0.025).toFixed(1);
    const water = Math.round(v * 1.5).toLocaleString();
    const co2 = (v * 0.015).toFixed(1);
    const trees = (v * 0.0008).toFixed(1);
    return {
      waste: Number(waste).toLocaleString(undefined, { minimumFractionDigits: 1, maximumFractionDigits: 1 }),
      rawWaste: waste,
      water,
      co2: Number(co2).toLocaleString(undefined, { minimumFractionDigits: 1, maximumFractionDigits: 1 }),
      rawCo2: co2,
      trees: Number(trees) < 0.1 ? '< 0.1' : Number(trees).toLocaleString(undefined, { minimumFractionDigits: 1, maximumFractionDigits: 1 }),
    };
  }, [volume]);

  const presets = [100, 250, 500, 1000, 2500, 5000, 10000];

  const handlePreset = (qty) => {
    setVolume(qty);
  };

  const handleStep = (delta) => {
    setVolume(prev => Math.max(1, (prev || 0) + delta));
  };

  const handleRequestESG = () => {
    const isArabic = lang === 'ar';
    const message = isArabic
      ? `أهلاً ريفايف! 🌿 أود طلب تقرير أثر بيئي رسمي (Official ESG Report) لطلبيّة بعدد ${volume} وحدة.\n\nالأثر البيئي المحسوب لطلبنا:\n• مخلفات زراعية حُميت من الحرق: ${impact.rawWaste} كجم\n• مياه نقية تم توفيرها: ${impact.water} لتر\n• انبعاثات كربون (CO₂) تم تفاديها: ${impact.rawCo2} كجم\n\nيرجى تزويدي بالأسعار وموعد التسليم.`
      : `Hi Revive! 🌿 I would like to request an Official ESG Report for an order of ${volume} units.\n\nCalculated Environmental Impact:\n• Waste saved from burning: ${impact.rawWaste} kg\n• Water conserved: ${impact.water} L\n• CO₂ emissions prevented: ${impact.rawCo2} kg\n\nPlease provide details on pricing and delivery.`;
    
    window.open(`https://wa.me/201202386180?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <section id="calculator" className="py-20 sm:py-24 bg-background relative overflow-hidden scroll-mt-20 border-b border-border/80">
      {/* Subtle organic decorative background glows */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-accent/30 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold tracking-wide">
            <Sparkles className="w-3.5 h-3.5 text-primary" />
            <span>{t.calculator.eyebrow}</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-foreground tracking-tight">
            {t.calculator.title}
          </h2>

          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            {t.calculator.subtitle}
          </p>
        </div>

        {/* Main Calculator Card */}
        <div className="max-w-4xl mx-auto bg-card rounded-3xl border-2 border-primary/20 shadow-paper-lg p-6 sm:p-10 transition-all">
          
          {/* Order Volume Input Control */}
          <div className="text-center space-y-6 mb-10 pb-8 border-b border-border/60">
            <label 
              htmlFor="calc-volume-input" 
              className="block text-xs sm:text-sm font-bold uppercase tracking-wider text-muted-foreground"
            >
              {t.calculator.inputLabel}
            </label>

            {/* Stepper & Number Input */}
            <div className="flex items-center justify-center gap-3 sm:gap-4">
              <button
                type="button"
                onClick={() => handleStep(-100)}
                disabled={volume <= 50}
                aria-label="Decrease volume by 100"
                className="w-11 h-11 rounded-2xl border border-primary/30 bg-primary/5 hover:bg-primary/15 active:scale-95 disabled:opacity-40 disabled:pointer-events-none text-primary flex items-center justify-center transition-all shadow-xs"
              >
                <Minus className="w-5 h-5" />
              </button>

              <div className="relative inline-flex items-center">
                <input
                  id="calc-volume-input"
                  type="number"
                  min="1"
                  max="1000000"
                  step="50"
                  value={volume || ''}
                  onChange={(e) => {
                    const val = parseInt(e.target.value, 10);
                    setVolume(isNaN(val) ? 0 : Math.max(0, val));
                  }}
                  className="w-36 sm:w-44 text-center text-3xl sm:text-4xl font-extrabold font-mono text-primary bg-background border-2 border-primary/40 rounded-2xl px-3 py-2.5 focus:outline-none focus:ring-4 focus:ring-primary/15 focus:border-primary transition-all shadow-inner"
                />
                <span className="hidden sm:inline-block absolute end-4 text-xs font-bold text-muted-foreground uppercase tracking-wider pointer-events-none">
                  {t.calculator.units}
                </span>
              </div>

              <button
                type="button"
                onClick={() => handleStep(100)}
                aria-label="Increase volume by 100"
                className="w-11 h-11 rounded-2xl border border-primary/30 bg-primary/5 hover:bg-primary/15 active:scale-95 text-primary flex items-center justify-center transition-all shadow-xs"
              >
                <Plus className="w-5 h-5" />
              </button>
            </div>

            <div className="text-xs sm:text-sm text-muted-foreground sm:hidden font-medium">
              {t.calculator.units}
            </div>

            {/* Tactile Range Slider */}
            <div className="max-w-md mx-auto px-2">
              <input
                type="range"
                min="50"
                max="10000"
                step="50"
                value={Math.min(volume || 50, 10000)}
                onChange={(e) => setVolume(Number(e.target.value))}
                className="w-full h-2.5 bg-muted rounded-lg appearance-none cursor-pointer accent-primary"
                aria-label="Order volume slider"
              />
              <div className="flex justify-between text-[11px] font-mono text-muted-foreground/80 mt-1.5 px-0.5">
                <span>50 {t.calculator.units}</span>
                <span>2,500</span>
                <span>5,000</span>
                <span>10,000+ {t.calculator.units}</span>
              </div>
            </div>

            {/* Quick Presets Pills */}
            <div className="flex items-center justify-center flex-wrap gap-2 pt-2">
              <span className="text-[11px] font-semibold text-muted-foreground me-1 hidden sm:inline">
                {t.calculator.presetsLabel}
              </span>
              {presets.map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => handlePreset(preset)}
                  className={`px-3 py-1 rounded-full text-xs font-mono font-bold transition-all ${
                    volume === preset
                      ? 'bg-primary text-primary-foreground shadow-xs ring-2 ring-primary/30'
                      : 'bg-muted/70 hover:bg-muted text-foreground/80 hover:text-foreground'
                  }`}
                >
                  {preset.toLocaleString()}
                </button>
              ))}
            </div>
          </div>

          {/* 3 Impact Result Cards (Identical to manus.space) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
            
            {/* Metric 1: Waste Saved From Burning */}
            <div className="text-center p-6 bg-primary/5 rounded-2xl border border-primary/15 hover:border-primary/30 transition-all flex flex-col justify-between group hover:-translate-y-0.5">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-amber-500/10 text-amber-700 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <Wind className="w-6 h-6" />
                </div>
                <p className="font-serif text-3xl sm:text-4xl font-extrabold text-primary">
                  {impact.waste} <span className="text-lg font-sans font-bold text-primary/80">{t.calculator.metrics.waste.unit}</span>
                </p>
                <p className="text-sm font-bold text-foreground mt-2">
                  {t.calculator.metrics.waste.title}
                </p>
              </div>
              <p className="text-xs text-muted-foreground mt-3 leading-snug">
                {t.calculator.metrics.waste.desc}
              </p>
            </div>

            {/* Metric 2: Water Conserved */}
            <div className="text-center p-6 bg-primary/5 rounded-2xl border border-primary/15 hover:border-primary/30 transition-all flex flex-col justify-between group hover:-translate-y-0.5">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-sky-500/10 text-sky-700 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <Droplets className="w-6 h-6" />
                </div>
                <p className="font-serif text-3xl sm:text-4xl font-extrabold text-primary">
                  {impact.water} <span className="text-lg font-sans font-bold text-primary/80">{t.calculator.metrics.water.unit}</span>
                </p>
                <p className="text-sm font-bold text-foreground mt-2">
                  {t.calculator.metrics.water.title}
                </p>
              </div>
              <p className="text-xs text-muted-foreground mt-3 leading-snug">
                {t.calculator.metrics.water.desc}
              </p>
            </div>

            {/* Metric 3: CO2 Prevented */}
            <div className="text-center p-6 bg-primary/5 rounded-2xl border border-primary/15 hover:border-primary/30 transition-all flex flex-col justify-between group hover:-translate-y-0.5">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 text-emerald-700 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <Leaf className="w-6 h-6" />
                </div>
                <p className="font-serif text-3xl sm:text-4xl font-extrabold text-primary">
                  {impact.co2} <span className="text-lg font-sans font-bold text-primary/80">{t.calculator.metrics.co2.unit}</span>
                </p>
                <p className="text-sm font-bold text-foreground mt-2">
                  {t.calculator.metrics.co2.title}
                </p>
              </div>
              <p className="text-xs text-muted-foreground mt-3 leading-snug">
                {t.calculator.metrics.co2.desc}
              </p>
            </div>

          </div>

          {/* Bonus Context / Trees Spared Banner */}
          <div className="p-4 sm:p-5 rounded-2xl bg-muted/60 border border-border/80 flex items-center justify-between gap-4 mb-8">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                <TreePine className="w-5 h-5 text-emerald-800" />
              </div>
              <div>
                <p className="text-xs sm:text-sm font-bold text-foreground">
                  <span>{t.calculator.metrics.trees.title}: </span>
                  <span className="text-primary font-mono font-extrabold">{impact.trees}</span> {t.calculator.metrics.trees.unit}
                </p>
                <p className="text-[11px] text-muted-foreground">
                  {t.calculator.metrics.trees.desc}
                </p>
              </div>
            </div>
            <div className="hidden sm:flex items-center gap-1.5 text-xs text-primary font-semibold">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>100% Tree-Free</span>
            </div>
          </div>

          {/* Action Area: Request ESG Report via WhatsApp */}
          <div className="text-center space-y-3 pt-2">
            <button
              onClick={handleRequestESG}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-2xl bg-primary text-primary-foreground font-bold text-sm sm:text-base hover:bg-primary-700 active:scale-[0.98] transition-all shadow-paper hover:shadow-paper-lg"
            >
              <FileCheck2 className="w-5 h-5 text-accent" />
              <span>{t.calculator.reportBanner.cta}</span>
              <ArrowRight className="w-4 h-4 rtl:rotate-180" />
            </button>
            <p className="text-xs text-muted-foreground max-w-xl mx-auto">
              {t.calculator.reportBanner.description}
            </p>
          </div>

        </div>

      </div>
    </section>
  );
};
