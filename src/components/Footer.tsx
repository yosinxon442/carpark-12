import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { translations } from '../data/translations';

interface FooterProps {
  darkMode: boolean;
  language: string;
}

const Footer: React.FC<FooterProps> = ({ darkMode, language }) => {
  const t = translations[language];

  return (
    <footer className={`mt-20 border-t transition-all duration-300 ${
      darkMode 
        ? 'bg-gray-900/90 border-gray-700 text-gray-300' 
        : 'bg-white/90 border-gray-200 text-gray-600'
    }`}>
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center mb-4">
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center mr-2 ${
                darkMode 
                  ? 'bg-gradient-to-r from-cyan-500 to-blue-600' 
                  : 'bg-gradient-to-r from-blue-600 to-cyan-500'
              }`}>
                <FontAwesomeIcon icon="car" className="text-white" />
              </div>
              <span className="font-bold text-lg">CarPark UZ</span>
            </div>
            <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
              O'zbekiston bo'ylab eng qulay va xavfsiz car park joylarini topish xizmati.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4">Tezkor havolalar</h3>
            <ul className="space-y-2">
              <li><a href="#" className={`text-sm hover:text-cyan-500 transition-colors ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Biz haqimizda</a></li>
              <li><a href="#" className={`text-sm hover:text-cyan-500 transition-colors ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Xizmatlar</a></li>
              <li><a href="#" className={`text-sm hover:text-cyan-500 transition-colors ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Narxlar</a></li>
              <li><a href="#" className={`text-sm hover:text-cyan-500 transition-colors ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Aloqa</a></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="font-semibold mb-4">Yordam</h3>
            <ul className="space-y-2">
              <li><a href="#" className={`text-sm hover:text-cyan-500 transition-colors ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>FAQ</a></li>
              <li><a href="#" className={`text-sm hover:text-cyan-500 transition-colors ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Qo'llab-quvvatlash</a></li>
              <li><a href="#" className={`text-sm hover:text-cyan-500 transition-colors ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Maxfiylik</a></li>
              <li><a href="#" className={`text-sm hover:text-cyan-500 transition-colors ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Shartlar</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold mb-4">Aloqa</h3>
            <div className="space-y-2">
              <div className="flex items-center">
                <FontAwesomeIcon icon="phone" className={`mr-2 w-4 ${darkMode ? 'text-cyan-500' : 'text-blue-600'}`} />
                <span className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>+998 90 123 45 67</span>
              </div>
              <div className="flex items-center">
                <FontAwesomeIcon icon="envelope" className={`mr-2 w-4 ${darkMode ? 'text-cyan-500' : 'text-blue-600'}`} />
                <span className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>info@carparkuz.com</span>
              </div>
              <div className="flex items-center">
                <FontAwesomeIcon icon="map-marker-alt" className={`mr-2 w-4 ${darkMode ? 'text-cyan-500' : 'text-blue-600'}`} />
                <span className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Toshkent, O'zbekiston</span>
              </div>
            </div>
          </div>
        </div>

        <div className={`mt-8 pt-8 border-t flex flex-col md:flex-row justify-between items-center ${
          darkMode ? 'border-gray-700' : 'border-gray-200'
        }`}>
          <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
            © 2025 CarPark UZ. Barcha huquqlar himoyalangan.
          </p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            <a href="#" className={`text-gray-400 hover:text-cyan-500 transition-colors`}>
              <FontAwesomeIcon icon="facebook" size="lg" />
            </a>
            <a href="#" className={`text-gray-400 hover:text-cyan-500 transition-colors`}>
              <FontAwesomeIcon icon="twitter" size="lg" />
            </a>
            <a href="#" className={`text-gray-400 hover:text-cyan-500 transition-colors`}>
              <FontAwesomeIcon icon="instagram" size="lg" />
            </a>
            <a href="#" className={`text-gray-400 hover:text-cyan-500 transition-colors`}>
              <FontAwesomeIcon icon="telegram" size="lg" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;