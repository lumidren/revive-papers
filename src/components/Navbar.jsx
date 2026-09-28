import React, { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useCart } from '../context/CartContext';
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
  Phone
} from 'lucide-react';

export const Navbar = () => {
  const { lang, toggleLanguage, t, isRTL } = useLanguage();
  const { totalCount, setIsCartOpen, setIsAdminOpen } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [logoClicks, setLogoClicks] = useState(0);
  const isArabic = lang === 'ar';

  const handleLogoSecretClick = (e) => {
    setLogoClicks((prev) => {
      const count = prev + 1;
      if (count >= 3) {
        setIsAdminOpen(true);
        return 0;
      }
      return count;
    });
    setTimeout(() => setLogoClicks(0), 1500);
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const links = [
    { href: '#products', label: t.nav.products },
    { href: '#about', label: t.nav.about },
    { href: '#custom', label: t.nav.custom },
    { href: '#impact', label: t.nav.impact },
    { href: '#portfolio', label: t.nav.portfolio },
    { href: '#faq', label: t.nav.faq },
    { href: '#contact', label: t.nav.contact },
  ];

  return (
    <>
      {/* 1. Sleek Announcement Micro-Bar */}
      <div className="bg-primary-950 text-accent/90 text-[11px] sm:text-xs py-1.5 px-4 border-b border-primary-900/60 font-sans tracking-wide transition-colors">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center justify-center w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="font-medium text-accent">
              {isArabic 
                ? 'ورق وتغليف يدوي فاخر مصري ١٠٠٪ من مخلفات الحقول الزراعية' 
                : '100% Egyptian Agricultural Waste Paper & Bespoke Sustainable Packaging'}
            </span>
          </div>

          <div className="hidden sm:flex items-center gap-4 text-accent/80 font-mono text-[11px]">
            <a 
              href="https://www.instagram.com/revive_papers/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="hover:text-white flex items-center gap-1 transition-colors"
            >
              <Instagram className="w-3 h-3 text-pink-400" />
              <span>@revive_papers</span>
            </a>
            <span className="text-primary-800">•</span>
            <a 
              href="https://wa.me/201202386180" 
              target="_blank" 
              rel="noopener noreferrer"
              className="hover:text-white flex items-center gap-1 transition-colors"
            >
              <Phone className="w-3 h-3 text-emerald-400" />
              <span dir="ltr">+20 120 238 6180</span>
            </a>
          </div>
        </div>
      </div>

      {/* 2. Main Luxury Sticky Navbar */}
      <header 
        className={`sticky top-0 z-40 w-full transition-all duration-300 ${
          isScrolled 
            ? 'bg-background/95 backdrop-blur-xl shadow-paper border-b border-border/80 py-2.5 sm:py-3' 
            : 'bg-background/85 backdrop-blur-md border-b border-border/60 py-3.5 sm:py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            
            {/* Brand Logo & Editorial Seal */}
            <a 
              href="#" 
              onClick={handleLogoSecretClick}
              className="flex items-center gap-3 group focus:outline-none"
            >
              <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-gradient-to-br from-primary to-primary-900 flex items-center justify-center text-primary-foreground shadow-sm group-hover:scale-105 group-hover:shadow-paper transition-all">
                <Leaf className="w-5 h-5 text-accent" />
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-1.5">
                  <span className="font-serif text-2xl sm:text-[26px] font-extrabold tracking-tight text-primary leading-none">
                    {t.brand.name}
                  </span>
                  <span className="text-[9px] font-mono uppercase tracking-widest px-1.5 py-0.5 rounded bg-primary/10 text-primary font-bold hidden sm:inline-block">
                    Studio
                  </span>
                </div>
                <span className="text-[10px] sm:text-[11px] text-muted-foreground font-sans tracking-wide mt-0.5">
                  {t.brand.tagline}
                </span>
              </div>
            </a>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center gap-1 bg-muted/40 p-1.5 rounded-full border border-border/50 backdrop-blur-sm">
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="px-3.5 py-1.5 rounded-full text-xs font-semibold text-foreground/80 hover:text-primary hover:bg-background/90 transition-all duration-150"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* Desktop & Tablet Right Controls */}
            <div className="flex items-center gap-2 sm:gap-2.5">
              
              {/* Instagram Quick Link */}
              <a
                href="https://www.instagram.com/revive_papers/"
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:flex p-2 rounded-xl border border-border/80 text-foreground/75 hover:text-pink-600 hover:border-pink-300 hover:bg-pink-50/50 transition-all items-center justify-center"
                aria-label="Revive Papers on Instagram"
                title="Instagram @revive_papers"
              >
                <Instagram className="w-4 h-4" />
              </a>

              {/* Language Switcher Pill */}
              <button
                onClick={toggleLanguage}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-border/80 bg-card hover:bg-muted/80 text-xs font-bold text-foreground transition-all shadow-xs"
                title={lang === 'en' ? 'التحويل للعربية' : 'Switch to English'}
              >
                <Globe className="w-3.5 h-3.5 text-primary" />
                <span className="tracking-wide">{lang === 'en' ? 'عربي' : 'EN'}</span>
              </button>

              {/* Shopping Bag Trigger Button */}
              <button
                onClick={() => setIsCartOpen(true)}
                className="relative flex items-center gap-2 px-3 sm:px-3.5 py-1.5 rounded-xl border border-primary/30 bg-primary/5 hover:bg-primary/10 text-primary transition-all font-semibold text-xs shadow-xs"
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
                  <span className="text-[10px] font-mono text-primary/70">
                    (0)
                  </span>
                )}
              </button>

              {/* WhatsApp Quick Order CTA */}
              <a
                href="https://wa.me/201202386180?text=Hi%20Revive%2C%20I%20would%20like%20to%20inquire%20about%20your%20sustainable%20paper%20products."
                target="_blank"
                rel="noopener noreferrer"
                className="hidden md:inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-primary text-primary-foreground text-xs font-bold hover:bg-primary-700 transition-all shadow-sm active:scale-95"
              >
                <MessageSquare className="w-3.5 h-3.5 text-accent" />
                <span>{t.nav.whatsappCta}</span>
              </a>

              {/* Mobile Hamburger Button */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-2 rounded-xl border border-border bg-card text-foreground hover:bg-muted transition-colors"
                aria-label="Toggle Navigation Menu"
              >
                {mobileMenuOpen ? <X className="w-5 h-5 text-primary" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>

          </div>
        </div>

        {/* Mobile Navigation Drawer Overlay */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-b border-border bg-background/98 backdrop-blur-2xl px-4 pt-4 pb-6 space-y-4 shadow-paper-lg animate-in slide-in-from-top-4 duration-200">
            <div className="grid grid-cols-2 gap-2 pb-2 border-b border-border/60">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  setIsCartOpen(true);
                }}
                className="flex items-center justify-center gap-2 py-2.5 rounded-xl border border-primary/30 bg-primary/10 text-primary text-xs font-bold transition-colors"
              >
                <ShoppingBag className="w-4 h-4 text-primary" />
                <span>{isArabic ? 'سلة الطلبات' : 'Cart Basket'} ({totalCount})</span>
              </button>
              
              <button
                onClick={() => {
                  toggleLanguage();
                  setMobileMenuOpen(false);
                }}
                className="flex items-center justify-center gap-2 py-2.5 rounded-xl border border-border bg-card text-foreground text-xs font-bold transition-colors"
              >
                <Globe className="w-4 h-4 text-primary" />
                <span>{lang === 'en' ? 'التحويل للعربية' : 'English Version'}</span>
              </button>
            </div>

            {/* Navigation Links */}
            <div className="space-y-1">
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-semibold text-foreground/90 hover:text-primary hover:bg-muted/80 transition-colors"
                >
                  <span>{link.label}</span>
                  {isRTL ? (
                    <ChevronLeft className="w-4 h-4 text-muted-foreground" />
                  ) : (
                    <ChevronRight className="w-4 h-4 text-muted-foreground" />
                  )}
                </a>
              ))}
            </div>

            {/* Direct Studio Callouts */}
            <div className="pt-2 border-t border-border/60 space-y-2">
              <a
                href="https://wa.me/201202386180?text=Hello%20Revive%2C%20I%20would%20like%20to%20order%20or%20inquire."
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-primary text-primary-foreground text-xs font-bold shadow-sm"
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
        )}
      </header>
    </>
  );
};
