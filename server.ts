import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const requestedPort = Number(process.env.PORT) || 3000;
  const maxPort = requestedPort + 10;

  app.use(express.json());

  // Health check endpoint
  app.get("/api/health", (_req, res) => {
    res.json({ status: "ok", app: "REKZ Farm" });
  });

  // API endpoint for AI Livestock Advisor
  app.post("/api/assistant", async (req, res) => {
    try {
      const { prompt, context } = req.body;
      if (!prompt) {
        return res.status(400).json({ error: "Prompt is required" });
      }

      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        // High quality informative response when API key is not configured yet
        return res.json({
          reply: `Welcome to REKZ Farm Livestock Consultation! 

Regarding your query: "${prompt}"

REKZ Farm (located in Mangochonya Agomeda, Shai Osudoku District) offers:
- Premium White Fulani, Gudali Zebu, and West African Short-horn Cattle for fattening, breeding, and slaughter.
- Djallonke Dwarf & Sahelian Sheep for tender meat, festival rams, and breeding herds.
- Boer & West African Dwarf Goats for milk, meat, and high-gene breeding stock.
- Animal Fattening Services & Custom Feeding.
- Farm Visits & Agro-consulting in Shai Osudoku District.

For direct instant booking, call +233 54 466 7933 / +233 55 820 3056 or email Rekzanimalfarm@gmail.com!`
        });
      }

      const ai = new GoogleGenAI({ apiKey });
      const systemInstruction = `You are the expert Livestock & Farm Advisor for REKZ Farm, a 150+ acre sustainable livestock and agriculture farm located in Mangochonya Agomeda, Shai Osudoku District, Greater Accra Region, Ghana.
Your focus is to help clients with:
- Selecting local Ghanaian livestock: White Fulani cattle, Gudali Zebu, West African Short-horn cattle, Djallonke dwarf sheep, Sahelian sheep, and goats.
- Providing advice on ram and bull fattening, breeding pairs, festive event orders (Eid, Christmas, funerals, weddings, corporate catering), and weight gain strategies.
- Answering questions about farm visits, consultation, meat dressing services, and sustainable farming practices in Ghana.
Keep responses warm, knowledgeable, professional, and helpful. Include relevant contact details (+233 54 466 7933, Rekzanimalfarm@gmail.com) when appropriate.`;

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: [
          { role: "user", parts: [{ text: prompt }] }
        ],
        config: {
          systemInstruction,
          temperature: 0.7,
        }
      });

      const reply = response.text || "Thank you for reaching out to REKZ Farm. Please call us at +233 54 466 7933 for immediate assistance.";
      res.json({ reply });
    } catch (err: any) {
      console.error("Gemini API error:", err);
      res.status(500).json({ 
        error: "Failed to process advisor request",
        details: err.message 
      });
    }
  });

  // API endpoint for submitting Livestock Order / Quote Requests
  app.post("/api/inquiry", (req, res) => {
    const { name, phone, email, items, service, notes, date } = req.body;
    
    // Simulate inquiry recording
    const inquiryId = "GH-" + Math.floor(100000 + Math.random() * 900000);
    console.log(`Received inquiry [${inquiryId}] from ${name} (${phone})`);

    res.json({
      success: true,
      inquiryId,
      message: `Thank you ${name}! Your request for ${items?.length || 1} item(s) has been logged at REKZ Farm. Our sales team will call you at ${phone} within 2 hours.`,
      contactNumbers: ["+233 54 466 7933", "+233 55 820 3056", "+233 55 393 4137"]
    });
  });

  // Vite middleware for development vs static serve for production
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  const tryListen = (port: number): Promise<number> => {
    return new Promise((resolve, reject) => {
      const server = app.listen(port, "0.0.0.0", () => {
        server.close(() => resolve(port));
      });
      server.on("error", reject);
    });
  };

  let activePort = requestedPort;
  while (activePort <= maxPort) {
    try {
      await tryListen(activePort);
      break;
    } catch (err: any) {
      if (err?.code === "EADDRINUSE") {
        activePort += 1;
      } else {
        throw err;
      }
    }
  }

  app.listen(activePort, "0.0.0.0", () => {
    console.log(`REKZ Farm Ghana server running on http://0.0.0.0:${activePort}`);
  });
}

startServer();
