import React, { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [items, setItems] = useState(() => {
    try {
      const saved = localStorage.getItem('revive_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSwatchModalOpen, setIsSwatchModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  useEffect(() => {
    localStorage.setItem('revive_cart', JSON.stringify(items));
  }, [items]);

  const addItem = (product, quantity) => {
    const qtyToAdd = quantity || product.minOrder || 1;
    setItems((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + qtyToAdd }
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
          fiber: product.fiber,
          gsm: product.gsm,
          minOrder: product.minOrder,
          image: product.image,
          quantity: qtyToAdd,
        },
      ];
    });
    setIsCartOpen(true);
  };

  const removeItem = (id) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const updateQuantity = (id, quantity) => {
    if (quantity <= 0) {
      removeItem(id);
      return;
    }
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, quantity } : item))
    );
  };

  const clearCart = () => {
    setItems([]);
  };

  const totalItems = items.reduce((acc, item) => acc + item.quantity, 0);
  const totalPrice = items.reduce((acc, item) => acc + item.price * item.quantity, 0);

  const formatWhatsAppOrderUrl = ({ customerName, customerPhone, deliveryCity, notes }) => {
    const phone = '201202386180';
    
    let text = `🌿 *New Order / Quotation Request — Revive Papers Egypt*\n\n`;
    text += `*Customer Details:*\n`;
    text += `• Name / Company: ${customerName || 'Not provided'}\n`;
    text += `• Phone: ${customerPhone || 'Not provided'}\n`;
    text += `• City / Governorate: ${deliveryCity || 'Not provided'}\n`;
    if (notes) {
      text += `• Custom Notes: ${notes}\n`;
    }
    text += `\n*Selected Products:*\n`;
    items.forEach((item, idx) => {
      text += `${idx + 1}. ${item.name} (${item.gsm}, ${item.fiber})\n`;
      text += `   Quantity: ${item.quantity.toLocaleString()} units — EGP ${(item.price * item.quantity).toFixed(2)}\n`;
    });
    text += `\n*Estimated Subtotal: EGP ${totalPrice.toLocaleString('en-US', { minimumFractionDigits: 2 })}*\n`;
    text += `\n_Please provide details on turnaround time, proof approval, and courier delivery._`;

    return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
  };

  return (
    <CartContext.Provider
      value={{
        items,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
        totalItems,
        totalPrice,
        isCartOpen,
        setIsCartOpen,
        isSwatchModalOpen,
        setIsSwatchModalOpen,
        selectedProduct,
        setSelectedProduct,
        formatWhatsAppOrderUrl,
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
