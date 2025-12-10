import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Importing Page Components 
import Home from './pages/Home';
import About from './pages/About';
import Features from './pages/Features';
import Onboarding from './pages/Onboarding';
import AppDownload from './pages/AppDownload';
import Contact from './pages/Contact';
import FAQ from './pages/FAQ';
import Testimonials from './pages/Testimonials';
import Pricing from './pages/Pricing';
import FindDoctors from './pages/FindDoctors';

import './App.css';

function App() {
  return (
    <Router>
      <Navbar />
      <div style={{ minHeight: '80vh', paddingBottom: '4rem' }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/features" element={<Features />} />
          <Route path="/onboarding" element={<Onboarding />} />
          <Route path="/download" element={<AppDownload />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/testimonials" element={<Testimonials />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/find-doctors" element={<FindDoctors />} />
        </Routes>
      </div>
      <Footer />
    </Router>
  );
}

export default App;