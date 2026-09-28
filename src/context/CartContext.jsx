import React, { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

const INITIAL_SAMPLE_ORDERS = [
  {
    id: 'REV-2026-1048',
    timestamp: '2026-09-28T09:15:00.000Z',
    dateFormatted: '28/09/2026, 11:15 AM',
    customerName: 'Karim El-Shazly (كريم الشاذلي)',
    deliveryCity: 'Cairo / Maadi (القاهرة - المعادي)',
    notes: 'Please write a congratulations gift card on seed paper.',
    clientType: 'Retail / Personal',
    totalItems: 7,
    totalPrice: 1055.00,
    currency: 'EGP',
    status: 'Inbound Inquired',
    items: [
      { id: 'banana-fiber-journal', name: 'Hand-Bound Banana Fiber Journal', nameAr: 'دفتر يوميات مجلد يدوياً بألياف الموز', quantity: 2, unitPrice: 290, subtotal: 580 },
      { id: 'deckle-edge-envelopes', name: 'Deckle-Edge Envelopes & Letter Set', nameAr: 'أظرف وأوراق مراسلات بحواف ريفية مميزة', quantity: 5, unitPrice: 95, subtotal: 475 }
    ]
  },
  {
    id: 'REV-2026-1047',
    timestamp: '2026-09-27T16:40:00.000Z',
    dateFormatted: '27/09/2026, 06:40 PM',
    customerName: 'Brown Nose Specialty Coffee (محمصة براون نوز)',
    deliveryCity: 'Giza / Sheikh Zayed (الجيزة - الشيخ زايد)',
    notes: 'Send 8 oz and 12 oz cup samples with custom logo print estimate.',
    clientType: 'Enterprise / Brand',
    totalItems: 1000,
    totalPrice: 2200.00,
    currency: 'EGP',
    status: 'In Discussion',
    items: [
      { id: 'agricultural-coffee-sleeves', name: 'Artisanal Coffee Cup Sleeves', nameAr: 'أكمام أكواب القهوة من المخلفات الزراعية', quantity: 1000, unitPrice: 2.20, subtotal: 2200 }
    ]
  },
  {
    id: 'REV-2026-1046',
    timestamp: '2026-09-26T14:20:00.000Z',
    dateFormatted: '26/09/2026, 04:20 PM',
    customerName: 'Palma Eco Fashion (براند بالما للأزياء)',
    deliveryCity: 'Alexandria / Smouha (الإسكندرية - سموحة)',
    notes: 'Debossed gold foil logo on hangtags. Natural cotton cord attached.',
    clientType: 'Enterprise / Brand',
    totalItems: 750,
    totalPrice: 11900.00,
    currency: 'EGP',
    status: 'In Production',
    items: [
      { id: 'apparel-hangtags-cord', name: 'Artisanal Apparel Hangtags', nameAr: 'كروت ملابس فاخرة مع خيط قطني', quantity: 500, unitPrice: 4.80, subtotal: 2400 },
      { id: 'rice-straw-tote-bag', name: 'Raw Rice Straw Shopping Bag', nameAr: 'أكياس تسوق من قش الأرز الطبيعي', quantity: 250, unitPrice: 38.00, subtotal: 9500 }
    ]
  },
  {
    id: 'REV-2026-1045',
    timestamp: '2026-09-25T11:05:00.000Z',
    dateFormatted: '25/09/2026, 01:05 PM',
    customerName: 'Nourhan Mostafa (نورهان مصطفى)',
    deliveryCity: 'New Cairo / Tagamoa (القاهرة الجديدة)',
    notes: 'Personal stationery gift set with chamomile seeds.',
    clientType: 'Retail / Personal',
    totalItems: 6,
    totalPrice: 610.00,
    currency: 'EGP',
    status: 'Delivered',
    items: [
      { id: 'plantable-greeting-cards', name: 'Plantable Wildflower Greeting Cards', nameAr: 'كروت تهنئة قابلة للزراعة ببذور الزهور', quantity: 4, unitPrice: 120, subtotal: 480 },
      { id: 'botanical-bookmarks-tassel', name: 'Botanical Pressed Flora Bookmarks', nameAr: 'فواصل كتب مطعمة بزهور طبيعية', quantity: 2, unitPrice: 65, subtotal: 130 }
    ]
  }
];

export const CartProvider = ({ children }) => {
  const [items, setItems] = useState(() => {
    try {
      const saved = localStorage.getItem('revive_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [orders, setOrders] = useState(() => {
    try {
      const saved = localStorage.getItem('revive_orders_history');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
      return INITIAL_SAMPLE_ORDERS;
    } catch {
      return INITIAL_SAMPLE_ORDERS;
    }
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem('revive_cart', JSON.stringify(items));
    } catch (e) {
      console.warn('Unable to persist cart:', e);
    }
  }, [items]);

  useEffect(() => {
    try {
      localStorage.setItem('revive_orders_history', JSON.stringify(orders));
    } catch (e) {
      console.warn('Unable to persist orders:', e);
    }
  }, [orders]);

  // Secret Admin Triggers: Ctrl + Shift + A or ?admin / #admin in URL
  useEffect(() => {
    if (typeof window !== 'undefined') {
      if (window.location.search.includes('admin') || window.location.hash === '#admin') {
        setIsAdminOpen(true);
      }
    }

    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && (e.key === 'A' || e.key === 'a')) {
        e.preventDefault();
        setIsAdminOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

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

  // Record an order into the admin registry
  const recordOrder = ({ customerName, deliveryCity, notes }) => {
    if (items.length === 0) return null;

    const orderId = `REV-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const now = new Date();
    const dateFormatted = now.toLocaleDateString('en-GB') + ', ' + now.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
    
    const isEnterprise = items.some(i => i.target === 'enterprise' || i.quantity >= 100);

    const newOrder = {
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
      items: items.map(i => ({
        id: i.id,
        name: i.name,
        nameAr: i.nameAr,
        quantity: i.quantity,
        unitPrice: i.price,
        subtotal: i.price * i.quantity,
        gsm: i.gsm || 'N/A'
      }))
    };

    setOrders(prev => [newOrder, ...prev]);

    // Silent background push to Google Sheets if configured by owner
    try {
      const webhookUrl = localStorage.getItem('revive_sheets_webhook');
      if (webhookUrl && webhookUrl.startsWith('http')) {
        fetch(webhookUrl, {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(newOrder)
        }).catch(() => {});
      }
    } catch {}

    return newOrder;
  };

  const formatWhatsAppOrder = ({ customerName, deliveryCity, notes, lang = 'en' }) => {
    const phone = '201202386180';
    const isArabic = lang === 'ar';

    // 1. Record the order to admin log
    const recordedOrder = recordOrder({ customerName, deliveryCity, notes });
    const orderRef = recordedOrder ? recordedOrder.id : `REV-2026-${Math.floor(1000 + Math.random() * 9000)}`;

    // 2. Format WhatsApp Text with trackable Order Ref
    let text = isArabic
      ? `🌿 *طلب جديد من موقع ريفايف للأوراق والتغليف*\n`
      : `🌿 *New Order from Revive Papers Website*\n`;

    text += `*Order Ref / رقم الطلب:* #${orderRef}\n\n`;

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

  // Export orders to CSV with UTF-8 BOM for perfect Excel support
  const exportOrdersToCSV = () => {
    if (orders.length === 0) return;

    const headers = [
      'Order ID',
      'Date & Time',
      'Customer / Brand Name',
      'Delivery City / Governorate',
      'Client Segment',
      'Items Ordered (Summary)',
      'Total Quantity',
      'Total Value (EGP)',
      'Customization Notes',
      'Status'
    ];

    const rows = orders.map(ord => {
      const itemsSummary = ord.items
        .map(i => `${i.name} (x${i.quantity})`)
        .join(' + ');

      return [
        `"${ord.id}"`,
        `"${ord.dateFormatted}"`,
        `"${(ord.customerName || '').replace(/"/g, '""')}"`,
        `"${(ord.deliveryCity || '').replace(/"/g, '""')}"`,
        `"${ord.clientType}"`,
        `"${itemsSummary.replace(/"/g, '""')}"`,
        ord.totalItems,
        ord.totalPrice.toFixed(2),
        `"${(ord.notes || '').replace(/"/g, '""')}"`,
        `"${ord.status}"`
      ];
    });

    const csvContent = '\uFEFF' + [headers.join(','), ...rows.map(r => r.join(','))].join('\r\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    const today = new Date().toISOString().split('T')[0];
    link.setAttribute('href', url);
    link.setAttribute('download', `Revive_Papers_Orders_Export_${today}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const deleteOrder = (orderId) => {
    setOrders(prev => prev.filter(o => o.id !== orderId));
  };

  const resetOrders = () => {
    setOrders(INITIAL_SAMPLE_ORDERS);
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
        recordOrder,
        orders,
        isAdminOpen,
        setIsAdminOpen,
        exportOrdersToCSV,
        deleteOrder,
        resetOrders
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
