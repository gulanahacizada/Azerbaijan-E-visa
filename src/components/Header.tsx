import React, { useState, useEffect } from 'react';
import { Menu, X, Globe, User, FileText, Info } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import LanguageSelector from './LanguageSelector';
import { Link } from "react-router-dom";
import logo from '../images/eVisa-logo_header.png';

interface HeaderProps {
  onHomeClick: () => void;
}

const Header = ({ onHomeClick }: HeaderProps) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { t, setLanguage } = useLanguage();
   const [currentLanguage, setCurrentLanguage] = useState(
      localStorage.getItem("language") || "en"
    );
     useEffect(() => {
        const handleStorageChange = () => {
          const lang = localStorage.getItem("language");
          setCurrentLanguage(lang);
        };
    
        window.addEventListener("storage", handleStorageChange);
    
        return () => window.removeEventListener("storage", handleStorageChange);
      }, []);

  return (
    <header className="bg-white shadow-md flex-shrink-0 z-50">
      <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
        <div className="flex justify-between items-center py-1.5 sm:py-2 md:py-2.5">
          {/* Logo */}
          <div className='flex'>
          <img src={logo} alt="eVisa Logo" className="h-10 w-auto mt-1 pr-2"/>
          <div className="flex items-center ">
            <Link to="/">
              <h2 className="text-xl font-bold text-gray-900 leading-tight">Azerbaijan</h2>
              <p className="text-sm font-bold text-gray-900 leading-tight">Electronic Visa</p>
            </Link>
          </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-4 lg:space-x-8">
            <Link to="/" className="text-xs md:text-sm lg:text-base text-gray-700 hover:text-blue-600 font-medium transition-colors">
              {t('header.home')}
            </Link>
            <Link to="/about" className="text-xs md:text-sm lg:text-base text-gray-700 hover:text-blue-600 font-medium transition-colors">
              {t('header.about')}
            </Link>
            <Link to="/contact" className="text-xs md:text-sm lg:text-base text-gray-700 hover:text-blue-600 font-medium transition-colors">
              {t('header.contact')}
            </Link>
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center space-x-4">
            <LanguageSelector />
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-1.5 sm:p-2 rounded-md text-gray-700 hover:text-blue-600 hover:bg-gray-100"
          >
            {isMenuOpen ? <X className="h-5 w-5 sm:h-6 sm:w-6" /> : <Menu className="h-5 w-5 sm:h-6 sm:w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-2 sm:py-3 border-t border-gray-200">
            <div className="flex flex-col space-y-2 sm:space-y-3">
              <button onClick={onHomeClick} className="text-xs sm:text-sm text-gray-700 hover:text-blue-600 font-medium transition-colors text-left">
                {t('header.home')}
              </button>
              <Link to="/about" className="text-xs sm:text-sm text-gray-700 hover:text-blue-600 font-medium transition-colors">
                {t('header.about')}
              </Link>
              <Link to="/contact" className="text-xs sm:text-sm text-gray-700 hover:text-blue-600 font-medium transition-colors">
                {t('header.contact')}
              </Link>

              <div className="pt-2 sm:pt-3 border-t border-gray-200 flex space-x-2">
                {['en', 'ru', 'zh'].map((langCode) => (
                  <button
                    key={langCode}
                    onClick={() => setLanguage(langCode as Language)}
                    className={`px-2 sm:px-3 py-1 rounded-md font-medium transition-colors text-xs ${
                      currentLanguage === langCode
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {langCode.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;