import React, { useState, useMemo } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { responsiveImg } from '../utils/images';
import { useCart } from '../context/CartContext';
import { PRODUCTS, createWhatsAppOrderLink, createBundleOrderLink } from '../data/products';
import { 
  MessageSquare, 
  Leaf, 
  Sparkles, 
  Layers, 
  Package, 
  Maximize2, 
  X, 
  ShoppingBag, 
  Plus, 
  Minus, 
  Check,
  BookOpen,
  Building2,
  FileCheck2,
  Printer,
  ArrowRight,
  ArrowLeft
} from 'lucide-react';

export const Products = () => {
  const { t, lang, isRTL } = useLanguage();
  const { addToCart } = useCart();
  const isArabic = lang === 'ar';

  // Section Mode: 'individual' (Retail / Normal client) | 'enterprise' (Brands / B2B) | 'all'
  const [activeSection, setActiveSection] = useState('individual');
  const [zoomProduct, setZoomProduct] = useState(null);
  const [cardQuantities, setCardQuantities] = useState({});
  const [addedItemNotice, setAddedItemNotice] = useState(null);

  const getQty = (product) => {
    if (cardQuantities[product.id]) return cardQuantities[product.id];
    // Default quantity: 1 for individual, minOrder for enterprise
    return product.target === 'individual' ? 1 : Math.max(1, product.minOrder || 1);
  };

  const setQty = (id, val) => {
    const parsed = Math.max(1, Math.min(99999, parseInt(val) || 1));
    setCardQuantities((prev) => ({ ...prev, [id]: parsed }));
  };

  const handleAddToCart = (product, e) => {
    if (e) e.stopPropagation();
    const qty = getQty(product);
    addToCart(product, qty);
    setAddedItemNotice(product.id);
    setTimeout(() => {
      setAddedItemNotice(null);
    }, 2000);
  };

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
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayedProducts.map((product) => {
            const displayName = isArabic ? product.nameAr : product.name;
            const displayFiber = isArabic ? product.fiberAr : product.fiber;
            const displayDesc = isArabic ? product.descriptionAr : product.description;
            const displayBadge = isArabic ? product.badgeAr : product.badge;
            const displayDimensions = isArabic ? product.dimensionsAr : product.dimensions;
            const orderUrl = createWhatsAppOrderLink(product, lang);
            const currentQty = getQty(product);
            const isIndividual = product.target === 'individual';

            return (
              <div
                key={product.id}
                className="bg-card rounded-3xl border border-border overflow-hidden hover:shadow-paper-lg transition-all flex flex-col justify-between group"
              >
                {/* Image & Lightbox Trigger */}
                <div
                  className="relative aspect-[4/3] bg-muted overflow-hidden cursor-pointer"
                  onClick={() => setZoomProduct(product)}
                >
                  <img
                    {...responsiveImg(product.image, '(min-width: 1280px) 400px, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw')}
                    width={640}
                    height={480}
                    alt={displayName}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                    loading="lazy"
                  />
                  <div className="absolute top-3 inset-x-3 flex items-center justify-between pointer-events-none">
                    <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-primary text-primary-foreground shadow-sm flex items-center gap-1">
                      <Sparkles className="w-3 h-3 text-accent" />
                      {displayBadge}
                    </span>
                    {product.gsm && (
                      <span className="px-2.5 py-1 rounded-full text-[10px] font-semibold bg-background/90 text-foreground shadow-sm">
                        {product.gsm}
                      </span>
                    )}
                  </div>

                  {/* Target pill */}
                  <div className="absolute bottom-3 left-3 pointer-events-none">
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold shadow-xs ${
                      isIndividual 
                        ? 'bg-amber-100/95 text-amber-900 border border-amber-300' 
                        : 'bg-emerald-100/95 text-emerald-900 border border-emerald-300'
                    }`}>
                      {isIndividual ? (isArabic ? '🛍️ أفراد / بالتجزئة' : '🛍️ Retail / Personal') : (isArabic ? '🏢 كميات للشركات' : '🏢 Enterprise Batch')}
                    </span>
                  </div>

                  {/* Zoom Overlay */}
                  <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="p-2 rounded-full bg-background/90 text-foreground text-xs font-semibold flex items-center gap-1.5 shadow-sm">
                      <Maximize2 className="w-3.5 h-3.5" />
                      <span>{isArabic ? 'تكبير وفحص الملمس' : 'Inspect Texture'}</span>
                    </span>
                  </div>
                </div>

                {/* Details Section */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-primary">
                      <Leaf className="w-3.5 h-3.5 shrink-0" />
                      <span className="line-clamp-1">{displayFiber}</span>
                    </div>

                    <h3 className="font-serif text-lg font-bold text-foreground">
                      {displayName}
                    </h3>

                    {displayDimensions && (
                      <div className="inline-flex items-center gap-1.5 text-[11px] font-mono text-muted-foreground bg-muted/80 px-2.5 py-1 rounded-lg border border-border/60">
                        <Layers className="w-3 h-3 text-primary shrink-0" />
                        <span>{displayDimensions}</span>
                      </div>
                    )}

                    <p className="text-xs text-muted-foreground mt-1 line-clamp-3 leading-relaxed">
                      {displayDesc}
                    </p>

                    {/* Feature tags if present */}
                    {product.features && (
                      <div className="flex flex-wrap gap-1 pt-1">
                        {((isArabic && product.featuresAr) || product.features).map((feat, idx) => (
                          <span key={idx} className="text-[10px] font-medium px-2 py-0.5 rounded-md bg-muted/60 text-foreground/80 border border-border/40">
                            {feat}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Pricing & Cart Controls */}
                  <div className="pt-3 border-t border-border/80 space-y-3">
                    <div className="flex items-baseline justify-between text-xs">
                      <div>
                        <span className="text-muted-foreground">{product.currency}</span>{' '}
                        <span className="text-xl font-bold text-primary font-mono">
                          {product.price.toFixed(2)}
                        </span>
                        <span className="text-[10px] text-muted-foreground"> / {isArabic ? 'قطعة أو باقة' : 'unit / set'}</span>
                      </div>
                      
                      <span className="text-[10px] font-semibold text-primary/90 bg-primary/10 px-2 py-0.5 rounded-md">
                        {isIndividual 
                          ? (isArabic ? 'متاح بالقطعة' : '1 pc retail') 
                          : (isArabic ? `أقل كمية: ${product.minOrder}` : `Min: ${product.minOrder} pcs`)}
                      </span>
                    </div>

                    {/* Quantity Stepper & Presets */}
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center bg-muted/80 rounded-xl p-1 border border-border">
                        <button
                          type="button"
                          onClick={() => setQty(product.id, currentQty - 1)}
                          className="w-7 h-7 rounded-lg flex items-center justify-center text-foreground hover:bg-background transition-colors"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <input
                          type="number"
                          min="1"
                          max="99999"
                          value={currentQty}
                          onChange={(e) => setQty(product.id, e.target.value)}
                          className="w-12 text-center text-xs font-bold font-mono bg-transparent text-foreground focus:outline-none"
                        />
                        <button
                          type="button"
                          onClick={() => setQty(product.id, currentQty + 1)}
                          className="w-7 h-7 rounded-lg flex items-center justify-center text-foreground hover:bg-background transition-colors"
                          aria-label="Increase quantity"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      {/* Quick preset pills */}
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => setQty(product.id, 1)}
                          className={`text-[10px] px-2 py-1 rounded-lg border transition-colors ${
                            currentQty === 1
                              ? 'border-primary bg-primary/10 text-primary font-bold'
                              : 'border-border text-muted-foreground hover:bg-muted'
                          }`}
                          title="Sample / 1 pc"
                        >
                          {isArabic ? '١ قطعة' : '1 pc'}
                        </button>

                        {!isIndividual && product.minOrder > 1 && (
                          <button
                            type="button"
                            onClick={() => setQty(product.id, product.minOrder)}
                            className={`text-[10px] px-2 py-1 rounded-lg border transition-colors ${
                              currentQty === product.minOrder
                                ? 'border-primary bg-primary/10 text-primary font-bold'
                                : 'border-border text-muted-foreground hover:bg-muted'
                            }`}
                            title="Wholesale batch"
                          >
                            {product.minOrder} {isArabic ? 'جملة' : 'bulk'}
                          </button>
                        )}
                      </div>
                    </div>

                    {/* Dual Action: Add to Cart + WhatsApp Chat */}
                    <div className="grid grid-cols-5 gap-2">
                      <button
                        type="button"
                        onClick={(e) => handleAddToCart(product, e)}
                        className={`col-span-4 py-2.5 px-3 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all active:scale-95 shadow-sm ${
                          addedItemNotice === product.id
                            ? 'bg-emerald-600 text-white'
                            : 'bg-primary text-primary-foreground hover:bg-primary-700'
                        }`}
                      >
                        {addedItemNotice === product.id ? (
                          <>
                            <Check className="w-4 h-4" />
                            <span>{isArabic ? 'تمت الإضافة للسلة!' : 'Added to Cart!'}</span>
                          </>
                        ) : (
                          <>
                            <ShoppingBag className="w-4 h-4 text-accent" />
                            <span>
                              {isArabic
                                ? `أضف (${currentQty}) للسلة`
                                : `Add (${currentQty}) to Cart`}
                            </span>
                          </>
                        )}
                      </button>

                      <a
                        href={orderUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="col-span-1 py-2.5 rounded-xl border border-border bg-card hover:bg-muted text-foreground flex items-center justify-center transition-colors"
                        title={isArabic ? 'محادثة مباشرة للمنتج' : 'Quick WhatsApp inquiry'}
                        aria-label="Quick WhatsApp inquiry"
                      >
                        <MessageSquare className="w-4 h-4 text-primary" />
                      </a>
                    </div>

                  </div>
                </div>
              </div>
            );
          })}
        </div>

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

      {/* Lightbox Image & Texture Zoom Modal */}
      {zoomProduct && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-in fade-in"
          onClick={() => setZoomProduct(null)}
        >
          <div
            className="relative max-w-2xl w-full bg-background rounded-3xl p-6 border border-border shadow-paper-xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setZoomProduct(null)}
              className="absolute top-4 right-4 p-2 rounded-full bg-muted text-foreground hover:bg-accent/40 transition-colors"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-muted border border-border">
              <img
                {...responsiveImg(zoomProduct.image, '(min-width: 720px) 624px, 92vw', [640, 960, 1280])}
                width={1280}
                height={960}
                alt={isArabic ? zoomProduct.nameAr : zoomProduct.name}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
              <div>
                <h4 className="font-serif text-lg font-bold text-foreground">
                  {isArabic ? zoomProduct.nameAr : zoomProduct.name}
                </h4>
                <p className="text-xs text-muted-foreground font-mono">
                  {[isArabic ? zoomProduct.dimensionsAr : zoomProduct.dimensions, zoomProduct.gsm].filter(Boolean).join(' • ')}
                </p>
                <p className="text-[11px] text-primary font-semibold mt-1">
                  {isArabic ? zoomProduct.fiberAr : zoomProduct.fiber}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    handleAddToCart(zoomProduct);
                    setZoomProduct(null);
                  }}
                  className="px-5 py-2.5 rounded-xl bg-primary text-primary-foreground text-xs font-bold hover:bg-primary-700 transition-colors flex items-center justify-center gap-2 shadow-sm"
                >
                  <ShoppingBag className="w-4 h-4 text-accent" />
                  <span>{isArabic ? 'إضافة للسلة' : 'Add to Cart'}</span>
                </button>

                <a
                  href={createWhatsAppOrderLink(zoomProduct, lang)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl border border-border bg-card hover:bg-muted text-foreground flex items-center justify-center transition-colors"
                  title={isArabic ? 'طلب مباشر عبر واتساب' : 'Direct WhatsApp'}
                >
                  <MessageSquare className="w-4 h-4 text-primary" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

    </section>
  );
};
