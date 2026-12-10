export default function handler(req, res) {
  if (req.method !== "GET") return res.status(405).json({ error: "Method not allowed" });
  res.setHeader("Cache-Control", "no-store");
  return res.status(200).json({
    ok: true,
    app: "AL20 TikTok AI Auto Reply",
    aiConfigured: Boolean(process.env.OPENAI_API_KEY),
    databaseConfigured: Boolean(process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY),
    tiktokLiveEnabled: process.env.TIKTOK_LIVE_ENABLED === "true",
    liveReplyAvailable: false,
    note: "TikTok live reply adapter is intentionally disabled until the correct product, scopes, account authorization, and endpoint are verified."
  });
}