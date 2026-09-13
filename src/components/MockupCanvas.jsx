import React, { useState, useRef } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { 
  Sparkles, 
  Upload, 
  Download, 
  MessageSquare, 
  RefreshCw, 
  Layers, 
  Sliders, 
  Check, 
  Eye, 
  SunMedium
} from 'lucide-react';

export const MockupCanvas = () => {
  const { lang, t, isRTL } = useLanguage();
  const canvasRef = useRef(null);

  // States
  const [productType, setProductType] = useState('card'); // card, bag, sleeve, box, notebook
  const [paperTexture, setPaperTexture] = useState('rice'); // rice, banana, seed, kraft
  const [finishEffect, setFinishEffect] = useState('deboss'); // deboss, gold, screenprint, minimal
  const [brandName, setBrandName] = useState('KEMET ATELIER');
  const [tagline, setTagline] = useState('FINE ORGANIC LIVING • CAIRO');
  const [customLogoUrl, setCustomLogoUrl] = useState(null);
  const [logoScale, setLogoScale] = useState(100);
  const [lightingAngle, setLightingAngle] = useState(45);
  const [isGenerating, setIsGenerating] = useState(false);

  // Sample Preset Brands
  const sampleBrands = [
    { name: 'KEMET ATELIER', tag: 'FINE ORGANIC LIVING • CAIRO' },
    { name: 'NILE ROAST CO.', tag: 'SPECIALTY COFFEE • ZAMALEK' },
    { name: 'LOTUS ECO RESORT', tag: 'SUSTAINABLE LUXURY • EL GOUNA' },
    { name: 'SINAI HERBALS', tag: 'BEDOUIN APOTHECARY • SHARM' }
  ];

  // Handle Logo Upload
  const handleLogoUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      setCustomLogoUrl(event.target?.result);
    };
    reader.readAsDataURL(file);
  };

  // Switch to Sample Brand
  const applySampleBrand = (brand) => {
    setBrandName(brand.name);
    setTagline(brand.tag);
    setCustomLogoUrl(null);
  };

  // WhatsApp Order Mockup
  const handleOrderMockup = () => {
    const isArabic = lang === 'ar';
    const text = isArabic
      ? `أهلاً ريفايف! 🎨 صممت موك أب لعلامتي التجارية على موقعكم وأود الاستفسار عن تصنيعه:\n\n` +
        `• اسم البراند: ${brandName}\n` +
        `• نوع المنتج: ${productType}\n` +
        `• ملمس الورق: ${paperTexture}\n` +
        `• أسلوب التشطيب: ${finishEffect}\n\n` +
        `برجاء إرسال تفاصيل التكلفة لأقل كمية وموعد تجهيز العينات الملموسة.`
      : `Hi Revive! 🎨 I designed a brand mockup on your Visualizer and would like to inquire about production:\n\n` +
        `• Brand Name: ${brandName}\n` +
        `• Product: ${productType}\n` +
        `• Paper Texture: ${paperTexture}\n` +
        `• Finish Technique: ${finishEffect}\n\n` +
        `Please provide wholesale quotation and turnaround times.`;

    window.open(`https://wa.me/201202386180?text=${encodeURIComponent(text)}`, '_blank');
  };

  // Helper styles based on texture
  const getTextureClass = () => {
    switch (paperTexture) {
      case 'banana': return 'bg-banana-fiber-texture';
      case 'seed': return 'bg-seed-paper-texture';
      case 'kraft': return 'bg-kraft-texture';
      case 'rice': default: return 'bg-rice-straw-texture';
    }
  };

  // Helper styles based on finish
  const getFinishClass = () => {
    switch (finishEffect) {
      case 'gold': return 'effect-gold-foil';
      case 'screenprint': return 'text-zinc-950 contrast-125';
      case 'minimal': return 'text-primary/90';
      case 'deboss': default: return 'text-amber-950/80 drop-shadow-[0_1px_1px_rgba(255,255,255,0.8)] shadow-deboss';
    }
  };

  return (
    <div className="bg-card rounded-3xl border border-border p-6 sm:p-10 shadow-paper-xl">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Controls Column (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Step 1: Product Model */}
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-wider text-primary flex items-center gap-1.5">
              <Layers className="w-4 h-4" />
              <span>{t.visualizer.productType}</span>
            </label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: 'card', label: lang === 'ar' ? 'كرت بذور' : 'Seed Card' },
                { id: 'bag', label: lang === 'ar' ? 'حقيبة تسوق' : 'Kraft Bag' },
                { id: 'sleeve', label: lang === 'ar' ? 'كم قهوة' : 'Cup Sleeve' },
                { id: 'box', label: lang === 'ar' ? 'علبة فاخرة' : 'Rigid Box' },
                { id: 'notebook', label: lang === 'ar' ? 'دفتر يدوي' : 'Journal' },
              ].map((p) => (
                <button
                  key={p.id}
                  onClick={() => setProductType(p.id)}
                  className={`py-2.5 px-3 rounded-xl text-xs font-semibold border transition-all ${
                    productType === p.id
                      ? 'bg-primary text-primary-foreground border-primary shadow-sm'
                      : 'bg-background hover:bg-muted text-foreground border-border'
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          {/* Step 2: Paper Texture */}
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-wider text-primary flex items-center gap-1.5">
              <Sparkles className="w-4 h-4" />
              <span>{t.visualizer.paperType}</span>
            </label>
            <div className="grid grid-cols-2 gap-2">
              {[
                { id: 'rice', label: lang === 'ar' ? 'قش أرز الدلتا' : 'Nile Rice Straw', sub: 'Golden Kraft' },
                { id: 'banana', label: lang === 'ar' ? 'ألياف جذوع الموز' : 'Sinai Banana Fiber', sub: 'Silky Ivory' },
                { id: 'seed', label: lang === 'ar' ? 'ورق بذور قابل للزراعة' : 'Plantable Seed Paper', sub: 'Herb Inclusions' },
                { id: 'kraft', label: lang === 'ar' ? 'كرافت ترابي ثقيل' : 'Earth Deep Kraft', sub: '350 GSM' },
              ].map((tx) => (
                <button
                  key={tx.id}
                  onClick={() => setPaperTexture(tx.id)}
                  className={`p-3 rounded-xl text-left border transition-all ${
                    isRTL ? 'text-right' : 'text-left'
                  } ${
                    paperTexture === tx.id
                      ? 'bg-accent/20 border-primary text-primary ring-1 ring-primary'
                      : 'bg-background hover:bg-muted text-foreground border-border'
                  }`}
                >
                  <div className="text-xs font-bold">{tx.label}</div>
                  <div className="text-[11px] text-muted-foreground">{tx.sub}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Step 3: Finish Technique */}
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-wider text-primary flex items-center gap-1.5">
              <SunMedium className="w-4 h-4" />
              <span>{t.visualizer.finishType}</span>
            </label>
            <div className="grid grid-cols-2 gap-2">
              {[
                { id: 'deboss', label: lang === 'ar' ? 'حفر غائر (Letterpress)' : 'Blind Letterpress Deboss' },
                { id: 'gold', label: lang === 'ar' ? 'بصمة ذهبية لامعة' : 'Metallic Gold Hot Foil' },
                { id: 'screenprint', label: lang === 'ar' ? 'طباعة فحمية نباتية' : 'Matte Charcoal Ink' },
                { id: 'minimal', label: lang === 'ar' ? 'أخضر الغابات الأصلي' : 'Revive Forest Green' },
              ].map((fn) => (
                <button
                  key={fn.id}
                  onClick={() => setFinishEffect(fn.id)}
                  className={`p-2.5 rounded-xl text-xs font-semibold border transition-all flex items-center gap-2 ${
                    finishEffect === fn.id
                      ? 'bg-primary text-primary-foreground border-primary shadow-sm'
                      : 'bg-background hover:bg-muted text-foreground border-border'
                  }`}
                >
                  {finishEffect === fn.id && <Check className="w-3.5 h-3.5 shrink-0" />}
                  <span className="line-clamp-1">{fn.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Step 4: Brand Text / Logo Upload */}
          <div className="space-y-3 pt-2 border-t border-border">
            <div>
              <label className="text-xs font-semibold text-foreground">
                {lang === 'ar' ? 'اسم علامتك التجارية:' : 'Brand Title:'}
              </label>
              <input
                type="text"
                value={brandName}
                onChange={(e) => setBrandName(e.target.value)}
                className="w-full mt-1 px-3.5 py-2 text-sm rounded-xl border border-border bg-background focus:outline-none focus:border-primary uppercase tracking-widest font-serif"
                placeholder="e.g. CAIRO ATELIER"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-foreground">
                {lang === 'ar' ? 'الشعار الفرعي أو المدينة:' : 'Subtag / City:'}
              </label>
              <input
                type="text"
                value={tagline}
                onChange={(e) => setTagline(e.target.value)}
                className="w-full mt-1 px-3.5 py-2 text-xs rounded-xl border border-border bg-background focus:outline-none focus:border-primary tracking-wider"
                placeholder="e.g. ORGANIC LUXURY • 2026"
              />
            </div>

            {/* Upload Custom Logo */}
            <div className="pt-2">
              <label className="text-xs font-semibold text-foreground flex items-center justify-between">
                <span>{t.visualizer.uploadLabel}</span>
                {customLogoUrl && (
                  <button 
                    onClick={() => setCustomLogoUrl(null)} 
                    className="text-[11px] text-red-600 hover:underline"
                  >
                    {lang === 'ar' ? 'إزالة الشعار' : 'Remove Logo'}
                  </button>
                )}
              </label>
              <label className="mt-1 flex flex-col items-center justify-center p-3 border-2 border-dashed border-border rounded-xl hover:border-primary/50 cursor-pointer bg-muted/40 transition-colors">
                <Upload className="w-4 h-4 text-muted-foreground" />
                <span className="text-[11px] text-muted-foreground mt-1">
                  {customLogoUrl ? (lang === 'ar' ? 'تم رفع الشعار بنجاح ✅' : 'Custom Logo Active ✅') : t.visualizer.uploadHint}
                </span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleLogoUpload}
                  className="hidden"
                />
              </label>
            </div>

            {/* Quick Sample Presets */}
            <div className="space-y-1.5">
              <span className="text-[11px] font-semibold text-muted-foreground">
                {t.visualizer.orSample}
              </span>
              <div className="flex flex-wrap gap-1.5">
                {sampleBrands.map((b) => (
                  <button
                    key={b.name}
                    onClick={() => applySampleBrand(b)}
                    className="text-[10px] font-medium px-2 py-1 rounded-md bg-muted hover:bg-accent/40 border border-border/80 text-foreground transition-colors"
                  >
                    {b.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Logo Scale Slider */}
            <div className="pt-2">
              <div className="flex justify-between text-xs font-semibold text-foreground mb-1">
                <span>{lang === 'ar' ? 'حجم الشعار / النص' : 'Logo Scale'}</span>
                <span className="font-mono text-muted-foreground">{logoScale}%</span>
              </div>
              <input
                type="range"
                min="60"
                max="140"
                value={logoScale}
                onChange={(e) => setLogoScale(parseInt(e.target.value, 10))}
                className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer accent-primary"
              />
            </div>

          </div>

        </div>

        {/* Live Preview Canvas Column (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
              <Eye className="w-4 h-4 text-primary" />
              <span>{t.visualizer.livePreview}</span>
            </span>
            <span className="text-[11px] font-medium text-emerald-800 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
              Interactive 2026 Studio
            </span>
          </div>

          {/* Interactive Rendering Frame */}
          <div 
            ref={canvasRef}
            className={`relative w-full aspect-[4/3] rounded-3xl p-8 sm:p-12 shadow-paper-xl border border-border flex items-center justify-center overflow-hidden transition-all duration-500 ${getTextureClass()}`}
          >
            {/* Ambient paper light reflection sheen */}
            <div className="absolute inset-0 bg-gradient-to-tr from-black/5 via-transparent to-white/40 pointer-events-none" />

            {/* Render based on productType */}
            {productType === 'card' && (
              <div className="relative w-full max-w-[340px] aspect-[1.75/1] rounded-2xl bg-white/95 p-6 shadow-2xl border border-stone-200/80 deckle-edge flex flex-col justify-between items-center text-center transform transition-transform duration-300 hover:scale-[1.02] foil-card-sheen">
                <div className="text-[9px] uppercase tracking-widest text-stone-400 font-mono">
                  100% UPCYCLED AGRO FIBER • 320 GSM
                </div>
                
                <div 
                  className="space-y-1 my-auto transition-all"
                  style={{ transform: `scale(${logoScale / 100})` }}
                >
                  {customLogoUrl ? (
                    <img 
                      src={customLogoUrl} 
                      alt="Brand Logo" 
                      className={`max-h-16 mx-auto object-contain ${finishEffect === 'gold' ? 'filter drop-shadow-[0_2px_4px_rgba(212,175,55,0.6)]' : ''}`}
                    />
                  ) : (
                    <>
                      <div className="w-8 h-8 mx-auto mb-2 rounded-full border border-current flex items-center justify-center text-xs opacity-75">
                        🌿
                      </div>
                      <h4 className={`font-serif text-xl sm:text-2xl font-bold tracking-widest ${getFinishClass()}`}>
                        {brandName || 'YOUR BRAND'}
                      </h4>
                      <p className="text-[10px] tracking-widest text-stone-600 font-sans font-medium uppercase">
                        {tagline || 'ESTABLISHED IN EGYPT'}
                      </p>
                    </>
                  )}
                </div>

                <div className="w-full flex justify-between items-center text-[8px] tracking-wider text-stone-500 border-t border-stone-200/60 pt-2 font-mono">
                  <span>PLANT IN SOIL TO GROW FLOWERS</span>
                  <span>REVIVE • CAIRO</span>
                </div>
              </div>
            )}

            {productType === 'bag' && (
              <div className="relative w-full max-w-[320px] aspect-[1/1.2] rounded-t-xl rounded-b-2xl bg-amber-100/40 p-6 shadow-2xl border-2 border-stone-400/40 flex flex-col items-center justify-between text-center transform transition-transform hover:scale-[1.01]">
                {/* Bag Twisted Handles */}
                <div className="absolute -top-10 w-24 h-14 border-4 border-stone-700/60 rounded-t-full pointer-events-none" />
                <div className="w-full h-3 border-b border-stone-400/40" />

                <div 
                  className="my-auto space-y-2"
                  style={{ transform: `scale(${logoScale / 100})` }}
                >
                  {customLogoUrl ? (
                    <img src={customLogoUrl} alt="Logo" className="max-h-20 mx-auto object-contain" />
                  ) : (
                    <>
                      <div className="font-serif text-2xl sm:text-3xl font-bold tracking-wider text-primary">
                        {brandName}
                      </div>
                      <div className="text-[10px] tracking-widest text-stone-700 font-mono">
                        {tagline}
                      </div>
                    </>
                  )}
                </div>

                <div className="text-[9px] text-stone-600 font-mono tracking-widest">
                  REVIVE • RECLAIMED DELTA RICE STRAW
                </div>
              </div>
            )}

            {productType === 'sleeve' && (
              <div className="relative w-full max-w-[320px] h-36 bg-amber-200/50 rounded-xl border border-stone-400/60 shadow-xl flex flex-col justify-center items-center text-center p-4">
                <div 
                  className="space-y-1"
                  style={{ transform: `scale(${logoScale / 100})` }}
                >
                  {customLogoUrl ? (
                    <img src={customLogoUrl} alt="Logo" className="max-h-16 mx-auto object-contain" />
                  ) : (
                    <>
                      <div className={`font-serif text-xl sm:text-2xl font-bold ${getFinishClass()}`}>
                        {brandName}
                      </div>
                      <div className="text-[10px] text-stone-700 font-mono tracking-widest">
                        {tagline}
                      </div>
                    </>
                  )}
                </div>
                <span className="absolute bottom-2 text-[8px] font-mono text-stone-500">
                  SUGARCANE BAGASSE • COMPOSTABLE
                </span>
              </div>
            )}

            {productType === 'box' && (
              <div className="relative w-full max-w-[340px] aspect-square rounded-2xl bg-stone-100 p-8 shadow-2xl border border-stone-300 flex flex-col justify-between items-center text-center">
                <div className="w-full flex justify-between text-[8px] font-mono text-stone-400">
                  <span>RIGID 450 GSM</span>
                  <span>MAGNETIC CLOSURE</span>
                </div>

                <div 
                  className="my-auto space-y-2"
                  style={{ transform: `scale(${logoScale / 100})` }}
                >
                  {customLogoUrl ? (
                    <img src={customLogoUrl} alt="Logo" className="max-h-24 mx-auto object-contain" />
                  ) : (
                    <>
                      <div className="w-12 h-12 mx-auto rounded-full border-2 border-accent flex items-center justify-center text-accent text-lg">
                        ✦
                      </div>
                      <div className={`font-serif text-2xl sm:text-3xl font-bold ${getFinishClass()}`}>
                        {brandName}
                      </div>
                      <div className="text-[10px] text-stone-600 font-sans tracking-widest uppercase">
                        {tagline}
                      </div>
                    </>
                  )}
                </div>

                <div className="text-[9px] font-mono text-stone-500">
                  SINAI BANANA FIBER RECLAIMED PULP
                </div>
              </div>
            )}

            {productType === 'notebook' && (
              <div className="relative w-full max-w-[300px] aspect-[1/1.3] rounded-r-2xl rounded-l-sm bg-stone-200/90 p-6 shadow-2xl border-r-4 border-b-4 border-stone-400/50 flex flex-col justify-between items-center text-center">
                {/* Book Spine */}
                <div className="absolute left-0 top-0 bottom-0 w-5 bg-primary/20 border-r border-primary/30" />
                
                <div className="text-[8px] font-mono text-stone-500 ml-4">
                  COPTIC HAND-STITCHED BINDING
                </div>

                <div 
                  className="my-auto space-y-2 ml-4"
                  style={{ transform: `scale(${logoScale / 100})` }}
                >
                  {customLogoUrl ? (
                    <img src={customLogoUrl} alt="Logo" className="max-h-20 mx-auto object-contain" />
                  ) : (
                    <>
                      <div className={`font-serif text-xl sm:text-2xl font-bold ${getFinishClass()}`}>
                        {brandName}
                      </div>
                      <div className="text-[9px] text-stone-600 font-mono tracking-widest">
                        {tagline}
                      </div>
                    </>
                  )}
                </div>

                <div className="text-[8px] font-mono text-stone-500 ml-4">
                  120 BLANK FOUNTAIN PEN PAGES
                </div>
              </div>
            )}
          </div>

          {/* Action CTAs: Order on WhatsApp & Description */}
          <div className="space-y-3 pt-2">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                onClick={handleOrderMockup}
                className="w-full py-3.5 px-4 rounded-xl bg-primary text-primary-foreground font-bold text-xs sm:text-sm hover:bg-primary-700 transition-all flex items-center justify-center gap-2 shadow-paper active:scale-95"
              >
                <MessageSquare className="w-4 h-4" />
                <span>{t.visualizer.orderBtn}</span>
              </button>

              <button
                onClick={() => {
                  alert(lang === 'ar' ? 'تم حفظ معايير التصميم الخاصة بك! انقر على زر واتساب لإرسالها مباشرة لفريق ريفايف.' : 'Design parameters captured! Click WhatsApp to send directly to Revive.');
                }}
                className="w-full py-3.5 px-4 rounded-xl border border-border bg-background hover:bg-muted text-foreground font-semibold text-xs sm:text-sm transition-colors flex items-center justify-center gap-2"
              >
                <Download className="w-4 h-4" />
                <span>{t.visualizer.downloadBtn}</span>
              </button>
            </div>

            <p className="text-[11px] text-muted-foreground text-center leading-relaxed">
              {t.visualizer.tagline}
            </p>
          </div>

        </div>

      </div>
    </div>
  );
};
