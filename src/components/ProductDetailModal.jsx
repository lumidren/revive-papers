import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useCart } from '../context/CartContext';
import { 
  X, 
  Leaf, 
  ShieldCheck, 
  Sparkles, 
  Plus, 
  Minus, 
  ShoppingBag, 
  MessageSquare,
  Layers,
  Award
} from 'lucide-react';

export const ProductDetailModal = () => {
  const { lang, t, isRTL } = useLanguage();
  const { selectedProduct, setSelectedProduct, addItem } = useCart();
  const [quantity, setQuantity] = useState(1);

  if (!selectedProduct) return null;

  const isArabic = lang === 'ar';
  const min = selectedProduct.minOrder || 1;
  const currentQty = quantity < min ? min : quantity;

  const handleAddToCart = () => {
    addItem(selectedProduct, currentQty);
    setSelectedProduct(null);
  };

  const handleWhatsAppInquiry = () => {
    const text = `🌿 *Revive Product Inquiry*\n` +
      `Product: ${selectedProduct.name} (${selectedProduct.gsm})\n` +
      `Fiber: ${selectedProduct.fiber}\n` +
      `Inquired Quantity: ${currentQty} units\n` +
      `Unit Price: EGP ${selectedProduct.price.toFixed(2)}\n\n` +
      `Hi Revive, I'd like more details on custom printing, sample proofing, and delivery time for this item.`;
    window.open(`https://wa.me/201202386180?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-3xl bg-background rounded-3xl border border-border shadow-paper-xl overflow-hidden max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={() => setSelectedProduct(null)}
          className="absolute top-4 right-4 z-10 p-2 rounded-full bg-background/80 hover:bg-background text-foreground border border-border/80 transition-colors shadow-sm"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Scrollable Content */}
        <div className="overflow-y-auto p-6 sm:p-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 items-start">
            
            {/* Image & Fiber Spec Pill */}
            <div className="space-y-3">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-muted border border-border">
                <img
                  src={selectedProduct.image}
                  alt={isArabic ? selectedProduct.nameAr : selectedProduct.name}
                  className="w-full h-full object-cover"
                />
                {selectedProduct.badge && (
                  <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-bold bg-primary text-primary-foreground shadow-sm flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5 text-accent" />
                    {selectedProduct.badge}
                  </span>
                )}
              </div>

              {/* Eco Impact Highlight Box */}
              <div className="p-4 rounded-2xl bg-emerald-950/5 border border-primary/20 flex items-start gap-3">
                <Leaf className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <div className="text-xs space-y-1">
                  <p className="font-bold text-primary">
                    {isArabic ? 'الأثر البيئي المباشر' : 'Direct Environmental Impact'}
                  </p>
                  <p className="text-muted-foreground">
                    {isArabic ? selectedProduct.impactAr : selectedProduct.impact}
                  </p>
                </div>
              </div>
            </div>

            {/* Product Details & Specs */}
            <div className="space-y-4">
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold text-primary mb-1">
                  <Layers className="w-3.5 h-3.5" />
                  <span>{isArabic ? selectedProduct.fiberAr : selectedProduct.fiber}</span>
                </div>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-foreground">
                  {isArabic ? selectedProduct.nameAr : selectedProduct.name}
                </h2>
                <div className="mt-2 flex items-baseline gap-2">
                  <span className="text-2xl font-extrabold text-primary">
                    {selectedProduct.currency} {selectedProduct.price.toFixed(2)}
                  </span>
                  <span className="text-xs text-muted-foreground">/ unit</span>
                  {selectedProduct.minOrder > 1 && (
                    <span className="text-xs font-medium px-2.5 py-0.5 rounded-full bg-secondary text-secondary-foreground">
                      {t.shop.minOrder}: {selectedProduct.minOrder.toLocaleString()}
                    </span>
                  )}
                </div>
              </div>

              <p className="text-sm text-foreground/80 leading-relaxed">
                {isArabic ? selectedProduct.descriptionAr : selectedProduct.description}
              </p>

              {/* Technical Specifications Grid */}
              <div className="grid grid-cols-2 gap-2 text-xs py-2 border-y border-border">
                <div>
                  <span className="text-muted-foreground">{isArabic ? 'وزن الورق:' : 'Paper Weight:'}</span>{' '}
                  <span className="font-bold text-foreground">{selectedProduct.gsm}</span>
                </div>
                <div>
                  <span className="text-muted-foreground">{isArabic ? 'الملمس:' : 'Texture:'}</span>{' '}
                  <span className="font-bold text-foreground">
                    {isArabic ? selectedProduct.textureAr : selectedProduct.texture}
                  </span>
                </div>
                <div>
                  <span className="text-muted-foreground">{isArabic ? 'المنشأ:' : 'Origin:'}</span>{' '}
                  <span className="font-bold text-foreground">Egypt (100% Upcycled)</span>
                </div>
                <div>
                  <span className="text-muted-foreground">{isArabic ? 'المعالجة:' : 'Bleach:'}</span>{' '}
                  <span className="font-bold text-foreground">Zero Chlorine Bleach</span>
                </div>
              </div>

              {/* Features List */}
              <div className="space-y-1.5">
                <p className="text-xs font-bold text-foreground uppercase tracking-wider">
                  {isArabic ? 'المميزات والمواصفات:' : 'Features & Customization:'}
                </p>
                <ul className="space-y-1 text-xs text-muted-foreground">
                  {(isArabic ? selectedProduct.featuresAr : selectedProduct.features).map((feat, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <ShieldCheck className="w-3.5 h-3.5 text-primary shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Quantity Selector & Action Buttons */}
              <div className="pt-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-foreground">
                    {isArabic ? 'الكمية المطلوبة:' : 'Quantity:'}
                  </span>
                  <div className="flex items-center gap-2 border border-border rounded-xl px-2 py-1 bg-card">
                    <button
                      onClick={() => setQuantity(Math.max(min, currentQty - (min > 1 ? min : 10)))}
                      className="p-1 text-foreground/70 hover:text-foreground"
                      aria-label="Decrease quantity"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="font-bold text-sm min-w-[50px] text-center font-mono">
                      {currentQty.toLocaleString()}
                    </span>
                    <button
                      onClick={() => setQuantity(currentQty + (min > 1 ? min : 10))}
                      className="p-1 text-foreground/70 hover:text-foreground"
                      aria-label="Increase quantity"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <button
                    onClick={handleAddToCart}
                    className="w-full py-3 px-4 rounded-xl bg-primary text-primary-foreground font-semibold text-xs sm:text-sm hover:bg-primary-700 transition-colors flex items-center justify-center gap-2 shadow-sm"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    <span>{t.shop.addToCart} (EGP {(selectedProduct.price * currentQty).toLocaleString()})</span>
                  </button>
                  <button
                    onClick={handleWhatsAppInquiry}
                    className="w-full py-3 px-4 rounded-xl border border-primary text-primary font-semibold text-xs sm:text-sm hover:bg-primary/5 transition-colors flex items-center justify-center gap-2"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>{isArabic ? 'استفسار عبر واتساب' : 'Inquire on WhatsApp'}</span>
                  </button>
                </div>
              </div>

            </div>

          </div>
        </div>
      </div>
    </div>
  );
};
