
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const app = express();

app.use(
  cors({
    origin: process.env.FRONTEND_URL || "http://localhost:5173"
  })
);

app.use(express.json({ limit: "20kb" }));

if (!process.env.GEMINI_API_KEY) {
  console.error("GEMINI_API_KEY is missing in .env");
  process.exit(1);
}

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY
});

const MODEL = "gemini-3.5-flash-lite";

app.get("/", (req, res) => {
  res.send("Hackathon AI Chatbot Backend is running!");
});

const sleep = (ms) =>
  new Promise((resolve) => setTimeout(resolve, ms));

app.post("/api/chat", async (req, res) => {
  try {
    const { messages } = req.body;

    if (!Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({
        error: "Please send a valid message."
      });
    }

    const validMessages = messages
      .filter(
        (m) =>
          ["user", "assistant"].includes(m.role) &&
          typeof m.text === "string"
      )
      .slice(-12);

    if (!validMessages.length) {
      return res.status(400).json({
        error: "No valid messages found."
      });
    }

    const conversation = validMessages
      .map((m) => `${m.role}: ${m.text.slice(0, 2000)}`)
      .join("\n\n");

    const prompt = `
You are the official AI learning assistant for
the Hackathon Idea Building educational website.

Your purpose:
- Help students understand hackathons.
- Explain problem selection and case studies.
- Help with innovative solution ideas.
- Explain team roles and project development.
- Help prepare PPTs and documentation.
- Explain project presentations and demos.
- Give practical beginner-friendly guidance.

Language:
- Understand English and Tanglish.
- Reply in the language the user prefers.
- Use simple English and natural Tanglish.
- Explain technical concepts with examples.

Rules:
- Be friendly, clear and educational.
- Give step-by-step answers when needed.
- Do not invent facts.
- Do not claim untested features work.
- Politely guide unrelated questions back to
  hackathon learning.

Conversation:
${conversation}

Assistant:
`;

    let response;
    let lastError;

    // Retry temporary server errors up to 2 times.
    for (let attempt = 1; attempt <= 2; attempt++) {
      try {
        response = await ai.interactions.create({
          model: MODEL,
          input: prompt
        });

        break;
      } catch (error) {
        lastError = error;

        const status = error.status ?? error.statusCode;

        if (status !== 429 && status !== 503) {
          throw error;
        }

        if (attempt === 2) {
          throw error;
        }

        await sleep(3000);
      }
    }

    const reply = response?.output_text;

    if (!reply) {
      throw lastError || new Error("Empty AI response");
    }

    res.json({ reply });

  } catch (error) {
    console.error("Gemini API Error:", error);

    const status = error.status ?? error.statusCode;

    if (status === 503 || status === 429) {
      return res.status(503).json({
        error: "AI is currently busy. Please wait a little and try again."
      });
    }

    res.status(500).json({
      error: "AI response failed. Please try again."
    });
  }
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`AI Backend running on port ${PORT}`);
});
