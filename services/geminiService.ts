import { GoogleGenAI } from "@google/genai";

const SYSTEM_INSTRUCTION = `
You are "EcoBot", an expert energy consultant for BioAgri, a company manufacturing high-quality biomass pellets.
Your goal is to assist visitors by answering questions about biomass energy, pellet specifications, sustainability, and industrial heating solutions.

Company Info:
- Products: Premium Wood Pellets (Industrial & Residential), Agri-Waste Pellets.
- Benefits: Carbon neutral, high calorific value, low ash content, cost-effective compared to fossil fuels.
- Mission: Replacing coal and fossil fuels with sustainable green energy.

Tone: Professional, eco-conscious, helpful, and concise.
Avoid lengthy paragraphs. Use bullet points where appropriate.
If asked about pricing, suggest they use the contact form for a custom quote.
`;

export const sendMessageToGemini = async (history: { role: string; text: string }[], message: string): Promise<string> => {
  try {
    const apiKey = process.env.API_KEY;
    if (!apiKey) {
      return "I'm currently offline (API Key missing). Please check back later.";
    }

    const ai = new GoogleGenAI({ apiKey });
    
    // Transform history to the format expected by the SDK if needed, 
    // but for simple single-turn or manual history management, we can use generateContent with system instruction.
    // For a better chat experience, we use the chat feature.
    
    const chat = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      },
      history: history.map(h => ({
        role: h.role,
        parts: [{ text: h.text }],
      })),
    });

    const result = await chat.sendMessage({ message });
    return result.text || "I apologize, I couldn't generate a response.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I encountered an error processing your request. Please try again.";
  }
};
