import React, { useState } from 'react';
import { SymptomData, MedicalAdvice } from '../types';
import { getQuickResolveAdvice } from '../services/geminiService';
import { useLanguage } from '../contexts/LanguageContext';
import { Loader2, AlertTriangle, Pill, Utensils, Activity, Stethoscope } from 'lucide-react';

export const CheckupForm: React.FC = () => {
  const { t, language } = useLanguage();
  const [step, setStep] = useState<'FORM' | 'LOADING' | 'RESULT'>('FORM');
  const [formData, setFormData] = useState<SymptomData>({
    duration: '',
    eatingStatus: '',
    symptoms: ''
  });
  const [advice, setAdvice] = useState<MedicalAdvice | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.duration || !formData.symptoms) return;
    
    setStep('LOADING');
    try {
      const result = await getQuickResolveAdvice(formData, language);
      setAdvice(result);
      setStep('RESULT');
    } catch (error) {
      alert(t.error_generic);
      setStep('FORM');
    }
  };

  if (step === 'LOADING') {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh] text-teal-600">
        <Loader2 className="animate-spin mb-4" size={48} />
        <p className="text-lg font-medium">{t.loading_title}</p>
        <p className="text-sm text-slate-500">{t.loading_desc}</p>
      </div>
    );
  }

  if (step === 'RESULT' && advice) {
    return (
      <div className="pb-24 space-y-6 animate-in fade-in duration-500">
        <div className="bg-teal-50 border border-teal-200 rounded-2xl p-6">
          <h2 className="text-xl font-bold text-teal-800 mb-2 flex items-center gap-2">
            <Activity className="w-6 h-6" />
            {t.diagnosis_summary}
          </h2>
          <p className="text-teal-900 leading-relaxed">{advice.diagnosis_summary}</p>
          <div className="mt-4 flex items-center gap-2 text-sm">
            <span className="font-bold text-slate-600">{t.severity}:</span>
            <span className={`px-3 py-1 rounded-full text-white ${
              advice.severity === 'High' ? 'bg-red-500' : 
              advice.severity === 'Medium' ? 'bg-yellow-500' : 'bg-green-500'
            }`}>
              {advice.severity === 'High' ? t.severity_high : advice.severity === 'Medium' ? t.severity_medium : t.severity_low}
            </span>
          </div>
        </div>

        <div className="bg-white shadow-sm border border-slate-100 rounded-2xl p-6">
          <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
            <Utensils className="w-5 h-5 text-orange-500" />
            {t.food_suggestions}
          </h3>
          <ul className="space-y-2">
            {advice.food_suggestions.map((food, i) => (
              <li key={i} className="flex items-start gap-2 text-slate-700">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-orange-400 shrink-0" />
                {food}
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-white shadow-sm border border-slate-100 rounded-2xl p-6">
          <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
            <Pill className="w-5 h-5 text-blue-500" />
            {t.medicine_suggestions}
          </h3>
          <ul className="space-y-2 mb-4">
            {advice.medicine_suggestions.map((med, i) => (
              <li key={i} className="flex items-start gap-2 text-slate-700">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-blue-400 shrink-0" />
                {med}
              </li>
            ))}
          </ul>
          <div className="bg-yellow-50 p-3 rounded-lg border border-yellow-100 flex gap-3 items-start text-sm text-yellow-800">
            <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5" />
            <p>{t.disclaimer}</p>
          </div>
        </div>

        <button 
          onClick={() => setStep('FORM')}
          className="w-full py-4 bg-teal-600 text-white rounded-xl font-bold shadow-lg shadow-teal-200 active:scale-95 transition-transform"
        >
          {t.new_checkup}
        </button>
      </div>
    );
  }

  return (
    <div className="pb-24 animate-in slide-in-from-bottom-4 duration-500">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-slate-800">{t.quick_checkup_title}</h2>
        <p className="text-slate-500 mt-1">{t.quick_checkup_desc}</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="space-y-2">
          <label className="block text-sm font-medium text-slate-700">
            {t.duration_label}
          </label>
          <select 
            value={formData.duration}
            onChange={(e) => setFormData({...formData, duration: e.target.value})}
            className="w-full p-4 rounded-xl bg-white border border-slate-200 focus:border-teal-500 focus:ring-1 focus:ring-teal-500 outline-none transition-all"
            required
          >
            <option value="">{t.duration_placeholder}</option>
            <option value="today">{t.today}</option>
            <option value="1-3 days">{t.days_1_3}</option>
            <option value="1 week">{t.week_1}</option>
            <option value="more than 1 week">{t.more_than_week}</option>
          </select>
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-medium text-slate-700">
            {t.eating_label}
          </label>
          <input 
            type="text"
            value={formData.eatingStatus}
            onChange={(e) => setFormData({...formData, eatingStatus: e.target.value})}
            placeholder={t.eating_placeholder}
            className="w-full p-4 rounded-xl bg-white border border-slate-200 focus:border-teal-500 focus:ring-1 focus:ring-teal-500 outline-none transition-all"
            required
          />
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-medium text-slate-700">
            {t.symptoms_label}
          </label>
          <textarea 
            value={formData.symptoms}
            onChange={(e) => setFormData({...formData, symptoms: e.target.value})}
            placeholder={t.symptoms_placeholder}
            rows={4}
            className="w-full p-4 rounded-xl bg-white border border-slate-200 focus:border-teal-500 focus:ring-1 focus:ring-teal-500 outline-none transition-all resize-none"
            required
          />
        </div>

        <button 
          type="submit"
          className="w-full py-4 bg-teal-600 text-white rounded-xl font-bold shadow-lg shadow-teal-200 hover:bg-teal-700 active:scale-95 transition-all flex items-center justify-center gap-2"
        >
          <Stethoscope size={20} />
          {t.submit_button}
        </button>
      </form>
    </div>
  );
};
