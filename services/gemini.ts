
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const generateDescription = async (itemName: string, ingredients: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Write a delicious, professional, and concise menu description for a dish called "${itemName}" using these ingredients: ${ingredients}. Keep it under 25 words.`,
      config: {
        temperature: 0.7,
      }
    });
    return response.text?.trim() || "Deliciously prepared with fresh ingredients.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Hand-crafted with the finest local ingredients.";
  }
};

export const refineMenuCopy = async (businessName: string, items: any[]): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Create a professional marketing slogan for a restaurant called "${businessName}" that focuses on these items: ${items.map(i => i.name).join(', ')}.`,
    });
    return response.text?.trim() || "Quality food served with passion.";
  } catch (error) {
    return "Always fresh, always flavorful.";
  }
};
