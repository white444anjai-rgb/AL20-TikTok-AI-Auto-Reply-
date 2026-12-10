export default function handler(req, res) {
  // Placeholder only. Do not invent or assume OAuth scopes/endpoints.
  // Configure this after confirming the exact TikTok product and approved scopes in the Developer portal.
  return res.status(501).json({
    ok: false,
    error: "TikTok OAuth belum diaktifkan.",
    next: "Konfirmasi produk TikTok yang aktif (Login Kit, Display API, atau TikTok API for Business) dan redirect URI yang disetujui."
  });
}
