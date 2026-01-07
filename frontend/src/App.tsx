// App.tsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Products from './pages/Product';
import CustomizedEnvelopes from './pages/CustomizedEnvelopes';
import ReadyMadeEnvelopes from './pages/ReadyMadeEnvelopes';
import ProductDetail from './pages/ProductDetail';
import Contact from './pages/Contact';
import About from './pages/About';
import CustomBranding from './pages/CustomBranding';
import Header from './components/Header';
import Footer from './components/Footer';
import RequestQuoteModal from './components/RequestQuoteModal';
import './App.css';

function App() {
  const [quoteModalOpen, setQuoteModalOpen] = React.useState(false);
  const [selectedProduct, setSelectedProduct] = React.useState<string>('');

  const openQuoteModal = (product?: string) => {
    if (product) setSelectedProduct(product);
    setQuoteModalOpen(true);
  };

  const closeQuoteModal = () => {
    setQuoteModalOpen(false);
    setSelectedProduct('');
  };

  return (
    <Router>
      <div className="app">
        <Header openQuoteModal={openQuoteModal} />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home openQuoteModal={openQuoteModal} />} />
            <Route path="/products" element={<Products openQuoteModal={openQuoteModal} />} />
            <Route path="/customized-envelopes" element={<CustomizedEnvelopes openQuoteModal={openQuoteModal} />} />
            <Route path="/ready-made-envelopes" element={<ReadyMadeEnvelopes openQuoteModal={openQuoteModal} />} />
            <Route path="/product/:id" element={<ProductDetail openQuoteModal={openQuoteModal} />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/about" element={<About />} />
            <Route path="/custom-branding" element={<CustomBranding openQuoteModal={openQuoteModal} />} />
          </Routes>
        </main>
        <Footer openQuoteModal={openQuoteModal} />
        {quoteModalOpen && (
          <RequestQuoteModal
            isOpen={quoteModalOpen}
            onClose={closeQuoteModal}
            defaultProduct={selectedProduct}
          />
        )}
      </div>
    </Router>
  );
}

export default App;