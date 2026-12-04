import React, { useState, useMemo } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { PRODUCTS, createBundleOrderLink } from '../data/products';
import { PRODUCTS_PAGE_HREF, HAS_PRODUCTS_PAGE } from '../utils/links';
import { ProductGrid } from './ProductGrid';
import {
  MessageSquare,
  Leaf,
  Sparkles,
  Check,
  BookOpen,
  Building2,
  Printer,
  ArrowRight
} from 'lucide-react';

export const Products = () => {
  const { t, lang } = useLanguage();
  const isArabic = lang === 'ar';

  // Section Mode: 'individual' (Retail / Normal client) | 'enterprise' (Brands / B2B) | 'all'
  const [activeSection, setActiveSection] = useState('individual');

  const displayedProducts = useMemo(() => {
    if (activeSection === 'all') return PRODUCTS;
    return PRODUCTS.filter((p) => p.target === activeSection);
  }, [activeSection]);

  const individualCount = useMemo(() => PRODUCTS.filter(p => p.target === 'individual').length, []);
  const enterpriseCount = useMemo(() => PRODUCTS.filter(p => p.target === 'enterprise').length, []);

  return (
    <section id="products" className="py-16 sm:py-24 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-2 border-b border-border/60">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider">
              <Leaf className="w-3.5 h-3.5" />
              <span>{t.products.eyebrow}</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-extrabold text-foreground tracking-tight">
              {t.products.title}
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              {t.products.description}
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
            <a
              href="https://wa.me/201202386180?text=Hi%20Revive%2C%20I%20would%20like%20to%20request%20a%20full%20product%20catalogue%20and%20wholesale%20price%20list."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full border border-primary/30 bg-card hover:bg-muted text-primary text-xs font-bold transition-all shadow-xs"
            >
              <MessageSquare className="w-3.5 h-3.5 text-primary" />
              <span>{isArabic ? 'طلب كتالوج الأسعار عبر واتساب' : 'Request Catalog via WhatsApp'}</span>
            </a>
            {HAS_PRODUCTS_PAGE && (
              <a
                href={PRODUCTS_PAGE_HREF}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-primary text-primary-foreground text-xs font-bold hover:bg-primary-700 transition-all shadow-sm"
              >
                <span>{isArabic ? 'كل المنتجات' : 'View All Products'}</span>
                <ArrowRight className="w-3.5 h-3.5 text-accent rtl:rotate-180" />
              </a>
            )}
          </div>
        </div>

        {/* 2-SECTION SEGMENTED SWITCHER (Retail / Normal Client vs Enterprise Brands) */}
        <div className="bg-muted/50 p-2 sm:p-2.5 rounded-3xl border border-border/80 shadow-xs">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            
            {/* 1. Retail & Stationery Tab */}
            <button
              type="button"
              onClick={() => setActiveSection('individual')}
              className={`p-4 sm:p-5 rounded-2xl text-left transition-all duration-200 flex items-start gap-4 ${
                activeSection === 'individual'
                  ? 'bg-background shadow-paper border-2 border-primary text-foreground'
                  : 'hover:bg-background/60 text-muted-foreground hover:text-foreground border border-transparent'
              }`}
              style={{ textAlign: isArabic ? 'right' : 'left' }}
            >
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 transition-colors ${
                activeSection === 'individual' ? 'bg-primary text-accent shadow-xs' : 'bg-muted text-primary'
              }`}>
                <BookOpen className="w-6 h-6" />
              </div>
              <div className="space-y-1 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="font-serif font-bold text-base sm:text-lg text-foreground">
                      {t.products.tabIndividual}
                    </span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-primary/10 text-primary font-bold">
                      {individualCount} {isArabic ? 'منتجات' : 'items'}
                    </span>
                  </div>
                  {activeSection === 'individual' && (
                    <span className="text-[11px] font-bold text-primary flex items-center gap-1">
                      <Check className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">{isArabic ? 'القسم النشط' : 'Active'}</span>
                    </span>
                  )}
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {t.products.tabIndividualSubtitle}
                </p>
                <div className="pt-1 flex flex-wrap items-center gap-1.5 text-[11px] font-medium text-emerald-800">
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  <span>{isArabic ? 'بدون حد أدنى • متاح بالقطعة الواحدة' : 'No Minimums • Single Units & Small Packs'}</span>
                </div>
              </div>
            </button>

            {/* 2. Enterprise & Brand Packaging Tab */}
            <button
              type="button"
              onClick={() => setActiveSection('enterprise')}
              className={`p-4 sm:p-5 rounded-2xl text-left transition-all duration-200 flex items-start gap-4 ${
                activeSection === 'enterprise'
                  ? 'bg-background shadow-paper border-2 border-primary text-foreground'
                  : 'hover:bg-background/60 text-muted-foreground hover:text-foreground border border-transparent'
              }`}
              style={{ textAlign: isArabic ? 'right' : 'left' }}
            >
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 transition-colors ${
                activeSection === 'enterprise' ? 'bg-primary text-accent shadow-xs' : 'bg-muted text-primary'
              }`}>
                <Building2 className="w-6 h-6" />
              </div>
              <div className="space-y-1 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="font-serif font-bold text-base sm:text-lg text-foreground">
                      {t.products.tabEnterprise}
                    </span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-primary/10 text-primary font-bold">
                      {enterpriseCount} {isArabic ? 'منتجات' : 'items'}
                    </span>
                  </div>
                  {activeSection === 'enterprise' && (
                    <span className="text-[11px] font-bold text-primary flex items-center gap-1">
                      <Check className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">{isArabic ? 'القسم النشط' : 'Active'}</span>
                    </span>
                  )}
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {t.products.tabEnterpriseSubtitle}
                </p>
                <div className="pt-1 flex flex-wrap items-center gap-1.5 text-[11px] font-medium text-emerald-800">
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  <span>{isArabic ? 'طباعة الشعار • أسعار جملة للشركات' : 'Custom Branding • Volume Wholesale Tiers'}</span>
                </div>
              </div>
            </button>

          </div>

          {/* Quick "View All" pill link */}
          <div className="pt-2 text-center">
            <button
              type="button"
              onClick={() => setActiveSection(activeSection === 'all' ? 'individual' : 'all')}
              className="text-xs font-semibold text-muted-foreground hover:text-primary transition-colors underline decoration-dotted underline-offset-4"
            >
              {activeSection === 'all' 
                ? (isArabic ? 'العودة للتقسيم (أفراد / شركات)' : 'Return to Segmented View')
                : (isArabic
                  ? `أو استعرض جميع المنتجات معاً (${PRODUCTS.length.toLocaleString('ar-EG')} منتج)`
                  : `Or browse all ${PRODUCTS.length} products together`)}
            </button>
          </div>
        </div>

        {/* SECTION BANNER HIGHLIGHT */}
        {activeSection === 'individual' && (
          <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-amber-950/5 via-primary/5 to-amber-950/5 border border-primary/20 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-xs">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold">
                <Sparkles className="w-3.5 h-3.5 text-primary" />
                <span>{t.products.individualBadge}</span>
              </div>
              <h3 className="font-serif text-2xl font-bold text-foreground">
                {t.products.individualTitle}
              </h3>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                {t.products.individualDesc}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-2 shrink-0 w-full md:w-auto">
              <a
                href="https://wa.me/201202386180?text=Hi%20Revive%2C%20I%20want%20to%20order%20single%20handcrafted%20stationery%20items%20(notebooks%2C%20envelopes)."
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-full bg-primary text-primary-foreground text-xs font-bold hover:bg-primary-700 transition-colors flex items-center justify-center gap-2 shadow-sm"
              >
                <MessageSquare className="w-3.5 h-3.5 text-accent" />
                <span>{isArabic ? 'طلب سريع للأفراد على واتساب' : 'Quick Order via WhatsApp'}</span>
              </a>
            </div>
          </div>
        )}

        {activeSection === 'enterprise' && (
          <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-primary/10 via-card to-primary/10 border-2 border-primary/30 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-xs">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary text-primary-foreground text-xs font-bold shadow-xs">
                <Building2 className="w-3.5 h-3.5 text-accent" />
                <span>{t.products.enterpriseBadge}</span>
              </div>
              <h3 className="font-serif text-2xl font-bold text-foreground">
                {t.products.enterpriseTitle}
              </h3>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                {t.products.enterpriseDesc}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-2 shrink-0 w-full md:w-auto">
              <a
                href={createBundleOrderLink(lang)}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 rounded-full bg-primary text-primary-foreground text-xs font-bold hover:bg-primary-700 transition-all shadow-sm flex items-center justify-center gap-2 active:scale-95"
              >
                <Printer className="w-4 h-4 text-accent" />
                <span>{isArabic ? 'طلب عرض سعر للعلامات التجارية' : 'Request Brand Volume Quote'}</span>
              </a>
            </div>
          </div>
        )}

        {/* PRODUCT CARDS GRID */}
        <ProductGrid products={displayedProducts} />

        {/* BOTTOM CROSS-OVER PROMO BANNER */}
        <div className="p-8 sm:p-10 rounded-3xl bg-primary text-primary-foreground flex flex-col lg:flex-row items-center justify-between gap-8 shadow-paper">
          <div className="space-y-3 text-center lg:text-left max-w-2xl" style={{ textAlign: isArabic ? 'right' : 'left' }}>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent text-primary text-xs font-bold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{isArabic ? 'باقات متكاملة وطلبات خاصة' : 'Custom Bundles & Special Orders'}</span>
            </div>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold">
              {isArabic 
                ? 'هل تحتاج حزمة مخصصة تجمع بين المنتجات الشخصية والتغليف التجاري؟' 
                : 'Need a Custom Package Combining Stationery & Brand Packaging?'}
            </h3>
            <p className="text-xs sm:text-sm text-primary-foreground/80 leading-relaxed">
              {isArabic
                ? 'فريق الاستوديو لدينا مستعد لمساعدتك في تخصيص ألوان الألياف، مقاسات الأظرف والعلب، ونقش الشعار بالحفر الغائر أو طباعة رقائق الفويل الذهبية.'
                : 'Our Cairo & Sinai papermaking studios work directly with you to craft bespoke fiber hues, custom envelope/box dimensions, and embossed signatures.'}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0 w-full lg:w-auto">
            <a
              href={createBundleOrderLink(lang)}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-accent text-accent-foreground font-bold text-xs sm:text-sm hover:bg-accent-200 transition-all shadow-paper flex items-center justify-center gap-2 active:scale-95"
            >
              <MessageSquare className="w-4 h-4 text-primary" />
              <span>{isArabic ? 'تواصل مع فريق التصنيع' : 'Chat with Production Studio'}</span>
            </a>
          </div>
        </div>

      </div>

    </section>
  );
};
