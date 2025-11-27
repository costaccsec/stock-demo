import { GoogleGenAI, Type } from "@google/genai";
import { StockInfo, AnalysisResult } from "../types";

// Update to use Vite's environment variable
const ai = new GoogleGenAI({ apiKey: import.meta.env.VITE_API_KEY });

const modelName = 'gemini-2.5-flash';

export const analyzeStock = async (stock: StockInfo): Promise<AnalysisResult> => {
  const prompt = `
    ทำหน้าที่เป็นนักวิเคราะห์การเงินอาวุโส (Senior Financial Analyst) ที่เชี่ยวชาญตลาดหุ้นไทย (SET)
    
    กรุณาวิเคราะห์ข้อมูลหุ้นต่อไปนี้:
    Symbol: ${stock.symbol} (${stock.name})
    Price: ${stock.price} THB
    Change: ${stock.change} (${stock.changePercent}%)
    Sector: ${stock.sector}
    P/E Ratio: ${stock.pe_ratio}
    Dividend Yield: ${stock.dividend_yield}%
    RSI: ${stock.technicalIndicators.rsi}
    MACD Status: ${stock.technicalIndicators.macd}
    Recent News Headlines: ${stock.recentNews.join(', ')}

    วิเคราะห์ปัจจัยพื้นฐาน (Fundamental) และเทคนิค (Technical) จากข้อมูลที่ให้
    
    โปรดตอบกลับเป็น JSON ตาม Schema นี้เท่านั้น:
    {
      "recommendation": "BUY" | "SELL" | "HOLD",
      "riskLevel": "LOW" | "MEDIUM" | "HIGH",
      "summary": "สรุปสั้นๆ ไม่เกิน 2 บรรทัด",
      "keyFactors": ["ปัจจัยบวก/ลบ 1", "ปัจจัยบวก/ลบ 2", "ปัจจัยบวก/ลบ 3"],
      "strategy": "คำแนะนำกลยุทธ์การลงทุน เช่น ทยอยสะสมเมื่อย่อตัว หรือ ขายทำกำไรที่แนวต้าน"
    }
    
    ตอบเป็นภาษาไทย (Thai Language).
  `;

  try {
    const response = await ai.models.generateContent({
      model: modelName,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            recommendation: { type: Type.STRING, enum: ["BUY", "SELL", "HOLD"] },
            riskLevel: { type: Type.STRING, enum: ["LOW", "MEDIUM", "HIGH"] },
            summary: { type: Type.STRING },
            keyFactors: { type: Type.ARRAY, items: { type: Type.STRING } },
            strategy: { type: Type.STRING },
          },
          required: ["recommendation", "riskLevel", "summary", "keyFactors", "strategy"],
        }
      }
    });
    
    if (response.text) {
        return JSON.parse(response.text) as AnalysisResult;
    }
    throw new Error("No response text from Gemini");

  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    // Return a fallback/error object if API fails
    return {
      recommendation: "HOLD",
      riskLevel: "HIGH",
      summary: "ไม่สามารถเชื่อมต่อกับ AI Analyst ได้ในขณะนี้ โปรดลองใหม่อีกครั้ง",
      keyFactors: ["System Error"],
      strategy: "Wait and see"
    };
  }
};