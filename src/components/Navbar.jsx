import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useCart } from '../context/CartContext';
import { 
  ShoppingBag, 
  Menu, 
  X, 
  Sparkles, 
  Globe, 
  MessageSquare, 
  Layers,
  Leaf
} from 'lucide-react';

export const Navbar = ({ currentRoute, setCurrentRoute }) => {
  const { lang, toggleLanguage, t, isRTL } = useLanguage();
  const { totalItems, setIsCartOpen, setIsSwatchModalOpen } = useCart();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { id: 'home', label: t.nav.home },
    { id: 'shop', label: t.nav.shop },
    { id: 'portfolio', label: t.nav.portfolio },
    { id: 'visualizer', label: t.nav.visualizer, highlight: true },
  ];

  const handleNavClick = (id) => {
    setCurrentRoute(id);
    setIsMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-background/90 backdrop-blur-md border-b border-border transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Brand Logo & Tagline */}
          <div 
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-3 cursor-pointer group"
          >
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
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-2">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className={`px-3 py-2 rounded-full text-sm font-medium transition-all flex items-center gap-1.5 ${
                  currentRoute === link.id
                    ? 'bg-primary text-primary-foreground shadow-sm'
                    : 'text-foreground/80 hover:text-primary hover:bg-muted/60'
                } ${link.highlight && currentRoute !== link.id ? 'text-primary font-semibold' : ''}`}
              >
                {link.highlight && <Sparkles className="w-3.5 h-3.5 text-accent-500 animate-pulse" />}
                {link.label}
              </button>
            ))}
          </nav>

          {/* Right Action Icons & Controls */}
          <div className="flex items-center gap-2 sm:gap-3">
            
            {/* Swatch Kit Button */}
            <button
              onClick={() => setIsSwatchModalOpen(true)}
              className="hidden lg:flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full border border-primary/30 text-primary hover:bg-primary hover:text-primary-foreground transition-all"
            >
              <Layers className="w-3.5 h-3.5" />
              <span>{t.nav.sampleKit}</span>
            </button>

            {/* Language Switcher */}
            <button
              onClick={toggleLanguage}
              className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-border text-xs font-semibold text-foreground/80 hover:bg-muted/80 transition-colors"
              title={lang === 'en' ? 'Switch to Arabic' : 'التحويل للإنجليزية'}
            >
              <Globe className="w-3.5 h-3.5 text-primary" />
              <span>{lang === 'en' ? 'عربي' : 'EN'}</span>
            </button>

            {/* WhatsApp Fast Contact */}
            <a
              href="https://wa.me/201202386180"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-700/10 text-emerald-800 hover:bg-emerald-700/20 text-xs font-semibold transition-colors"
            >
              <MessageSquare className="w-3.5 h-3.5 text-emerald-700" />
              <span>{t.nav.contact}</span>
            </a>

            {/* Cart Button */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative p-2.5 rounded-full bg-secondary/70 hover:bg-secondary text-foreground transition-transform active:scale-95"
              aria-label="Shopping Cart"
            >
              <ShoppingBag className="w-5 h-5 text-primary" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-primary text-primary-foreground text-[11px] font-bold w-5 h-5 rounded-full flex items-center justify-center shadow-sm">
                  {totalItems > 99 ? '99+' : totalItems}
                </span>
              )}
            </button>

            {/* Mobile Menu Hamburger */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 rounded-lg text-foreground hover:bg-muted transition-colors"
              aria-label="Toggle Menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className="md:hidden border-b border-border bg-background/95 backdrop-blur-lg px-4 pt-3 pb-6 space-y-3 animate-in fade-in slide-in-from-top-2">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleNavClick(link.id)}
              className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium flex items-center justify-between ${
                isRTL ? 'text-right' : 'text-left'
              } ${
                currentRoute === link.id
                  ? 'bg-primary text-primary-foreground font-semibold'
                  : 'text-foreground hover:bg-muted/70'
              }`}
            >
              <span>{link.label}</span>
              {link.highlight && <Sparkles className="w-4 h-4 text-accent" />}
            </button>
          ))}
          
          <div className="pt-2 border-t border-border flex flex-col gap-2">
            <button
              onClick={() => {
                setIsSwatchModalOpen(true);
                setIsMobileMenuOpen(false);
              }}
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl border border-primary text-primary text-sm font-semibold hover:bg-primary/5 transition-colors"
            >
              <Layers className="w-4 h-4" />
              <span>{t.nav.sampleKit}</span>
            </button>
            <a
              href="https://wa.me/201202386180"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary-700 transition-colors"
            >
              <MessageSquare className="w-4 h-4" />
              <span>{t.nav.contact} (+20 120 238 6180)</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
