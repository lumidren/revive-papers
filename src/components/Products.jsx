import React, { useState, useMemo } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useCart } from '../context/CartContext';
import { PRODUCTS, createWhatsAppOrderLink, createBundleOrderLink } from '../data/products';
import { MessageSquare, Leaf, Sparkles, Layers, Package, Maximize2, X, ShoppingBag, Plus, Minus, Check } from 'lucide-react';

export const Products = () => {
  const { t, lang, isRTL } = useLanguage();
  const { addToCart } = useCart();
  const isArabic = lang === 'ar';

  const [activeCategory, setActiveCategory] = useState('all');
  const [zoomProduct, setZoomProduct] = useState(null);
  const [cardQuantities, setCardQuantities] = useState({});
  const [addedItemNotice, setAddedItemNotice] = useState(null);

  const getQty = (id) => cardQuantities[id] || 1;
  const setQty = (id, val) => {
    const parsed = Math.max(1, Math.min(99999, parseInt(val) || 1));
    setCardQuantities((prev) => ({ ...prev, [id]: parsed }));
  };

  const handleAddToCart = (product, e) => {
    if (e) e.stopPropagation();
    const qty = getQty(product.id);
    addToCart(product, qty);
    setAddedItemNotice(product.id);
    setTimeout(() => {
      setAddedItemNotice(null);
    }, 2000);
  };

  const categories = [
    { id: 'all', label: t.products.filterAll },
    { id: 'packaging', label: t.products.filterPackaging },
    { id: 'stationery', label: t.products.filterStationery },
  ];

  const filteredProducts = useMemo(() => {
    if (activeCategory === 'all') return PRODUCTS;
    return PRODUCTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  return (
    <section id="products" className="py-16 sm:py-20 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="max-w-2xl space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-primary">
              {t.products.eyebrow}
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground">
              {t.products.title}
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {t.products.description}
            </p>
          </div>
          
          <a
            href="https://wa.me/201202386180?text=Hi%20Revive%2C%20I%20would%20like%20to%20request%20a%20full%20product%20catalogue%20and%20wholesale%20price%20list."
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-bold text-primary hover:underline flex items-center gap-1.5 shrink-0"
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>{isArabic ? 'طلب كتالوج الأسعار الكامل عبر واتساب' : 'Request Wholesale Catalog via WhatsApp'}</span>
          </a>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap gap-2 pt-2">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-5 py-2.5 rounded-full text-xs font-semibold transition-all ${
                activeCategory === cat.id
                  ? 'bg-primary text-primary-foreground shadow-sm'
                  : 'bg-card hover:bg-muted text-foreground border border-border'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => {
            const displayName = isArabic ? product.nameAr : product.name;
            const displayFiber = isArabic ? product.fiberAr : product.fiber;
            const displayDesc = isArabic ? product.descriptionAr : product.description;
            const displayBadge = isArabic ? product.badgeAr : product.badge;
            const displayDimensions = isArabic ? product.dimensionsAr : product.dimensions;
            const orderUrl = createWhatsAppOrderLink(product, lang);

            return (
              <div
                key={product.id}
                className="bg-card rounded-3xl border border-border overflow-hidden hover:shadow-paper-lg transition-all flex flex-col justify-between group"
              >
                {/* Product Image */}
                <div 
                  className="relative aspect-[4/3] bg-muted overflow-hidden cursor-pointer"
                  onClick={() => setZoomProduct(product)}
                >
                  <img
                    src={product.image}
                    alt={displayName}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                    loading="lazy"
                  />
                  <div className="absolute top-3 inset-x-3 flex items-center justify-between">
                    <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-primary text-primary-foreground shadow-sm flex items-center gap-1">
                      <Sparkles className="w-3 h-3 text-accent" />
                      {displayBadge}
                    </span>
                    <span className="px-2.5 py-1 rounded-full text-[10px] font-semibold bg-background/90 text-foreground shadow-sm">
                      {product.gsm}
                    </span>
                  </div>

                  <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="p-2 rounded-full bg-background/90 text-foreground text-xs font-semibold flex items-center gap-1.5 shadow-sm">
                      <Maximize2 className="w-3.5 h-3.5" />
                      <span>{isArabic ? 'تكبير الصورة' : 'Zoom Image'}</span>
                    </span>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-primary">
                      <Leaf className="w-3.5 h-3.5 shrink-0" />
                      <span className="line-clamp-1">{displayFiber}</span>
                    </div>

                    <h3 className="font-serif text-lg font-bold text-foreground">
                      {displayName}
                    </h3>

                    {/* Physical Dimensions Badge */}
                    <div className="inline-flex items-center gap-1.5 text-[11px] font-mono text-muted-foreground bg-muted/80 px-2.5 py-1 rounded-lg border border-border/60">
                      <Package className="w-3 h-3 text-primary shrink-0" />
                      <span>{displayDimensions}</span>
                    </div>

                    <p className="text-xs text-muted-foreground mt-1 line-clamp-3 leading-relaxed">
                      {displayDesc}
                    </p>
                  </div>

                  {/* Price, Quantity & Add to Cart Action */}
                  <div className="pt-3 border-t border-border/80 space-y-3">
                    <div className="flex items-baseline justify-between text-xs">
                      <div>
                        <span className="text-muted-foreground">{product.currency}</span>{' '}
                        <span className="text-xl font-bold text-primary font-mono">
                          {product.price.toFixed(2)}
                        </span>
                        <span className="text-[10px] text-muted-foreground"> / {isArabic ? 'قطعة' : 'unit'}</span>
                      </div>
                      <span className="text-[10px] font-semibold text-primary/80 bg-primary/10 px-2 py-0.5 rounded-md">
                        {product.minOrder === 1
                          ? (isArabic ? 'متاح بالقطعة' : '1 pc retail')
                          : (isArabic ? 'عينة (١) أو بالجملة' : '1 pc Sample / Bulk')}
                      </span>
                    </div>

                    {/* Quantity Stepper & Quick Presets */}
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center bg-muted/80 rounded-xl p-1 border border-border">
                        <button
                          type="button"
                          onClick={() => setQty(product.id, getQty(product.id) - 1)}
                          className="w-7 h-7 rounded-lg flex items-center justify-center text-foreground hover:bg-background transition-colors"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <input
                          type="number"
                          min="1"
                          max="99999"
                          value={getQty(product.id)}
                          onChange={(e) => setQty(product.id, e.target.value)}
                          className="w-12 text-center text-xs font-bold font-mono bg-transparent text-foreground focus:outline-none"
                        />
                        <button
                          type="button"
                          onClick={() => setQty(product.id, getQty(product.id) + 1)}
                          className="w-7 h-7 rounded-lg flex items-center justify-center text-foreground hover:bg-background transition-colors"
                          aria-label="Increase quantity"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => setQty(product.id, 1)}
                          className={`text-[10px] px-2 py-1 rounded-lg border transition-colors ${
                            getQty(product.id) === 1
                              ? 'border-primary bg-primary/10 text-primary font-bold'
                              : 'border-border text-muted-foreground hover:bg-muted'
                          }`}
                          title="Sample / 1 pc"
                        >
                          {isArabic ? '١ عينة' : '1 Sample'}
                        </button>
                        {product.minOrder > 1 && (
                          <button
                            type="button"
                            onClick={() => setQty(product.id, product.minOrder)}
                            className={`text-[10px] px-2 py-1 rounded-lg border transition-colors ${
                              getQty(product.id) === product.minOrder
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

                    {/* Action Buttons: Add to Cart (Primary) & Direct WhatsApp (Secondary) */}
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
                                ? `أضف (${getQty(product.id)}) للسلة`
                                : `Add (${getQty(product.id)}) to Cart`}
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

        {/* Multi-Product Bundle Quote Card */}
        <div className="p-8 rounded-3xl bg-primary text-primary-foreground flex flex-col sm:flex-row items-center justify-between gap-6 shadow-paper">
          <div className="space-y-2 text-center sm:text-left max-w-xl">
            <span className="text-xs font-bold uppercase tracking-wider text-accent">
              {isArabic ? 'باقات الشركات والمقاهي' : 'Enterprise & Cafe Packages'}
            </span>
            <h3 className="font-serif text-2xl font-bold">
              {isArabic ? 'هل ترغب في طلب باقة تغليف متكاملة لعلامتك؟' : 'Need a Multi-Product Custom Packaging Bundle?'}
            </h3>
            <p className="text-xs sm:text-sm text-primary-foreground/80 leading-relaxed">
              {isArabic
                ? 'اجمع بين الأكياس والعلب وكروت الشكر في طلبية واحدة مع خصومات تصنيع خاصة لرواد الأعمال والمشاريع الناشئة.'
                : 'Combine shopping bags, rigid gift boxes, and plantable thank-you cards in one seamless production run with tiered volume savings.'}
            </p>
          </div>

          <a
            href={createBundleOrderLink(lang)}
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-3.5 rounded-full bg-accent text-accent-foreground font-bold text-xs sm:text-sm hover:bg-accent-200 transition-all shadow-paper flex items-center gap-2 shrink-0 active:scale-95"
          >
            <MessageSquare className="w-4 h-4 text-primary" />
            <span>{isArabic ? 'طلب عرض سعر للباقة' : 'Request Bundle Quote on WhatsApp'}</span>
          </a>
        </div>

      </div>

      {/* Lightweight Image Lightbox Modal */}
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
                src={zoomProduct.image}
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
                  {isArabic ? zoomProduct.dimensionsAr : zoomProduct.dimensions} • {zoomProduct.gsm}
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
