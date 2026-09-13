import React, { useState, useRef, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useCart } from '../context/CartContext';
import { 
  MessageSquare, 
  X, 
  Send, 
  Sparkles, 
  Leaf, 
  ArrowUpRight, 
  Bot, 
  ExternalLink 
} from 'lucide-react';

export const ChatBot = ({ setCurrentRoute }) => {
  const { lang, t, isRTL } = useLanguage();
  const { setIsSwatchModalOpen } = useCart();
  const [isOpen, setIsOpen] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const messagesEndRef = useRef(null);

  const initialMessage = lang === 'ar' 
    ? `أهلاً بك! 👋 أنا مساعد ريفايف الذكي لمستشار الحلول المستدامة.\n\nيسعدني جداً مساعدتك في:\n• عروض أسعار مخصصة للكميات\n• معلومات عن ألياف قش الأرز وشجر الموز 🌿\n• تخيل شكل علامتك على ورقنا الفاخر 🎨\n• طلب عينات الخامات المجانية`
    : `Hello! 👋 I'm Revive's AI Sustainability Assistant.\n\nHow can I help you discover circular handcrafted paper today?\n• Custom B2B wholesale quotes\n• Egyptian agricultural fiber origins (Rice Straw & Banana)\n• Brand mockup studio\n• Material sample kits`;

  const [messages, setMessages] = useState([
    { role: 'assistant', text: initialMessage }
  ]);

  // Update initial message when language toggles if user hasn't chatted yet
  useEffect(() => {
    if (messages.length === 1) {
      setMessages([{ role: 'assistant', text: initialMessage }]);
    }
  }, [lang]);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  const quickPrompts = lang === 'ar' ? [
    'إيه أقل كمية لطلب أكياس قش الأرز؟',
    'إزاي بتصنعوا الورق من مخلفات الزراعة؟',
    'عايز أطلب حقيبة عينات الخامات',
    'التوصيل بياخد كام يوم في مصر؟'
  ] : [
    'What are the MOQs for packaging?',
    'How is paper made from rice straw?',
    'How do I request a sample kit?',
    'What is delivery turnaround in Egypt?'
  ];

  const handleSendMessage = (textToSend) => {
    const query = textToSend || inputValue;
    if (!query.trim()) return;

    const userMsg = { role: 'user', text: query };
    setMessages((prev) => [...prev, userMsg]);
    setInputValue('');

    // Process intelligent assistant responses
    setTimeout(() => {
      let reply = '';
      const q = query.toLowerCase();

      if (q.includes('كمية') || q.includes('moq') || q.includes('أقل') || q.includes('سعر') || q.includes('price') || q.includes('quote')) {
        reply = lang === 'ar'
          ? `تبدأ أقل كميات الطلب (MOQ) لدينا كالتالي:\n• أكياس قش الأرز: ٢٥٠ حقيبة (سعر القطعة يبدأ من ٣٨ جنيه)\n• كروت البذور القابلة للزراعة: ٢٠٠ كرت (٦.٥ جنيه للكرت)\n• علب الهدايا الصلبة: ١٠٠ علبة\n• أكمام القهوة: ١٠٠٠ قطعة\n\nنقدم خصومات تدريجية للأحجام الكبيرة مع تقرير أثر بيئي (ESG) معتمد. تحب نوصلك بمدير المبيعات على واتساب؟`
          : `Our standard Minimum Order Quantities (MOQs) are:\n• Rice Straw Shopping Bags: 250 units (from 38 EGP/unit)\n• Plantable Seed Business Cards: 200 units (6.5 EGP/card)\n• Rigid Luxury Banana Fiber Boxes: 100 units\n• Coffee Cup Sleeves: 1,000 units\n\nTiered volume discounts and audited ESG certificates are provided on enterprise runs. Would you like to connect directly on WhatsApp?`;
      } else if (q.includes('قش') || q.includes('موز') || q.includes('ازاي') || q.includes('straw') || q.includes('banana') || q.includes('make') || q.includes('fiber')) {
        reply = lang === 'ar'
          ? `نحن نجمع قش أرز دلتا النيل ومخلفات تقليم شجر الموز التي يتم حرقها عادة مسببة السحابة السوداء. نقوم بطهيها ميكانيكياً بدون كلور مبيض، ونحولها إلى عجينة سليلوز طبيعية ١٠٠٪ تصب في قوالب مائية يدوية بالطريقة التراثية!`
          : `We collect Nile Delta rice straw and post-harvest banana stems that are normally openly burned, causing toxic black smoke. We pulp them using zero chlorine chemicals and form sheets using authentic artisan deckle water-molds!`;
      } else if (q.includes('عينات') || q.includes('sample') || q.includes('swatch') || q.includes('kit')) {
        reply = lang === 'ar'
          ? `يسعدنا إرسال حقيبة عينات الخامات (Material Swatch Kit) إليك! تحتوي على جميع أوراقنا الستة ونماذج الحفر الغائر والبصمة الذهبية. يمكنك النقر على زر "اطلب حقيبة العينات" بالأعلى أو إرسال عنوانك لنا عبر واتساب.`
          : `We'd love to send you our Material Swatch Kit! It includes all 6 Egyptian fibers and finish samples (debossing, gold foil, deckle edges). Click 'Order Swatch Kit' in the menu or contact us via WhatsApp.`;
      } else if (q.includes('توصيل') || q.includes('يوم') || q.includes('شحن') || q.includes('delivery') || q.includes('turnaround') || q.includes('time')) {
        reply = lang === 'ar'
          ? `مدة التنفيذ والشحن المعتادة في مصر:\n• عينات وتصاميم جاهزة: ٢-٣ أيام عمل\n• طلبيات مطبوعة ومخصصة باللوجو: ٥-٧ أيام عمل\nالتوصيل متاح لجميع محافظات مصر (القاهرة، الجيزة، الإسكندرية، شرم الشيخ، الجونة، والصعيد).`
          : `Our standard turnaround across Egypt:\n• Plain / stock items & swatch kits: 2-3 business days\n• Custom branded & debossed orders: 5-7 business days\nNationwide express courier shipping available across Cairo, Giza, Alexandria, Sinai & Red Sea resorts.`;
      } else {
        reply = lang === 'ar'
          ? `شكراً لتواصلك! 🌿 لمعرفة تفاصيل طلبك بالكامل والحصول على بروفات وتأكيد الأسعار، يسعد فريق المبيعات متابعتك فوراً عبر واتساب على الرقم +20 120 238 6180.`
          : `Thank you for your inquiry! 🌿 To get an exact quotation, digital proof approval, or discuss bespoke specs, our studio team is available directly via WhatsApp at +20 120 238 6180.`;
      }

      setMessages((prev) => [...prev, { role: 'assistant', text: reply }]);
    }, 600);
  };

  const openWhatsAppDirect = () => {
    const greeting = lang === 'ar' 
      ? 'أهلاً ريفايف، أرغب في الاستفسار عن تفاصيل وطلب لمنتجات الورق المستدام.' 
      : 'Hi Revive, I would like to inquire about ordering sustainable paper products.';
    window.open(`https://wa.me/201202386180?text=${encodeURIComponent(greeting)}`, '_blank');
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end pointer-events-auto">
      {/* Expanded Chat Window */}
      {isOpen && (
        <div className="w-[340px] sm:w-[380px] h-[520px] bg-background rounded-3xl border border-border shadow-paper-xl flex flex-col overflow-hidden mb-3 animate-in fade-in zoom-in-95 duration-200">
          
          {/* Chat Header */}
          <div className="p-4 bg-primary text-primary-foreground flex items-center justify-between shadow-sm">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-accent text-primary flex items-center justify-center font-bold">
                <Bot className="w-4 h-4" />
              </div>
              <div>
                <h4 className="font-serif text-sm font-bold text-accent">
                  Revive Sales Concierge
                </h4>
                <p className="text-[11px] text-primary-foreground/70">
                  {lang === 'ar' ? 'مستشار الحلول المستدامة' : 'Eco Packaging Advisor'}
                </p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 rounded-full text-primary-foreground/80 hover:text-white hover:bg-primary-700 transition-colors"
              aria-label="Close Chat"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Messages Area */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3 text-xs">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`p-3 rounded-2xl max-w-[85%] whitespace-pre-line leading-relaxed ${
                    msg.role === 'user'
                      ? 'bg-primary text-primary-foreground rounded-br-none'
                      : 'bg-muted text-foreground border border-border/80 rounded-bl-none'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Prompts */}
          <div className="px-3 py-2 bg-background border-t border-border/60 overflow-x-auto whitespace-nowrap flex gap-1.5 scrollbar-none">
            {quickPrompts.map((prompt, i) => (
              <button
                key={i}
                onClick={() => handleSendMessage(prompt)}
                className="text-[10px] px-2.5 py-1 rounded-full bg-muted hover:bg-accent/40 text-foreground/80 border border-border transition-colors shrink-0"
              >
                {prompt}
              </button>
            ))}
          </div>

          {/* WhatsApp Direct Jump Banner */}
          <div className="px-3 py-1.5 bg-emerald-950/5 border-t border-primary/20 flex items-center justify-between text-[11px]">
            <span className="text-emerald-800 font-medium">
              {lang === 'ar' ? 'هل تفضل الدردشة على واتساب؟' : 'Prefer live human chat?'}
            </span>
            <button
              onClick={openWhatsAppDirect}
              className="flex items-center gap-1 font-bold text-primary hover:underline"
            >
              <span>+20 120 238 6180</span>
              <ExternalLink className="w-3 h-3" />
            </button>
          </div>

          {/* Input Box */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="p-3 bg-background border-t border-border flex items-center gap-2"
          >
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder={lang === 'ar' ? 'اكتب استفسارك هنا...' : 'Type your question...'}
              className="flex-1 px-3.5 py-2 text-xs rounded-xl border border-border bg-card focus:outline-none focus:border-primary"
            />
            <button
              type="submit"
              disabled={!inputValue.trim()}
              className="p-2 rounded-xl bg-primary text-primary-foreground hover:bg-primary-700 disabled:opacity-40 transition-colors"
              aria-label="Send message"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>

        </div>
      )}

      {/* Floating Launcher Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="group relative flex items-center gap-2.5 px-4 py-3 rounded-full bg-primary text-primary-foreground shadow-paper-xl hover:bg-primary-700 hover:scale-105 active:scale-95 transition-all"
        aria-label="Toggle Sales Concierge"
      >
        <div className="relative">
          <MessageSquare className="w-5 h-5 text-accent" />
          <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-accent rounded-full animate-ping" />
        </div>
        <span className="text-xs font-bold font-serif hidden sm:inline text-accent">
          {lang === 'ar' ? 'مساعد ريفايف' : 'Revive Advisor'}
        </span>
      </button>
    </div>
  );
};
