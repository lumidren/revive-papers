import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { PRODUCTS, createBundleOrderLink } from '../data/products';
import { ProductGrid } from '../components/ProductGrid';
import { HOME_HREF } from '../utils/links';
import { ChevronRight, MessageSquare, SlidersHorizontal } from 'lucide-react';

const TYPES = [
  { id: 'all', en: 'All', ar: 'الكل' },
  { id: 'individual', en: 'Retail', ar: 'للأفراد' },
  { id: 'enterprise', en: 'For Brands', ar: 'للشركات' },
];

const SORTS = [
  { id: 'featured', en: 'Featured', ar: 'المميزة' },
  { id: 'price-asc', en: 'Price: low to high', ar: 'السعر: من الأقل' },
  { id: 'price-desc', en: 'Price: high to low', ar: 'السعر: من الأعلى' },
];

const byType = (type) => (type === 'all' ? PRODUCTS : PRODUCTS.filter((p) => p.target === type));

// Chips group by the category name shoppers see (several internal ids share
// one name, e.g. bags/boxes/sleeves are all "Packaging & Bags").
const catKey = (p) => p.categoryName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export const ProductsPage = () => {
  const { lang } = useLanguage();
  const isArabic = lang === 'ar';
  const num = (n) => (isArabic ? n.toLocaleString('ar-EG') : String(n));

  // Defaults match the prerendered HTML; the URL (?type=&cat=&sort=) is applied after mount.
  const [type, setType] = useState('all');
  const [category, setCategory] = useState('all');
  const [sort, setSort] = useState('featured');
  const restored = useRef(false);

  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    if (TYPES.some((x) => x.id === q.get('type'))) setType(q.get('type'));
    if (q.get('cat')) setCategory(q.get('cat'));
    if (SORTS.some((x) => x.id === q.get('sort'))) setSort(q.get('sort'));
  }, []);

  // Keep the URL in step so a filtered view can be shared.
  useEffect(() => {
    if (!restored.current) {
      restored.current = true;
      return;
    }
    const q = new URLSearchParams();
    if (type !== 'all') q.set('type', type);
    if (category !== 'all') q.set('cat', category);
    if (sort !== 'featured') q.set('sort', sort);
    const qs = q.toString();
    window.history.replaceState(null, '', `${window.location.pathname}${qs ? `?${qs}` : ''}`);
  }, [type, category, sort]);

  const categories = useMemo(() => {
    const seen = new Map();
    for (const p of byType(type)) {
      const key = catKey(p);
      const c = seen.get(key);
      if (c) c.count += 1;
      else seen.set(key, { id: key, en: p.categoryName, ar: p.categoryNameAr, count: 1 });
    }
    return [...seen.values()];
  }, [type]);

  // A category that doesn't exist in the chosen type falls back to "all".
  const activeCategory = categories.some((c) => c.id === category) ? category : 'all';

  const visible = useMemo(() => {
    const list = byType(type).filter((p) => activeCategory === 'all' || catKey(p) === activeCategory);
    // "Price on request" items have no price, so they go last either way.
    const priced = (dir) => (a, b) =>
      (a.price == null) - (b.price == null) || dir * ((a.price ?? 0) - (b.price ?? 0));
    if (sort === 'price-asc') return [...list].sort(priced(1));
    if (sort === 'price-desc') return [...list].sort(priced(-1));
    return list;
  }, [type, activeCategory, sort]);

  const pill = (active) =>
    `shrink-0 px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
      active
        ? 'bg-primary text-primary-foreground border-primary'
        : 'bg-card text-foreground/80 border-border hover:border-primary/40 hover:text-primary'
    }`;

  return (
    <section id="products" className="pt-8 sm:pt-12 pb-20 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">

        {/* Breadcrumb + title */}
        <div className="space-y-3">
          <nav aria-label={isArabic ? 'مسار الصفحة' : 'Breadcrumb'} className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <a href={HOME_HREF} className="hover:text-primary transition-colors">
              {isArabic ? 'الرئيسية' : 'Home'}
            </a>
            <ChevronRight className="w-3.5 h-3.5 rtl:rotate-180" />
            <span className="text-foreground font-semibold">{isArabic ? 'المنتجات' : 'Products'}</span>
          </nav>
          <h1 className="font-serif text-4xl sm:text-5xl font-extrabold text-foreground tracking-tight">
            {isArabic ? 'كل المنتجات' : 'All Products'}
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground max-w-2xl leading-relaxed">
            {isArabic
              ? 'مصنوعة يدوياً من المخلفات الزراعية المصرية. اطلب قطعة واحدة أو كميات بشعار علامتك.'
              : "Handmade from Egypt's agricultural waste. Order a single piece, or a batch with your brand on it."}
          </p>
        </div>

        {/* Filters */}
        <div className="space-y-3 pb-5 border-b border-border/70">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="inline-flex p-1 rounded-full bg-muted/70 border border-border self-start" role="tablist">
              {TYPES.map((x) => {
                const count = byType(x.id).length;
                const active = type === x.id;
                return (
                  <button
                    key={x.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => {
                      setType(x.id);
                      setCategory('all');
                    }}
                    className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${
                      active ? 'bg-background text-primary shadow-paper' : 'text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    {isArabic ? x.ar : x.en}
                    <span className="ms-1.5 font-mono text-[10px] opacity-70">{num(count)}</span>
                  </button>
                );
              })}
            </div>

            <label className="flex items-center gap-2 text-xs text-muted-foreground">
              <SlidersHorizontal className="w-3.5 h-3.5 text-primary" />
              <span className="sr-only sm:not-sr-only">{isArabic ? 'ترتيب' : 'Sort'}</span>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="px-3 py-1.5 rounded-xl border border-border bg-card text-foreground text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-primary/30"
              >
                {SORTS.map((s) => (
                  <option key={s.id} value={s.id}>{isArabic ? s.ar : s.en}</option>
                ))}
              </select>
            </label>
          </div>

          <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1 -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap">
            <button type="button" onClick={() => setCategory('all')} className={pill(activeCategory === 'all')}>
              {isArabic ? 'كل الفئات' : 'All categories'}
            </button>
            {categories.map((c) => (
              <button key={c.id} type="button" onClick={() => setCategory(c.id)} className={pill(activeCategory === c.id)}>
                {isArabic ? c.ar : c.en}
                <span className="ms-1.5 font-mono text-[10px] opacity-70">{num(c.count)}</span>
              </button>
            ))}
          </div>

          <p className="text-xs text-muted-foreground" aria-live="polite">
            {isArabic
              ? `${num(visible.length)} منتج`
              : `${visible.length} ${visible.length === 1 ? 'product' : 'products'}`}
          </p>
        </div>

        <ProductGrid products={visible} />

        {/* Custom order prompt */}
        <div className="p-6 sm:p-8 rounded-3xl bg-primary text-primary-foreground flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
          <div className="space-y-1.5">
            <h2 className="font-serif text-xl sm:text-2xl font-bold">
              {isArabic ? 'لم تجد ما تبحث عنه؟' : "Can't find what you need?"}
            </h2>
            <p className="text-xs sm:text-sm text-primary-foreground/80">
              {isArabic
                ? 'نصنع مقاسات وألوان وطباعة حسب الطلب. راسلنا وسنرد بعرض سعر.'
                : 'We make custom sizes, colours and printing to order. Message us for a quote.'}
            </p>
          </div>
          <a
            href={createBundleOrderLink(lang)}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 px-6 py-3 rounded-full bg-accent text-accent-foreground text-xs sm:text-sm font-bold hover:bg-accent-200 transition-colors flex items-center gap-2"
          >
            <MessageSquare className="w-4 h-4 text-primary" />
            <span>{isArabic ? 'اطلب منتجاً مخصصاً' : 'Ask for a custom order'}</span>
          </a>
        </div>

      </div>
    </section>
  );
};
