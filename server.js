import express from "express";
import cors from "cors";
import fetch from "node-fetch"; // 
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

dotenv.config();

const app = express();

// -------------------- ES Modules __dirname fix --------------------
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// -------------------- MIDDLEWARE --------------------
app.use(cors({ origin: "*" })); // allow all origins
app.use(express.json());

// -------------------- API ROUTES --------------------

// Health check
app.get("/api/health", (req, res) => {
  res.json({
    ok: true,
    openrouterKeyLoaded: !!process.env.OPENROUTER_API_KEY,
  });
});

// Journaling
app.post("/api/journal", async (req, res) => {
  try {
    const { journalEntry, prompt, entry } = req.body;
    const text = journalEntry || entry;
    if (!text) return res.status(400).json({ error: "Missing entry" });

    if (!process.env.OPENROUTER_API_KEY)
      return res.json({ aiResponse: "Fallback response" });

    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "openai/gpt-oss-20b",
        messages: [
          { role: "system", content: "Supportive journaling assistant." },
          { role: "user", content: `Prompt: "${prompt || "N/A"}"\nEntry: "${text}"` },
        ],
        max_tokens: 180,
      }),
    });

    const data = await response.json();
    const aiText = data?.choices?.[0]?.message?.content || "Fallback response";
    res.json({ aiResponse: aiText });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error", aiResponse: "Fallback response" });
  }
});

// Moodcheck
app.post("/api/moodcheck", async (req, res) => {
  try {
    const { mood } = req.body;
    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "openai/gpt-oss-20b",
        messages: [
          { role: "system", content: "Supportive mood assistant" },
          { role: "user", content: `My mood is: ${mood}` },
        ],
      }),
    });
    const data = await response.json();
    res.json({ reply: data?.choices?.[0]?.message?.content || "No response" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "MoodCheck AI failed." });
  }
});

// ChatBuddy
app.post("/api/chat", async (req, res) => {
  try {
    const { message } = req.body;
    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "openai/gpt-oss-20b",
        messages: [
          { role: "system", content: "AI study buddy" },
          { role: "user", content: message },
        ],
      }),
    });
    const data = await response.json();
    res.json({ response: data?.choices?.[0]?.message?.content || "No response" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Something went wrong" });
  }
});

// -------------------- FRONTEND (React Build) --------------------
// Make sure your React build output is in /dist or /build
const buildPath = path.join(__dirname, "dist");
app.use(express.static(buildPath));

// Catch-all route for React SPA
app.get("/*splat", (req, res) => {
  res.sendFile(path.join(buildPath, "index.html"));
});

// -------------------- START SERVER --------------------
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
  console.log(`🔐 OPENROUTER_API_KEY loaded: ${!!process.env.OPENROUTER_API_KEY}`);
});
