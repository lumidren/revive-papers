import React, { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [items, setItems] = useState(() => {
    try {
      const saved = localStorage.getItem('revive_cart_items');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem('revive_cart_items', JSON.stringify(items));
  }, [items]);

  const addToCart = (product, quantity = 1) => {
    const qty = Math.max(1, quantity);
    setItems((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + qty }
            : item
        );
      }
      return [
        ...prev,
        {
          id: product.id,
          name: product.name,
          nameAr: product.nameAr,
          price: product.price,
          currency: product.currency || 'EGP',
          image: product.image,
          dimensions: product.dimensions,
          dimensionsAr: product.dimensionsAr,
          fiber: product.fiber,
          fiberAr: product.fiberAr,
          gsm: product.gsm,
          quantity: qty,
        },
      ];
    });
    setIsCartOpen(true);
  };

  const updateQuantity = (id, quantity) => {
    if (quantity <= 0) {
      removeFromCart(id);
      return;
    }
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, quantity } : item))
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

  const formatWhatsAppOrder = ({ customerName, deliveryCity, notes, lang = 'en' }) => {
    const phone = '201202386180';
    const isArabic = lang === 'ar';

    let text = isArabic
      ? `🌿 *طلب جديد من موقع ريفايف للأوراق والتغليف*\n\n`
      : `🌿 *New Order from Revive Website*\n\n`;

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
      text += `${index + 1}. ${name} (${item.gsm})\n`;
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
