import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { MessageSquare } from 'lucide-react';

export const FloatingWhatsApp = () => {
  const { lang, isRTL } = useLanguage();

  const label = lang === 'ar' ? 'تواصل عبر واتساب' : 'Chat on WhatsApp';

  return (
    <div className={`fixed bottom-6 ${isRTL ? 'left-6' : 'right-6'} z-50`}>
      <a
        href="https://wa.me/201202386180?text=Hello%20Revive%2C%20I%20have%20an%20inquiry%20about%20your%20sustainable%20paper%20products."
        target="_blank"
        rel="noopener noreferrer"
        className="group flex items-center gap-2.5 px-4 py-3 rounded-full bg-emerald-600 text-white shadow-paper-xl hover:bg-emerald-700 hover:scale-105 active:scale-95 transition-all"
        aria-label="Direct WhatsApp Contact"
      >
        <div className="relative">
          <MessageSquare className="w-5 h-5 text-white" />
          <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-emerald-300 rounded-full animate-ping" />
        </div>
        <span className="text-xs font-bold font-sans">
          {label}
        </span>
      </a>
    </div>
  );
};
