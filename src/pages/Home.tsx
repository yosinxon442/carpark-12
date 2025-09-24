import React, { useState, useMemo } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { translations } from '../data/translations';
import { carParks, regions } from '../data/carParks';
import { CarPark } from '../types';

interface HomeProps {
  darkMode: boolean;
  language: string;
  onCarParkSelect: (carPark: CarPark) => void;
  onLike: (carPark: CarPark) => void;
  likedCarParks: CarPark[];
}

const Home: React.FC<HomeProps> = ({
  darkMode,
  language,
  onCarParkSelect,
  onLike,
  likedCarParks
}) => {
  const [selectedRegion, setSelectedRegion] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const t = translations[language];

  const filteredCarParks = useMemo(() => {
    return carParks.filter(carPark => {
      const matchesRegion = !selectedRegion || carPark.region === selectedRegion;
      const matchesSearch = !searchQuery || 
        carPark.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        carPark.address.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesRegion && matchesSearch;
    });
  }, [selectedRegion, searchQuery]);

  const isLiked = (carPark: CarPark) => {
    return likedCarParks.some(p => p.id === carPark.id);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Hero Section */}
      <div className="text-center mb-12" data-aos="fade-up">
        <h1 className="text-4xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-blue-600 via-cyan-500 to-yellow-500 bg-clip-text text-transparent">
          {t.welcomeTitle}
        </h1>
        <p className={`text-xl mb-8 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
          {t.welcomeSubtitle}
        </p>
      </div>

      {/* Search and Filter Section */}
      <div className={`rounded-2xl p-6 mb-8 shadow-xl ${
        darkMode 
          ? 'bg-gray-800/50 backdrop-blur-sm border border-gray-700' 
          : 'bg-white/50 backdrop-blur-sm border border-gray-200'
      }`} data-aos="fade-up" data-aos-delay="200">
        <div className="grid md:grid-cols-2 gap-4">
          {/* Region Filter */}
          <div>
            <label className={`block text-sm font-medium mb-2 ${
              darkMode ? 'text-gray-300' : 'text-gray-700'
            }`}>
              <FontAwesomeIcon icon="map-marker-alt" className="mr-2 text-cyan-500" />
              {t.selectRegion}
            </label>
            <select
              value={selectedRegion}
              onChange={(e) => setSelectedRegion(e.target.value)}
              className={`w-full p-3 rounded-lg border transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-cyan-500 ${
                darkMode 
                  ? 'bg-gray-700 border-gray-600 text-white' 
                  : 'bg-white border-gray-300 text-gray-900'
              }`}
            >
              <option value="">{t.allRegions}</option>
              {regions.map(region => (
                <option key={region} value={region}>{region}</option>
              ))}
            </select>
          </div>

          {/* Search Input */}
          <div>
            <label className={`block text-sm font-medium mb-2 ${
              darkMode ? 'text-gray-300' : 'text-gray-700'
            }`}>
              <FontAwesomeIcon icon="search" className="mr-2 text-cyan-500" />
              {t.search}
            </label>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.searchPlaceholder}
              className={`w-full p-3 rounded-lg border transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-cyan-500 ${
                darkMode 
                  ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' 
                  : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
              }`}
            />
          </div>
        </div>
      </div>

      {/* Car Parks Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCarParks.map((carPark, index) => (
          <div
            key={carPark.id}
            data-aos="fade-up"
            data-aos-delay={index * 100}
            className={`group rounded-2xl overflow-hidden shadow-xl transition-all duration-300 hover:shadow-2xl hover:scale-105 cursor-pointer ${
              darkMode 
                ? 'bg-gray-800/50 backdrop-blur-sm border border-gray-700 hover:border-cyan-500/50' 
                : 'bg-white/50 backdrop-blur-sm border border-gray-200 hover:border-cyan-500/50'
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
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center transition-all duration-300 hover:bg-white/30"
              >
                <FontAwesomeIcon 
                  icon="heart" 
                  className={`${
                    isLiked(carPark) ? 'text-red-500' : 'text-white'
                  } transition-colors duration-300`}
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
              <h3 className="font-bold text-xl mb-2 group-hover:text-cyan-500 transition-colors">
                {carPark.name}
              </h3>
              <p className={`text-sm mb-3 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                <FontAwesomeIcon icon="map-marker-alt" className="mr-2 text-cyan-500" />
                {carPark.address}
              </p>

              <div className="flex items-center justify-between mb-4">
                <div className="text-2xl font-bold text-gradient bg-gradient-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent">
                  {carPark.pricePerHour.toLocaleString()} so'm
                </div>
                <span className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  {t.perHour}
                </span>
              </div>

              <div className="flex items-center justify-between text-sm">
                <span className={darkMode ? 'text-gray-400' : 'text-gray-600'}>
                  <FontAwesomeIcon icon="car" className="mr-1 text-cyan-500" />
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
                        ? 'bg-cyan-500/20 text-cyan-400' 
                        : 'bg-cyan-100 text-cyan-700'
                    }`}
                  >
                    {feature}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredCarParks.length === 0 && (
        <div className="text-center py-12" data-aos="fade-up">
          <FontAwesomeIcon icon="search" className="text-6xl text-gray-400 mb-4" />
          <h3 className={`text-xl font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
            Hech narsa topilmadi
          </h3>
          <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            Qidiruv parametrlarini o'zgartiring
          </p>
        </div>
      )}
    </div>
  );
};

export default Home;