
import { GoogleGenAI, Type } from "@google/genai";
import { DiagnosisResult } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getStartupDiagnosis = async (
  name: string,
  stage: string,
  description: string
): Promise<DiagnosisResult> => {
  const prompt = `Analyze this startup concept and stage for venture readiness.
  Name: ${name}
  Stage: ${stage}
  Description: ${description}

  Provide a brutal, high-conviction diagnosis in a JSON format.
  Focus on identifying why they might fail and what systems they lack.`;

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          readinessScore: { type: Type.NUMBER, description: "A score from 0-100 of how ready they are for high-scale venture capital." },
          criticalGaps: { type: Type.ARRAY, items: { type: Type.STRING }, description: "List of 3-5 critical structural or strategic gaps." },
          recommendedActions: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Specific technical or operational actions to take immediately." },
          strategicVerdict: { type: Type.STRING, description: "A 2-sentence direct verdict on the current state of readiness." }
        },
        required: ["readinessScore", "criticalGaps", "recommendedActions", "strategicVerdict"]
      }
    }
  });

  return JSON.parse(response.text) as DiagnosisResult;
};
