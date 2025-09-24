import React, { useState, useEffect } from 'react';
import { library } from '@fortawesome/fontawesome-svg-core';
import { fas } from '@fortawesome/free-solid-svg-icons';
import AOS from 'aos';
import 'aos/dist/aos.css';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import History from './pages/History';
import Detail from './pages/Detail';
import Like from './pages/Like';
import { CarPark, BookingHistory } from './types';

library.add(fas);

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedCarPark, setSelectedCarPark] = useState<CarPark | null>(null);
  const [darkMode, setDarkMode] = useState(false);
  const [language, setLanguage] = useState('uz');
  const [likedCarParks, setLikedCarParks] = useState<CarPark[]>([]);
  const [bookingHistory, setBookingHistory] = useState<BookingHistory[]>([]);

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      offset: 100
    });
  }, []);

  const handlePageChange = (page: string) => {
    setCurrentPage(page);
    setSelectedCarPark(null);
  };

  const handleCarParkSelect = (carPark: CarPark) => {
    setSelectedCarPark(carPark);
    setCurrentPage('detail');
  };

  const handleLike = (carPark: CarPark) => {
    setLikedCarParks(prev => {
      const exists = prev.find(p => p.id === carPark.id);
      if (exists) {
        return prev.filter(p => p.id !== carPark.id);
      } else {
        return [...prev, carPark];
      }
    });
  };

  const addBookingHistory = (booking: BookingHistory) => {
    setBookingHistory(prev => [booking, ...prev]);
  };

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'about':
        return <About darkMode={darkMode} language={language} />;
      case 'history':
        return <History darkMode={darkMode} language={language} bookingHistory={bookingHistory} />;
      case 'detail':
        return (
          <Detail
            darkMode={darkMode}
            language={language}
            carPark={selectedCarPark}
            onBack={() => setCurrentPage('home')}
            onBooking={addBookingHistory}
            onLike={handleLike}
            isLiked={likedCarParks.some(p => p.id === selectedCarPark?.id)}
          />
        );
      case 'like':
        return (
          <Like
            darkMode={darkMode}
            language={language}
            likedCarParks={likedCarParks}
            onCarParkSelect={handleCarParkSelect}
            onLike={handleLike}
          />
        );
      default:
        return (
          <Home
            darkMode={darkMode}
            language={language}
            onCarParkSelect={handleCarParkSelect}
            onLike={handleLike}
            likedCarParks={likedCarParks}
          />
        );
    }
  };

  return (
    <div className={`min-h-screen transition-all duration-300 ${
      darkMode 
        ? 'bg-gradient-to-br from-gray-900 via-blue-900 to-gray-800 text-white' 
        : 'bg-gradient-to-br from-blue-50 via-cyan-50 to-yellow-50 text-gray-900'
    }`}>
      <Header
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        language={language}
        setLanguage={setLanguage}
        currentPage={currentPage}
        onPageChange={handlePageChange}
      />
      
      <main className="pt-20">
        {renderCurrentPage()}
      </main>

      <Footer darkMode={darkMode} language={language} />
    </div>
  );
}

export default App;