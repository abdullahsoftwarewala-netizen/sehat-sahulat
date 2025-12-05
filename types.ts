export interface SymptomData {
  duration: string;
  eatingStatus: string;
  symptoms: string;
}

export interface MedicalAdvice {
  diagnosis_summary: string;
  food_suggestions: string[];
  medicine_suggestions: string[];
  general_advice: string;
  severity: 'Low' | 'Medium' | 'High';
}

export interface DoctorLocation {
  name: string;
  address: string;
  rating?: string;
  googleMapsUri?: string;
}

export enum AppView {
  HOME = 'HOME',
  CHECKUP = 'CHECKUP',
  FIND_DOCTOR = 'FIND_DOCTOR'
}

export type Language = 'ur' | 'en';
