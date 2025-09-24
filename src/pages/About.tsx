import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { translations } from '../data/translations';

interface AboutProps {
  darkMode: boolean;
  language: string;
}

const About: React.FC<AboutProps> = ({ darkMode, language }) => {
  const t = translations[language];

  const features = [
    {
      icon: 'search',
      title: 'Oson qidirish',
      description: 'Viloyatlar bo\'yicha car park joylarini osongina toping'
    },
    {
      icon: 'shield-alt',
      title: 'Xavfsiz to\'lov',
      description: 'Plastik karta va naqd pul orqali xavfsiz to\'lov'
    },
    {
      icon: 'clock',
      title: '24/7 xizmat',
      description: 'Kun-tun car park joylarini bron qilish imkoniyati'
    },
    {
      icon: 'star',
      title: 'Sifatli xizmat',
      description: 'Eng yaxshi car park joylarini taklif etamiz'
    }
  ];

  const steps = [
    {
      number: '01',
      title: 'Viloyatni tanlang',
      description: 'O\'zbekistonning istalgan viloyatini tanlang'
    },
    {
      number: '02',
      title: 'Car parkni toping',
      description: 'Sizga mos car park joyini qidiring'
    },
    {
      number: '03',
      title: 'Bron qiling',
      description: 'Kerakli vaqt va muddat uchun bron qiling'
    },
    {
      number: '04',
      title: 'To\'lov qiling',
      description: 'Plastik karta yoki naqd pul orqali to\'lash'
    }
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Hero Section */}
      <div className="text-center mb-16" data-aos="fade-up">
        <h1 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-blue-600 via-cyan-500 to-yellow-500 bg-clip-text text-transparent">
          {t.aboutTitle}
        </h1>
        <p className={`text-xl max-w-3xl mx-auto leading-relaxed ${
          darkMode ? 'text-gray-300' : 'text-gray-600'
        }`}>
          {t.aboutText} Bizning maqsadimiz har bir haydovchiga qulay, xavfsiz va arzon car park joylarini taqdim etishdir.
        </p>
      </div>

      {/* Features Section */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-center mb-12" data-aos="fade-up">
          Bizning afzalliklarimiz
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              data-aos="fade-up"
              data-aos-delay={index * 100}
              className={`text-center p-6 rounded-2xl transition-all duration-300 hover:shadow-xl hover:scale-105 ${
                darkMode 
                  ? 'bg-gray-800/50 backdrop-blur-sm border border-gray-700' 
                  : 'bg-white/50 backdrop-blur-sm border border-gray-200'
              }`}
            >
              <div className={`w-16 h-16 mx-auto mb-4 rounded-xl flex items-center justify-center ${
                darkMode 
                  ? 'bg-gradient-to-r from-cyan-500 to-blue-600' 
                  : 'bg-gradient-to-r from-blue-600 to-cyan-500'
              }`}>
                <FontAwesomeIcon icon={feature.icon as any} className="text-white text-2xl" />
              </div>
              <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
              <p className={darkMode ? 'text-gray-400' : 'text-gray-600'}>
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* How it Works */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-center mb-12" data-aos="fade-up">
          Qanday ishlaydi?
        </h2>
        <div className="max-w-4xl mx-auto">
          {steps.map((step, index) => (
            <div
              key={index}
              data-aos="fade-up"
              data-aos-delay={index * 150}
              className={`flex items-center mb-8 ${
                index % 2 === 1 ? 'flex-row-reverse' : ''
              }`}
            >
              <div className={`w-full md:w-1/2 p-6 rounded-2xl ${
                darkMode 
                  ? 'bg-gray-800/50 backdrop-blur-sm border border-gray-700' 
                  : 'bg-white/50 backdrop-blur-sm border border-gray-200'
              }`}>
                <div className="flex items-center mb-4">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center mr-4 font-bold text-lg ${
                    darkMode 
                      ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white' 
                      : 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white'
                  }`}>
                    {step.number}
                  </div>
                  <h3 className="text-xl font-bold">{step.title}</h3>
                </div>
                <p className={darkMode ? 'text-gray-400' : 'text-gray-600'}>
                  {step.description}
                </p>
              </div>
              <div className="w-full md:w-1/2 flex justify-center">
                <div className={`w-24 h-24 rounded-full flex items-center justify-center ${
                  darkMode ? 'bg-gray-700/50' : 'bg-gray-100/50'
                }`}>
                  <FontAwesomeIcon 
                    icon={
                      index === 0 ? 'map-marker-alt' :
                      index === 1 ? 'search' :
                      index === 2 ? 'calendar-plus' : 'credit-card'
                    } 
                    className="text-3xl text-cyan-500" 
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Statistics */}
      <div className={`rounded-2xl p-8 text-center ${
        darkMode 
          ? 'bg-gradient-to-r from-gray-800/50 to-blue-900/50 backdrop-blur-sm border border-gray-700' 
          : 'bg-gradient-to-r from-blue-50/50 to-cyan-50/50 backdrop-blur-sm border border-gray-200'
      }`} data-aos="fade-up">
        <h2 className="text-3xl font-bold mb-8">Bizning natijalarimiz</h2>
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <div className="text-4xl font-bold text-cyan-500 mb-2">500+</div>
            <div className={`text-lg ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              Car Park joylari
            </div>
          </div>
          <div>
            <div className="text-4xl font-bold text-blue-500 mb-2">14</div>
            <div className={`text-lg ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              Viloyatlar
            </div>
          </div>
          <div>
            <div className="text-4xl font-bold text-yellow-500 mb-2">10K+</div>
            <div className={`text-lg ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              Mijozlar
            </div>
          </div>
          <div>
            <div className="text-4xl font-bold text-green-500 mb-2">24/7</div>
            <div className={`text-lg ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              Xizmat
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;