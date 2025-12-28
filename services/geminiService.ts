
import { GoogleGenAI, Chat, GenerateContentStreamResult } from "@google/genai";
import { COACHING_PHILOSOPHY } from "../constants";

// Initialize the Gemini API client using the environment variable.
// Always use the direct named parameter for the API key and avoid conditional checks or empty strings.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const createChatSession = (): Chat => {
  // Use gemini-3-flash-preview for basic text tasks like coaching conversations.
  return ai.chats.create({
    model: 'gemini-3-flash-preview',
    config: {
      systemInstruction: COACHING_PHILOSOPHY,
      temperature: 0.7, // Balanced between creativity and consistency
    },
    history: [
      {
        role: 'user',
        parts: [{ text: "Hello coach, I'm ready to start." }],
      },
      {
        role: 'model',
        parts: [{ text: "Welcome back. I'm here to support you using the Ascend principles. What's on your mind today?" }],
      },
    ],
  });
};

export const sendMessageToCoach = async (chat: Chat, message: string): Promise<GenerateContentStreamResult> => {
  try {
    return await chat.sendMessageStream({ message });
  } catch (error) {
    console.error("Error sending message to Gemini:", error);
    throw error;
  }
};
