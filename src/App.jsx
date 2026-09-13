import React, { useState, useEffect } from 'react';
import { LanguageProvider } from './context/LanguageContext';
import { CartProvider } from './context/CartContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { Shop } from './pages/Shop';
import { Portfolio } from './pages/Portfolio';
import { Visualizer } from './pages/Visualizer';
import { Cart } from './pages/Cart';
import { ProductDetailModal } from './components/ProductDetailModal';
import { SwatchKitModal } from './components/SwatchKitModal';
import { CartDrawer } from './components/CartDrawer';
import { ChatBot } from './components/ChatBot';

const AppContent = () => {
  // Initialize route from window.location.hash if present
  const [currentRoute, setCurrentRoute] = useState(() => {
    const hash = window.location.hash.replace('#', '');
    if (['shop', 'portfolio', 'visualizer', 'cart'].includes(hash)) {
      return hash;
    }
    return 'home';
  });

  // Sync route with URL hash for browser back/forward and bookmarking
  useEffect(() => {
    window.location.hash = currentRoute === 'home' ? '' : currentRoute;
  }, [currentRoute]);

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      if (['home', 'shop', 'portfolio', 'visualizer', 'cart'].includes(hash)) {
        setCurrentRoute(hash || 'home');
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-paper-texture">
      <Navbar currentRoute={currentRoute} setCurrentRoute={setCurrentRoute} />
      
      <main className="flex-1">
        {currentRoute === 'home' && <Home setCurrentRoute={setCurrentRoute} />}
        {currentRoute === 'shop' && <Shop />}
        {currentRoute === 'portfolio' && <Portfolio />}
        {currentRoute === 'visualizer' && <Visualizer />}
        {currentRoute === 'cart' && <Cart setCurrentRoute={setCurrentRoute} />}
      </main>

      <Footer setCurrentRoute={setCurrentRoute} />

      {/* Persistent Floating & Slide-out Widgets */}
      <ProductDetailModal />
      <SwatchKitModal />
      <CartDrawer setCurrentRoute={setCurrentRoute} />
      <ChatBot setCurrentRoute={setCurrentRoute} />
    </div>
  );
};

export default function App() {
  return (
    <LanguageProvider>
      <CartProvider>
        <AppContent />
      </CartProvider>
    </LanguageProvider>
  );
}
