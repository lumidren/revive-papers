import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useCart } from '../context/CartContext';
import { Leaf, Globe, MessageSquare, Menu, X, Instagram, ShoppingBag } from 'lucide-react';

export const Navbar = () => {
  const { lang, toggleLanguage, t, isRTL } = useLanguage();
  const { totalCount, setIsCartOpen } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const isArabic = lang === 'ar';

  const links = [
    { href: '#about', label: t.nav.about },
    { href: '#products', label: t.nav.products },
    { href: '#impact', label: t.nav.impact },
    { href: '#custom', label: t.nav.custom },
    { href: '#portfolio', label: t.nav.portfolio },
    { href: '#faq', label: t.nav.faq },
    { href: '#contact', label: t.nav.contact },
  ];

  return (
    <header className="sticky top-0 z-40 w-full bg-background/90 backdrop-blur-md border-b border-border transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Brand Logo & Tagline */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-primary-foreground shadow-sm group-hover:scale-105 transition-transform">
              <Leaf className="w-5 h-5 text-accent" />
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-2xl sm:text-3xl font-bold tracking-tight text-primary">
                {t.brand.name}
              </span>
              <span className="text-[11px] sm:text-xs text-muted-foreground font-sans tracking-wide">
                {t.brand.tagline}
              </span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-2">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="px-3 py-2 rounded-full text-xs lg:text-sm font-medium text-foreground/80 hover:text-primary hover:bg-muted/70 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right Action Icons & Controls */}
          <div className="flex items-center gap-2 sm:gap-3">
            
            {/* Instagram Link */}
            <a
              href="https://www.instagram.com/revive_papers/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg border border-border text-foreground/80 hover:text-pink-600 hover:bg-muted transition-colors flex items-center justify-center"
              aria-label="Revive Papers on Instagram"
              title="Instagram @revive_papers"
            >
              <Instagram className="w-4 h-4" />
            </a>

            {/* Language Switcher */}
            <button
              onClick={toggleLanguage}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border text-xs font-semibold text-foreground/80 hover:bg-muted transition-colors"
              title={lang === 'en' ? 'التحويل للعربية' : 'Switch to English'}
            >
              <Globe className="w-3.5 h-3.5 text-primary" />
              <span>{lang === 'en' ? 'عربي' : 'EN'}</span>
            </button>

            {/* Cart Drawer Trigger Button */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border text-xs font-semibold text-foreground/80 hover:bg-muted hover:text-primary transition-colors"
              aria-label="View Shopping Basket"
              title={isArabic ? 'سلة الطلبات' : 'View Basket'}
            >
              <ShoppingBag className="w-4 h-4 text-primary" />
              <span className="hidden sm:inline font-medium">
                {isArabic ? 'السلة' : 'Basket'}
              </span>
              {totalCount > 0 && (
                <span className="bg-primary text-primary-foreground text-[10px] font-bold rounded-full min-w-[1.25rem] h-5 px-1 flex items-center justify-center shadow-sm">
                  {totalCount > 99 ? '99+' : totalCount}
                </span>
              )}
            </button>

            {/* Direct WhatsApp Action */}
            <a
              href="https://wa.me/201202386180?text=Hi%20Revive%2C%20I%20would%20like%20to%20inquire%20about%20your%20sustainable%20paper%20products."
              target="_blank"
              rel="noopener noreferrer"
              className="hidden lg:inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary text-primary-foreground text-xs font-bold hover:bg-primary-700 transition-colors shadow-sm active:scale-95"
            >
              <MessageSquare className="w-3.5 h-3.5 text-accent" />
              <span>{t.nav.whatsappCta}</span>
            </a>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg text-foreground hover:bg-muted transition-colors"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-border bg-background/95 backdrop-blur-lg px-4 pt-3 pb-6 space-y-2">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-xl text-sm font-medium text-foreground hover:bg-muted"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-2 flex flex-col gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                setIsCartOpen(true);
              }}
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl border border-primary/30 bg-primary/5 text-primary hover:bg-primary/10 text-xs font-bold transition-colors"
            >
              <ShoppingBag className="w-4 h-4 text-primary" />
              <span>
                {isArabic ? 'سلة الطلبات' : 'View Order Basket'} ({totalCount})
              </span>
            </button>
            <a
              href="https://www.instagram.com/revive_papers/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl border border-border text-foreground hover:bg-muted text-xs font-bold"
            >
              <Instagram className="w-4 h-4 text-pink-600" />
              <span>Instagram: @revive_papers</span>
            </a>
            <a
              href="https://wa.me/201202386180"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-primary text-primary-foreground text-xs font-bold shadow-sm"
            >
              <MessageSquare className="w-4 h-4 text-accent" />
              <span>{t.nav.whatsappCta} (+20 120 238 6180)</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
