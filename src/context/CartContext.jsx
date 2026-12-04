import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import { CONFIG } from '../config';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  // Start empty to match the prerendered HTML, then restore the saved basket.
  const [items, setItems] = useState([]);
  const restored = useRef(false);

  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('revive_cart');
      if (saved) setItems(JSON.parse(saved));
    } catch {
      // storage blocked or corrupt: start with an empty basket
    }
  }, []);

  useEffect(() => {
    // Skip the first run so the empty starting basket never overwrites the saved one.
    if (!restored.current) {
      restored.current = true;
      return;
    }
    try {
      localStorage.setItem('revive_cart', JSON.stringify(items));
    } catch (e) {
      console.warn('Unable to persist cart:', e);
    }
  }, [items]);

  const addToCart = (product, quantity = 1) => {
    setItems((prevItems) => {
      const existing = prevItems.find((item) => item.id === product.id);
      if (existing) {
        return prevItems.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prevItems, { ...product, quantity }];
    });
  };

  const updateQuantity = (id, quantity) => {
    if (quantity <= 0) {
      removeFromCart(id);
      return;
    }
    setItems((prevItems) =>
      prevItems.map((item) =>
        item.id === id ? { ...item, quantity } : item
      )
    );
  };

  const removeFromCart = (id) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const clearCart = () => {
    setItems([]);
  };

  const totalCount = items.reduce((acc, item) => acc + item.quantity, 0);
  const totalPrice = items.reduce((acc, item) => acc + item.price * item.quantity, 0);

  // Silent Headless Sync to Owner's Private Google Sheet
  const dispatchSilentWebhook = (orderData) => {
    const webhookUrl = CONFIG.GOOGLE_SHEETS_WEBHOOK_URL || (typeof window !== 'undefined' ? localStorage.getItem('revive_sheets_webhook') : '');
    
    if (webhookUrl && webhookUrl.startsWith('http')) {
      try {
        fetch(webhookUrl, {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(orderData),
        }).catch((err) => {
          // Fire-and-forget: fail silently without disturbing client
          console.debug('Silent webhook sync completed');
        });
      } catch (err) {
        // Silent
      }
    }
  };

  const formatWhatsAppOrder = ({ customerName, deliveryCity, notes, lang = 'en' }) => {
    const phone = CONFIG.WHATSAPP_PHONE || '201202386180';
    const isArabic = lang === 'ar';

    const orderId = `REV-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const now = new Date();
    const dateFormatted = now.toLocaleDateString('en-GB') + ', ' + now.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
    const isEnterprise = items.some((i) => i.target === 'enterprise' || i.quantity >= 100);

    // 1. Construct Structured Order Object for Owner's Sheet
    const orderRecord = {
      id: orderId,
      timestamp: now.toISOString(),
      dateFormatted,
      customerName: customerName ? customerName.trim() : 'Guest Customer / عميل زائر',
      deliveryCity: deliveryCity ? deliveryCity.trim() : 'Not Specified / غير محدد',
      notes: notes ? notes.trim() : 'None / لا توجد ملاحظات',
      clientType: isEnterprise ? 'Enterprise / Brand' : 'Retail / Personal',
      totalItems: totalCount,
      totalPrice: totalPrice,
      currency: 'EGP',
      status: 'Inbound Inquired',
      items: items.map((i) => ({
        id: i.id,
        name: i.name,
        nameAr: i.nameAr,
        quantity: i.quantity,
        unitPrice: i.price,
        subtotal: i.price * i.quantity,
        gsm: i.gsm || 'N/A',
      })),
    };

    // 2. Trigger Headless Silent Push to Google Sheets (Invisible to customer)
    dispatchSilentWebhook(orderRecord);

    // 3. Format WhatsApp Text with Trackable Order ID
    let text = isArabic
      ? `🌿 *طلب جديد من موقع ريفايف للأوراق والتغليف*\n`
      : `🌿 *New Order from Revive Papers Website*\n`;

    text += `*Order Ref / رقم الطلب:* #${orderId}\n\n`;

    if (customerName || deliveryCity || notes) {
      text += isArabic ? `*بيانات العميل والتوصيل:*\n` : `*Customer & Delivery Info:*\n`;
      if (customerName) {
        text += isArabic ? `• الاسم / البراند: ${customerName}\n` : `• Name / Brand: ${customerName}\n`;
      }
      if (deliveryCity) {
        text += isArabic ? `• المدينة / المحافظة: ${deliveryCity}\n` : `• City / Governorate: ${deliveryCity}\n`;
      }
      if (notes) {
        text += isArabic ? `• ملاحظات التخصيص والشعار: ${notes}\n` : `• Customization / Logo Notes: ${notes}\n`;
      }
      text += `\n`;
    }

    text += isArabic ? `*المنتجات المطلوبة في السلة:*\n` : `*Cart Items:*\n`;
    items.forEach((item, index) => {
      const name = isArabic ? item.nameAr : item.name;
      const subtotal = (item.price * item.quantity).toFixed(2);
      text += `${index + 1}. ${name}${item.gsm ? ` (${item.gsm})` : ''}\n`;
      text += `   ${isArabic ? 'الكمية' : 'Qty'}: ${item.quantity.toLocaleString()} × EGP ${item.price.toFixed(2)} = EGP ${subtotal}\n`;
    });

    text += `\n`;
    text += isArabic
      ? `*الإجمالي التقديري: ${totalPrice.toLocaleString('en-US', { minimumFractionDigits: 2 })} جنيه مصري*\n\n`
      : `*Estimated Total: EGP ${totalPrice.toLocaleString('en-US', { minimumFractionDigits: 2 })}*\n\n`;

    text += isArabic
      ? `_أود المتابعة لتأكيد تفاصيل الشحن وطريقة الدفع المتاحة (انستاباي / فودافون كاش / عند الاستلام)._`
      : `_I'd like to confirm shipping turnaround and available payment methods (InstaPay / Cash on Delivery)._`;

    return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
  };

  return (
    <CartContext.Provider
      value={{
        items,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        totalCount,
        totalPrice,
        isCartOpen,
        setIsCartOpen,
        formatWhatsAppOrder,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
