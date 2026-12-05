import React, { useState, useMemo } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { PRODUCTS, createBundleOrderLink } from '../data/products';
import { PRODUCTS_PAGE_HREF, HAS_PRODUCTS_PAGE } from '../utils/links';
import { ProductGrid } from './ProductGrid';
import { MessageSquare, ArrowRight } from 'lucide-react';

const CATALOG_LINK =
  'https://wa.me/201202386180?text=Hi%20Revive%2C%20I%20would%20like%20your%20product%20catalogue%20and%20price%20list.';

export const Products = () => {
  const { t, lang } = useLanguage();
  const isArabic = lang === 'ar';

  // 'individual' (retail) or 'enterprise' (brands); the full list lives on products.html
  const [activeSection, setActiveSection] = useState('individual');

  const displayedProducts = useMemo(
    () => PRODUCTS.filter((p) => p.target === activeSection),
    [activeSection]
  );

  const tabs = [
    { id: 'individual', title: t.products.tabIndividual, subtitle: t.products.tabIndividualSubtitle },
    { id: 'enterprise', title: t.products.tabEnterprise, subtitle: t.products.tabEnterpriseSubtitle },
  ];

  return (
    <section id="products" className="py-16 sm:py-24 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-border/60">
          <div className="max-w-2xl space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-primary">
              {t.products.eyebrow}
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-extrabold text-foreground tracking-tight">
              {t.products.title}
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              {t.products.description}
            </p>
          </div>

          <a
            href={CATALOG_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full border border-primary/30 bg-card hover:bg-muted text-primary text-xs font-bold transition-colors shrink-0"
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>{isArabic ? 'اطلب الكتالوج وقائمة الأسعار' : 'Ask for the catalogue'}</span>
          </a>
        </div>

        {/* Retail / brands switch */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3" role="tablist">
          {tabs.map((tab) => {
            const active = activeSection === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveSection(tab.id)}
                className={`p-4 sm:p-5 rounded-2xl text-start border-2 transition-colors ${
                  active
                    ? 'bg-background border-primary'
                    : 'bg-muted/40 border-transparent hover:border-border text-muted-foreground'
                }`}
              >
                <span className="block font-serif font-bold text-base sm:text-lg text-foreground">{tab.title}</span>
                <span className="block text-xs text-muted-foreground leading-relaxed mt-1">{tab.subtitle}</span>
              </button>
            );
          })}
        </div>

        <ProductGrid products={displayedProducts} />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
          {HAS_PRODUCTS_PAGE ? (
            <a
              href={PRODUCTS_PAGE_HREF}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-primary-foreground text-sm font-bold hover:bg-primary-700 transition-colors"
            >
              <span>
                {isArabic
                  ? `كل المنتجات (${PRODUCTS.length.toLocaleString('ar-EG')})`
                  : `See all ${PRODUCTS.length} products`}
              </span>
              <ArrowRight className="w-4 h-4 rtl:rotate-180" />
            </a>
          ) : (
            <span />
          )}

          {activeSection === 'enterprise' && (
            <a
              href={createBundleOrderLink(lang)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
            >
              <MessageSquare className="w-4 h-4" />
              <span>{isArabic ? 'اطلب عرض سعر لكمية على واتساب' : 'Get a bulk quote on WhatsApp'}</span>
            </a>
          )}
        </div>

      </div>
    </section>
  );
};
