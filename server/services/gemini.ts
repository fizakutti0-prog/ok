import { GoogleGenAI } from "@google/genai";
import { PERSONA_PROMPT } from "../../attached_assets/persona_1757505329527";

const ai = new GoogleGenAI({ 
  apiKey: process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY || ""
});

export interface ChatResponse {
  message: string;
  error?: string;
}

export async function generateChatResponse(
  userMessage: string,
  imageData?: { data: string; mimeType: string }
): Promise<ChatResponse> {
  try {
    const contents = [];

    // Add persona prompt as system instruction
    const systemInstruction = PERSONA_PROMPT;

    // Build content array
    if (imageData) {
      contents.push({
        inlineData: {
          data: imageData.data,
          mimeType: imageData.mimeType,
        },
      });
    }

    contents.push(userMessage);

    const response = await ai.models.generateContent({
      model: "gemini-1.5-flash",
      config: {
        systemInstruction: systemInstruction,
      },
      contents: contents,
    });

    const responseText = response.text;

    if (!responseText) {
      throw new Error("Empty response from AI model");
    }

    return {
      message: responseText,
    };
  } catch (error) {
    console.error("Gemini API Error:", error);
    return {
      message: "I'm having trouble responding right now. Please try again.",
      error: error instanceof Error ? error.message : "Unknown error",
    };
  }
}

export async function analyzeImage(imageData: { data: string; mimeType: string }): Promise<string> {
  try {
    const contents = [
      {
        inlineData: {
          data: imageData.data,
          mimeType: imageData.mimeType,
        },
      },
      "Describe this image in detail, focusing on what you see and any notable aspects.",
    ];

    const response = await ai.models.generateContent({
      model: "gemini-1.5-flash",
      contents: contents,
    });

    return response.text || "I couldn't analyze this image.";
  } catch (error) {
    console.error("Image analysis error:", error);
    return "I'm having trouble analyzing this image right now.";
  }
}