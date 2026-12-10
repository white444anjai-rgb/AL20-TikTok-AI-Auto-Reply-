import OpenAI from "openai";

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });
  const { comment, tone = "natural" } = req.body || {};
  if (typeof comment !== "string" || !comment.trim() || comment.length > 2000) {
    return res.status(400).json({ error: "Komentar wajib diisi dan maksimal 2000 karakter." });
  }
  if (!process.env.OPENAI_API_KEY) {
    return res.status(503).json({ error: "OPENAI_API_KEY belum diatur di Vercel Environment Variables." });
  }
  try {
    const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    const style = ({natural:"natural, santai, seperti pengguna TikTok Indonesia",friendly:"ramah dan sopan",short:"singkat, langsung, maksimal satu kalimat"})[tone] || "natural";
    const result = await client.chat.completions.create({
      model: process.env.OPENAI_MODEL || "gpt-4o-mini",
      temperature: 0.7,
      max_tokens: 120,
      messages: [
        { role: "system", content: "Kamu adalah asisten balasan komentar TikTok bernama AL20. Buat satu balasan dalam bahasa Indonesia yang relevan dengan komentar, tidak mengaku sebagai manusia, tidak mengarang fakta, tidak kasar, tidak meminta data pribadi, dan tidak menyebut bahwa kamu AI kecuali ditanya. Jika komentar ambigu, berikan jawaban singkat yang meminta konteks. Gaya: " + style + ". Keluarkan hanya teks balasan." },
        { role: "user", content: comment.trim() }
      ]
    });
    const reply = result.choices?.[0]?.message?.content?.trim();
    if (!reply) throw new Error("AI tidak menghasilkan balasan.");
    return res.status(200).json({ ok: true, reply });
  } catch (error) {
    console.error("AI reply error:", error.message);
    return res.status(502).json({ error: "AI gagal memproses komentar. Periksa konfigurasi API dan coba lagi." });
  }
}
