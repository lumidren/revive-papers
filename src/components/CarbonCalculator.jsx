import React, { useState, useMemo } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Plus, Minus, MessageSquare } from 'lucide-react';

// Average figures per piece: 25 g crop waste, 1.5 L water, 15 g CO2,
// and about one tree per 1,250 pieces.
const PER_UNIT = { waste: 0.025, water: 1.5, co2: 0.015, trees: 0.0008 };
const PRESETS = [100, 250, 500, 1000, 2500, 5000, 10000];

// Fixed locale so the prerendered HTML matches what the browser renders.
const fmt = (n, digits = 1) =>
  n.toLocaleString('en-US', { minimumFractionDigits: digits, maximumFractionDigits: digits });

export const CarbonCalculator = () => {
  const { t, lang } = useLanguage();
  const [volume, setVolume] = useState(500);

  const impact = useMemo(() => {
    const v = Math.max(1, volume || 0);
    const trees = v * PER_UNIT.trees;
    return {
      waste: fmt(v * PER_UNIT.waste),
      water: fmt(Math.round(v * PER_UNIT.water), 0),
      co2: fmt(v * PER_UNIT.co2),
      trees: trees < 0.1 ? '< 0.1' : fmt(trees),
    };
  }, [volume]);

  const m = t.calculator.metrics;
  const results = [
    { key: 'waste', value: impact.waste, ...m.waste },
    { key: 'water', value: impact.water, ...m.water },
    { key: 'co2', value: impact.co2, ...m.co2 },
    { key: 'trees', value: impact.trees, ...m.trees },
  ];

  const step = (delta) => setVolume((prev) => Math.max(1, (prev || 0) + delta));

  const sendNumbers = () => {
    const lines = results.map((r) => `- ${r.title}: ${r.value} ${r.unit}`).join('\n');
    const message =
      lang === 'ar'
        ? `أهلاً ريفايف، أفكر في طلب ${volume} قطعة.\n\nالأثر التقديري من الحاسبة:\n${lines}\n\nأرجو إرسال الأسعار وموعد التسليم.`
        : `Hi Revive, I'm thinking about an order of ${volume} pieces.\n\nEstimated impact from your calculator:\n${lines}\n\nPlease send pricing and delivery time.`;
    window.open(`https://wa.me/201202386180?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <section id="calculator" className="py-16 sm:py-20 bg-background scroll-mt-20 border-b border-border/80">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">

        <div className="max-w-2xl mx-auto text-center space-y-2">
          <span className="text-xs font-bold uppercase tracking-widest text-primary">
            {t.calculator.eyebrow}
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground">
            {t.calculator.title}
          </h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            {t.calculator.subtitle}
          </p>
        </div>

        <div className="bg-card rounded-2xl border border-border p-6 sm:p-8 space-y-8">

          {/* Quantity */}
          <div className="text-center space-y-5">
            <label htmlFor="calc-volume-input" className="block text-sm font-semibold text-foreground">
              {t.calculator.inputLabel}
            </label>

            <div className="flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => step(-100)}
                disabled={volume <= 100}
                aria-label={lang === 'ar' ? 'أقل ١٠٠' : 'Decrease by 100'}
                className="w-11 h-11 rounded-xl border border-border hover:bg-muted disabled:opacity-40 disabled:pointer-events-none text-primary flex items-center justify-center transition-colors"
              >
                <Minus className="w-5 h-5" />
              </button>

              <div className="flex items-baseline gap-2">
                <input
                  id="calc-volume-input"
                  type="number"
                  inputMode="numeric"
                  min="1"
                  max="1000000"
                  step="50"
                  value={volume || ''}
                  onChange={(e) => {
                    const val = parseInt(e.target.value, 10);
                    setVolume(isNaN(val) ? 0 : Math.max(0, val));
                  }}
                  className="w-32 sm:w-40 text-center text-3xl font-bold font-mono text-foreground bg-background border border-border rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
                />
                <span className="text-sm text-muted-foreground">{t.calculator.units}</span>
              </div>

              <button
                type="button"
                onClick={() => step(100)}
                aria-label={lang === 'ar' ? 'أكثر ١٠٠' : 'Increase by 100'}
                className="w-11 h-11 rounded-xl border border-border hover:bg-muted text-primary flex items-center justify-center transition-colors"
              >
                <Plus className="w-5 h-5" />
              </button>
            </div>

            <input
              type="range"
              min="50"
              max="10000"
              step="50"
              value={Math.min(volume || 50, 10000)}
              onChange={(e) => setVolume(Number(e.target.value))}
              className="w-full max-w-md h-2 bg-muted rounded-lg appearance-none cursor-pointer accent-primary"
              aria-label={t.calculator.inputLabel}
            />

            <div className="flex items-center justify-center flex-wrap gap-2">
              <span className="text-xs text-muted-foreground me-1">{t.calculator.presetsLabel}</span>
              {PRESETS.map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setVolume(preset)}
                  className={`px-3 py-1 rounded-full text-xs font-mono font-semibold border transition-colors ${
                    volume === preset
                      ? 'bg-primary text-primary-foreground border-primary'
                      : 'border-border text-foreground/80 hover:border-primary/40'
                  }`}
                >
                  {preset.toLocaleString('en-US')}
                </button>
              ))}
            </div>
          </div>

          {/* Results */}
          <dl className="grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-6 pt-6 border-t border-border" aria-live="polite">
            {results.map((r) => (
              <div key={r.key}>
                <dd className="font-serif text-2xl font-bold text-foreground">
                  {r.value} <span className="text-sm font-sans font-semibold text-muted-foreground">{r.unit}</span>
                </dd>
                <dt className="text-sm font-semibold text-foreground mt-1">{r.title}</dt>
                <dd className="text-xs text-muted-foreground mt-0.5 leading-snug">{r.desc}</dd>
              </div>
            ))}
          </dl>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-border">
            <p className="text-xs text-muted-foreground max-w-md text-center sm:text-start">
              {t.calculator.reportBanner.description}
            </p>
            <button
              type="button"
              onClick={sendNumbers}
              className="shrink-0 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-primary-foreground text-sm font-bold hover:bg-primary-700 transition-colors"
            >
              <MessageSquare className="w-4 h-4" />
              <span>{t.calculator.reportBanner.cta}</span>
            </button>
          </div>

        </div>
      </div>
    </section>
  );
};
