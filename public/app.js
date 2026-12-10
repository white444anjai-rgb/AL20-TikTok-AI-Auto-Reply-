const $ = (id) => document.getElementById(id);
let processed = 0;
const log = [];
function addLog(title, detail) {
  log.unshift({title, detail, time: new Date().toLocaleTimeString("id-ID")});
  $("activityList").innerHTML = log.map(x => `<div class="log-item">${escapeHtml(x.title)}<small>${escapeHtml(x.detail)} · ${x.time}</small></div>`).join("");
}
function escapeHtml(s) { return String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])); }

$("checkConfig").addEventListener("click", async () => {
  $("configResult").textContent = "Memeriksa server…";
  try {
    const r = await fetch("/api/health");
    const data = await r.json();
    $("configResult").textContent = data.ok ? `Server aktif. AI: ${data.aiConfigured ? "terkonfigurasi" : "belum ada API key"}. Database: ${data.databaseConfigured ? "terkonfigurasi" : "belum ada konfigurasi"}. TikTok live: ${data.tiktokLiveEnabled ? "diaktifkan" : "nonaktif (aman)"}.` : "Server belum siap.";
  } catch { $("configResult").textContent = "API belum berjalan. Deploy proyek atau jalankan vercel dev."; }
});
$("generate").addEventListener("click", async () => {
  const comment = $("commentInput").value.trim();
  if (!comment) { $("replyOutput").textContent = "Masukkan komentar terlebih dahulu."; return; }
  const btn = $("generate"); btn.disabled = true; btn.textContent = "Menganalisis…";
  try {
    const r = await fetch("/api/ai-reply", {method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({comment,tone:$("tone").value})});
    const data = await r.json();
    if (!r.ok) throw new Error(data.error || "Gagal membuat balasan.");
    $("replyOutput").textContent = data.reply;
    $("copyReply").disabled = false;
    processed++; $("processedCount").textContent = processed;
    addLog("Balasan AI dibuat", `Komentar: ${comment.slice(0,90)}`);
  } catch (e) {
    $("replyOutput").textContent = e.message;
    addLog("Gagal membuat balasan", e.message);
  } finally { btn.disabled = false; btn.textContent = "✧ Buat balasan AI"; }
});
$("copyReply").addEventListener("click", async () => {
  await navigator.clipboard.writeText($("replyOutput").textContent);
  $("copyReply").textContent = "Tersalin ✓";
  setTimeout(() => $("copyReply").textContent = "Salin balasan", 1300);
});
$("clearLog").addEventListener("click", () => { log.length = 0; $("activityList").textContent = "Belum ada aktivitas."; });
$("autoMode").addEventListener("change", e => {
  e.target.checked = false;
  addLog("Auto-reply belum diaktifkan", "Integrasi TikTok dan izin API resmi belum diverifikasi.");
  $("configResult").textContent = "Mode pengiriman tetap nonaktif sampai integrasi resmi selesai.";
});
