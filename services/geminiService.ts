
import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  // In a real app, you'd handle this more gracefully.
  // For this context, we assume the key is present.
  console.warn("API_KEY environment variable not set.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY! });

export const getTravelRecommendation = async (city: string): Promise<string> => {
  if (!API_KEY) {
    return "عذراً، خدمة الذكاء الاصطناعي غير متاحة حالياً. يرجى التأكد من إعداد مفتاح API.";
  }
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `أعطني خطة سفر قصيرة ومميزة لمدة ٣ أيام في مدينة ${city}. ركز على الأماكن السياحية الشهيرة، أفضل المطاعم المحلية، وبعض النصائح المفيدة للزوار. اجعل الإجابة على شكل نقاط واضحة وجذابة.`,
       config: {
        temperature: 0.7,
      },
    });
    return response.text;
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    return "حدث خطأ أثناء محاولة الحصول على توصيات السفر. يرجى المحاولة مرة أخرى.";
  }
};
