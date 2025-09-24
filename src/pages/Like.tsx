import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { translations } from '../data/translations';
import { CarPark } from '../types';

interface LikeProps {
  darkMode: boolean;
  language: string;
  likedCarParks: CarPark[];
  onCarParkSelect: (carPark: CarPark) => void;
  onLike: (carPark: CarPark) => void;
}

const Like: React.FC<LikeProps> = ({
  darkMode,
  language,
  likedCarParks,
  onCarParkSelect,
  onLike
}) => {
  const t = translations[language];

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="text-center mb-12" data-aos="fade-up">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-red-500 via-pink-500 to-yellow-500 bg-clip-text text-transparent">
          {t.likedParks}
        </h1>
        <p className={`text-xl ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
          Sizning sevimli car park joylaringiz
        </p>
      </div>

      {/* Liked Car Parks Grid */}
      {likedCarParks.length > 0 ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {likedCarParks.map((carPark, index) => (
            <div
              key={carPark.id}
              data-aos="fade-up"
              data-aos-delay={index * 100}
              className={`group rounded-2xl overflow-hidden shadow-xl transition-all duration-300 hover:shadow-2xl hover:scale-105 cursor-pointer ${
                darkMode 
                  ? 'bg-gray-800/50 backdrop-blur-sm border border-gray-700 hover:border-pink-500/50' 
                  : 'bg-white/50 backdrop-blur-sm border border-gray-200 hover:border-pink-500/50'
              }`}
            >
              {/* Image */}
              <div className="relative overflow-hidden h-48">
                <img
                  src={carPark.images[0]}
                  alt={carPark.name}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                
                {/* Like Button */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onLike(carPark);
                  }}
                  className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center transition-all duration-300 hover:bg-white/30 group"
                >
                  <FontAwesomeIcon 
                    icon="heart" 
                    className="text-red-500 transition-transform duration-300 group-hover:scale-125"
                  />
                </button>

                {/* Rating */}
                <div className="absolute bottom-4 left-4 bg-white/20 backdrop-blur-sm rounded-full px-3 py-1">
                  <span className="text-white font-medium text-sm">
                    <FontAwesomeIcon icon="star" className="text-yellow-400 mr-1" />
                    {carPark.rating}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div 
                className="p-6"
                onClick={() => onCarParkSelect(carPark)}
              >
                <h3 className="font-bold text-xl mb-2 group-hover:text-pink-500 transition-colors">
                  {carPark.name}
                </h3>
                <p className={`text-sm mb-3 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  <FontAwesomeIcon icon="map-marker-alt" className="mr-2 text-pink-500" />
                  {carPark.address}
                </p>

                <div className="flex items-center justify-between mb-4">
                  <div className="text-2xl font-bold bg-gradient-to-r from-pink-500 to-red-500 bg-clip-text text-transparent">
                    {carPark.pricePerHour.toLocaleString()} so'm
                  </div>
                  <span className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    {t.perHour}
                  </span>
                </div>

                <div className="flex items-center justify-between text-sm">
                  <span className={darkMode ? 'text-gray-400' : 'text-gray-600'}>
                    <FontAwesomeIcon icon="car" className="mr-1 text-pink-500" />
                    {carPark.availableSpots} {t.availableSpots}
                  </span>
                  <span className="text-green-500 font-medium">
                    {carPark.availableSpots > 20 ? 'Ko\'p joy' : carPark.availableSpots > 10 ? 'O\'rtacha' : 'Kam joy'}
                  </span>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {carPark.features.slice(0, 2).map((feature, i) => (
                    <span
                      key={i}
                      className={`text-xs px-2 py-1 rounded-full ${
                        darkMode 
                          ? 'bg-pink-500/20 text-pink-400' 
                          : 'bg-pink-100 text-pink-700'
                      }`}
                    >
                      {feature}
                    </span>
                  ))}
                </div>

                {/* Quick Book Button */}
                <button className="w-full mt-4 py-3 rounded-lg font-bold bg-gradient-to-r from-pink-500 to-red-500 text-white hover:from-pink-400 hover:to-red-400 transition-all duration-300">
                  <FontAwesomeIcon icon="heart" className="mr-2" />
                  Sevimli joydan bron qilish
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-16" data-aos="fade-up">
          <div className={`w-32 h-32 mx-auto mb-6 rounded-full flex items-center justify-center ${
            darkMode ? 'bg-gray-800' : 'bg-gray-100'
          }`}>
            <FontAwesomeIcon icon="heart" className="text-6xl text-gray-400" />
          </div>
          <h3 className={`text-3xl font-bold mb-4 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
            {t.noLikes}
          </h3>
          <p className={`text-lg mb-8 max-w-md mx-auto ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            Car park joylarini sevimli qilish uchun yurak ikonkasini bosing
          </p>
          <button className="px-8 py-4 bg-gradient-to-r from-pink-500 to-red-500 text-white rounded-xl font-bold text-lg hover:from-pink-400 hover:to-red-400 transition-all duration-300 shadow-lg hover:shadow-xl">
            <FontAwesomeIcon icon="search" className="mr-2" />
            Car park qidirish
          </button>
        </div>
      )}

      {/* Recommendations */}
      {likedCarParks.length > 0 && (
        <div className={`mt-16 rounded-2xl p-8 ${
          darkMode 
            ? 'bg-gradient-to-r from-gray-800/50 to-pink-900/50 backdrop-blur-sm border border-gray-700' 
            : 'bg-gradient-to-r from-pink-50/50 to-red-50/50 backdrop-blur-sm border border-gray-200'
        }`} data-aos="fade-up">
          <div className="text-center">
            <h3 className="text-2xl font-bold mb-4">Sizning sevimlilaringiz statistikasi</h3>
            <div className="grid md:grid-cols-3 gap-8">
              <div>
                <div className="text-3xl font-bold text-pink-500 mb-2">
                  {likedCarParks.length}
                </div>
                <div className={`text-lg ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  Sevimli joylar
                </div>
              </div>
              <div>
                <div className="text-3xl font-bold text-red-500 mb-2">
                  {Math.round(likedCarParks.reduce((sum, cp) => sum + cp.rating, 0) / likedCarParks.length * 10) / 10}
                </div>
                <div className={`text-lg ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  O'rtacha reyting
                </div>
              </div>
              <div>
                <div className="text-3xl font-bold text-yellow-500 mb-2">
                  {Math.round(likedCarParks.reduce((sum, cp) => sum + cp.pricePerHour, 0) / likedCarParks.length / 1000)}K
                </div>
                <div className={`text-lg ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  O'rtacha narx (so'm)
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Like;