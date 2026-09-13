import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useCart } from '../context/CartContext';
import { X, Layers, MessageSquare, CheckCircle2, Sparkles, MapPin } from 'lucide-react';

export const SwatchKitModal = () => {
  const { lang, t, isRTL } = useLanguage();
  const { isSwatchModalOpen, setIsSwatchModalOpen } = useCart();

  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');

  if (!isSwatchModalOpen) return null;

  const isArabic = lang === 'ar';

  const handleSubmit = (e) => {
    e.preventDefault();
    const text = isArabic
      ? `أهلاً ريفايف! 🌿 أود طلب حقيبة عينات الخامات والأوزان (Revive Material Swatch Kit) لمعاينة الأوراق الطبيعية في مكتبي:\n\n` +
        `• الاسم: ${name || 'غير محدد'}\n` +
        `• الشركة / الاستوديو: ${company || 'غير محدد'}\n` +
        `• رقم الهاتف: ${phone || 'غير محدد'}\n` +
        `• عنوان التوصيل في مصر: ${address || 'غير محدد'}\n\n` +
        `برجاء التنسيق لإرسال حقيبة العينات عبر مندوب الشحن.`
      : `Hi Revive! 🌿 I would like to request the Revive Material Swatch Kit to evaluate your sustainable papers:\n\n` +
        `• Name: ${name || 'Not provided'}\n` +
        `• Company / Studio: ${company || 'Not provided'}\n` +
        `• Phone: ${phone || 'Not provided'}\n` +
        `• Delivery Address: ${address || 'Not provided'}\n\n` +
        `Please arrange dispatch of the curated swatch kit.`;

    window.open(`https://wa.me/201202386180?text=${encodeURIComponent(text)}`, '_blank');
    setIsSwatchModalOpen(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-lg bg-background rounded-3xl border border-border shadow-paper-xl overflow-hidden p-6 sm:p-8 space-y-6"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={() => setIsSwatchModalOpen(false)}
          className="absolute top-4 right-4 p-2 rounded-full text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold">
            <Sparkles className="w-3.5 h-3.5 text-accent" />
            <span>{isArabic ? 'لمصممي البراندات والشركات' : 'For Agencies & Enterprises'}</span>
          </div>
          <h3 className="font-serif text-2xl font-bold text-foreground">
            {t.swatchModal.title}
          </h3>
          <p className="text-xs text-muted-foreground leading-relaxed">
            {t.swatchModal.subtitle}
          </p>
        </div>

        {/* What's inside preview */}
        <div className="p-3.5 rounded-2xl bg-muted/60 border border-border text-xs space-y-1.5">
          <p className="font-bold text-primary flex items-center gap-1.5">
            <Layers className="w-4 h-4" />
            <span>{isArabic ? 'محتويات حقيبة العينات:' : "What's inside your kit:"}</span>
          </p>
          <div className="grid grid-cols-2 gap-1 text-muted-foreground text-[11px]">
            <span>✓ 100% Nile Rice Straw (160–380 GSM)</span>
            <span>✓ Sinai Banana Fiber Silk</span>
            <span>✓ Plantable Wildflower Seed Paper</span>
            <span>✓ Sugarcane Bagasse Pure Bleachless</span>
            <span>✓ Real Deboss & Letterpress Samples</span>
            <span>✓ Metallic Gold Foil Hot Stamping</span>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-3 text-xs">
          <div>
            <label className="font-semibold text-foreground">{t.swatchModal.name}</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Salma El-Gazzar"
              className="w-full mt-1 px-3 py-2 rounded-xl border border-border bg-card focus:outline-none focus:border-primary"
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="font-semibold text-foreground">{t.swatchModal.company}</label>
              <input
                type="text"
                required
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="e.g. Nile Creative Studio"
                className="w-full mt-1 px-3 py-2 rounded-xl border border-border bg-card focus:outline-none focus:border-primary"
              />
            </div>
            <div>
              <label className="font-semibold text-foreground">
                {isArabic ? 'رقم الواتساب' : 'WhatsApp Phone'}
              </label>
              <input
                type="text"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="01XXXXXXXXX"
                className="w-full mt-1 px-3 py-2 rounded-xl border border-border bg-card focus:outline-none focus:border-primary"
              />
            </div>
          </div>

          <div>
            <label className="font-semibold text-foreground">{t.swatchModal.address}</label>
            <input
              type="text"
              required
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="e.g. Degla, Maadi, Cairo"
              className="w-full mt-1 px-3 py-2 rounded-xl border border-border bg-card focus:outline-none focus:border-primary"
            />
          </div>

          <div className="pt-2">
            <button
              type="submit"
              className="w-full py-3 px-4 rounded-xl bg-primary text-primary-foreground font-bold text-xs sm:text-sm hover:bg-primary-700 transition-colors flex items-center justify-center gap-2 shadow-paper active:scale-95"
            >
              <MessageSquare className="w-4 h-4 text-accent" />
              <span>{t.swatchModal.submitBtn}</span>
            </button>
            <p className="text-[10px] text-muted-foreground text-center mt-2">
              {isArabic 
                ? 'يتم إرسال العينات مباشرة عبر مندوب شحن داخل جمهورية مصر العربية.'
                : 'Sample kits dispatched nationwide across Egypt via express courier.'}
            </p>
          </div>
        </form>

      </div>
    </div>
  );
};
