import React, { useState } from 'react';
import Navbar from './components/Navbar';
import ProductList from './components/ProductList';
import TrustBar from './components/TrustBar';
import Footer from './components/Footer';
import Hero from './components/Hero';
import Toast from './components/Toast';
import './App.css';

function App() {
  const [cartCount, setCartCount] = useState(0);
  const [toastMessage, setToastMessage] = useState(null);

  const addToCart = (product) => {
    setCartCount(prev => prev + 1);
    setToastMessage(`Added ${product.title.substring(0, 20)}... to cart`);
  };

  return (
    <div className="app">
      <Navbar cartCount={cartCount} />

      <Hero />

      <main className="container main-content">
        <ProductList addToCart={addToCart} />
      </main>

      <TrustBar />
      <Footer />

      {toastMessage && (
        <Toast
          message={toastMessage}
          onClose={() => setToastMessage(null)}
        />
      )}
    </div>
  );
}

export default App;
