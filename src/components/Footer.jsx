import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Leaf, MessageSquare, Instagram } from 'lucide-react';

export const Footer = () => {
  const { t, lang } = useLanguage();

  return (
    <footer className="bg-primary text-primary-foreground border-t border-primary-900 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pb-8 border-b border-primary-800">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-accent text-primary flex items-center justify-center font-bold">
              <Leaf className="w-4 h-4 text-primary" />
            </div>
            <div>
              <span className="font-serif text-xl font-bold tracking-tight text-accent block">
                {t.brand.name}
              </span>
              <span className="text-[11px] text-primary-foreground/70">
                {t.brand.tagline}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <a
              href="https://www.instagram.com/revive_papers/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs text-accent hover:underline font-mono"
            >
              <Instagram className="w-4 h-4" />
              <span>@revive_papers</span>
            </a>

            <span className="text-primary-foreground/40">•</span>

            <a
              href="https://wa.me/201202386180"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs text-accent hover:underline font-mono"
            >
              <MessageSquare className="w-4 h-4" />
              <span dir="ltr">+20 120 238 6180</span>
            </a>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-primary-foreground/60">
          <p>© {new Date().getFullYear()} {t.footer.rights}</p>
          <p className="text-accent/80 font-medium">{t.footer.tagline}</p>
        </div>

      </div>
    </footer>
  );
};
