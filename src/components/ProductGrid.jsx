import React, { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useCart } from '../context/CartContext';
import { responsiveImg, sized } from '../utils/images';
import { createWhatsAppOrderLink } from '../data/products';
import {
  MessageSquare,
  Leaf,
  Sparkles,
  Layers,
  Maximize2,
  X,
  ShoppingBag,
  Plus,
  Minus,
  Check,
  Images
} from 'lucide-react';

// A product photo that falls back to a plain paper tile if the file is missing,
// instead of showing a broken image. Also catches failures that happened
// before React hydrated (when onError wasn't attached yet).
const ProductImage = ({ className, alt, ...props }) => {
  const ref = useRef(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const img = ref.current;
    if (img && img.complete && img.naturalWidth === 0) setFailed(true);
  }, []);

  if (failed) {
    return (
      <div role="img" aria-label={alt} className={`${className} bg-kraft-texture flex items-center justify-center`}>
        <Leaf className="w-10 h-10 text-primary/30" />
      </div>
    );
  }
  return <img ref={ref} alt={alt} className={className} onError={() => setFailed(true)} {...props} />;
};

// Product cards with quantity controls, add-to-basket and the zoom view.
// Shared by the home page section and the products page.
export const ProductGrid = ({ products }) => {
  const { lang } = useLanguage();
  const { addToCart } = useCart();
  const isArabic = lang === 'ar';

  const [zoomProduct, setZoomProduct] = useState(null);
  const [zoomIndex, setZoomIndex] = useState(0);
  const openZoom = (product) => {
    setZoomIndex(0);
    setZoomProduct(product);
  };
  const zoomPhotos = zoomProduct ? [zoomProduct.image, ...(zoomProduct.gallery || [])] : [];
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

  return (
    <>
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
    {products.map((product) => {
      const displayName = isArabic ? product.nameAr : product.name;
      const displayFiber = isArabic ? product.fiberAr : product.fiber;
      const displayDesc = isArabic ? product.descriptionAr : product.description;
      const displayBadge = isArabic ? product.badgeAr : product.badge;
      const displayDimensions = isArabic ? product.dimensionsAr : product.dimensions;
      const orderUrl = createWhatsAppOrderLink(product, lang);
      const currentQty = getQty(product);
      const isIndividual = product.target === 'individual';
      // Made-to-order items have no fixed price: they get a quote button instead of the basket.
      const onRequest = product.price == null;
      const photoCount = 1 + (product.gallery?.length || 0);

      return (
        <div
          key={product.id}
          className="bg-card rounded-3xl border border-border overflow-hidden hover:shadow-paper-lg transition-all flex flex-col justify-between group"
        >
          {/* Image & Lightbox Trigger */}
          <div
            className="relative aspect-[4/3] bg-muted overflow-hidden cursor-pointer"
            onClick={() => openZoom(product)}
          >
            <ProductImage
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

            {/* More photos in the zoom view */}
            {photoCount > 1 && (
              <div className="absolute bottom-3 right-3 pointer-events-none">
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-background/90 text-foreground shadow-xs flex items-center gap-1">
                  <Images className="w-3 h-3 text-primary" />
                  {isArabic ? `${photoCount.toLocaleString('ar-EG')} صور` : `${photoCount} photos`}
                </span>
              </div>
            )}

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
                {onRequest ? (
                  <span className="text-base font-bold text-primary">
                    {isArabic ? 'السعر حسب الطلب' : 'Price on request'}
                  </span>
                ) : (
                  <div>
                    <span className="text-muted-foreground">{product.currency}</span>{' '}
                    <span className="text-xl font-bold text-primary font-mono">
                      {product.price.toFixed(2)}
                    </span>
                    <span className="text-[10px] text-muted-foreground"> / {isArabic ? 'قطعة أو باقة' : 'unit / set'}</span>
                  </div>
                )}

                <span className="text-[10px] font-semibold text-primary/90 bg-primary/10 px-2 py-0.5 rounded-md">
                  {isIndividual
                    ? (isArabic ? 'متاح بالقطعة' : '1 pc retail')
                    : product.minOrder
                      ? (isArabic ? `أقل كمية: ${product.minOrder}` : `Min: ${product.minOrder} pcs`)
                      : (isArabic ? 'تصميم خاص' : 'Made to order')}
                </span>
              </div>

              {onRequest ? (
                <a
                  href={orderUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 px-3 rounded-xl font-bold text-xs flex items-center justify-center gap-2 bg-primary text-primary-foreground hover:bg-primary-700 transition-all active:scale-95 shadow-sm"
                >
                  <MessageSquare className="w-4 h-4 text-accent" />
                  <span>{isArabic ? 'اطلب عرض سعر على واتساب' : 'Get a quote on WhatsApp'}</span>
                </a>
              ) : (
              <>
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
              </>
              )}

            </div>
          </div>
        </div>
      );
    })}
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
            <ProductImage
              key={zoomPhotos[zoomIndex]}
              {...responsiveImg(zoomPhotos[zoomIndex], '(min-width: 720px) 624px, 92vw', [640, 960, 1280])}
              width={1280}
              height={960}
              alt={isArabic ? zoomProduct.nameAr : zoomProduct.name}
              className="w-full h-full object-cover"
            />
          </div>

          {zoomPhotos.length > 1 && (
            <div className="flex gap-2 overflow-x-auto no-scrollbar">
              {zoomPhotos.map((photo, i) => (
                <button
                  key={photo}
                  type="button"
                  onClick={() => setZoomIndex(i)}
                  aria-label={isArabic ? `صورة ${i + 1}` : `Photo ${i + 1}`}
                  aria-current={i === zoomIndex}
                  className={`shrink-0 w-20 aspect-[4/3] rounded-lg overflow-hidden border-2 transition-colors ${
                    i === zoomIndex ? 'border-primary' : 'border-transparent opacity-70 hover:opacity-100'
                  }`}
                >
                  <ProductImage src={sized(photo, 160)} alt="" width={160} height={120} decoding="async" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}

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
              {zoomProduct.price != null && (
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
              )}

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
    </>
  );
};
