import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useCart } from '../context/CartContext';
import { Plus, Eye, Sparkles, Leaf } from 'lucide-react';

export const ProductCard = ({ product }) => {
  const { lang, t } = useLanguage();
  const { addItem, setSelectedProduct } = useCart();

  const isArabic = lang === 'ar';
  const displayName = isArabic ? product.nameAr : product.name;
  const displayFiber = isArabic ? product.fiberAr : product.fiber;
  const displayTexture = isArabic ? product.textureAr : product.texture;

  return (
    <div className="group bg-card rounded-2xl border border-border overflow-hidden hover:shadow-paper-lg transition-all duration-300 flex flex-col justify-between">
      {/* Product Image & Badges */}
      <div className="relative aspect-[4/3] bg-muted overflow-hidden">
        <img
          src={product.image}
          alt={displayName}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />

        {/* Top Badges */}
        <div className="absolute top-3 inset-x-3 flex items-center justify-between pointer-events-none">
          {product.badge && (
            <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-primary text-primary-foreground shadow-sm flex items-center gap-1 backdrop-blur-md">
              <Sparkles className="w-3 h-3 text-accent" />
              {product.badge}
            </span>
          )}
          <span className="ml-auto px-2.5 py-1 rounded-full text-[11px] font-semibold bg-background/90 text-foreground shadow-sm backdrop-blur-md">
            {product.gsm}
          </span>
        </div>

        {/* Quick View Button on Hover */}
        <button
          onClick={() => setSelectedProduct(product)}
          className="absolute inset-0 m-auto w-12 h-12 rounded-full bg-background/90 text-primary flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all transform scale-75 group-hover:scale-100 shadow-paper hover:bg-primary hover:text-primary-foreground"
          aria-label="Quick View"
        >
          <Eye className="w-5 h-5" />
        </button>
      </div>

      {/* Card Content */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          {/* Fiber Tag */}
          <div className="flex items-center gap-1.5 text-xs font-semibold text-primary/80 mb-2">
            <Leaf className="w-3.5 h-3.5 text-primary shrink-0" />
            <span className="line-clamp-1">{displayFiber}</span>
          </div>

          {/* Product Title */}
          <h3 
            onClick={() => setSelectedProduct(product)}
            className="font-serif text-lg font-bold text-foreground hover:text-primary transition-colors cursor-pointer line-clamp-1"
          >
            {displayName}
          </h3>

          {/* Short description / texture */}
          <p className="text-xs text-muted-foreground mt-1 line-clamp-2 leading-relaxed">
            {isArabic ? product.descriptionAr : product.description}
          </p>
        </div>

        {/* Footer: Price, MOQ, and CTA */}
        <div className="mt-5 pt-4 border-t border-border/60">
          <div className="flex items-baseline justify-between mb-3">
            <div>
              <span className="text-xs text-muted-foreground">{product.currency}</span>{' '}
              <span className="text-xl font-bold text-primary">
                {product.price.toFixed(2)}
              </span>
              <span className="text-[11px] text-muted-foreground"> / unit</span>
            </div>

            {product.minOrder > 1 && (
              <span className="text-[11px] font-medium text-muted-foreground bg-muted px-2 py-0.5 rounded-md">
                {t.shop.minOrder}: {product.minOrder.toLocaleString()}
              </span>
            )}
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => setSelectedProduct(product)}
              className="px-3 py-2 rounded-xl text-xs font-semibold border border-border text-foreground hover:bg-muted transition-colors flex items-center justify-center gap-1"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>{t.shop.requestSample}</span>
            </button>

            <button
              onClick={() => addItem(product)}
              className="px-3 py-2 rounded-xl text-xs font-semibold bg-primary text-primary-foreground hover:bg-primary-700 transition-colors flex items-center justify-center gap-1 shadow-sm active:scale-95"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>{t.shop.addToCart}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
