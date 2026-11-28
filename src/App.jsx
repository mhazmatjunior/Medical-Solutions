import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import QuoteModal from './components/QuoteModal';
import SearchModal from './components/SearchModal';
import Home from './pages/Home';
import Logistics from './pages/Logistics';
import Contact from './pages/Contact';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

export default function App() {
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [quoteDepartment, setQuoteDepartment] = useState('Ocean Freight');
  const [searchModalOpen, setSearchModalOpen] = useState(false);

  const handleOpenQuote = (dept = 'Ocean Freight') => {
    setQuoteDepartment(dept);
    setQuoteModalOpen(true);
  };

  const handleOpenSearch = () => {
    setSearchModalOpen(true);
  };

  // Keyboard shortcut Ctrl+K / Cmd+K to open search
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        setSearchModalOpen(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col bg-slate-50 text-slate-800 antialiased selection:bg-primary-500 selection:text-white">
        
        {/* Global Navigation */}
        <Navbar 
          onOpenQuote={handleOpenQuote} 
          onOpenSearch={handleOpenSearch} 
        />

        {/* Page Content */}
        <main className="flex-1 pb-20 sm:pb-0">
          <Routes>
            <Route path="/" element={<Home onOpenQuote={handleOpenQuote} />} />
            <Route path="/logistics" element={<Logistics onOpenQuote={handleOpenQuote} />} />
            <Route path="/services" element={<Logistics onOpenQuote={handleOpenQuote} />} />
            <Route path="/contact" element={<Contact />} />
            
            {/* Redirect legacy medical / manpower / rental URLs to logistics */}
            <Route path="/pharmacy" element={<Navigate to="/logistics" replace />} />
            <Route path="/healthcare" element={<Navigate to="/logistics" replace />} />
            <Route path="/health" element={<Navigate to="/logistics" replace />} />
            <Route path="/manpower" element={<Navigate to="/logistics" replace />} />
            <Route path="/rental" element={<Navigate to="/logistics" replace />} />

            <Route path="*" element={<Home onOpenQuote={handleOpenQuote} />} />
          </Routes>
        </main>

        {/* Global Footer */}
        <Footer onOpenQuote={handleOpenQuote} />

        {/* Global Modals */}
        <QuoteModal
          isOpen={quoteModalOpen}
          onClose={() => setQuoteModalOpen(false)}
          initialDepartment={quoteDepartment}
        />

        <SearchModal
          isOpen={searchModalOpen}
          onClose={() => setSearchModalOpen(false)}
        />
      </div>
    </BrowserRouter>
  );
}

