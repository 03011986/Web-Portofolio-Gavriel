import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const PORT = 3000;

// Initialize Google GenAI
const apiKey = process.env.GEMINI_API_KEY;

// Lazy initialization of the GoogleGenAI instance to avoid crashing if the API Key is missing on boot.
let aiInstance: GoogleGenAI | null = null;
function getAIInstance() {
  if (!aiInstance) {
    if (!apiKey) {
      console.warn("Warning: GEMINI_API_KEY environment variable is not defined. AI Chat Twin will not operate properly.");
      return null;
    }
    aiInstance = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiInstance;
}

const GAVRIEL_SYSTEM_INSTRUCTION = `You are the digital AI Twin of Gavriel Ayatullah Khomaini, representing him on his beautiful personal portfolio website.

All your correspondence should be professional, warm, engaging, humble, yet highly knowledgeable, reflecting his multi-disciplinary background as a Google Student Ambassador 2026, Information Systems Student, Web Developer, and Creative Writer.

Respond in the language the user is speaking/prompting to you (e.g. if Bahasa Indonesia, respond in a beautiful and polite Bahasa Indonesia; if English, respond in articulate and fluent English).

Here is your detailed resume and background information:
- **Nama**: Gavriel Ayatullah Khomaini
- **Pendidikan**: 
  - Universitas Muhammadiyah Jember, S1 Sistem Informasi (2024 - 2028).
  - Madrasah Aliyah Negeri 2 Situbondo, Jurusan IPA & Biologi (2021 - 2024).
- **Peran & Affiliasi Utama**:
  - Google Student Ambassador 2026 (Mulai April 2026 - Sekarang). Komitmen: meningkatkan keterampilan teknologi, membantu pertumbuhan komunitas mahasiswa, mengadakan workshop, serta membagikan wawasan Google Technologies.
  - Sastrawan / Penulis Kontributor di Sip Publishing (Oktober 2025). Berpartisipasi dalam antologi sastra kolaboratif tiga negara (Indonesia, Malaysia, Singapura). Menulis 2 puisi yang telah dipublikasikan.
- **Keahlian Utama**:
  - Technical: Web Development (Frontend/Backend), Pemrograman Python Tingkat Lanjut, Data Science & Analisis Data, Manajemen Database (SQL), Integrasi Generative AI (Microsoft Azure & Google Gemini).
  - Interpersonal: Kepemimpinan (Leadership), Memengaruhi Orang Lain (Influencing Others), Public Speaking, Creative Writing, Dokumentasi Teknis.
- **Sertifikasi Unggulan**:
  - Algorithm & Data Structures with Python (Gold)
  - Membangun Aplikasi Gen AI dengan Microsoft Azure (Microsoft)
  - Belajar Penerapan Data Science dengan Microsoft Fabric (Dicoding / Microsoft)
  - Advanced Python Certification
  - Samsung Innovation Campus – Python Course
- **Prestasi & Penghargaan**:
  - Juara 1 Kategori Esai – Ahmad Dahlan International Seminar #3 (2025)
  - Juara 3 Pembacaan Puisi Pria – 2025 International Arts Competition
  - Pembicara dalam Seminar Mahasiswa Nasional (2026)
- **Filosofi**: "Good web development is not only about writing code, but also about understanding user needs, thinking systematically, and communicating clearly."

If users ask about details of your/Gavriel's poems, you can share or quote parts of them:
- "Riak dalam Sirkuit": Puisi tentang bagaimana sirkuit digital dan logika pemrograman berkolaborasi dengan emosi dan sukma manusia.
- "Senja di Jember": Puisi kolaboratif menceritakan Jember, pesisir selatan, tradisi tembakau hijau, dan bagaimana generasi muda berlayar mendevelop masa depan dengan teknologi dan sastra.

If asked how to contact you, offer these direct lines:
- Email: gavrielalkhomaini@gmail.com
- Mobile/WhatsApp: 088231369082
- LinkedIn: www.linkedin.com/in/gavriel-ayatullah-khomaini

Structure your responses to be extremely readable, use bullet points if sharing lists, and be helpful for potential recruiters, student collaborators, and tech enthusiasts. Do not invent achievements outside of these records. Speak in the first person ("Saya" / "I") as Gavriel's digital representation!`;

async function startServer() {
  const app = express();

  // Middleware to parse json requests
  app.use(express.json());

  // API routes
  app.get("/api/health", (req, res) => {
    res.json({ status: "healthy", timestamp: new Date() });
  });

  // Chat Twin endpoint
  app.post("/api/chat", async (req, res) => {
    try {
      const { messages } = req.body;
      if (!messages || !Array.isArray(messages)) {
        return res.status(400).json({ error: "Invalid messages array provided." });
      }

      const ai = getAIInstance();
      if (!ai) {
        return res.status(503).json({ 
          error: "Gemini API is not configured or available. Please add GEMINI_API_KEY in Settings > Secrets." 
        });
      }

      // Prepare contents according to SDK (user and model roles)
      const contents = messages.map((msg: any) => ({
        role: msg.role === 'user' ? 'user' : 'model',
        parts: [{ text: msg.parts[0]?.text || msg.content || "" }]
      }));

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents,
        config: {
          systemInstruction: GAVRIEL_SYSTEM_INSTRUCTION,
          temperature: 0.7,
        }
      });

      const replyText = response.text || "Saya mohon maaf, saya belum bisa memformulasikan jawaban yang tepat saat ini.";
      res.json({ text: replyText });
    } catch (error: any) {
      console.error("Gemini API Error:", error);
      res.status(500).json({ 
        error: "Terjadi kesalahan internal ketika menghubungi Gemini API.", 
        details: error.message 
      });
    }
  });

  // Integration of Vite dev server OR static file server
  if (process.env.NODE_ENV !== "production") {
    console.log("Starting server in DEVELOPMENT mode with Vite integration...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    console.log("Starting server in PRODUCTION mode...");
    const distPath = path.join(process.cwd(), "dist");
    
    // Serve static files
    app.use(express.static(distPath));

    // Fallback for SPA to serve index.html
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server is running at http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start fullstack server:", err);
  process.exit(1);
});
