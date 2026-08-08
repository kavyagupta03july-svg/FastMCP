import { GoogleGenAI } from "@google/genai";

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: "Method not allowed" });
  }
  
  try {
    const { messages } = req.body;
    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: "Invalid messages format" });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY environment variable is missing in Vercel. Please add it to your project settings.");
    }
    const ai = new GoogleGenAI({ apiKey });
    
    const history = messages.slice(0, -1).map((m) => ({
      role: m.role,
      parts: [{ text: m.content }]
    }));
    
    const latestMessage = messages[messages.length - 1].content;
    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: [
          ...history,
          { role: 'user', parts: [{ text: latestMessage }] }
      ],
      config: {
        systemInstruction: "You are an AI assistant for FastMCP, a Python framework that makes it super easy for developers to connect their code and data to LLMs via the Model Context Protocol (MCP). You help developers build tools, servers, and interactive UIs. Be helpful, concise, and provide code examples when relevant."
      }
    });

    res.json({ text: response.text });
  } catch (error) {
    console.error("Chat API error:", error);
    res.status(500).json({ error: error?.message || "An error occurred with the Gemini API." });
  }
}
