import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini SDK with telemetry header and safety checks
const apiKey = process.env.GEMINI_API_KEY;
let aiClient: GoogleGenAI | null = null;

if (apiKey && apiKey !== "MY_GEMINI_API_KEY") {
  try {
    aiClient = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
    console.log("Gemini client successfully initialized.");
  } catch (err) {
    console.error("Error initializing Gemini client:", err);
  }
} else {
  console.warn("GEMINI_API_KEY not found or is placeholder. Falling back to sweet local lists.");
}

// Local sweet responses if Gemini is not configured
const LOCAL_COMPLIMENTS = [
  "Maryam, your smile is literally my favorite thing in the universe. It makes the hardest days feel completely weightless.",
  "You are, without a doubt, the most genuine blessing in my life. You bring warmth, color, and a kind of quiet magic that I never knew I needed.",
  "No matter how chaotic the world gets, knowing I have you makes everything peaceful. You are my home, Maryam.",
  "I love the way your mind works—you are incredibly clever, hilarious, and gorgeous all at once. How did I get so lucky?",
  "Maryam, every single moment with you is a gift I am endlessly grateful for. You're my favorite person, always and forever.",
  "You're not just my girlfriend; you're my best friend, my partner-in-crime, and the absolute main character of my world.",
  "Just a quick reminder from Sumair: You are incredibly loved, precious, and deserve the entire world today!"
];

const LOCAL_PROMISES: Record<string, string[]> = {
  tired: [
    "I promise to make you tea, turn off all the lights, and keep the world quiet so you can rest your beautiful head.",
    "I promise to take care of everything on your to-do list so you can lay back and recharge without a single worry."
  ],
  sad: [
    "I promise to wrap you in the warmest hug, listen to you for as long as you need, and remind you of how wonderful you are.",
    "I promise to be your safe harbor, and even if I can't fix the problem immediately, I will always be right there with you in the dark."
  ],
  future: [
    "I promise to build a beautiful life with you, full of soft laughter, cozy mornings, spontaneous adventures, and endless warmth.",
    "I promise to hold your hand through every season of life, celebrating your triumphs and lifting you up through any storm."
  ],
  because: [
    "I promise to love you unconditionally on good days and hard days, in quiet moments and loud ones, always and forever.",
    "I promise to always keep choosing you, every single day, with my whole heart."
  ]
};

// API: Generate a personalized compliment
app.post("/api/compliment", async (req, res) => {
  const { mood } = req.body;
  
  if (!aiClient) {
    // Return a random sweet local response
    const randomIndex = Math.floor(Math.random() * LOCAL_COMPLIMENTS.length);
    return res.json({ compliment: LOCAL_COMPLIMENTS[randomIndex], source: "local" });
  }

  try {
    const prompt = mood 
      ? `Write a sweet, highly personalized daily compliment from Sumair to Maryam. Maryam is currently feeling: "${mood}". Address her directly with love, warmth, and reassuring comfort, mentioning Sumair's name as the sender.`
      : "Write a sweet, highly personalized daily compliment or love note from Sumair to Maryam. Keep it romantic, uplifting, and direct from Sumair to Maryam.";

    const response = await aiClient.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction: "You are Sumair, a deeply loving, sweet, and romantic boyfriend. Write a warm, heartfelt, and deeply affectionate message to your wonderful partner Maryam. Speak directly from Sumair to Maryam. Do not mention that you are an AI. Make it feel incredibly genuine, cozy, and cute. The message should be 2 to 4 sentences.",
        temperature: 1.0,
      },
    });

    res.json({ compliment: response.text || LOCAL_COMPLIMENTS[0], source: "gemini" });
  } catch (error) {
    console.error("Gemini Compliment API error:", error);
    const randomIndex = Math.floor(Math.random() * LOCAL_COMPLIMENTS.length);
    res.json({ compliment: LOCAL_COMPLIMENTS[randomIndex], source: "local-fallback" });
  }
});

// API: Generate a custom promise card
app.post("/api/promise", async (req, res) => {
  const { category } = req.body; // tired, sad, future, because
  const categoryLabel = category || "because";

  if (!aiClient) {
    const list = LOCAL_PROMISES[categoryLabel] || LOCAL_PROMISES.because;
    const randomIndex = Math.floor(Math.random() * list.length);
    return res.json({ promise: list[randomIndex], source: "local" });
  }

  try {
    let categoryDesc = "just because Sumair loves her deeply";
    if (category === "tired") categoryDesc = "for when Maryam is tired or exhausted";
    if (category === "sad") categoryDesc = "for when Maryam feels sad, overwhelmed, or down";
    if (category === "future") categoryDesc = "vowing a promise for their future together";

    const prompt = `Write a romantic, sincere, and reassuring promise from Sumair to Maryam, tailored specifically for the context: ${categoryDesc}. Address Maryam directly and write with absolute love and sincerity.`;

    const response = await aiClient.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction: "You are Sumair, Maryam's loving and devoted partner. Write a beautifully reassuring promise or romantic vow for Maryam. The tone must be extremely loving, sweet, and comforting, guaranteeing that Sumair will always be by her side. Keep it to 1 or 2 elegant, heartfelt sentences. Address her directly.",
        temperature: 0.9,
      },
    });

    res.json({ promise: response.text || LOCAL_PROMISES[categoryLabel][0], source: "gemini" });
  } catch (error) {
    console.error("Gemini Promise API error:", error);
    const list = LOCAL_PROMISES[categoryLabel] || LOCAL_PROMISES.because;
    const randomIndex = Math.floor(Math.random() * list.length);
    res.json({ promise: list[randomIndex], source: "local-fallback" });
  }
});

async function startServer() {
  // Vite integration
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    // Serve index.html for all other routing (SPA behavior)
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
