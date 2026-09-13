import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useCart } from '../context/CartContext';
import { 
  Leaf, 
  MessageSquare, 
  MapPin, 
  Clock, 
  ArrowUpRight, 
  ShieldCheck, 
  Sparkles,
  Layers
} from 'lucide-react';

export const Footer = ({ setCurrentRoute }) => {
  const { t, lang, isRTL } = useLanguage();
  const { setIsSwatchModalOpen } = useCart();

  const handleNav = (route) => {
    setCurrentRoute(route);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-primary text-primary-foreground border-t border-primary-900 mt-20">
      {/* Top Banner with Eco Assurance */}
      <div className="border-b border-primary-700/40 bg-primary-900/40 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center sm:text-left">
            <div className="flex items-center gap-3 justify-center sm:justify-start">
              <Leaf className="w-5 h-5 text-accent shrink-0" />
              <div className="text-xs">
                <p className="font-semibold text-accent">100% Bio-Circular</p>
                <p className="text-primary-foreground/70">{lang === 'ar' ? 'بدون قطع أشجار' : 'Zero Tree Logging'}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 justify-center sm:justify-start">
              <ShieldCheck className="w-5 h-5 text-accent shrink-0" />
              <div className="text-xs">
                <p className="font-semibold text-accent">{lang === 'ar' ? 'خالٍ من الكيماويات' : 'Zero Chlorine Bleach'}</p>
                <p className="text-primary-foreground/70">{lang === 'ar' ? 'أحبار نباتية عضوية' : 'Non-toxic vegetable inks'}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 justify-center sm:justify-start">
              <Sparkles className="w-5 h-5 text-accent shrink-0" />
              <div className="text-xs">
                <p className="font-semibold text-accent">{lang === 'ar' ? 'تمكين الحرفيات' : 'Bedouin Women Crafted'}</p>
                <p className="text-primary-foreground/70">{lang === 'ar' ? 'مبادرة شرم الخضراء' : 'Green Sharm Partnership'}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 justify-center sm:justify-start">
              <Layers className="w-5 h-5 text-accent shrink-0" />
              <div className="text-xs">
                <p className="font-semibold text-accent">{lang === 'ar' ? 'توصيل لجميع المحافظات' : 'Nationwide Egypt Delivery'}</p>
                <p className="text-primary-foreground/70">{lang === 'ar' ? 'خلال ٥-٧ أيام عمل' : '5-7 business days'}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          
          {/* Brand Info & Mission */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-accent text-primary flex items-center justify-center font-bold">
                <Leaf className="w-5 h-5 text-primary" />
              </div>
              <span className="font-serif text-2xl font-bold tracking-tight text-accent">
                {t.brand.name}
              </span>
            </div>
            <p className="text-sm text-primary-foreground/80 leading-relaxed max-w-sm">
              {t.footer.mission}
            </p>
            <div className="pt-2 flex items-center gap-3">
              <button
                onClick={() => setIsSwatchModalOpen(true)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent text-primary text-xs font-bold hover:bg-accent-200 transition-colors shadow-sm"
              >
                <span>{t.nav.sampleKit}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
              <a
                href="https://wa.me/201202386180"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full border border-accent/40 text-accent text-xs font-medium hover:bg-accent/10 transition-colors"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>WhatsApp Studio</span>
              </a>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="space-y-3">
            <h4 className="font-serif text-base font-semibold text-accent">
              {t.footer.quickLinks}
            </h4>
            <ul className="space-y-2 text-sm text-primary-foreground/80">
              <li>
                <button onClick={() => handleNav('home')} className="hover:text-accent transition-colors">
                  {t.nav.home}
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('shop')} className="hover:text-accent transition-colors">
                  {t.nav.shop}
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('portfolio')} className="hover:text-accent transition-colors">
                  {t.nav.portfolio}
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('visualizer')} className="hover:text-accent transition-colors flex items-center gap-1">
                  <span>{t.nav.visualizer}</span>
                  <Sparkles className="w-3 h-3 text-accent" />
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('cart')} className="hover:text-accent transition-colors">
                  {t.nav.cart}
                </button>
              </li>
            </ul>
          </div>

          {/* Product Categories */}
          <div className="space-y-3">
            <h4 className="font-serif text-base font-semibold text-accent">
              {t.footer.categories}
            </h4>
            <ul className="space-y-2 text-sm text-primary-foreground/80">
              <li>
                <button onClick={() => handleNav('shop')} className="hover:text-accent transition-colors">
                  {t.shop.b2b}
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('shop')} className="hover:text-accent transition-colors">
                  {t.shop.consumer}
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('shop')} className="hover:text-accent transition-colors">
                  {t.shop.events}
                </button>
              </li>
              <li>
                <button onClick={() => setIsSwatchModalOpen(true)} className="hover:text-accent transition-colors">
                  {lang === 'ar' ? 'عينات الخامات والأوزان' : 'Material Spec Swatches'}
                </button>
              </li>
            </ul>
          </div>

          {/* Direct Studio Contact */}
          <div className="space-y-3">
            <h4 className="font-serif text-base font-semibold text-accent">
              {t.footer.contactTitle}
            </h4>
            <div className="space-y-2.5 text-xs text-primary-foreground/80">
              <a 
                href="https://wa.me/201202386180" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-accent hover:underline font-mono text-sm"
              >
                <MessageSquare className="w-4 h-4 shrink-0" />
                <span dir="ltr">+20 120 238 6180</span>
              </a>
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 shrink-0 text-accent/80 mt-0.5" />
                <span>{t.footer.location}</span>
              </div>
              <div className="flex items-start gap-2">
                <Clock className="w-4 h-4 shrink-0 text-accent/80 mt-0.5" />
                <span>{t.footer.hours}</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Copyright */}
        <div className="mt-12 pt-8 border-t border-primary-700/40 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-primary-foreground/60">
          <p>© {new Date().getFullYear()} {t.footer.rights}</p>
          <div className="flex items-center gap-4">
            <span className="text-accent/80 font-medium">100% Upcycled Agricultural Waste</span>
            <span>•</span>
            <span>Cairo, Egypt</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
