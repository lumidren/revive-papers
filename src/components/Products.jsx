import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { PRODUCTS, createWhatsAppOrderLink } from '../data/products';
import { MessageSquare, Leaf, Sparkles } from 'lucide-react';

export const Products = () => {
  const { t, lang, isRTL } = useLanguage();
  const isArabic = lang === 'ar';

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

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {PRODUCTS.map((product) => {
            const displayName = isArabic ? product.nameAr : product.name;
            const displayFiber = isArabic ? product.fiberAr : product.fiber;
            const displayDesc = isArabic ? product.descriptionAr : product.description;
            const displayBadge = isArabic ? product.badgeAr : product.badge;
            const orderUrl = createWhatsAppOrderLink(product, lang);

            return (
              <div
                key={product.id}
                className="bg-card rounded-3xl border border-border overflow-hidden hover:shadow-paper-lg transition-all flex flex-col justify-between group"
              >
                {/* Product Image */}
                <div className="relative aspect-[4/3] bg-muted overflow-hidden">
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
                </div>

                {/* Card Body */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-primary mb-1.5">
                      <Leaf className="w-3.5 h-3.5 shrink-0" />
                      <span className="line-clamp-1">{displayFiber}</span>
                    </div>

                    <h3 className="font-serif text-lg font-bold text-foreground">
                      {displayName}
                    </h3>

                    <p className="text-xs text-muted-foreground mt-1.5 line-clamp-3 leading-relaxed">
                      {displayDesc}
                    </p>
                  </div>

                  {/* Price & Direct WhatsApp Order Action */}
                  <div className="pt-3 border-t border-border/80 space-y-3">
                    <div className="flex items-baseline justify-between text-xs">
                      <div>
                        <span className="text-muted-foreground">{product.currency}</span>{' '}
                        <span className="text-xl font-bold text-primary font-mono">
                          {product.price.toFixed(2)}
                        </span>
                        <span className="text-[10px] text-muted-foreground"> / {isArabic ? 'قطعة' : 'unit'}</span>
                      </div>
                      <span className="text-[11px] font-medium text-muted-foreground bg-muted px-2 py-0.5 rounded-md">
                        {t.products.minOrderLabel} {product.minOrder.toLocaleString()}
                      </span>
                    </div>

                    <a
                      href={orderUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-2.5 px-4 rounded-xl bg-primary text-primary-foreground text-xs font-bold hover:bg-primary-700 transition-colors flex items-center justify-center gap-2 shadow-sm active:scale-95"
                    >
                      <MessageSquare className="w-3.5 h-3.5 text-accent" />
                      <span>{t.products.orderBtn}</span>
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Custom Sizing Banner */}
        <div className="p-6 rounded-2xl bg-secondary/40 border border-secondary text-center space-y-2">
          <p className="text-xs sm:text-sm font-semibold text-foreground">
            {t.products.customInquiryBtn}
          </p>
          <a
            href="https://wa.me/201202386180?text=Hi%20Revive%2C%20I%20need%20custom%20sizes%2C%20custom%20dies%2C%20or%20special%20packaging%20dimensions."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:underline"
          >
            <span>{isArabic ? 'تواصل لتصميم مقاسات أو قوالب خاصة' : 'Click here to request custom sizes & dies'}</span>
          </a>
        </div>

      </div>
    </section>
  );
};
