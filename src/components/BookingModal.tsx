import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { translations } from '../data/translations';
import { CarPark, BookingHistory } from '../types';
import PaymentModal from './PaymentModal';

interface BookingModalProps {
  carPark: CarPark;
  darkMode: boolean;
  language: string;
  onClose: () => void;
  onBooking: (booking: BookingHistory) => void;
}

const BookingModal: React.FC<BookingModalProps> = ({
  carPark,
  darkMode,
  language,
  onClose,
  onBooking
}) => {
  const [startDate, setStartDate] = useState('');
  const [startTime, setStartTime] = useState('');
  const [duration, setDuration] = useState(1);
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'cash'>('card');
  const [showPayment, setShowPayment] = useState(false);
  const t = translations[language];

  const totalPrice = carPark.pricePerHour * duration;

  const handleBooking = () => {
    if (!startDate || !startTime) {
      alert('Iltimos, sana va vaqtni tanlang');
      return;
    }

    const booking: BookingHistory = {
      id: Date.now().toString(),
      carParkId: carPark.id,
      carParkName: carPark.name,
      date: `${startDate} ${startTime}`,
      duration,
      totalPrice,
      paymentMethod,
      status: 'active'
    };

    if (paymentMethod === 'cash') {
      onBooking(booking);
      onClose();
      alert('Muvaffaqiyatli bron qilindi! Naqd pul bilan to\'lash uchun car parkga boring.');
    } else {
      setShowPayment(true);
    }
  };

  const handlePaymentSuccess = () => {
    const booking: BookingHistory = {
      id: Date.now().toString(),
      carParkId: carPark.id,
      carParkName: carPark.name,
      date: `${startDate} ${startTime}`,
      duration,
      totalPrice,
      paymentMethod: 'card',
      status: 'active'
    };

    onBooking(booking);
    setShowPayment(false);
    onClose();
  };

  if (showPayment) {
    return (
      <PaymentModal
        amount={totalPrice}
        darkMode={darkMode}
        language={language}
        onClose={() => setShowPayment(false)}
        onSuccess={handlePaymentSuccess}
      />
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div 
        className="absolute inset-0 bg-black bg-opacity-50 backdrop-blur-sm"
        onClick={onClose}
      />
      
      <div className={`relative max-w-lg w-full max-h-[90vh] overflow-y-auto rounded-2xl shadow-2xl ${
        darkMode 
          ? 'bg-gray-900 border border-gray-700' 
          : 'bg-white border border-gray-200'
      }`} data-aos="zoom-in">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-2xl font-bold">{t.bookingDetails}</h2>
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
          {/* Car Park Info */}
          <div className={`rounded-xl p-4 mb-6 ${
            darkMode ? 'bg-gray-800' : 'bg-gray-50'
          }`}>
            <div className="flex items-center">
              <img
                src={carPark.images[0]}
                alt={carPark.name}
                className="w-16 h-16 rounded-lg object-cover mr-4"
              />
              <div>
                <h3 className="font-bold text-lg">{carPark.name}</h3>
                <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  {carPark.address}
                </p>
                <p className="text-cyan-500 font-medium">
                  {carPark.pricePerHour.toLocaleString()} so'm/{t.perHour}
                </p>
              </div>
            </div>
          </div>

          {/* Booking Form */}
          <div className="space-y-4">
            {/* Date */}
            <div>
              <label className={`block text-sm font-medium mb-2 ${
                darkMode ? 'text-gray-300' : 'text-gray-700'
              }`}>
                <FontAwesomeIcon icon="calendar" className="mr-2 text-cyan-500" />
                {t.startDate}
              </label>
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                min={new Date().toISOString().split('T')[0]}
                className={`w-full p-3 rounded-lg border transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-cyan-500 ${
                  darkMode 
                    ? 'bg-gray-800 border-gray-600 text-white' 
                    : 'bg-white border-gray-300 text-gray-900'
                }`}
              />
            </div>

            {/* Time */}
            <div>
              <label className={`block text-sm font-medium mb-2 ${
                darkMode ? 'text-gray-300' : 'text-gray-700'
              }`}>
                <FontAwesomeIcon icon="clock" className="mr-2 text-blue-500" />
                Boshlanish vaqti
              </label>
              <input
                type="time"
                value={startTime}
                onChange={(e) => setStartTime(e.target.value)}
                className={`w-full p-3 rounded-lg border transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-cyan-500 ${
                  darkMode 
                    ? 'bg-gray-800 border-gray-600 text-white' 
                    : 'bg-white border-gray-300 text-gray-900'
                }`}
              />
            </div>

            {/* Duration */}
            <div>
              <label className={`block text-sm font-medium mb-2 ${
                darkMode ? 'text-gray-300' : 'text-gray-700'
              }`}>
                <FontAwesomeIcon icon="hourglass-half" className="mr-2 text-yellow-500" />
                {t.duration}
              </label>
              <select
                value={duration}
                onChange={(e) => setDuration(Number(e.target.value))}
                className={`w-full p-3 rounded-lg border transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-cyan-500 ${
                  darkMode 
                    ? 'bg-gray-800 border-gray-600 text-white' 
                    : 'bg-white border-gray-300 text-gray-900'
                }`}
              >
                {[1, 2, 3, 4, 5, 6, 8, 12, 24].map(hours => (
                  <option key={hours} value={hours}>
                    {hours} soat
                  </option>
                ))}
              </select>
            </div>

            {/* Payment Method */}
            <div>
              <label className={`block text-sm font-medium mb-2 ${
                darkMode ? 'text-gray-300' : 'text-gray-700'
              }`}>
                <FontAwesomeIcon icon="credit-card" className="mr-2 text-green-500" />
                {t.paymentMethod}
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => setPaymentMethod('card')}
                  className={`p-3 rounded-lg border-2 transition-all duration-300 ${
                    paymentMethod === 'card'
                      ? 'border-cyan-500 bg-cyan-500/10 text-cyan-500'
                      : darkMode
                        ? 'border-gray-600 hover:border-gray-500'
                        : 'border-gray-300 hover:border-gray-400'
                  }`}
                >
                  <FontAwesomeIcon icon="credit-card" className="mb-2 text-xl" />
                  <div className="font-medium">{t.cardPayment}</div>
                </button>
                <button
                  onClick={() => setPaymentMethod('cash')}
                  className={`p-3 rounded-lg border-2 transition-all duration-300 ${
                    paymentMethod === 'cash'
                      ? 'border-green-500 bg-green-500/10 text-green-500'
                      : darkMode
                        ? 'border-gray-600 hover:border-gray-500'
                        : 'border-gray-300 hover:border-gray-400'
                  }`}
                >
                  <FontAwesomeIcon icon="money-bill-wave" className="mb-2 text-xl" />
                  <div className="font-medium">{t.cashPayment}</div>
                </button>
              </div>
            </div>
          </div>

          {/* Total */}
          <div className={`mt-6 p-4 rounded-xl border-2 border-dashed ${
            darkMode ? 'border-gray-600 bg-gray-800' : 'border-gray-300 bg-gray-50'
          }`}>
            <div className="flex items-center justify-between text-lg">
              <span className="font-medium">{t.totalPrice}:</span>
              <span className="text-2xl font-bold text-gradient bg-gradient-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent">
                {totalPrice.toLocaleString()} so'm
              </span>
            </div>
            <div className={`text-sm mt-1 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              {carPark.pricePerHour.toLocaleString()} so'm × {duration} soat
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex space-x-3 mt-6">
            <button
              onClick={onClose}
              className={`flex-1 py-3 rounded-lg font-medium transition-colors ${
                darkMode 
                  ? 'bg-gray-800 hover:bg-gray-700 text-gray-300' 
                  : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
              }`}
            >
              {t.cancel}
            </button>
            <button
              onClick={handleBooking}
              className="flex-1 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-lg font-bold hover:from-cyan-400 hover:to-blue-500 transition-all duration-300"
            >
              <FontAwesomeIcon icon="calendar-plus" className="mr-2" />
              {t.confirm}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingModal;