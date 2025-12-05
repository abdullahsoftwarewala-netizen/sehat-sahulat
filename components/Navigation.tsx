import React from 'react';
import { Home, Stethoscope, MapPin } from 'lucide-react';
import { AppView } from '../types';
import { useLanguage } from '../contexts/LanguageContext';

interface NavigationProps {
  currentView: AppView;
  setView: (view: AppView) => void;
}

export const Navigation: React.FC<NavigationProps> = ({ currentView, setView }) => {
  const { t } = useLanguage();
  
  const navItemClass = (view: AppView) => 
    `flex flex-col items-center justify-center w-full h-full space-y-1 ${
      currentView === view ? 'text-teal-600' : 'text-slate-400 hover:text-slate-600'
    }`;

  return (
    <nav className="fixed bottom-0 left-0 right-0 h-16 bg-white border-t border-slate-200 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)] z-50">
      <div className="flex justify-around items-center h-full max-w-md mx-auto px-4">
        <button onClick={() => setView(AppView.HOME)} className={navItemClass(AppView.HOME)}>
          <Home size={24} />
          <span className="text-xs font-medium">{t.home}</span>
        </button>
        <button onClick={() => setView(AppView.CHECKUP)} className={navItemClass(AppView.CHECKUP)}>
          <Stethoscope size={24} />
          <span className="text-xs font-medium">{t.checkup}</span>
        </button>
        <button onClick={() => setView(AppView.FIND_DOCTOR)} className={navItemClass(AppView.FIND_DOCTOR)}>
          <MapPin size={24} />
          <span className="text-xs font-medium">{t.find_doctor}</span>
        </button>
      </div>
    </nav>
  );
};
