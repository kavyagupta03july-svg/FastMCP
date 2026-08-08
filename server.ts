import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API routes FIRST
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  app.post("/api/chat", async (req, res) => {
    try {
      const { messages } = req.body;
      if (!messages || !Array.isArray(messages)) {
        return res.status(400).json({ error: "Invalid messages format" });
      }

      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        throw new Error("GEMINI_API_KEY environment variable is missing");
      }
      const ai = new GoogleGenAI({ apiKey });
      
      // Convert history to format expected by the SDK
      const history = messages.slice(0, -1).map((m: any) => ({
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
    } catch (error: any) {
      console.error("Chat API error:", error);
      res.status(500).json({ error: error?.message || "An error occurred" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
