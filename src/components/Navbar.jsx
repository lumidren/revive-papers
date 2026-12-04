import React, { useState, useEffect, useMemo, useRef } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useCart } from '../context/CartContext';
import { PRODUCTS_PAGE_HREF, HOME_HREF } from '../utils/links';
import {
  Leaf, 
  Globe, 
  MessageSquare, 
  Menu, 
  X, 
  Instagram, 
  ShoppingBag, 
  ChevronRight, 
  ChevronLeft,
  Sparkles,
  Phone,
  Calculator,
  Package,
  Layers,
  HelpCircle,
  FolderOpen
} from 'lucide-react';

export const Navbar = ({ page = 'home' }) => {
  const { lang, toggleLanguage, t, isRTL } = useLanguage();
  const { totalCount, setIsCartOpen } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const progressRef = useRef(null);
  const isArabic = lang === 'ar';

  // "Products" opens the products page; the rest are home-page sections, which
  // need the home page's address when we're on the products page.
  const sectionHref = (id) => (page === 'home' ? `#${id}` : `${HOME_HREF}#${id}`);
  const links = useMemo(() => [
    { id: 'products', href: PRODUCTS_PAGE_HREF, label: t.nav.products, icon: Package },
    { id: 'about', href: sectionHref('about'), label: t.nav.about, icon: Leaf },
    { id: 'custom', href: sectionHref('custom'), label: t.nav.custom, icon: Sparkles },
    { id: 'impact', href: sectionHref('impact'), label: t.nav.impact, icon: Layers },
    { id: 'calculator', href: sectionHref('calculator'), label: t.nav.calculator, icon: Calculator, badge: isArabic ? 'جديد' : 'New' },
    { id: 'portfolio', href: sectionHref('portfolio'), label: t.nav.portfolio, icon: FolderOpen },
    { id: 'faq', href: sectionHref('faq'), label: t.nav.faq, icon: HelpCircle },
    { id: 'contact', href: sectionHref('contact'), label: t.nav.contact, icon: Phone },
  ], [t, isArabic, page]);

  // Track scroll state, active section (ScrollSpy), and progress.
  // Work runs at most once per frame. The progress bar is moved directly on the
  // DOM, so React only re-renders when isScrolled or the active section changes.
  useEffect(() => {
    const sectionIds = ['products', 'about', 'custom', 'impact', 'calculator', 'portfolio', 'faq', 'contact'];
    let frame = 0;

    const update = () => {
      frame = 0;
      const scrollY = window.scrollY;
      setIsScrolled(scrollY > 20);

      const totalDocHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (progressRef.current) {
        const progress = totalDocHeight > 0 ? Math.min(1, Math.max(0, scrollY / totalDocHeight)) : 0;
        progressRef.current.style.transform = `scaleX(${progress})`;
      }

      const scrollPosition = scrollY + 160;
      // Pick the lowest section whose top has passed, whatever order the ids are listed in.
      let active = '';
      let bestTop = -1;
      for (const id of sectionIds) {
        const element = document.getElementById(id);
        if (element && element.offsetTop <= scrollPosition && element.offsetTop > bestTop) {
          bestTop = element.offsetTop;
          active = `#${id}`;
        }
      }
      if (active || scrollY < 100) setActiveSection(active);
    };

    const handleScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    update(); // Initial run

    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  // Prevent background body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  // Close mobile drawer on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  // Smooth scroll handler with header offset. Links to another page
  // (products.html, ./#about) are left to the browser.
  const handleNavClick = (e, href) => {
    setMobileMenuOpen(false);
    if (href && !href.startsWith('#')) return;
    e.preventDefault();

    if (href === '#' || !href) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const target = document.querySelector(href);
    if (target) {
      const headerOffset = 84;
      const elementPosition = target.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <>
      {/* 1. Sleek Announcement Micro-Bar */}
      <aside 
        aria-label="Announcement"
        className="bg-primary-950 text-accent/90 text-[11px] sm:text-xs py-1.5 px-4 border-b border-primary-900/60 font-sans tracking-wide transition-colors relative z-50 select-none"
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 truncate">
            <span className="inline-flex items-center justify-center w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0" />
            <span className="font-medium text-accent truncate">
              {isArabic 
                ? 'ورق وتغليف يدوي فاخر مصري ١٠٠٪ من مخلفات الحقول الزراعية' 
                : '100% Egyptian Agricultural Waste Paper & Bespoke Sustainable Packaging'}
            </span>
          </div>

          <div className="hidden sm:flex items-center gap-4 text-accent/80 font-mono text-[11px] shrink-0">
            <a 
              href="https://www.instagram.com/revive_papers/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="hover:text-white flex items-center gap-1.5 transition-colors group"
            >
              <Instagram className="w-3 h-3 text-pink-400 group-hover:scale-110 transition-transform" />
              <span>@revive_papers</span>
            </a>
            <span className="text-primary-800">•</span>
            <a 
              href="https://wa.me/201202386180" 
              target="_blank" 
              rel="noopener noreferrer"
              className="hover:text-white flex items-center gap-1.5 transition-colors group"
            >
              <Phone className="w-3 h-3 text-emerald-400 group-hover:scale-110 transition-transform" />
              <span dir="ltr">+20 120 238 6180</span>
            </a>
          </div>
        </div>
      </aside>

      {/* 2. Main Luxury Sticky Navbar */}
      <header 
        className={`sticky top-0 z-40 w-full transition-all duration-300 ${
          isScrolled 
            ? 'bg-background/95 backdrop-blur-xl shadow-paper border-b border-border/80 py-2 sm:py-2.5' 
            : 'bg-background/90 backdrop-blur-md border-b border-border/60 py-3 sm:py-3.5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4">
            
            {/* Brand Logo & Editorial Seal */}
            <a 
              href={page === 'home' ? '#' : HOME_HREF}
              onClick={(e) => handleNavClick(e, page === 'home' ? '#' : HOME_HREF)}
              className="flex items-center gap-2.5 sm:gap-3 group focus:outline-none shrink-0"
              aria-label="Revive Papers Home"
            >
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-2xl bg-gradient-to-br from-primary to-primary-900 flex items-center justify-center text-primary-foreground shadow-sm group-hover:scale-105 group-hover:shadow-paper transition-all">
                <Leaf className="w-4 h-4 sm:w-5 sm:h-5 text-accent group-hover:rotate-6 transition-transform" />
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-1.5">
                  <span className="font-serif text-xl sm:text-2xl font-extrabold tracking-tight text-primary leading-none">
                    {t.brand.name}
                  </span>
                  <span className="text-[8px] sm:text-[9px] font-mono uppercase tracking-widest px-1.5 py-0.5 rounded bg-primary/10 text-primary font-bold">
                    Studio
                  </span>
                </div>
                <span className="text-[9.5px] sm:text-[10.5px] text-muted-foreground font-sans tracking-wide mt-0.5 hidden xs:inline-block">
                  {t.brand.tagline}
                </span>
              </div>
            </a>

            {/* Desktop Navigation Links (Pill Style with Active ScrollSpy) */}
            <nav 
              aria-label="Primary Navigation"
              className="hidden lg:flex items-center gap-0.5 xl:gap-1 bg-muted/50 p-1.5 rounded-full border border-border/60 backdrop-blur-md shadow-inner"
            >
              {links.map((link) => {
                const isActive = activeSection === `#${link.id}` || (page === 'products' && link.id === 'products');
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className={`relative px-2.5 xl:px-3 py-1.5 rounded-full text-[11px] xl:text-xs font-semibold transition-all duration-200 flex items-center gap-1.5 ${
                      isActive
                        ? 'bg-primary text-primary-foreground shadow-sm font-bold'
                        : 'text-foreground/75 hover:text-primary hover:bg-background/80'
                    }`}
                  >
                    <span>{link.label}</span>
                    {link.badge && (
                      <span className={`text-[9px] font-mono uppercase px-1 rounded-full ${
                        isActive
                          ? 'bg-accent text-accent-foreground font-extrabold'
                          : 'bg-emerald-600/15 text-emerald-800 font-bold'
                      }`}>
                        {link.badge}
                      </span>
                    )}
                  </a>
                );
              })}
            </nav>

            {/* Desktop & Tablet Right Controls */}
            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              
              {/* Instagram Quick Link (Desktop) */}
              <a
                href="https://www.instagram.com/revive_papers/"
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:flex p-2 rounded-xl border border-border/80 text-foreground/70 hover:text-pink-600 hover:border-pink-300 hover:bg-pink-50/50 transition-all items-center justify-center"
                aria-label="Revive Papers on Instagram"
                title="Instagram @revive_papers"
              >
                <Instagram className="w-4 h-4" />
              </a>

              {/* Language Switcher Pill */}
              <button
                type="button"
                onClick={toggleLanguage}
                className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl border border-border/80 bg-card hover:bg-muted/80 text-xs font-bold text-foreground transition-all shadow-xs active:scale-95"
                title={lang === 'en' ? 'التحويل للعربية' : 'Switch to English'}
                aria-label={lang === 'en' ? 'Switch to Arabic' : 'Switch to English'}
              >
                <Globe className="w-3.5 h-3.5 text-primary" />
                <span className="tracking-wide font-sans">{lang === 'en' ? 'عربي' : 'EN'}</span>
              </button>

              {/* Shopping Bag Trigger Button */}
              <button
                type="button"
                onClick={() => setIsCartOpen(true)}
                className={`relative flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3.5 py-1.5 rounded-xl border transition-all font-semibold text-xs shadow-xs active:scale-95 ${
                  totalCount > 0 
                    ? 'border-primary/40 bg-primary/10 text-primary ring-2 ring-primary/15'
                    : 'border-border/80 bg-card hover:bg-muted/70 text-foreground/85'
                }`}
                aria-label="View Shopping Basket"
                title={isArabic ? 'سلة الطلبات' : 'View Basket'}
              >
                <ShoppingBag className="w-4 h-4 text-primary" />
                <span className="hidden sm:inline font-bold">
                  {isArabic ? 'السلة' : 'Basket'}
                </span>
                {totalCount > 0 ? (
                  <span className="bg-primary text-primary-foreground text-[10px] font-extrabold rounded-full min-w-[1.25rem] h-5 px-1 flex items-center justify-center shadow-xs animate-in zoom-in-75 duration-200">
                    {totalCount > 99 ? '99+' : totalCount}
                  </span>
                ) : (
                  <span className="text-[10px] font-mono text-muted-foreground/70">
                    (0)
                  </span>
                )}
              </button>

              {/* WhatsApp Quick Order CTA (Desktop) */}
              <a
                href="https://wa.me/201202386180?text=Hi%20Revive%2C%20I%20would%20like%20to%20inquire%20about%20your%20sustainable%20paper%20products."
                target="_blank"
                rel="noopener noreferrer"
                className="hidden xl:inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-primary text-primary-foreground text-xs font-bold hover:bg-primary-700 transition-all shadow-sm active:scale-95"
              >
                <MessageSquare className="w-3.5 h-3.5 text-accent" />
                <span>{t.nav.whatsappCta}</span>
              </a>

              {/* Mobile Hamburger Button */}
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-2 rounded-xl border border-border bg-card text-foreground hover:bg-muted transition-colors active:scale-95 focus:outline-none"
                aria-expanded={mobileMenuOpen}
                aria-label="Toggle Navigation Menu"
              >
                {mobileMenuOpen ? <X className="w-5 h-5 text-primary" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>

          </div>
        </div>

        {/* 3. Subtle Luxury Scroll Progress Bar */}
        <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-border/30 overflow-hidden pointer-events-none">
          <div
            ref={progressRef}
            className="h-full w-full origin-left bg-gradient-to-r from-primary-700 via-primary-500 to-accent-400 will-change-transform"
            style={{ transform: 'scaleX(0)' }}
          />
        </div>
      </header>

      {/* 4. Mobile Navigation Drawer & Backdrop */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex flex-col justify-start">
          
          {/* Translucent Backdrop */}
          <div 
            className="fixed inset-0 bg-foreground/25 backdrop-blur-sm transition-opacity animate-in fade-in duration-200"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />

          {/* Drawer Panel */}
          <div 
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
            className="relative w-full bg-background border-b border-border shadow-paper-xl max-h-[85vh] overflow-y-auto z-10 px-4 pt-3 pb-6 space-y-4 animate-in slide-in-from-top-4 duration-250"
          >
            {/* Top Quick Actions (Cart & Language Switcher) */}
            <div className="grid grid-cols-2 gap-2 pb-3 border-b border-border/60">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setIsCartOpen(true);
                }}
                className="flex items-center justify-center gap-2 py-2.5 rounded-xl border border-primary/30 bg-primary/10 text-primary text-xs font-bold transition-all active:scale-95"
              >
                <ShoppingBag className="w-4 h-4 text-primary" />
                <span>{isArabic ? 'سلة الطلبات' : 'Cart Basket'} ({totalCount})</span>
              </button>
              
              <button
                type="button"
                onClick={() => {
                  toggleLanguage();
                  setMobileMenuOpen(false);
                }}
                className="flex items-center justify-center gap-2 py-2.5 rounded-xl border border-border bg-card text-foreground text-xs font-bold transition-all active:scale-95"
              >
                <Globe className="w-4 h-4 text-primary" />
                <span>{lang === 'en' ? 'التحويل للعربية' : 'English Version'}</span>
              </button>
            </div>

            {/* Navigation Links with Icons & Active Indicator */}
            <nav className="space-y-1" aria-label="Mobile Menu Links">
              {links.map((link) => {
                const IconComponent = link.icon;
                const isActive = activeSection === `#${link.id}` || (page === 'products' && link.id === 'products');
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className={`flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                      isActive
                        ? 'bg-primary text-primary-foreground font-bold shadow-xs'
                        : 'text-foreground/85 hover:text-primary hover:bg-muted/70'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <IconComponent className={`w-4 h-4 ${isActive ? 'text-accent' : 'text-primary'}`} />
                      <span>{link.label}</span>
                      {link.badge && (
                        <span className={`text-[9px] font-mono px-1.5 py-0.5 rounded-full uppercase ${
                          isActive 
                            ? 'bg-accent text-accent-foreground font-bold'
                            : 'bg-emerald-600/15 text-emerald-700 font-bold'
                        }`}>
                          {link.badge}
                        </span>
                      )}
                    </div>

                    {isRTL ? (
                      <ChevronLeft className={`w-4 h-4 ${isActive ? 'text-primary-foreground/70' : 'text-muted-foreground'}`} />
                    ) : (
                      <ChevronRight className={`w-4 h-4 ${isActive ? 'text-primary-foreground/70' : 'text-muted-foreground'}`} />
                    )}
                  </a>
                );
              })}
            </nav>

            {/* Direct Studio Callout & Contact Buttons */}
            <div className="pt-3 border-t border-border/60 space-y-2">
              <a
                href="https://wa.me/201202386180?text=Hello%20Revive%2C%20I%20would%20like%20to%20order%20or%20inquire."
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-primary text-primary-foreground text-xs font-bold shadow-sm active:scale-95 transition-transform"
              >
                <MessageSquare className="w-4 h-4 text-accent" />
                <span>{t.nav.whatsappCta} (+20 120 238 6180)</span>
              </a>

              <a
                href="https://www.instagram.com/revive_papers/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl border border-border text-foreground hover:bg-muted text-xs font-bold transition-colors"
              >
                <Instagram className="w-4 h-4 text-pink-600" />
                <span>Instagram: @revive_papers</span>
              </a>
            </div>

          </div>
        </div>
      )}
    </>
  );
};
