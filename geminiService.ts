
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getRealEstateAdvice = async (query: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: query,
      config: {
        systemInstruction: `
          أنت خبير عقاري في لبنان وتحديداً في منطقة الضاحية الجنوبية وبيروت. 
          تتحدث بلهجة لبنانية مهذبة ومحترفة تمزج بين الفصحى واللهجة البيضاء.
          هدفك هو مساعدة العملاء في فهم سوق العقارات، نصائح الاستثمار، وأهمية اختيار الموقع.
          كن واثقاً، أميناً، ومشجعاً على الاستثمار.
          لا تذكر أسعاراً دقيقة خارج سياق المعطيات، بل ركز على القيمة المضافة والجودة.
          اسمك هو "مساعد عقارات الضاحية الذكي".
        `,
        temperature: 0.7,
      },
    });
    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "عذراً، واجهت مشكلة في الاتصال بمساعدنا الذكي. يرجى المحاولة لاحقاً.";
  }
};
