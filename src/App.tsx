import React, { useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { MotionProvider, useMotionPreference } from './context/MotionContext';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { EnquiryModal } from './components/ui/EnquiryModal';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ProductsPage } from './pages/ProductsPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { WholesalePage } from './pages/WholesalePage';
import { ContactPage } from './pages/ContactPage';
import { Product } from './data/catalog';

function ScrollToTop() {
  const { pathname, search } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, search]);
  return null;
}

function AppShell() {
  const location = useLocation();
  const { reducedMotion } = useMotionPreference();
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const openQuoteModal = (product: Product | null = null) => {
    setSelectedProduct(product);
    setQuoteModalOpen(true);
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#101827] text-white">
      <ScrollToTop />
      <Navbar onOpenQuote={() => openQuoteModal(null)} />

      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={reducedMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: reducedMotion ? 0 : 0.25, ease: 'easeOut' }}
          >
            <Routes location={location}>
              <Route path="/" element={<HomePage onOpenQuote={openQuoteModal} />} />
              <Route path="/about" element={<AboutPage onOpenQuote={() => openQuoteModal(null)} />} />
              <Route path="/products" element={<ProductsPage onOpenQuote={openQuoteModal} />} />
              <Route path="/products/:slug" element={<ProductDetailPage onOpenQuote={openQuoteModal} />} />
              <Route path="/wholesale" element={<WholesalePage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="*" element={<HomePage onOpenQuote={openQuoteModal} />} />
            </Routes>
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer onOpenQuote={() => openQuoteModal(null)} />

      <EnquiryModal
        isOpen={quoteModalOpen}
        onClose={() => setQuoteModalOpen(false)}
        product={selectedProduct}
      />
    </div>
  );
}

export default function App() {
  return (
    <MotionProvider>
      <BrowserRouter>
        <AppShell />
      </BrowserRouter>
    </MotionProvider>
  );
}
