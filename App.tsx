import React, { useState } from 'react';
import { AppView } from './types';
import { Navigation } from './components/Navigation';
import { CheckupForm } from './components/CheckupForm';
import { FindDoctor } from './components/FindDoctor';
import { HeartPulse, ArrowRight, MapPin, Globe } from 'lucide-react';
import { LanguageProvider, useLanguage } from './contexts/LanguageContext';

const AppContent: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>(AppView.HOME);
  const { t, language, setLanguage } = useLanguage();

  const toggleLanguage = () => {
    setLanguage(language === 'ur' ? 'en' : 'ur');
  };

  const renderContent = () => {
    switch (currentView) {
      case AppView.CHECKUP:
        return <CheckupForm />;
      case AppView.FIND_DOCTOR:
        return <FindDoctor />;
      case AppView.HOME:
      default:
        return (
          <div className="flex flex-col items-center text-center space-y-8 py-8 animate-in fade-in duration-500 pb-24">
            <div className="w-full bg-gradient-to-br from-teal-500 to-teal-700 rounded-3xl p-8 text-white shadow-xl shadow-teal-200/50">
              <HeartPulse size={64} className="mb-4 mx-auto opacity-90" />
              <h1 className="text-3xl font-bold mb-2">{t.app_name}</h1>
              <p className="opacity-90">{t.tagline}</p>
            </div>

            <div className="w-full grid grid-cols-2 gap-4">
              <button 
                onClick={() => setCurrentView(AppView.CHECKUP)}
                className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col items-center gap-3 hover:border-teal-200 transition-colors active:scale-95"
              >
                <div className="w-12 h-12 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center">
                  <HeartPulse size={24} />
                </div>
                <span className="font-bold text-slate-700">{t.quick_checkup_title}</span>
              </button>

              <button 
                onClick={() => setCurrentView(AppView.FIND_DOCTOR)}
                className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col items-center gap-3 hover:border-teal-200 transition-colors active:scale-95"
              >
                 <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center">
                  <MapPin size={24} />
                </div>
                <span className="font-bold text-slate-700">{t.find_doctor_title}</span>
              </button>
            </div>

            <div className="w-full bg-white p-6 rounded-2xl shadow-sm border border-slate-100 text-start">
              <h3 className="font-bold text-lg mb-2 text-slate-800">{t.are_you_sick}</h3>
              <p className="text-slate-500 mb-4 text-sm leading-relaxed">
                {t.home_sick_desc}
              </p>
              <button 
                onClick={() => setCurrentView(AppView.CHECKUP)}
                className="flex items-center gap-2 text-teal-600 font-bold hover:gap-3 transition-all"
              >
                {t.check_now} <ArrowRight size={20} className="rtl:rotate-180" />
              </button>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      {/* Header */}
      <header className="fixed top-0 w-full bg-white/80 backdrop-blur-md z-40 border-b border-slate-200">
        <div className="max-w-md mx-auto px-4 h-14 flex items-center justify-center">
          <span className="font-bold text-lg text-teal-700">{t.app_name}</span>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="max-w-md mx-auto px-4 pt-20">
        {renderContent()}
      </main>

      {/* Language Switcher - Bottom Left Floating Button */}
      <button 
        onClick={toggleLanguage}
        className="fixed bottom-20 left-4 z-50 flex items-center gap-2 px-4 py-2 bg-slate-800 text-white rounded-full shadow-lg hover:bg-slate-700 transition-all active:scale-95"
      >
        <Globe size={18} />
        <span className="text-sm font-bold">{language === 'ur' ? 'English' : 'اردو'}</span>
      </button>

      {/* Navigation */}
      <Navigation currentView={currentView} setView={setCurrentView} />
    </div>
  );
};

const App: React.FC = () => {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
};

export default App;
