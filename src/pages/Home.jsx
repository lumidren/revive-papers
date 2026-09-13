import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useCart } from '../context/CartContext';
import { PRODUCTS } from '../data/products';
import { CASE_STUDIES } from '../data/portfolio';
import { ProductCard } from '../components/ProductCard';
import { EsgCalculator } from '../components/EsgCalculator';
import { 
  Sparkles, 
  ArrowRight, 
  Leaf, 
  Globe2, 
  Users, 
  TrendingUp, 
  CheckCircle2, 
  Layers, 
  ArrowUpRight,
  ShieldCheck,
  Star
} from 'lucide-react';

export const Home = ({ setCurrentRoute }) => {
  const { lang, t, isRTL } = useLanguage();
  const { setIsSwatchModalOpen } = useCart();
  const isArabic = lang === 'ar';

  const featuredProducts = PRODUCTS.slice(0, 4);

  return (
    <div className="space-y-24 sm:space-y-32">
      
      {/* HERO SECTION */}
      <section className="relative pt-12 sm:pt-20 pb-16 overflow-hidden">
        {/* Soft atmospheric gradient blurs */}
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-accent/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-1/3 left-10 w-80 h-80 bg-primary/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="max-w-3xl mx-auto text-center space-y-8">
            
            {/* Top Organic Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-bold border border-primary/20 backdrop-blur-sm animate-in fade-in">
              <Leaf className="w-4 h-4 text-primary" />
              <span>{t.hero.badge}</span>
            </div>

            {/* Main Headline */}
            <div className="space-y-2">
              <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl font-extrabold text-foreground tracking-tight leading-[1.1]">
                <span className="block">{t.hero.titleLine1}</span>
                <span className="block text-primary italic font-normal">
                  {t.hero.titleLine2}
                </span>
              </h1>
            </div>

            {/* Subtitle Narrative */}
            <p className="text-base sm:text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto font-sans">
              {t.hero.description}
            </p>

            {/* Dual CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-2">
              <button
                onClick={() => setCurrentRoute('shop')}
                className="w-full sm:w-auto px-8 py-4 rounded-full bg-primary text-primary-foreground font-bold text-sm sm:text-base hover:bg-primary-700 transition-all shadow-paper-lg flex items-center justify-center gap-2 group active:scale-95"
              >
                <span>{t.hero.ctaShop}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={() => setCurrentRoute('visualizer')}
                className="w-full sm:w-auto px-8 py-4 rounded-full border-2 border-primary text-primary font-bold text-sm sm:text-base hover:bg-primary/5 transition-all flex items-center justify-center gap-2"
              >
                <Sparkles className="w-4 h-4 text-accent" />
                <span>{t.hero.ctaVisualizer}</span>
              </button>
            </div>

            {/* Stats Ribbon */}
            <div className="pt-12 grid grid-cols-2 sm:grid-cols-4 gap-4 border-t border-border/80 text-left sm:text-center">
              <div className="p-3 bg-card/60 backdrop-blur-sm rounded-2xl border border-border/60">
                <div className="font-mono text-2xl sm:text-3xl font-extrabold text-primary">100%</div>
                <div className="text-xs font-semibold text-muted-foreground mt-0.5">{t.hero.stats.circular}</div>
              </div>
              <div className="p-3 bg-card/60 backdrop-blur-sm rounded-2xl border border-border/60">
                <div className="font-mono text-2xl sm:text-3xl font-extrabold text-primary">Zero</div>
                <div className="text-xs font-semibold text-muted-foreground mt-0.5">{t.hero.stats.trace}</div>
              </div>
              <div className="p-3 bg-card/60 backdrop-blur-sm rounded-2xl border border-border/60">
                <div className="font-mono text-2xl sm:text-3xl font-extrabold text-primary">40M+</div>
                <div className="text-xs font-semibold text-muted-foreground mt-0.5">{t.hero.stats.tons}</div>
              </div>
              <div className="p-3 bg-card/60 backdrop-blur-sm rounded-2xl border border-border/60">
                <div className="font-mono text-2xl sm:text-3xl font-extrabold text-primary">5-7</div>
                <div className="text-xs font-semibold text-muted-foreground mt-0.5">{t.hero.stats.turnaround}</div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* TRIPLE BOTTOM LINE PILLARS (Planet, People, Profit) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-3 mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-primary">
            {t.mission.eyebrow}
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground max-w-2xl mx-auto">
            {t.mission.title}
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground max-w-xl mx-auto">
            {t.mission.description}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Planet */}
          <div className="bg-card rounded-3xl p-8 border border-border hover:shadow-paper-lg transition-all space-y-4 relative overflow-hidden group">
            <div className="w-12 h-12 rounded-2xl bg-emerald-100/60 text-emerald-800 flex items-center justify-center">
              <Globe2 className="w-6 h-6 text-primary" />
            </div>
            <div>
              <div className="flex items-baseline gap-2">
                <h3 className="font-serif text-2xl font-bold text-foreground">
                  {t.mission.planetTitle}
                </h3>
                <span className="text-xs font-semibold text-primary">
                  {t.mission.planetSubtitle}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-muted-foreground mt-3 leading-relaxed">
                {t.mission.planetDesc}
              </p>
            </div>
            <div className="pt-2 flex items-center gap-1.5 text-xs font-bold text-primary">
              <span>{isArabic ? 'إنقاذ قش الأرز وجريد النخيل' : 'Zero Open Air Burning'}</span>
            </div>
          </div>

          {/* People */}
          <div className="bg-card rounded-3xl p-8 border border-border hover:shadow-paper-lg transition-all space-y-4 relative overflow-hidden group">
            <div className="w-12 h-12 rounded-2xl bg-amber-100/60 text-amber-800 flex items-center justify-center">
              <Users className="w-6 h-6 text-amber-800" />
            </div>
            <div>
              <div className="flex items-baseline gap-2">
                <h3 className="font-serif text-2xl font-bold text-foreground">
                  {t.mission.peopleTitle}
                </h3>
                <span className="text-xs font-semibold text-amber-800">
                  {t.mission.peopleSubtitle}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-muted-foreground mt-3 leading-relaxed">
                {t.mission.peopleDesc}
              </p>
            </div>
            <div className="pt-2 flex items-center gap-1.5 text-xs font-bold text-amber-800">
              <span>{isArabic ? 'شراكة شرم الخضراء وسيدات سيناء' : 'Green Sharm Bedouin Craft'}</span>
            </div>
          </div>

          {/* Profit */}
          <div className="bg-card rounded-3xl p-8 border border-border hover:shadow-paper-lg transition-all space-y-4 relative overflow-hidden group">
            <div className="w-12 h-12 rounded-2xl bg-stone-200 text-stone-800 flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-stone-800" />
            </div>
            <div>
              <div className="flex items-baseline gap-2">
                <h3 className="font-serif text-2xl font-bold text-foreground">
                  {t.mission.profitTitle}
                </h3>
                <span className="text-xs font-semibold text-primary">
                  {t.mission.profitSubtitle}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-muted-foreground mt-3 leading-relaxed">
                {t.mission.profitDesc}
              </p>
            </div>
            <div className="pt-2 flex items-center gap-1.5 text-xs font-bold text-primary">
              <span>{isArabic ? 'جدوى اقتصادية منافسة للشركات' : 'Turnkey B2B Packaging Model'}</span>
            </div>
          </div>

        </div>
      </section>

      {/* RAW EGYPTIAN FIBERS SHOWCASE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-primary/5 via-accent/10 to-primary/5 rounded-3xl border border-primary/20 p-8 sm:p-14">
          <div className="max-w-2xl mb-12 space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-primary">
              {t.fibers.eyebrow}
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground">
              {t.fibers.title}
            </h2>
            <p className="text-sm text-muted-foreground">
              {t.fibers.description}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            
            {/* Rice Straw */}
            <div className="bg-background rounded-2xl p-6 border border-border space-y-3 hover:-translate-y-1 transition-transform">
              <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center text-amber-800 font-bold">
                🌾
              </div>
              <h3 className="font-serif text-lg font-bold text-foreground">
                {t.fibers.riceTitle}
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {t.fibers.riceDesc}
              </p>
              <div className="text-[11px] font-mono font-semibold text-primary pt-1">
                250 – 380 GSM • Golden Kraft
              </div>
            </div>

            {/* Banana Stems */}
            <div className="bg-background rounded-2xl p-6 border border-border space-y-3 hover:-translate-y-1 transition-transform">
              <div className="w-10 h-10 rounded-full bg-yellow-100 flex items-center justify-center text-yellow-800 font-bold">
                🍌
              </div>
              <h3 className="font-serif text-lg font-bold text-foreground">
                {t.fibers.bananaTitle}
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {t.fibers.bananaDesc}
              </p>
              <div className="text-[11px] font-mono font-semibold text-primary pt-1">
                120 – 450 GSM • Silky Ivory
              </div>
            </div>

            {/* Sugarcane Bagasse */}
            <div className="bg-background rounded-2xl p-6 border border-border space-y-3 hover:-translate-y-1 transition-transform">
              <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-800 font-bold">
                🎋
              </div>
              <h3 className="font-serif text-lg font-bold text-foreground">
                {t.fibers.caneTitle}
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {t.fibers.caneDesc}
              </p>
              <div className="text-[11px] font-mono font-semibold text-primary pt-1">
                180 – 350 GSM • Pure White Pulp
              </div>
            </div>

            {/* Plantable Seed */}
            <div className="bg-background rounded-2xl p-6 border border-border space-y-3 hover:-translate-y-1 transition-transform">
              <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-800 font-bold">
                🌱
              </div>
              <h3 className="font-serif text-lg font-bold text-foreground">
                {t.fibers.seedTitle}
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {t.fibers.seedDesc}
              </p>
              <div className="text-[11px] font-mono font-semibold text-primary pt-1">
                300 GSM • Embedded Seeds
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* FEATURED PRODUCTS SHOWCASE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-primary">
              {isArabic ? 'مختارات من منتجاتنا' : 'Featured Collection'}
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground mt-1">
              {t.shop.title}
            </h2>
            <p className="text-sm text-muted-foreground max-w-xl mt-1">
              {t.shop.subtitle}
            </p>
          </div>

          <button
            onClick={() => setCurrentRoute('shop')}
            className="inline-flex items-center gap-2 text-sm font-bold text-primary hover:text-primary-700 transition-colors shrink-0"
          >
            <span>{isArabic ? 'عرض جميع المنتجات' : 'Browse All Products'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map((prod) => (
            <ProductCard key={prod.id} product={prod} />
          ))}
        </div>
      </section>

      {/* INTERACTIVE ESG IMPACT CALCULATOR */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <EsgCalculator />
      </div>

      {/* BRAND VISUALIZER PROMO CALLOUT */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-primary text-primary-foreground rounded-3xl p-8 sm:p-14 overflow-hidden relative shadow-paper-xl">
          <div className="max-w-2xl space-y-6 relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent text-primary text-xs font-bold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{isArabic ? 'تجربة حية وتفاعلية' : 'Interactive Mockup Studio'}</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">
              {isArabic ? 'تخيل شكل علامتك التجارية على ورق ريفايف' : 'See Your Brand on Handcrafted Egyptian Paper'}
            </h2>
            <p className="text-sm sm:text-base text-primary-foreground/80 leading-relaxed">
              {isArabic 
                ? 'ارفع شعارك وشاهد محاكاة فورية لحفر الشعار الغائر والبصمة الذهبية على أكياس قش الأرز وكروت البذور القابلة للزراعة.'
                : 'Upload your logo and generate realistic mockups with blind letterpress debossing, metallic hot foil, and raw agro-fiber textures in seconds.'}
            </p>
            <div>
              <button
                onClick={() => setCurrentRoute('visualizer')}
                className="px-8 py-4 rounded-full bg-accent text-primary font-bold text-sm hover:bg-accent-200 transition-all shadow-paper flex items-center gap-2 group active:scale-95"
              >
                <span>{t.visualizer.title}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>

          <div className="hidden lg:block absolute -right-10 -bottom-10 w-96 h-96 opacity-15 pointer-events-none">
            <Leaf className="w-full h-full text-accent" />
          </div>
        </div>
      </section>

      {/* CLIENT TESTIMONIALS & CASE STUDY PREVIEW */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-3 mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-primary">
            {isArabic ? 'شركاء النجاح' : 'Trusted by Visionary Brands'}
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground">
            {isArabic ? 'أثر حقيقي وشركاء اختاروا الاستدامة' : 'Tangible Stories from Egyptian Soil'}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {CASE_STUDIES.slice(0, 3).map((cs) => (
            <div 
              key={cs.id}
              onClick={() => setCurrentRoute('portfolio')}
              className="bg-card rounded-3xl border border-border p-6 hover:shadow-paper-lg transition-all flex flex-col justify-between cursor-pointer group"
            >
              <div className="space-y-4">
                <div className="relative aspect-video rounded-xl overflow-hidden bg-muted">
                  <img src={cs.image} alt={cs.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[10px] font-bold bg-background/90 text-foreground backdrop-blur-sm">
                    {isArabic ? cs.categoryAr : cs.category}
                  </span>
                </div>

                <div className="space-y-1">
                  <h3 className="font-serif text-lg font-bold text-foreground group-hover:text-primary transition-colors">
                    {isArabic ? cs.titleAr : cs.title}
                  </h3>
                  <p className="text-xs text-muted-foreground line-clamp-2">
                    {isArabic ? cs.summaryAr : cs.summary}
                  </p>
                </div>

                <div className="p-3 bg-muted/60 rounded-xl text-xs italic text-foreground/80 border border-border/60">
                  "{cs.quote}"
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-border/60 flex items-center justify-between text-xs text-primary font-semibold">
                <span>{isArabic ? cs.locationAr : cs.location}</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SWATCH KIT BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="bg-accent/20 rounded-3xl border border-accent/40 p-8 sm:p-12 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center sm:text-left">
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-foreground">
              {isArabic ? 'هل ترغب في لمس خاماتنا الطبيعية بنفسك؟' : 'Fancy a Peek at Our Physical Catalogue?'}
            </h3>
            <p className="text-xs sm:text-sm text-muted-foreground max-w-xl">
              {isArabic 
                ? 'اطلب حقيبة العينات الشاملة التي تضم الـ ٦ خامات ومختلف أوزان وتشطيبات الحفر الغائر، نرسلها مباشرة لشركتك أو استوديو التصميم الخاص بك.'
                : 'Request a curated physical Material Swatch Kit featuring all 6 Egyptian fibers and finish treatments, delivered straight to your office.'}
            </p>
          </div>

          <button
            onClick={() => setIsSwatchModalOpen(true)}
            className="px-8 py-3.5 rounded-full bg-primary text-primary-foreground font-bold text-xs sm:text-sm hover:bg-primary-700 transition-all shadow-sm shrink-0 active:scale-95"
          >
            {t.nav.sampleKit}
          </button>
        </div>
      </section>

    </div>
  );
};
