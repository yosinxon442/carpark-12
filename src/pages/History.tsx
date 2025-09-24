import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { translations } from '../data/translations';
import { BookingHistory } from '../types';

interface HistoryProps {
  darkMode: boolean;
  language: string;
  bookingHistory: BookingHistory[];
}

const History: React.FC<HistoryProps> = ({ darkMode, language, bookingHistory }) => {
  const t = translations[language];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return { icon: 'check-circle', color: 'text-green-500' };
      case 'active':
        return { icon: 'clock', color: 'text-blue-500' };
      case 'cancelled':
        return { icon: 'times-circle', color: 'text-red-500' };
      default:
        return { icon: 'question-circle', color: 'text-gray-500' };
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'completed':
        return 'Yakunlangan';
      case 'active':
        return 'Faol';
      case 'cancelled':
        return 'Bekor qilingan';
      default:
        return status;
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="text-center mb-12" data-aos="fade-up">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 via-cyan-500 to-yellow-500 bg-clip-text text-transparent">
          {t.bookingHistory}
        </h1>
        <p className={`text-xl ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
          Barcha bron qilingan car parklar tarixi
        </p>
      </div>

      {/* History List */}
      {bookingHistory.length > 0 ? (
        <div className="max-w-4xl mx-auto space-y-6">
          {bookingHistory.map((booking, index) => {
            const statusInfo = getStatusIcon(booking.status);
            return (
              <div
                key={booking.id}
                data-aos="fade-up"
                data-aos-delay={index * 100}
                className={`rounded-2xl p-6 shadow-xl transition-all duration-300 hover:shadow-2xl ${
                  darkMode 
                    ? 'bg-gray-800/50 backdrop-blur-sm border border-gray-700' 
                    : 'bg-white/50 backdrop-blur-sm border border-gray-200'
                }`}
              >
                <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                  <div className="flex-1 mb-4 md:mb-0">
                    <div className="flex items-center mb-2">
                      <h3 className="text-xl font-bold mr-3">{booking.carParkName}</h3>
                      <span className={`flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                        booking.status === 'completed' ? 'bg-green-100 text-green-800' :
                        booking.status === 'active' ? 'bg-blue-100 text-blue-800' :
                        'bg-red-100 text-red-800'
                      } ${darkMode ? 'bg-opacity-20' : ''}`}>
                        <FontAwesomeIcon 
                          icon={statusInfo.icon as any} 
                          className={`mr-1 ${statusInfo.color}`} 
                        />
                        {getStatusText(booking.status)}
                      </span>
                    </div>
                    
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                        <FontAwesomeIcon icon="calendar" className="mr-2 text-cyan-500" />
                        {t.date}: {new Date(booking.date).toLocaleDateString('uz-UZ')}
                      </div>
                      <div className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                        <FontAwesomeIcon icon="clock" className="mr-2 text-blue-500" />
                        {t.duration}: {booking.duration} soat
                      </div>
                      <div className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                        <FontAwesomeIcon icon="credit-card" className="mr-2 text-green-500" />
                        {t.paymentMethodLabel}: {booking.paymentMethod === 'card' ? 'Plastik karta' : 'Naqd pul'}
                      </div>
                      <div className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                        <FontAwesomeIcon icon="money-bill-wave" className="mr-2 text-yellow-500" />
                        {t.price}: {booking.totalPrice.toLocaleString()} so'm
                      </div>
                    </div>
                  </div>

                  <div className="text-right">
                    <div className="text-2xl font-bold text-gradient bg-gradient-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent">
                      {booking.totalPrice.toLocaleString()}
                    </div>
                    <div className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                      so'm
                    </div>
                  </div>
                </div>

                {/* Quick Actions */}
                <div className="flex justify-end mt-4 space-x-2">
                  <button className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                    darkMode 
                      ? 'bg-gray-700 hover:bg-gray-600 text-gray-300' 
                      : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
                  }`}>
                    <FontAwesomeIcon icon="eye" className="mr-1" />
                    Ko'rish
                  </button>
                  {booking.status === 'active' && (
                    <button className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg text-sm font-medium transition-all duration-300">
                      <FontAwesomeIcon icon="times" className="mr-1" />
                      Bekor qilish
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="text-center py-16" data-aos="fade-up">
          <div className={`w-24 h-24 mx-auto mb-6 rounded-full flex items-center justify-center ${
            darkMode ? 'bg-gray-800' : 'bg-gray-100'
          }`}>
            <FontAwesomeIcon icon="history" className="text-4xl text-gray-400" />
          </div>
          <h3 className={`text-2xl font-bold mb-4 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
            Hali bron qilmadingiz
          </h3>
          <p className={`text-lg mb-8 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            Birinchi car park joyingizni bron qiling
          </p>
          <button className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-xl font-bold text-lg hover:from-cyan-400 hover:to-blue-500 transition-all duration-300 shadow-lg hover:shadow-xl">
            <FontAwesomeIcon icon="search" className="mr-2" />
            Car park qidirish
          </button>
        </div>
      )}

      {/* Summary Stats */}
      {bookingHistory.length > 0 && (
        <div className={`mt-12 rounded-2xl p-8 ${
          darkMode 
            ? 'bg-gradient-to-r from-gray-800/50 to-blue-900/50 backdrop-blur-sm border border-gray-700' 
            : 'bg-gradient-to-r from-blue-50/50 to-cyan-50/50 backdrop-blur-sm border border-gray-200'
        }`} data-aos="fade-up">
          <h3 className="text-2xl font-bold text-center mb-8">Sizning statistikangiz</h3>
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-cyan-500 mb-2">
                {bookingHistory.length}
              </div>
              <div className={`text-lg ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Jami bronlar
              </div>
            </div>
            <div>
              <div className="text-3xl font-bold text-blue-500 mb-2">
                {bookingHistory.reduce((sum, booking) => sum + booking.duration, 0)}
              </div>
              <div className={`text-lg ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Jami soatlar
              </div>
            </div>
            <div>
              <div className="text-3xl font-bold text-yellow-500 mb-2">
                {bookingHistory.reduce((sum, booking) => sum + booking.totalPrice, 0).toLocaleString()}
              </div>
              <div className={`text-lg ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Jami to'langan (so'm)
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default History;