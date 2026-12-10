export default function handler(req, res) {
  // Intentionally fail-closed: no automated comments are sent from this starter.
  return res.status(501).json({
    ok: false,
    sent: false,
    error: "Pengiriman balasan TikTok dinonaktifkan.",
    reason: "Perlu endpoint resmi, izin yang disetujui, account authorization, token storage, duplicate protection, and compliance checks."
  });
}
