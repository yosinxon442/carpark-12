import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { translations } from '../data/translations';

interface HeaderProps {
  darkMode: boolean;
  setDarkMode: (value: boolean) => void;
  language: string;
  setLanguage: (lang: string) => void;
  currentPage: string;
  onPageChange: (page: string) => void;
}

const Header: React.FC<HeaderProps> = ({
  darkMode,
  setDarkMode,
  language,
  setLanguage,
  currentPage,
  onPageChange
}) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const t = translations[language];

  const menuItems = [
    { id: 'home', label: t.home, icon: 'home' },
    { id: 'about', label: t.about, icon: 'info-circle' },
    { id: 'history', label: t.history, icon: 'history' },
    { id: 'like', label: t.likes, icon: 'heart' }
  ];

  const languages = [
    { code: 'uz', label: 'O\'zb', flag: '🇺🇿' },
    { code: 'ru', label: 'Рус', flag: '🇷🇺' },
    { code: 'en', label: 'Eng', flag: '🇺🇸' }
  ];

  return (
    <>
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        darkMode 
          ? 'bg-gray-900/95 backdrop-blur-sm border-b border-gray-700' 
          : 'bg-white/95 backdrop-blur-sm border-b border-gray-200 shadow-lg'
      }`}>
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div 
              onClick={() => onPageChange('home')}
              className="flex items-center cursor-pointer group"
            >
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center mr-3 transition-all duration-300 ${
                darkMode 
                  ? 'bg-gradient-to-r from-cyan-500 to-blue-600 group-hover:from-cyan-400 group-hover:to-blue-500' 
                  : 'bg-gradient-to-r from-blue-600 to-cyan-500 group-hover:from-blue-500 group-hover:to-cyan-400'
              }`}>
                <FontAwesomeIcon icon="car" className="text-white text-lg" />
              </div>
              <span className="font-bold text-xl bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
                CarPark UZ
              </span>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-1">
              {menuItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => onPageChange(item.id)}
                  className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
                    currentPage === item.id
                      ? darkMode
                        ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/25'
                        : 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-lg shadow-blue-500/25'
                      : darkMode
                        ? 'text-gray-300 hover:text-white hover:bg-gray-800'
                        : 'text-gray-700 hover:text-gray-900 hover:bg-gray-100'
                  }`}
                >
                  <FontAwesomeIcon icon={item.icon as any} className="mr-2" />
                  {item.label}
                </button>
              ))}
            </nav>

            {/* Right side controls */}
            <div className="flex items-center space-x-3">
              {/* Language Selector */}
              <div className="relative group">
                <button className={`p-2 rounded-lg transition-all duration-300 ${
                  darkMode 
                    ? 'hover:bg-gray-800 text-gray-300' 
                    : 'hover:bg-gray-100 text-gray-700'
                }`}>
                  <FontAwesomeIcon icon="globe" className="mr-1" />
                  {languages.find(l => l.code === language)?.label}
                </button>
                <div className={`absolute right-0 top-full mt-2 py-2 w-32 rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 ${
                  darkMode ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-200'
                }`}>
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => setLanguage(lang.code)}
                      className={`w-full px-4 py-2 text-left hover:bg-opacity-10 transition-colors ${
                        language === lang.code
                          ? 'text-cyan-500'
                          : darkMode ? 'text-gray-300 hover:text-white' : 'text-gray-700 hover:text-gray-900'
                      }`}
                    >
                      {lang.flag} {lang.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Dark Mode Toggle */}
              <button
                onClick={() => setDarkMode(!darkMode)}
                className={`p-2 rounded-lg transition-all duration-300 ${
                  darkMode 
                    ? 'hover:bg-gray-800 text-yellow-400' 
                    : 'hover:bg-gray-100 text-gray-700'
                }`}
              >
                <FontAwesomeIcon icon={darkMode ? 'sun' : 'moon'} />
              </button>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className={`md:hidden p-2 rounded-lg transition-all duration-300 ${
                  darkMode 
                    ? 'hover:bg-gray-800 text-gray-300' 
                    : 'hover:bg-gray-100 text-gray-700'
                }`}
              >
                <FontAwesomeIcon icon={sidebarOpen ? 'times' : 'bars'} />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Sidebar */}
      <div className={`fixed inset-0 z-40 md:hidden transition-opacity duration-300 ${
        sidebarOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
      }`}>
        <div 
          className="absolute inset-0 bg-black bg-opacity-50"
          onClick={() => setSidebarOpen(false)}
        />
        <div className={`absolute top-0 right-0 h-full w-64 transition-transform duration-300 ${
          sidebarOpen ? 'translate-x-0' : 'translate-x-full'
        } ${
          darkMode ? 'bg-gray-900' : 'bg-white'
        }`}>
          <div className="p-4">
            <div className="flex items-center justify-between mb-8">
              <span className="font-bold text-lg">Menu</span>
              <button
                onClick={() => setSidebarOpen(false)}
                className={`p-2 rounded-lg ${
                  darkMode ? 'hover:bg-gray-800' : 'hover:bg-gray-100'
                }`}
              >
                <FontAwesomeIcon icon="times" />
              </button>
            </div>
            
            <nav className="space-y-2">
              {menuItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    onPageChange(item.id);
                    setSidebarOpen(false);
                  }}
                  className={`w-full text-left px-4 py-3 rounded-lg font-medium transition-all duration-300 ${
                    currentPage === item.id
                      ? darkMode
                        ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white'
                        : 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white'
                      : darkMode
                        ? 'text-gray-300 hover:text-white hover:bg-gray-800'
                        : 'text-gray-700 hover:text-gray-900 hover:bg-gray-100'
                  }`}
                >
                  <FontAwesomeIcon icon={item.icon as any} className="mr-3" />
                  {item.label}
                </button>
              ))}
            </nav>
          </div>
        </div>
      </div>
    </>
  );
};

export default Header;