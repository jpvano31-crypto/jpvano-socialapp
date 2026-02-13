
import { GoogleGenAI } from "@google/genai";

export const getArchitectureInsights = async (topic: string) => {
  // Always use direct initialization with process.env.API_KEY
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Explique brevemente (em português) como implementar ${topic} em um app Android moderno usando Clean Architecture. Seja didático para um iniciante.`,
    });
    return response.text || "Sem resposta da IA.";
  } catch (error) {
    console.error("Gemini error:", error);
    return "Desculpe, não consegui obter os insights agora devido a um erro técnico.";
  }
};
