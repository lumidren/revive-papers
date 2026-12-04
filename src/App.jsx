import React from 'react';
import { LanguageProvider } from './context/LanguageContext';
import { CartProvider } from './context/CartContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Story } from './components/Story';
import { Products } from './components/Products';
import { Impact } from './components/Impact';
import { CarbonCalculator } from './components/CarbonCalculator';
import { CustomBranding } from './components/CustomBranding';
import { Portfolio } from './components/Portfolio';
import { FAQ } from './components/FAQ';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { CartDrawer } from './components/CartDrawer';
import { ProductsPage } from './pages/ProductsPage';

const HomePage = () => (
  <>
    <Hero />
    <Story />
    <Products />
    <Impact />
    <CarbonCalculator />
    <CustomBranding />
    <Portfolio />
    <FAQ />
    <Contact />
  </>
);

const AppContent = ({ page }) => {
  return (
    <div className="min-h-screen flex flex-col bg-paper-texture">
      <Navbar page={page} />

      <main className="flex-1">
        {page === 'products' ? <ProductsPage /> : <HomePage />}
      </main>

      <Footer />
      <FloatingWhatsApp />
      <CartDrawer />
    </div>
  );
};

// page: 'home' (index.html) or 'products' (products.html)
export default function App({ page = 'home' }) {
  return (
    <LanguageProvider>
      <CartProvider>
        <AppContent page={page} />
      </CartProvider>
    </LanguageProvider>
  );
}
