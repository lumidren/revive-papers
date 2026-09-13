import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useCart } from '../context/CartContext';
import { 
  ShoppingBag, 
  Trash2, 
  Plus, 
  Minus, 
  MessageSquare, 
  ArrowRight, 
  ShieldCheck, 
  Truck,
  Leaf
} from 'lucide-react';

export const Cart = ({ setCurrentRoute }) => {
  const { lang, t, isRTL } = useLanguage();
  const { 
    items, 
    removeItem, 
    updateQuantity, 
    clearCart, 
    totalPrice, 
    totalItems,
    formatWhatsAppOrderUrl 
  } = useCart();

  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [deliveryCity, setDeliveryCity] = useState('');
  const [notes, setNotes] = useState('');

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

  if (items.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center space-y-6">
        <div className="w-20 h-20 mx-auto rounded-full bg-card border border-border flex items-center justify-center text-muted-foreground shadow-paper">
          <ShoppingBag className="w-10 h-10 opacity-40" />
        </div>
        <div className="space-y-2">
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-foreground">
            {t.cart.emptyTitle}
          </h1>
          <p className="text-sm text-muted-foreground max-w-md mx-auto">
            {t.cart.emptySub}
          </p>
        </div>
        <button
          onClick={() => setCurrentRoute('shop')}
          className="px-8 py-3.5 rounded-full bg-primary text-primary-foreground font-bold text-sm hover:bg-primary-700 transition-colors shadow-paper"
        >
          {t.cart.browseBtn}
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-12">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-4 border-b border-border pb-6">
        <div>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-foreground">
            {t.cart.title}
          </h1>
          <p className="text-xs sm:text-sm text-muted-foreground mt-1">
            {totalItems.toLocaleString()} {isArabic ? 'وحدات مضافة للطلب التقديري' : 'units selected in your order'}
          </p>
        </div>
        <button
          onClick={clearCart}
          className="text-xs text-red-600 hover:underline flex items-center gap-1.5 self-start sm:self-auto"
        >
          <Trash2 className="w-3.5 h-3.5" />
          <span>{t.cart.clearCart}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        
        {/* Cart Items List (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          {items.map((item) => (
            <div
              key={item.id}
              className="p-5 rounded-3xl bg-card border border-border flex flex-col sm:flex-row sm:items-center gap-4 shadow-paper hover:border-primary/30 transition-all"
            >
              <img
                src={item.image}
                alt={isArabic ? item.nameAr : item.name}
                className="w-20 h-20 rounded-2xl object-cover bg-muted shrink-0"
              />

              <div className="flex-1 space-y-1">
                <div className="flex items-center gap-2 text-[11px] font-semibold text-primary">
                  <Leaf className="w-3 h-3" />
                  <span>{item.fiber}</span>
                </div>
                <h3 className="font-serif text-base font-bold text-foreground">
                  {isArabic ? item.nameAr : item.name}
                </h3>
                <p className="text-xs text-muted-foreground font-mono">
                  {item.gsm} • EGP {item.price.toFixed(2)} / unit
                </p>
              </div>

              {/* Quantity Controls & Total */}
              <div className="flex sm:flex-col items-center sm:items-end justify-between gap-3 border-t sm:border-t-0 pt-3 sm:pt-0 border-border/60">
                <div className="font-mono text-base font-bold text-primary">
                  EGP {(item.price * item.quantity).toLocaleString('en-US', { minimumFractionDigits: 2 })}
                </div>

                <div className="flex items-center border border-border rounded-xl bg-background px-2 py-1">
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity - (item.minOrder > 1 ? 50 : 1))}
                    className="p-1 text-muted-foreground hover:text-foreground"
                    aria-label="Decrease"
                  >
                    <Minus className="w-3 h-3" />
                  </button>
                  <span className="font-mono text-xs font-bold px-3">
                    {item.quantity.toLocaleString()}
                  </span>
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity + (item.minOrder > 1 ? 50 : 1))}
                    className="p-1 text-muted-foreground hover:text-foreground"
                    aria-label="Increase"
                  >
                    <Plus className="w-3 h-3" />
                  </button>
                </div>

                <button
                  onClick={() => removeItem(item.id)}
                  className="text-xs text-muted-foreground hover:text-red-600 hidden sm:block"
                >
                  {isArabic ? 'حذف' : 'Remove'}
                </button>
              </div>
            </div>
          ))}

          {/* Delivery & Eco Assurance */}
          <div className="p-5 rounded-2xl bg-secondary/30 border border-secondary text-xs text-foreground/80 space-y-2">
            <div className="flex items-center gap-2 font-bold text-primary">
              <Truck className="w-4 h-4" />
              <span>{isArabic ? 'شحن سريع لجميع محافظات مصر' : 'Express Courier Delivery Across Egypt'}</span>
            </div>
            <p className="text-muted-foreground leading-relaxed">
              {isArabic 
                ? 'يتم فحص كل شحنة يدوياً للتأكد من جودة الحواف ونقاء الألياف، وتغلف في ورق كرافت معاد تدويره بدون أي أكياس بلاستيكية.'
                : 'Every batch is inspected sheet-by-sheet for tensile strength and fiber purity. Packaged in 100% plastic-free recycled unbleached wraps.'}
            </p>
          </div>
        </div>

        {/* Order Summary & WhatsApp Checkout (5 cols) */}
        <div className="lg:col-span-5 bg-card rounded-3xl border border-border p-6 sm:p-8 shadow-paper space-y-6">
          <h2 className="font-serif text-xl font-bold text-foreground">
            {t.cart.summary}
          </h2>

          <div className="space-y-3 text-xs border-b border-border pb-4">
            <div className="flex justify-between">
              <span className="text-muted-foreground">{t.cart.subtotal}</span>
              <span className="font-mono text-base font-bold text-primary">
                EGP {totalPrice.toLocaleString('en-US', { minimumFractionDigits: 2 })}
              </span>
            </div>
            <div className="flex justify-between text-muted-foreground">
              <span>{isArabic ? 'مصاريف الشحن' : 'Shipping'}</span>
              <span>{isArabic ? 'تحدد حسب المحافظة على واتساب' : 'Calculated on WhatsApp'}</span>
            </div>
            <div className="flex justify-between text-muted-foreground">
              <span>{isArabic ? 'تقرير الاستدامة (ESG)' : 'Official ESG Certificate'}</span>
              <span className="text-emerald-700 font-bold">{isArabic ? 'مشمول مجاناً' : 'Included Free'}</span>
            </div>
          </div>

          {/* Contact Details Inputs */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-foreground">
              {t.cart.customerInfo}
            </h3>

            <div>
              <label className="text-[11px] font-semibold text-foreground">
                {t.cart.nameLabel}
              </label>
              <input
                type="text"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder={t.cart.namePlaceholder}
                className="w-full mt-1 px-3.5 py-2.5 text-xs rounded-xl border border-border bg-background focus:outline-none focus:border-primary"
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
                  className="w-full mt-1 px-3.5 py-2.5 text-xs rounded-xl border border-border bg-background focus:outline-none focus:border-primary"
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
                  className="w-full mt-1 px-3.5 py-2.5 text-xs rounded-xl border border-border bg-background focus:outline-none focus:border-primary"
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
                className="w-full mt-1 px-3.5 py-2 text-xs rounded-xl border border-border bg-background focus:outline-none focus:border-primary resize-none"
              />
            </div>
          </div>

          {/* WhatsApp Submit Action */}
          <div className="space-y-3 pt-2">
            <button
              onClick={handleCheckoutWhatsApp}
              className="w-full py-4 px-6 rounded-2xl bg-primary text-primary-foreground font-bold text-sm hover:bg-primary-700 transition-all flex items-center justify-center gap-2 shadow-paper active:scale-95"
            >
              <MessageSquare className="w-5 h-5 text-accent" />
              <span>{t.cart.whatsappCheckout}</span>
            </button>
            <p className="text-[11px] text-muted-foreground text-center leading-relaxed">
              {t.cart.redirectNote}
            </p>
          </div>

        </div>

      </div>

    </div>
  );
};
