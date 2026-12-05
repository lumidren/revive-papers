import React, { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useCart } from '../context/CartContext';
import { responsiveImg, sized } from '../utils/images';
import { createWhatsAppOrderLink } from '../data/products';
import {
  MessageSquare,
  Leaf,
  X,
  ShoppingBag,
  Plus,
  Minus,
  Check
} from 'lucide-react';

// 600 -> "600", 6.5 -> "6.50"
const formatPrice = (n) => (Number.isInteger(n) ? String(n) : n.toFixed(2));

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
      const displayDimensions = isArabic ? product.dimensionsAr : product.dimensions;
      const orderUrl = createWhatsAppOrderLink(product, lang);
      const currentQty = getQty(product);
      const isIndividual = product.target === 'individual';
      // Made-to-order items have no fixed price: they get a quote button instead of the basket.
      const onRequest = product.price == null;
      const details = [displayFiber, displayDimensions, product.gsm].filter(Boolean).join(' · ');

      return (
        <div
          key={product.id}
          className="bg-card rounded-3xl border border-border overflow-hidden hover:shadow-paper-lg transition-shadow flex flex-col"
        >
          <button
            type="button"
            className="relative block aspect-[4/3] bg-muted overflow-hidden cursor-zoom-in"
            onClick={() => openZoom(product)}
            aria-label={isArabic ? `تكبير صورة ${displayName}` : `Enlarge photo of ${displayName}`}
          >
            <ProductImage
              {...responsiveImg(product.image, '(min-width: 1280px) 400px, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw')}
              width={640}
              height={480}
              alt={displayName}
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </button>

          <div className="p-5 flex-1 flex flex-col gap-4">
            <div className="flex-1 space-y-1.5">
              <h3 className="font-serif text-lg font-bold text-foreground">
                {displayName}
              </h3>
              {details && <p className="text-xs text-muted-foreground line-clamp-2">{details}</p>}
              <p className="text-sm text-foreground/75 leading-relaxed line-clamp-3">
                {displayDesc}
              </p>
            </div>

            <div className="pt-4 border-t border-border/80 space-y-3">
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-lg font-bold text-primary tabular-nums">
                  {onRequest
                    ? (isArabic ? 'السعر حسب الطلب' : 'Price on request')
                    : (isArabic ? `${formatPrice(product.price)} جنيه` : `EGP ${formatPrice(product.price)}`)}
                </span>
                {!isIndividual && product.minOrder > 1 && (
                  <span className="text-xs text-muted-foreground">
                    {isArabic ? `الحد الأدنى ${product.minOrder} قطعة` : `Min. ${product.minOrder} pcs`}
                  </span>
                )}
              </div>

              {onRequest ? (
                <a
                  href={orderUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 px-3 rounded-xl font-bold text-xs flex items-center justify-center gap-2 bg-primary text-primary-foreground hover:bg-primary-700 transition-colors"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>{isArabic ? 'اطلب عرض سعر على واتساب' : 'Get a quote on WhatsApp'}</span>
                </a>
              ) : (
                <div className="flex items-center gap-2">
                  <div className="flex items-center bg-muted/80 rounded-xl p-1 border border-border shrink-0">
                    <button
                      type="button"
                      onClick={() => setQty(product.id, currentQty - 1)}
                      className="w-7 h-7 rounded-lg flex items-center justify-center text-foreground hover:bg-background transition-colors"
                      aria-label={isArabic ? 'تقليل الكمية' : 'Decrease quantity'}
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <input
                      type="number"
                      min="1"
                      max="99999"
                      value={currentQty}
                      onChange={(e) => setQty(product.id, e.target.value)}
                      aria-label={isArabic ? 'الكمية' : 'Quantity'}
                      className="w-10 text-center text-xs font-bold bg-transparent text-foreground focus:outline-none tabular-nums"
                    />
                    <button
                      type="button"
                      onClick={() => setQty(product.id, currentQty + 1)}
                      className="w-7 h-7 rounded-lg flex items-center justify-center text-foreground hover:bg-background transition-colors"
                      aria-label={isArabic ? 'زيادة الكمية' : 'Increase quantity'}
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={(e) => handleAddToCart(product, e)}
                    className={`flex-1 min-w-0 py-2.5 px-2 rounded-xl font-bold text-xs whitespace-nowrap flex items-center justify-center gap-1.5 transition-colors ${
                      addedItemNotice === product.id
                        ? 'bg-emerald-700 text-white'
                        : 'bg-primary text-primary-foreground hover:bg-primary-700'
                    }`}
                  >
                    {addedItemNotice === product.id ? (
                      <>
                        <Check className="w-4 h-4" />
                        <span>{isArabic ? 'أضيفت للسلة' : 'Added'}</span>
                      </>
                    ) : (
                      <span>{isArabic ? 'أضف للسلة' : 'Add to Cart'}</span>
                    )}
                  </button>

                  <a
                    href={orderUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 shrink-0 rounded-xl border border-border bg-card hover:bg-muted text-foreground flex items-center justify-center transition-colors"
                    title={isArabic ? 'اسأل عن المنتج على واتساب' : 'Ask about it on WhatsApp'}
                    aria-label={isArabic ? 'اسأل عن المنتج على واتساب' : 'Ask about it on WhatsApp'}
                  >
                    <MessageSquare className="w-4 h-4 text-primary" />
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      );
    })}
  </div>

    {/* Zoom view with photo gallery */}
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
              <p className="text-xs text-muted-foreground mt-0.5">
                {[isArabic ? zoomProduct.fiberAr : zoomProduct.fiber, isArabic ? zoomProduct.dimensionsAr : zoomProduct.dimensions, zoomProduct.gsm].filter(Boolean).join(' · ')}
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
                  <ShoppingBag className="w-4 h-4" />
                  <span>{isArabic ? 'أضف للسلة' : 'Add to Cart'}</span>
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
