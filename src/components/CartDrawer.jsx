import React, { useState, useEffect } from 'react';
import { useCart } from '../context/CartContext';
import { useLanguage } from '../context/LanguageContext';
import { X, Trash2, Plus, Minus, ShoppingBag, MessageSquare, ArrowRight, ArrowLeft, Sparkles, CheckCircle2, FileSpreadsheet } from 'lucide-react';

export const CartDrawer = () => {
  const {
    items,
    updateQuantity,
    removeFromCart,
    clearCart,
    totalCount,
    totalPrice,
    isCartOpen,
    setIsCartOpen,
    formatWhatsAppOrder,
    setIsAdminOpen,
  } = useCart();

  const { t, lang, isRTL } = useLanguage();
  const isArabic = lang === 'ar';

  const [customerName, setCustomerName] = useState('');
  const [deliveryCity, setDeliveryCity] = useState('');
  const [notes, setNotes] = useState('');
  const [orderSent, setOrderSent] = useState(false);

  // Close on Escape key press
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isCartOpen) {
        setIsCartOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isCartOpen, setIsCartOpen]);

  // Lock body scroll when drawer is open
  useEffect(() => {
    if (isCartOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
      setOrderSent(false);
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isCartOpen]);

  const handleWhatsAppCheckout = () => {
    const whatsappUrl = formatWhatsAppOrder({
      customerName,
      deliveryCity,
      notes,
      lang,
    });
    setOrderSent(true);
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  const handleBrowseProducts = () => {
    setIsCartOpen(false);
    const element = document.getElementById('products');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  if (!isCartOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300 animate-in fade-in"
        onClick={() => setIsCartOpen(false)}
        aria-hidden="true"
      />

      {/* Slide-over Drawer */}
      <div className={`fixed inset-y-0 ${isRTL ? 'left-0' : 'right-0'} max-w-full flex pl-0 sm:pl-10`}>
        <div
          className={`w-screen max-w-md bg-background border-l border-border shadow-paper-xl flex flex-col justify-between transform transition-transform duration-300 ease-in-out ${
            isRTL ? 'border-r border-l-0' : ''
          }`}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Drawer Header */}
          <div className="p-4 sm:p-6 border-b border-border flex items-center justify-between bg-card/50">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-serif text-lg font-bold text-foreground">
                  {t.cart.title}
                </h3>
                <span className="text-xs text-muted-foreground font-medium">
                  {totalCount}{' '}
                  {totalCount === 1 ? t.cart.itemCountSingular : t.cart.itemsCount}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                onClick={() => {
                  setIsCartOpen(false);
                  setIsAdminOpen(true);
                }}
                className="p-2 rounded-xl text-primary hover:bg-primary/10 transition-colors"
                title={isArabic ? 'لوحة تحكم وتصدير الطلبات (إكسل)' : 'Orders Spreadsheet & Analytics (Admin)'}
                aria-label="Admin Orders Spreadsheet"
              >
                <FileSpreadsheet className="w-5 h-5" />
              </button>

              <button
                onClick={() => setIsCartOpen(false)}
                className="p-2 rounded-full text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                aria-label="Close cart"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Drawer Content */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
            {items.length === 0 ? (
              /* Empty Cart State */
              <div className="h-full flex flex-col items-center justify-center text-center py-12 space-y-4">
                <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center text-muted-foreground">
                  <ShoppingBag className="w-8 h-8 opacity-40" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-serif text-lg font-bold text-foreground">
                    {t.cart.emptyTitle}
                  </h4>
                  <p className="text-xs text-muted-foreground max-w-xs">
                    {t.cart.emptySubtitle}
                  </p>
                </div>
                <button
                  onClick={handleBrowseProducts}
                  className="px-6 py-2.5 rounded-full bg-primary text-primary-foreground text-xs font-bold hover:bg-primary-700 transition-colors shadow-sm flex items-center gap-2"
                >
                  <span>{t.cart.browseBtn}</span>
                  {isRTL ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
                </button>
              </div>
            ) : (
              /* Items In Cart */
              <>
                {/* 1-piece / sample helpful banner */}
                <div className="p-3 rounded-2xl bg-accent/20 border border-accent/40 text-xs text-foreground/90 flex items-start gap-2.5">
                  <Sparkles className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                  <p className="leading-relaxed">
                    {t.cart.sampleNotice}
                  </p>
                </div>

                {/* Items List */}
                <div className="space-y-3">
                  {items.map((item) => {
                    const itemName = isArabic ? item.nameAr : item.name;
                    const itemDimensions = isArabic ? item.dimensionsAr : item.dimensions;

                    return (
                      <div
                        key={item.id}
                        className="p-3.5 rounded-2xl bg-card border border-border flex gap-3.5 items-center justify-between transition-all hover:border-primary/40"
                      >
                        {/* Thumbnail */}
                        <div className="w-16 h-16 rounded-xl overflow-hidden bg-muted shrink-0 border border-border/80">
                          <img
                            src={item.image}
                            alt={itemName}
                            className="w-full h-full object-cover"
                          />
                        </div>

                        {/* Title & Price */}
                        <div className="flex-1 min-w-0 space-y-1">
                          <h4 className="text-xs font-bold text-foreground truncate">
                            {itemName}
                          </h4>
                          <p className="text-[11px] text-muted-foreground font-mono">
                            {itemDimensions} • {item.gsm}
                          </p>
                          <div className="text-xs font-bold text-primary font-mono">
                            {item.currency} {item.price.toFixed(2)}{' '}
                            <span className="text-[10px] text-muted-foreground font-normal">
                              / {isArabic ? 'قطعة' : 'pc'}
                            </span>
                          </div>
                        </div>

                        {/* Quantity Controls & Delete */}
                        <div className="flex flex-col items-end gap-2 shrink-0">
                          <div className="flex items-center gap-1 bg-muted/80 rounded-lg p-1 border border-border">
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              className="w-6 h-6 rounded flex items-center justify-center text-foreground hover:bg-background transition-colors"
                              aria-label="Decrease quantity"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="w-8 text-center text-xs font-bold font-mono">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              className="w-6 h-6 rounded flex items-center justify-center text-foreground hover:bg-background transition-colors"
                              aria-label="Increase quantity"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>

                          <button
                            onClick={() => removeFromCart(item.id)}
                            className="text-muted-foreground hover:text-red-500 transition-colors p-1"
                            title={isArabic ? 'حذف من السلة' : 'Remove item'}
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Optional Customer & Delivery Fields */}
                <div className="p-4 rounded-2xl bg-card border border-border space-y-3">
                  <div className="text-xs font-bold text-foreground">
                    {t.cart.customerInfoTitle}
                  </div>
                  <div className="space-y-2">
                    <input
                      type="text"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder={t.cart.namePlaceholder}
                      className="w-full px-3 py-2 text-xs rounded-xl bg-background border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                    <input
                      type="text"
                      value={deliveryCity}
                      onChange={(e) => setDeliveryCity(e.target.value)}
                      placeholder={t.cart.cityPlaceholder}
                      className="w-full px-3 py-2 text-xs rounded-xl bg-background border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                    <textarea
                      rows={2}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder={t.cart.notesPlaceholder}
                      className="w-full px-3 py-2 text-xs rounded-xl bg-background border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary resize-none"
                    />
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Drawer Footer / Checkout CTA */}
          {items.length > 0 && (
            <div className="p-4 sm:p-6 border-t border-border bg-card/60 space-y-3">
              {/* Price summary */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span>{t.cart.subtotal}</span>
                  <span className="font-mono font-bold text-foreground text-sm">
                    {t.cart.currency} {totalPrice.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                  </span>
                </div>
                <p className="text-[11px] text-muted-foreground leading-snug">
                  {t.cart.deliveryNotice}
                </p>
              </div>

              {/* Complete on WhatsApp Button */}
              <button
                onClick={handleWhatsAppCheckout}
                className="w-full py-3.5 px-4 rounded-2xl bg-[#25D366] hover:bg-[#20ba59] text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-paper transition-all active:scale-95"
              >
                <MessageSquare className="w-4 h-4 fill-white" />
                <span>{t.cart.checkoutBtn}</span>
              </button>

              {orderSent && (
                <div className="p-2.5 rounded-xl bg-primary/10 text-primary text-[11px] flex items-center justify-center gap-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>
                    {isArabic
                      ? 'تم فتح تطبيق واتساب! يمكنك إرسال الرسالة لتأكيد طلبك الآن.'
                      : 'WhatsApp chat opened! Send the formatted message to confirm your order.'}
                  </span>
                </div>
              )}

              {/* Clear Basket action */}
              <div className="flex items-center justify-between pt-1">
                <button
                  onClick={clearCart}
                  className="text-[11px] text-muted-foreground hover:text-red-600 transition-colors flex items-center gap-1"
                >
                  <Trash2 className="w-3 h-3" />
                  <span>{t.cart.clearBtn}</span>
                </button>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="text-[11px] text-primary hover:underline font-medium"
                >
                  {isArabic ? 'متابعة التسوق' : 'Continue Browsing'}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
