import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { translations } from '../data/translations';

interface PaymentModalProps {
  amount: number;
  darkMode: boolean;
  language: string;
  onClose: () => void;
  onSuccess: () => void;
}

const PaymentModal: React.FC<PaymentModalProps> = ({
  amount,
  darkMode,
  language,
  onClose,
  onSuccess
}) => {
  const [cardNumber, setCardNumber] = useState('');
  const [expiryDate, setExpiryDate] = useState('');
  const [cvv, setCvv] = useState('');
  const [cardholderName, setCardholderName] = useState('');
  const [processing, setProcessing] = useState(false);
  const t = translations[language];

  const formatCardNumber = (value: string) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    const matches = v.match(/\d{4,16}/g);
    const match = matches && matches[0] || '';
    const parts = [];
    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }
    if (parts.length) {
      return parts.join(' ');
    } else {
      return v;
    }
  };

  const formatExpiryDate = (value: string) => {
    const v = value.replace(/\D/g, '');
    const parts = [];
    for (let i = 0; i < v.length; i += 2) {
      parts.push(v.substring(i, i + 2));
    }
    return parts.join('/').substring(0, 5);
  };

  const handlePayment = async () => {
    if (!cardNumber || !expiryDate || !cvv || !cardholderName) {
      alert('Iltimos, barcha maydonlarni to\'ldiring');
      return;
    }

    setProcessing(true);

    // Simulate payment processing
    setTimeout(() => {
      setProcessing(false);
      alert('To\'lov muvaffaqiyatli amalga oshirildi!');
      onSuccess();
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div 
        className="absolute inset-0 bg-black bg-opacity-50 backdrop-blur-sm"
        onClick={onClose}
      />
      
      <div className={`relative max-w-md w-full rounded-2xl shadow-2xl ${
        darkMode 
          ? 'bg-gray-900 border border-gray-700' 
          : 'bg-white border border-gray-200'
      }`} data-aos="zoom-in">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-xl font-bold">To'lov ma'lumotlari</h2>
          <button
            onClick={onClose}
            className={`w-10 h-10 rounded-lg flex items-center justify-center transition-colors ${
              darkMode ? 'hover:bg-gray-800' : 'hover:bg-gray-100'
            }`}
          >
            <FontAwesomeIcon icon="times" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Amount */}
          <div className={`text-center p-4 rounded-xl mb-6 ${
            darkMode ? 'bg-gray-800' : 'bg-gray-50'
          }`}>
            <div className="text-sm text-gray-500 mb-1">To'lov miqdori</div>
            <div className="text-3xl font-bold text-gradient bg-gradient-to-r from-green-500 to-blue-600 bg-clip-text text-transparent">
              {amount.toLocaleString()} so'm
            </div>
          </div>

          {/* Card Form */}
          <div className="space-y-4">
            {/* Card Number */}
            <div>
              <label className={`block text-sm font-medium mb-2 ${
                darkMode ? 'text-gray-300' : 'text-gray-700'
              }`}>
                <FontAwesomeIcon icon="credit-card" className="mr-2 text-blue-500" />
                {t.cardNumber}
              </label>
              <input
                type="text"
                value={cardNumber}
                onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
                placeholder="1234 5678 9012 3456"
                maxLength={19}
                className={`w-full p-3 rounded-lg border transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                  darkMode 
                    ? 'bg-gray-800 border-gray-600 text-white placeholder-gray-400' 
                    : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
                }`}
              />
            </div>

            {/* Cardholder Name */}
            <div>
              <label className={`block text-sm font-medium mb-2 ${
                darkMode ? 'text-gray-300' : 'text-gray-700'
              }`}>
                <FontAwesomeIcon icon="user" className="mr-2 text-cyan-500" />
                Karta egasining ismi
              </label>
              <input
                type="text"
                value={cardholderName}
                onChange={(e) => setCardholderName(e.target.value.toUpperCase())}
                placeholder="JOHN DOE"
                className={`w-full p-3 rounded-lg border transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-cyan-500 ${
                  darkMode 
                    ? 'bg-gray-800 border-gray-600 text-white placeholder-gray-400' 
                    : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
                }`}
              />
            </div>

            {/* Expiry and CVV */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className={`block text-sm font-medium mb-2 ${
                  darkMode ? 'text-gray-300' : 'text-gray-700'
                }`}>
                  <FontAwesomeIcon icon="calendar" className="mr-2 text-green-500" />
                  {t.expiryDate}
                </label>
                <input
                  type="text"
                  value={expiryDate}
                  onChange={(e) => setExpiryDate(formatExpiryDate(e.target.value))}
                  placeholder="MM/YY"
                  maxLength={5}
                  className={`w-full p-3 rounded-lg border transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-green-500 ${
                    darkMode 
                      ? 'bg-gray-800 border-gray-600 text-white placeholder-gray-400' 
                      : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
                  }`}
                />
              </div>
              <div>
                <label className={`block text-sm font-medium mb-2 ${
                  darkMode ? 'text-gray-300' : 'text-gray-700'
                }`}>
                  <FontAwesomeIcon icon="lock" className="mr-2 text-yellow-500" />
                  {t.cvv}
                </label>
                <input
                  type="text"
                  value={cvv}
                  onChange={(e) => setCvv(e.target.value.replace(/\D/g, '').substring(0, 3))}
                  placeholder="123"
                  maxLength={3}
                  className={`w-full p-3 rounded-lg border transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-yellow-500 ${
                    darkMode 
                      ? 'bg-gray-800 border-gray-600 text-white placeholder-gray-400' 
                      : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
                  }`}
                />
              </div>
            </div>
          </div>

          {/* Security Info */}
          <div className={`mt-6 p-3 rounded-lg flex items-center ${
            darkMode ? 'bg-green-500/10 border border-green-500/20' : 'bg-green-50 border border-green-200'
          }`}>
            <FontAwesomeIcon icon="shield-alt" className="text-green-500 mr-3" />
            <div className={`text-sm ${darkMode ? 'text-green-400' : 'text-green-700'}`}>
              Sizning to'lov ma'lumotlaringiz xavfsiz himoyalangan
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex space-x-3 mt-6">
            <button
              onClick={onClose}
              disabled={processing}
              className={`flex-1 py-3 rounded-lg font-medium transition-colors ${
                darkMode 
                  ? 'bg-gray-800 hover:bg-gray-700 text-gray-300' 
                  : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
              } ${processing ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              {t.cancel}
            </button>
            <button
              onClick={handlePayment}
              disabled={processing}
              className={`flex-1 py-3 bg-gradient-to-r from-green-500 to-blue-600 text-white rounded-lg font-bold hover:from-green-400 hover:to-blue-500 transition-all duration-300 ${
                processing ? 'opacity-50 cursor-not-allowed' : ''
              }`}
            >
              {processing ? (
                <>
                  <FontAwesomeIcon icon="spinner" className="animate-spin mr-2" />
                  Jarayonda...
                </>
              ) : (
                <>
                  <FontAwesomeIcon icon="lock" className="mr-2" />
                  {t.pay}
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentModal;