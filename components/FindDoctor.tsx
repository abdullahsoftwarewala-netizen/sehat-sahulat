import React, { useState, useEffect } from 'react';
import { findNearbyDoctors } from '../services/geminiService';
import { DoctorLocation } from '../types';
import { MapPin, Phone, Navigation, Loader2 } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export const FindDoctor: React.FC = () => {
  const { t, language } = useLanguage();
  const [loading, setLoading] = useState(false);
  const [doctors, setDoctors] = useState<DoctorLocation[]>([]);
  const [error, setError] = useState<string | null>(null);

  const handleFindDoctors = () => {
    setLoading(true);
    setError(null);

    if (!navigator.geolocation) {
      setError(t.browser_no_location);
      setLoading(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const results = await findNearbyDoctors(position.coords, language);
          setDoctors(results);
          if (results.length === 0) {
            setError(t.no_doctors_found);
          }
        } catch (err) {
          setError(t.location_error);
        } finally {
          setLoading(false);
        }
      },
      (err) => {
        console.error(err);
        setError(t.find_doctor_permission_error);
        setLoading(false);
      }
    );
  };

  return (
    <div className="pb-24 animate-in slide-in-from-bottom-4 duration-500">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-slate-800">{t.find_doctor_title}</h2>
        <p className="text-slate-500 mt-1">{t.find_doctor_desc}</p>
      </div>

      <div className="bg-teal-50 border border-teal-100 rounded-2xl p-6 mb-6 text-center">
        <MapPin className="w-12 h-12 text-teal-600 mx-auto mb-3" />
        <p className="text-teal-900 mb-4">{t.location_usage_text}</p>
        <button 
          onClick={handleFindDoctors}
          disabled={loading}
          className="w-full py-3 bg-teal-600 text-white rounded-xl font-bold shadow-md hover:bg-teal-700 disabled:opacity-50 transition-all flex items-center justify-center gap-2"
        >
          {loading ? (
            <>
              <Loader2 className="animate-spin" size={20} />
              {t.searching_doctors}
            </>
          ) : (
            <>
              <Navigation size={20} />
              {t.search_doctors_btn}
            </>
          )}
        </button>
      </div>

      {error && (
        <div className="p-4 bg-red-50 text-red-600 rounded-xl mb-6 text-center border border-red-100">
          {error}
        </div>
      )}

      <div className="space-y-4">
        {doctors.map((doctor, index) => (
          <div key={index} className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex flex-col gap-3">
            <div>
              <h3 className="font-bold text-lg text-slate-800">{doctor.name}</h3>
              <p className="text-slate-500 text-sm mt-1">{doctor.address}</p>
            </div>
            
            <div className="flex gap-3 mt-2 border-t border-slate-50 pt-3">
              <a 
                href={doctor.googleMapsUri} 
                target="_blank" 
                rel="noreferrer"
                className="flex-1 py-2 bg-slate-100 text-slate-700 rounded-lg text-center text-sm font-medium hover:bg-slate-200 transition-colors flex items-center justify-center gap-2"
              >
                <MapPin size={16} />
                {t.view_on_map}
              </a>
              <button className="flex-1 py-2 bg-green-50 text-green-700 rounded-lg text-center text-sm font-medium hover:bg-green-100 transition-colors flex items-center justify-center gap-2">
                <Phone size={16} />
                {t.contact}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
