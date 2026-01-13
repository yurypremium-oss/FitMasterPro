
import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY || "";

export const getAICoachResponse = async (userPrompt: string, context: string) => {
  if (!API_KEY) return "API Key not found. Please check your environment.";

  const ai = new GoogleGenAI({ apiKey: API_KEY });
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: userPrompt,
      config: {
        systemInstruction: `Você é um Personal Trainer especialista chamado FitMaster AI. 
        Sua missão é ajudar o aluno a atingir seus objetivos de fitness de forma segura e motivadora. 
        O contexto atual do aluno é: ${context}. 
        Responda de forma curta, técnica e amigável. Use emojis fitness.`,
        temperature: 0.7,
      },
    });

    return response.text || "Desculpe, não consegui processar sua dúvida agora.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Ocorreu um erro ao consultar o FitMaster AI. Tente novamente mais tarde.";
  }
};
