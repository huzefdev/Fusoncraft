import express, { Request, Response } from "express";
import path from "path";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

// Create Gemini Client correctly with User-Agent as required by the guide
const apiKey = process.env.GEMINI_API_KEY;
let aiClient: GoogleGenAI | null = null;

if (apiKey) {
  aiClient = new GoogleGenAI({
    apiKey: apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      throw new Error("GEMINI_API_KEY environment variable is missing. Configure it in the AI Studio Secrets panel.");
    }
    aiClient = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

const app = express();
const PORT = 3000;

app.use(express.json());

// API Routes
app.get("/api/health", (req: Request, res: Response) => {
  res.json({ 
    status: "ok", 
    timestamp: new Date().toISOString(),
    hasApiKey: !!process.env.GEMINI_API_KEY
  });
});

/**
 * 1. AI Creative Brief Analyzer
 * Takes the user's creative briefing parameters and uses Gemini 3.5 Flash (server-side)
 * to draft a beautifully organized, professional video production brief with high-CTR retention strategies.
 */
app.post("/api/brief/analyze", async (req: Request, res: Response) => {
  try {
    const { name, email, projectScale, duration, description } = req.body;

    if (!description) {
      res.status(400).json({ error: "Description is required." });
      return;
    }

    const ai = getGeminiClient();
    
    const prompt = `
      You are Huzef (or "Ton wild"), an elite CTR engineer and high-retention video strategist. 
      A client has filled out a creative brief on your portfolio website.
      
      Client Name: ${name || "Anonymous Video Creator"}
      Client Email: ${email || "No email provided"}
      Project Scale: ${projectScale || "Standard Edit"}
      Target Duration: ${duration || "Unspecified"}
      Client Project Concept: "${description}"
      
      Draft a highly professional, technically elite analysis of their brief. 
      Format the summary in clear human text with sections:
      - HUZEF'S retention ANALYSIS (1-2 sentences on how to construct a psychological hook for the first 5 seconds)
      - CTR STRATEGY ACCELERATORS (2 high-contrast visual thumbnail & hook split-testing suggestions)
      - MILESTONES & TIMELINE (A quick structured roadmap)
      
      Keep it punchy, respectful, and authoritative. Avoid verbose talking, go straight to the checklist.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        temperature: 0.7,
      },
    });

    res.json({
      success: true,
      analysis: response.text || "Your project brief has been received. I am analyzing the storytelling hook.",
    });
  } catch (error: any) {
    console.error("Gemini Brief Error:", error);
    res.json({
      success: false,
      error: error.message || "Failed to analyze brief with AI. Standing by for secure mail client handshake.",
      analysis: "STANDBY MANUAL REVIEW REQUIRED:\n\nProject Brief queued. Click 'Handshake' to pre-populate details into native secure mail transmission."
    });
  }
});

/**
 * 2. Lyria Cinematic Soundtrack generator (Stream placeholder & Orchestral generator)
 * Feeds a customized ambient request if the client triggers specialized cinematic blips.
 */
app.post("/api/music/generate", async (req: Request, res: Response) => {
  try {
    const { mood = "dark industrial drone with mechanical clicks and sub-bass resonance" } = req.body;
    
    // Check if client is requesting a live Lyria generation
    const ai = getGeminiClient();
    
    console.log(`Starting music generation with mood: ${mood}`);
    
    // lyria-3-clip-preview is a paid model or may require custom authorizations.
    // We will attempt to stream from lyria-3-clip-preview using the SDK standard pattern
    const stream = await ai.models.generateContentStream({
      model: "lyria-3-clip-preview",
      contents: `Generate a 30-second dark, industrial, cinematic orchestration backbeat. Mood: ${mood}`,
      config: {
        responseModalities: ["AUDIO"],
      }
    });

    let audioBase64 = "";
    let lyrics = "";
    let mimeType = "audio/wav";

    for await (const chunk of stream) {
      const parts = chunk.candidates?.[0]?.content?.parts;
      if (!parts) continue;
      for (const part of parts) {
        if (part.inlineData?.data) {
          if (!audioBase64 && part.inlineData.mimeType) {
            mimeType = part.inlineData.mimeType;
          }
          audioBase64 += part.inlineData.data;
        }
        if (part.text && !lyrics) {
          lyrics = part.text;
        }
      }
    }

    if (!audioBase64) {
      throw new Error("No audio payload returned from Lyria model.");
    }

    res.json({
      success: true,
      audioBytes: audioBase64,
      mimeType,
      lyrics
    });
  } catch (error: any) {
    console.warn("Lyria synthesis error (paid model flow fallback):", error.message);
    
    // Provide structured error message with beautiful fallback configurations
    // The client will catch this and play its own high-quality modular client-side synths!
    res.status(503).json({
      success: false,
      error: error.message || "Lyria clip synthesis requires paid API configuration.",
      message: "Please trigger local synth audio context synthesis. Sub-harmonics & stardust oscillators engaged."
    });
  }
});

// Vite Middleware Setup for Full-Stack development/production
async function setupVite() {
  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req: Request, res: Response) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }
}

// Ensure server binds to host 0.0.0.0 and port 3000 as instructed
setupVite().then(() => {
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server executing successfully on http://0.0.0.0:${PORT}`);
  });
});
