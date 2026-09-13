import React, { useState, useMemo } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { PRODUCTS } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { Search, SlidersHorizontal, Sparkles, Filter, Leaf } from 'lucide-react';

export const Shop = () => {
  const { lang, t, isRTL } = useLanguage();
  const isArabic = lang === 'ar';

  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedFiber, setSelectedFiber] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('featured'); // featured, price-low, price-high, gsm

  const categories = [
    { id: 'all', label: t.shop.all },
    { id: 'b2b', label: t.shop.b2b },
    { id: 'consumer', label: t.shop.consumer },
    { id: 'events', label: t.shop.events },
  ];

  const fibers = [
    { id: 'all', label: isArabic ? 'جميع الألياف' : 'All Raw Fibers' },
    { id: 'rice', label: isArabic ? 'قش الأرز' : 'Rice Straw' },
    { id: 'banana', label: isArabic ? 'ألياف الموز' : 'Banana Stem' },
    { id: 'seed', label: isArabic ? 'ورق البذور' : 'Plantable Seed' },
    { id: 'bagasse', label: isArabic ? 'مصاص القصب' : 'Sugarcane Bagasse' },
  ];

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((p) => {
      // Category filter
      if (selectedCategory !== 'all' && p.category !== selectedCategory) {
        return false;
      }
      // Fiber filter
      if (selectedFiber !== 'all') {
        const text = (p.fiber + ' ' + p.name).toLowerCase();
        if (selectedFiber === 'rice' && !text.includes('rice')) return false;
        if (selectedFiber === 'banana' && !text.includes('banana')) return false;
        if (selectedFiber === 'seed' && !text.includes('seed')) return false;
        if (selectedFiber === 'bagasse' && !text.includes('sugarcane') && !text.includes('bagasse')) return false;
      }
      // Search query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchName = p.name.toLowerCase().includes(q) || p.nameAr.includes(q);
        const matchDesc = p.description.toLowerCase().includes(q) || p.descriptionAr.includes(q);
        const matchFiber = p.fiber.toLowerCase().includes(q) || p.fiberAr.includes(q);
        if (!matchName && !matchDesc && !matchFiber) return false;
      }
      return true;
    }).sort((a, b) => {
      if (sortBy === 'price-low') return a.price - b.price;
      if (sortBy === 'price-high') return b.price - a.price;
      if (sortBy === 'gsm') {
        const gsmA = parseInt(a.gsm, 10) || 0;
        const gsmB = parseInt(b.gsm, 10) || 0;
        return gsmB - gsmA;
      }
      return 0; // featured default
    });
  }, [selectedCategory, selectedFiber, searchQuery, sortBy]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-12">
      
      {/* Header */}
      <div className="max-w-3xl space-y-3">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider">
          <Leaf className="w-3.5 h-3.5" />
          <span>{isArabic ? 'صُنع في مصر ١٠٠٪' : '100% Egyptian Handcrafted'}</span>
        </div>
        <h1 className="font-serif text-4xl sm:text-5xl font-bold text-foreground">
          {t.shop.title}
        </h1>
        <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
          {t.shop.subtitle}
        </p>
      </div>

      {/* Filter and Search Bar */}
      <div className="space-y-4 bg-card p-6 rounded-3xl border border-border shadow-paper">
        
        {/* Category Tabs */}
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-all ${
                selectedCategory === cat.id
                  ? 'bg-primary text-primary-foreground shadow-sm'
                  : 'bg-muted hover:bg-accent/40 text-foreground border border-border'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Search, Fiber and Sort Controls */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 pt-2 border-t border-border">
          
          {/* Search Input (6 cols) */}
          <div className="md:col-span-6 relative">
            <Search className={`absolute top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground ${isRTL ? 'right-3.5' : 'left-3.5'}`} />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.shop.searchPlaceholder}
              className={`w-full py-2.5 rounded-xl border border-border bg-background text-xs focus:outline-none focus:border-primary ${
                isRTL ? 'pr-10 pl-3' : 'pl-10 pr-3'
              }`}
            />
          </div>

          {/* Fiber Selector (3 cols) */}
          <div className="md:col-span-3">
            <select
              value={selectedFiber}
              onChange={(e) => setSelectedFiber(e.target.value)}
              className="w-full py-2.5 px-3 rounded-xl border border-border bg-background text-xs font-semibold focus:outline-none focus:border-primary text-foreground"
            >
              {fibers.map((f) => (
                <option key={f.id} value={f.id}>{f.label}</option>
              ))}
            </select>
          </div>

          {/* Sort Selector (3 cols) */}
          <div className="md:col-span-3">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full py-2.5 px-3 rounded-xl border border-border bg-background text-xs font-semibold focus:outline-none focus:border-primary text-foreground"
            >
              <option value="featured">{isArabic ? 'المقترحة أولاً' : 'Featured'}</option>
              <option value="price-low">{isArabic ? 'السعر: من الأقل للأعلى' : 'Price: Low to High'}</option>
              <option value="price-high">{isArabic ? 'السعر: من الأعلى للأقل' : 'Price: High to Low'}</option>
              <option value="gsm">{isArabic ? 'سماكة الورق (GSM)' : 'Paper Weight (GSM)'}</option>
            </select>
          </div>

        </div>

      </div>

      {/* Product Grid */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((prod) => (
            <ProductCard key={prod.id} product={prod} />
          ))}
        </div>
      ) : (
        <div className="py-20 text-center space-y-4 bg-card rounded-3xl border border-border">
          <div className="w-12 h-12 mx-auto rounded-full bg-muted flex items-center justify-center text-muted-foreground">
            <Filter className="w-6 h-6 opacity-40" />
          </div>
          <p className="text-sm font-semibold text-muted-foreground">
            {t.shop.noResults}
          </p>
          <button
            onClick={() => {
              setSelectedCategory('all');
              setSelectedFiber('all');
              setSearchQuery('');
            }}
            className="px-5 py-2 rounded-full bg-primary text-primary-foreground text-xs font-bold hover:bg-primary-700 transition-colors"
          >
            {isArabic ? 'إعادة ضبط خيارات البحث' : 'Reset All Filters'}
          </button>
        </div>
      )}

      {/* Bespoke Custom Packaging Note */}
      <div className="p-8 rounded-3xl bg-secondary/40 border border-border flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="space-y-1 text-center sm:text-left">
          <h3 className="font-serif text-xl font-bold text-foreground">
            {isArabic ? 'تحتاج إلى مقاسات أو تصميم مخصص لعلامتك؟' : 'Looking for Custom Dimensions or Bespoke Shapes?'}
          </h3>
          <p className="text-xs sm:text-sm text-muted-foreground max-w-xl">
            {isArabic
              ? 'نقدم حلول تصنيع متكاملة (Turnkey B2B) تبدأ من تصميم القوالب الحصرية وحتى الطباعة اليدوية المعقدة للشركات.'
              : 'Our Cairo design studio engineers bespoke structural packaging, custom die-lines, and tailored fiber blends for enterprise clients.'}
          </p>
        </div>
        <a
          href="https://wa.me/201202386180?text=Hi%20Revive%2C%20I%20need%20a%20custom%20bespoke%20packaging%20solution."
          target="_blank"
          rel="noopener noreferrer"
          className="px-6 py-3 rounded-full bg-primary text-primary-foreground font-bold text-xs sm:text-sm hover:bg-primary-700 transition-colors shrink-0 shadow-sm"
        >
          {isArabic ? 'طلب مواصفة خاصة عبر واتساب' : 'Request Custom Spec via WhatsApp'}
        </a>
      </div>

    </div>
  );
};
