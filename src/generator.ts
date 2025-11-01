import fetch from "node-fetch";
import dotenv from "dotenv";
import { buildPrompt } from "./promptTemplate.js";

dotenv.config();

// Use Groq’s endpoint by default
const API_URL = process.env.OPENAI_API_URL || "https://api.groq.com/openai/v1/chat/completions";
const API_KEY = process.env.OPENAI_API_KEY;

if (!API_KEY) {
  console.error("❌ Missing OPENAI_API_KEY in environment. Add it to .env");
  process.exit(1);
}

/**
 * Generates code from a natural language prompt using Groq's Llama 3 model.
 * @param prompt - The user's prompt describing the code to generate.
 * @param language - Optional programming language (e.g., "python", "javascript").
 * @returns The generated code as a string.
 */
export async function generateCode(prompt: string, language?: string): Promise<string> {
  const messages = buildPrompt(prompt, language);

  try {
    const res = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${API_KEY}`,
      },
      body: JSON.stringify({
        model: "llama-3.3-70b-versatile", // ✅ Groq’s best free model
        messages,
        temperature: 0.2,
        max_tokens: 1600,
      }),
    });

    if (!res.ok) {
      const errorText = await res.text();
      throw new Error(`LLM API Error: ${errorText}`);
    }

    const data = await res.json();
    const output = data.choices?.[0]?.message?.content?.trim();
    return output || "⚠️ No code generated.";
  } catch (error: any) {
    console.error("❌ Error generating code:", error.message || error);
    throw error;
  }
}

// Optional: Run directly from CLI
if (process.argv.length > 2) {
  const inputPrompt = process.argv.slice(2).join(" ");
  generateCode(inputPrompt)
    .then((code) => console.log("\n✅ Generated Code:\n\n" + code))
    .catch((err) => console.error("❌ Generation failed:", err.message));
}
