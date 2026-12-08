import React from 'react';
import { HashRouter, Routes, Route, BrowserRouter } from 'react-router-dom';
import { LanguageProvider } from './contexts/LanguageContext';
import HomePage from './pages/HomePage';
import ApplicationPage from './pages/ApplicationPage';
import Contact from './pages/Contact';
import About from './pages/About';
import { AboutProvider } from './contexts/AboutContext';
import { ContactProvider } from "./contexts/ContactContext";
import { VisaProvider } from './contexts/VisaContext';
import StatusCheckPage from './components/StatusCheckPage';
import { Receipt } from 'lucide-react';
import ReceiptPage from './components/ReceiptPage';
import ProductPage from './pages/ProductPage';

function App() {
  return (
    <BrowserRouter>
      <LanguageProvider>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route
            path="/application"
            element={
              <VisaProvider>
                <ApplicationPage />
              </VisaProvider>
            }
          />
          <Route
            path="/status"
            element={
              <AboutProvider>
                <StatusCheckPage />
              </AboutProvider>
            }
          />
          <Route
            path="/contact"
            element={
              <ContactProvider>
                <Contact />
              </ContactProvider>
            }
          />
          <Route
            path="/about"
            element={
              <AboutProvider>
                <About />
              </AboutProvider>
            }
          />
          <Route
            path="/receipt"
            element={
              <VisaProvider>
                <ReceiptPage />
                </VisaProvider>
            }
          />
          <Route path="/products/:slug" element={<ProductPage />} />
        </Routes>
      </LanguageProvider>
    </BrowserRouter>
  );
}

export default App;
