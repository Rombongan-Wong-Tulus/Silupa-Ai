import { answerFromLocalData, getDataContextForAI } from "./silupaAnalytics";

type AssistantSource = "gemini" | "local";

interface AssistantAnswer {
  answer: string;
  source: AssistantSource;
}

interface GeminiResponse {
  candidates?: Array<{
    content?: {
      parts?: Array<{
        text?: string;
      }>;
    };
  }>;
  error?: {
    message?: string;
  };
}

const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY as string | undefined;
const GEMINI_MODEL = (import.meta.env.VITE_GEMINI_MODEL as string | undefined) ?? "gemini-2.5-flash";

const systemInstruction = [
  "Kamu adalah Asisten AI SiLupa untuk tugas mata kuliah kecerdasan buatan.",
  "Jawab selalu dalam Bahasa Indonesia yang ringkas, jelas, dan berbasis data.",
  "Gunakan hanya data SiLupa yang diberikan. Jika data tidak cukup, katakan data belum tersedia.",
  "Jika menghitung rata-rata, total, peringkat, atau rekomendasi, jelaskan angka intinya.",
].join(" ");

export async function askSilupaAssistant(question: string): Promise<AssistantAnswer> {
  if (!GEMINI_API_KEY) {
    return {
      answer: answerFromLocalData(question),
      source: "local",
    };
  }

  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent?key=${GEMINI_API_KEY}`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        systemInstruction: {
          parts: [{ text: systemInstruction }],
        },
        contents: [
          {
            role: "user",
            parts: [
              {
                text: [
                  `Pertanyaan pengguna: ${question}`,
                  "Data SiLupa:",
                  JSON.stringify(getDataContextForAI(), null, 2),
                ].join("\n\n"),
              },
            ],
          },
        ],
        generationConfig: {
          temperature: 0.2,
          maxOutputTokens: 900,
        },
      }),
    },
  );

  const payload = (await response.json()) as GeminiResponse;

  if (!response.ok) {
    const message = payload.error?.message ?? "Gemini API belum bisa dihubungi.";
    return {
      answer: `${answerFromLocalData(question)}\n\nCatatan: ${message}`,
      source: "local",
    };
  }

  const answer = payload.candidates?.[0]?.content?.parts?.map((part) => part.text ?? "").join("").trim();

  return {
    answer: answer || answerFromLocalData(question),
    source: answer ? "gemini" : "local",
  };
}
