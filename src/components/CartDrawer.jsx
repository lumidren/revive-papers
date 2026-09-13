import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useCart } from '../context/CartContext';
import { 
  X, 
  Trash2, 
  Plus, 
  Minus, 
  ShoppingBag, 
  MessageSquare, 
  ArrowRight,
  ShieldCheck,
  Truck
} from 'lucide-react';

export const CartDrawer = ({ setCurrentRoute }) => {
  const { lang, t, isRTL } = useLanguage();
  const { 
    items, 
    removeItem, 
    updateQuantity, 
    clearCart, 
    totalPrice, 
    isCartOpen, 
    setIsCartOpen,
    formatWhatsAppOrderUrl 
  } = useCart();

  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [deliveryCity, setDeliveryCity] = useState('');
  const [notes, setNotes] = useState('');

  if (!isCartOpen) return null;

  const isArabic = lang === 'ar';

  const handleCheckoutWhatsApp = () => {
    const url = formatWhatsAppOrderUrl({
      customerName,
      customerPhone,
      deliveryCity,
      notes,
    });
    window.open(url, '_blank');
  };

  const handleBrowseProducts = () => {
    setIsCartOpen(false);
    setCurrentRoute('shop');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        className="absolute inset-0"
        onClick={() => setIsCartOpen(false)}
      />

      <div className={`fixed inset-y-0 ${isRTL ? 'left-0' : 'right-0'} max-w-full flex pl-10`}>
        <div className="w-screen max-w-md bg-background border-l border-border shadow-paper-xl flex flex-col justify-between">
          
          {/* Header */}
          <div className="p-5 border-b border-border flex items-center justify-between bg-card">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-primary" />
              <h3 className="font-serif text-lg font-bold text-foreground">
                {t.cart.title}
              </h3>
            </div>
            <button
              onClick={() => setIsCartOpen(false)}
              className="p-1.5 rounded-full text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
              aria-label="Close cart"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Cart Body */}
          <div className="flex-1 overflow-y-auto p-5 space-y-6">
            {items.length === 0 ? (
              <div className="py-16 text-center space-y-4">
                <div className="w-16 h-16 mx-auto rounded-full bg-muted flex items-center justify-center text-muted-foreground">
                  <ShoppingBag className="w-8 h-8 opacity-60" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-serif text-lg font-bold text-foreground">
                    {t.cart.emptyTitle}
                  </h4>
                  <p className="text-xs text-muted-foreground max-w-xs mx-auto">
                    {t.cart.emptySub}
                  </p>
                </div>
                <button
                  onClick={handleBrowseProducts}
                  className="px-5 py-2.5 rounded-full bg-primary text-primary-foreground text-xs font-semibold hover:bg-primary-700 transition-colors shadow-sm"
                >
                  {t.cart.browseBtn}
                </button>
              </div>
            ) : (
              <>
                {/* List of Products */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs text-muted-foreground pb-1">
                    <span>{items.length} {isArabic ? 'منتجات في السلة' : 'items selected'}</span>
                    <button
                      onClick={clearCart}
                      className="text-red-600 hover:underline flex items-center gap-1"
                    >
                      <Trash2 className="w-3 h-3" />
                      <span>{t.cart.clearCart}</span>
                    </button>
                  </div>

                  {items.map((item) => (
                    <div
                      key={item.id}
                      className="p-3 rounded-2xl bg-card border border-border flex items-start gap-3 shadow-xs"
                    >
                      <img
                        src={item.image}
                        alt={isArabic ? item.nameAr : item.name}
                        className="w-16 h-16 rounded-xl object-cover bg-muted shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <h4 className="text-xs font-bold text-foreground truncate">
                          {isArabic ? item.nameAr : item.name}
                        </h4>
                        <p className="text-[10px] text-muted-foreground font-mono">
                          {item.gsm} • EGP {item.price.toFixed(2)}/u
                        </p>

                        <div className="flex items-center justify-between mt-2">
                          <div className="flex items-center border border-border rounded-lg bg-background px-1.5 py-0.5">
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity - (item.minOrder > 1 ? 50 : 1))}
                              className="p-0.5 text-muted-foreground hover:text-foreground"
                              aria-label="Decrease"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="font-mono text-xs font-bold px-2">
                              {item.quantity.toLocaleString()}
                            </span>
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity + (item.minOrder > 1 ? 50 : 1))}
                              className="p-0.5 text-muted-foreground hover:text-foreground"
                              aria-label="Increase"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>

                          <div className="font-bold text-xs text-primary font-mono">
                            EGP {(item.price * item.quantity).toFixed(2)}
                          </div>
                        </div>
                      </div>

                      <button
                        onClick={() => removeItem(item.id)}
                        className="text-muted-foreground hover:text-red-600 p-1"
                        aria-label="Remove item"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>

                {/* Subtotal & Delivery Notes */}
                <div className="p-4 rounded-2xl bg-muted/60 border border-border space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-semibold text-foreground">{t.cart.subtotal}</span>
                    <span className="font-mono text-lg font-bold text-primary">
                      EGP {totalPrice.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                    </span>
                  </div>
                  <p className="text-[11px] text-muted-foreground leading-snug">
                    {t.cart.shippingNotice}
                  </p>
                </div>

                {/* Customer Checkout Form */}
                <div className="space-y-3 pt-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-foreground">
                    {t.cart.customerInfo}
                  </h4>
                  
                  <div>
                    <label className="text-[11px] font-semibold text-foreground">
                      {t.cart.nameLabel}
                    </label>
                    <input
                      type="text"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder={t.cart.namePlaceholder}
                      className="w-full mt-1 px-3 py-2 text-xs rounded-xl border border-border bg-card focus:outline-none focus:border-primary"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="text-[11px] font-semibold text-foreground">
                        {t.cart.phoneLabel}
                      </label>
                      <input
                        type="text"
                        value={customerPhone}
                        onChange={(e) => setCustomerPhone(e.target.value)}
                        placeholder={t.cart.phonePlaceholder}
                        className="w-full mt-1 px-3 py-2 text-xs rounded-xl border border-border bg-card focus:outline-none focus:border-primary"
                      />
                    </div>
                    <div>
                      <label className="text-[11px] font-semibold text-foreground">
                        {t.cart.cityLabel}
                      </label>
                      <input
                        type="text"
                        value={deliveryCity}
                        onChange={(e) => setDeliveryCity(e.target.value)}
                        placeholder={t.cart.cityPlaceholder}
                        className="w-full mt-1 px-3 py-2 text-xs rounded-xl border border-border bg-card focus:outline-none focus:border-primary"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-[11px] font-semibold text-foreground">
                      {t.cart.notesLabel}
                    </label>
                    <textarea
                      rows={2}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder={t.cart.notesPlaceholder}
                      className="w-full mt-1 px-3 py-2 text-xs rounded-xl border border-border bg-card focus:outline-none focus:border-primary resize-none"
                    />
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Footer Actions */}
          {items.length > 0 && (
            <div className="p-5 border-t border-border bg-card space-y-3">
              <button
                onClick={handleCheckoutWhatsApp}
                className="w-full py-3.5 px-4 rounded-xl bg-primary text-primary-foreground font-bold text-xs sm:text-sm hover:bg-primary-700 transition-all flex items-center justify-center gap-2 shadow-paper active:scale-95"
              >
                <MessageSquare className="w-4 h-4 text-accent" />
                <span>{t.cart.whatsappCheckout}</span>
              </button>
              <p className="text-[10px] text-muted-foreground text-center">
                {t.cart.redirectNote}
              </p>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
