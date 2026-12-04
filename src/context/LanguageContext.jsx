import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import { CONTENT } from '../data/content';

const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
  // Start in English to match the prerendered HTML, then restore the saved choice.
  const [lang, setLang] = useState('en');
  const restored = useRef(false);

  useEffect(() => {
    try {
      if (localStorage.getItem('revive_lang') === 'ar') setLang('ar');
    } catch {
      // storage blocked: stay in English
    }
  }, []);

  useEffect(() => {
    // Skip the first run so the English start never overwrites a saved Arabic choice.
    if (restored.current) {
      try {
        localStorage.setItem('revive_lang', lang);
      } catch {
        // storage blocked: language just won't persist
      }
    }
    restored.current = true;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
  }, [lang]);

  const toggleLanguage = () => {
    setLang((prev) => (prev === 'en' ? 'ar' : 'en'));
  };

  const t = CONTENT[lang] || CONTENT.en;
  const isRTL = lang === 'ar';

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLanguage, t, isRTL }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
