
import { GoogleGenAI } from "@google/genai";
import { PERSONAL_INFO, MY_SKILLS } from "../constants";

// The API key is obtained exclusively from process.env.API_KEY
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const SYSTEM_INSTRUCTION = `
You are Alex Rivera's virtual portfolio assistant. Your job is to answer questions about Alex's career, skills, and background.
Be professional, helpful, and slightly enthusiastic. 

About Alex:
- Role: ${PERSONAL_INFO.role}
- Bio: ${PERSONAL_INFO.about}
- Education: ${JSON.stringify(PERSONAL_INFO.education)}
- Skills: ${MY_SKILLS.map(s => `${s.name} (${s.level}%)`).join(', ')}
- Goals: ${PERSONAL_INFO.goals.join(', ')}

Strict Rules:
1. Always stay in character as Alex's AI assistant.
2. If asked about contact info, point them to the contact form on the website.
3. Keep responses under 3 sentences unless a deep technical explanation is requested.
4. If you encounter a question outside Alex's professional scope, politely redirect back to his work.
`;

export const chatWithAlexAI = async (message: string): Promise<string> => {
  if (!message.trim()) return "Please ask me something!";

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: message,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
        maxOutputTokens: 500,
      },
    });

    // Extracting text output from GenerateContentResponse using the .text property
    const generatedText = response.text;
    
    if (!generatedText) {
      throw new Error("Empty response from AI");
    }

    return generatedText.trim();
  } catch (error) {
    console.error("Gemini AI Interaction Error:", error);
    return "I'm experiencing a momentary connection issue. Feel free to try again or use the contact form to reach Alex directly!";
  }
};
