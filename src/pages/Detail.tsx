import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { translations } from '../data/translations';
import { CarPark, BookingHistory } from '../types';
import BookingModal from '../components/BookingModal';

interface DetailProps {
  darkMode: boolean;
  language: string;
  carPark: CarPark | null;
  onBack: () => void;
  onBooking: (booking: BookingHistory) => void;
  onLike: (carPark: CarPark) => void;
  isLiked: boolean;
}

const Detail: React.FC<DetailProps> = ({
  darkMode,
  language,
  carPark,
  onBack,
  onBooking,
  onLike,
  isLiked
}) => {
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const t = translations[language];

  if (!carPark) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Car park topilmadi</h2>
          <button
            onClick={onBack}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            {t.back}
          </button>
        </div>
      </div>
    );
  }

  const nextImage = () => {
    setCurrentImageIndex((prev) => 
      prev === carPark.images.length - 1 ? 0 : prev + 1
    );
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => 
      prev === 0 ? carPark.images.length - 1 : prev - 1
    );
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Back Button */}
      <button
        onClick={onBack}
        className={`mb-6 flex items-center px-4 py-2 rounded-lg transition-all duration-300 ${
          darkMode 
            ? 'bg-gray-800 hover:bg-gray-700 text-gray-300' 
            : 'bg-white hover:bg-gray-50 text-gray-700 shadow-md'
        }`}
        data-aos="fade-right"
      >
        <FontAwesomeIcon icon="arrow-left" className="mr-2" />
        {t.back}
      </button>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Images Section */}
        <div data-aos="fade-up">
          <div className="relative rounded-2xl overflow-hidden mb-4">
            <img
              src={carPark.images[currentImageIndex]}
              alt={carPark.name}
              className="w-full h-96 object-cover"
            />
            
            {/* Image Navigation */}
            {carPark.images.length > 1 && (
              <>
                <button
                  onClick={prevImage}
                  className="absolute left-4 top-1/2 transform -translate-y-1/2 w-10 h-10 bg-black/50 text-white rounded-full hover:bg-black/70 transition-all duration-300"
                >
                  <FontAwesomeIcon icon="chevron-left" />
                </button>
                <button
                  onClick={nextImage}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 w-10 h-10 bg-black/50 text-white rounded-full hover:bg-black/70 transition-all duration-300"
                >
                  <FontAwesomeIcon icon="chevron-right" />
                </button>
              </>
            )}

            {/* Image Dots */}
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
              {carPark.images.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentImageIndex(index)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    index === currentImageIndex ? 'bg-white' : 'bg-white/50'
                  }`}
                />
              ))}
            </div>

            {/* Like Button */}
            <button
              onClick={() => onLike(carPark)}
              className="absolute top-4 right-4 w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center transition-all duration-300 hover:bg-white/30"
            >
              <FontAwesomeIcon 
                icon="heart" 
                className={`text-xl ${
                  isLiked ? 'text-red-500' : 'text-white'
                } transition-colors duration-300`}
              />
            </button>
          </div>

          {/* Thumbnail Images */}
          <div className="grid grid-cols-4 gap-2">
            {carPark.images.map((image, index) => (
              <button
                key={index}
                onClick={() => setCurrentImageIndex(index)}
                className={`rounded-lg overflow-hidden h-20 ${
                  index === currentImageIndex ? 'ring-2 ring-cyan-500' : ''
                }`}
              >
                <img
                  src={image}
                  alt={`${carPark.name} ${index + 1}`}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Details Section */}
        <div data-aos="fade-up" data-aos-delay="200">
          <div className={`rounded-2xl p-6 shadow-xl ${
            darkMode 
              ? 'bg-gray-800/50 backdrop-blur-sm border border-gray-700' 
              : 'bg-white/50 backdrop-blur-sm border border-gray-200'
          }`}>
            {/* Header */}
            <div className="flex items-start justify-between mb-6">
              <div>
                <h1 className="text-3xl font-bold mb-2">{carPark.name}</h1>
                <p className={`text-lg ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  <FontAwesomeIcon icon="map-marker-alt" className="mr-2 text-cyan-500" />
                  {carPark.address}
                </p>
              </div>
              <div className="text-right">
                <div className="text-3xl font-bold text-gradient bg-gradient-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent">
                  {carPark.pricePerHour.toLocaleString()}
                </div>
                <div className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  so'm {t.perHour}
                </div>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 mb-6">
              <div className={`text-center p-4 rounded-xl ${
                darkMode ? 'bg-gray-700/50' : 'bg-gray-100/50'
              }`}>
                <div className="text-2xl font-bold text-cyan-500 mb-1">
                  {carPark.availableSpots}
                </div>
                <div className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  {t.availableSpots}
                </div>
              </div>
              <div className={`text-center p-4 rounded-xl ${
                darkMode ? 'bg-gray-700/50' : 'bg-gray-100/50'
              }`}>
                <div className="text-2xl font-bold text-yellow-500 mb-1">
                  {carPark.rating}
                </div>
                <div className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  {t.rating}
                </div>
              </div>
              <div className={`text-center p-4 rounded-xl ${
                darkMode ? 'bg-gray-700/50' : 'bg-gray-100/50'
              }`}>
                <div className="text-2xl font-bold text-green-500 mb-1">
                  {carPark.totalSpots}
                </div>
                <div className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  Jami joy
                </div>
              </div>
            </div>

            {/* Features */}
            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-3">
                <FontAwesomeIcon icon="star" className="mr-2 text-yellow-500" />
                {t.features}
              </h3>
              <div className="flex flex-wrap gap-2">
                {carPark.features.map((feature, index) => (
                  <span
                    key={index}
                    className={`px-3 py-1 rounded-full text-sm ${
                      darkMode 
                        ? 'bg-cyan-500/20 text-cyan-400' 
                        : 'bg-cyan-100 text-cyan-700'
                    }`}
                  >
                    {feature}
                  </span>
                ))}
              </div>
            </div>

            {/* Description */}
            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-3">
                <FontAwesomeIcon icon="info-circle" className="mr-2 text-blue-500" />
                {t.description}
              </h3>
              <p className={darkMode ? 'text-gray-300' : 'text-gray-700'}>
                {carPark.description}
              </p>
            </div>

            {/* Map Section */}
            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-3">
                <FontAwesomeIcon icon="map" className="mr-2 text-green-500" />
                {t.location}
              </h3>
              <div className={`rounded-xl overflow-hidden h-48 ${
                darkMode ? 'bg-gray-700' : 'bg-gray-200'
              }`}>
                <div className="w-full h-full flex items-center justify-center">
                  <div className="text-center">
                    <FontAwesomeIcon icon="map-marker-alt" className="text-4xl text-cyan-500 mb-2" />
                    <p className={darkMode ? 'text-gray-400' : 'text-gray-600'}>
                      Xarita integratsiyasi
                    </p>
                    <p className="text-sm text-cyan-500">
                      {carPark.coordinates.lat}, {carPark.coordinates.lng}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Book Button */}
            <button
              onClick={() => setShowBookingModal(true)}
              className="w-full py-4 rounded-xl font-bold text-lg bg-gradient-to-r from-cyan-500 to-blue-600 text-white hover:from-cyan-400 hover:to-blue-500 transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              <FontAwesomeIcon icon="calendar-plus" className="mr-2" />
              {t.bookNow}
            </button>
          </div>
        </div>
      </div>

      {/* Booking Modal */}
      {showBookingModal && (
        <BookingModal
          carPark={carPark}
          darkMode={darkMode}
          language={language}
          onClose={() => setShowBookingModal(false)}
          onBooking={onBooking}
        />
      )}
    </div>
  );
};

export default Detail;