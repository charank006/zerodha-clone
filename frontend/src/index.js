import React from 'react';
import ReactDOM from 'react-dom/client';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import './index.css';
import Homepage from './landing_page/home/homepage';
import Signup from './pages/Signup';
import About from './landing_page/about/about';
import Products from './pages/Products';
import Pricing from './landing_page/pricing/pricing';
import Support from './pages/Support';
import NotFound from './pages/NotFound';
import Navbar from './landing_page/support/navbar';
import Footer from './landing_page/support/footer';



const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
  <Router>
  <Navbar />
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/about" element={<About />} />
        <Route path="/products" element={<Products />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/support" element={<Support />} />
    <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
  </Router>
  </React.StrictMode>
);
