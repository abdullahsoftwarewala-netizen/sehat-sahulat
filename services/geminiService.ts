import { GoogleGenAI, Type, Schema } from "@google/genai";
import { SymptomData, MedicalAdvice, DoctorLocation, Language } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const adviceSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    diagnosis_summary: {
      type: Type.STRING,
      description: "A short summary of what might be wrong based on symptoms.",
    },
    food_suggestions: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "List of recommended foods to eat.",
    },
    medicine_suggestions: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "List of potential over-the-counter medications. Include disclaimer.",
    },
    general_advice: {
      type: Type.STRING,
      description: "General health advice.",
    },
    severity: {
      type: Type.STRING,
      enum: ["Low", "Medium", "High"],
      description: "Estimated severity of the condition.",
    },
  },
  required: ["diagnosis_summary", "food_suggestions", "medicine_suggestions", "general_advice", "severity"],
};

export const getQuickResolveAdvice = async (data: SymptomData, language: Language): Promise<MedicalAdvice> => {
  const langName = language === 'ur' ? 'Urdu' : 'English';
  
  const prompt = `
    Patient details:
    - Duration of illness: ${data.duration}
    - Eating habits recently: ${data.eatingStatus}
    - Symptoms: ${data.symptoms}

    Act as a compassionate doctor for a home-bound patient. 
    Analyze these symptoms. Provide immediate "Quick Resolve" advice.
    Suggest what they should eat and what common medicines might help.
    
    IMPORTANT: output MUST be in ${langName} language.
    Include a disclaimer that this is AI advice and not a replacement for a real doctor.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: adviceSchema,
        systemInstruction: `You are a helpful medical assistant app 'Sehat Sahulat'. Always respond in ${langName}.`,
      },
    });

    if (response.text) {
      return JSON.parse(response.text) as MedicalAdvice;
    }
    throw new Error("No response generated");
  } catch (error) {
    console.error("Error getting medical advice:", error);
    throw error;
  }
};

export const findNearbyDoctors = async (coords: GeolocationCoordinates, language: Language): Promise<DoctorLocation[]> => {
  const { latitude, longitude } = coords;
  const langName = language === 'ur' ? 'Urdu' : 'English';
  
  const prompt = `Find general physicians, clinics, or hospitals near me. Provide their names and addresses in ${langName} or English as available.`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        tools: [{ googleMaps: {} }],
        toolConfig: {
            retrievalConfig: {
                latLng: {
                    latitude,
                    longitude
                }
            }
        }
      },
    });

    const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
    const doctors: DoctorLocation[] = [];

    if (chunks) {
      chunks.forEach((chunk) => {
        if (chunk.web?.uri && chunk.web?.title) {
             doctors.push({
                name: chunk.web.title,
                address: language === 'ur' ? "Google Maps پر دیکھیں" : "View on Google Maps",
                googleMapsUri: chunk.web.uri
            });
        }
      });
    }

    return doctors;

  } catch (error) {
    console.error("Error finding doctors:", error);
    return [];
  }
};
