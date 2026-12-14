const $ = id => document.getElementById(id);
const KEL = [['🔥', 'HP cepat panas'], ['📉', 'FPS turun / frame drop'], ['🎞️', 'Layar patah-patah'], ['👆', 'Sentuhan delay']];
let qty = 1; const pick = new Set();

KEL.forEach(([i, t]) => {
  const b = document.createElement('button');
  b.className = 'chip'; b.textContent = i + ' ' + t;
  b.onclick = () => { pick.has(t) ? pick.delete(t) : pick.add(t); b.classList.toggle('on', pick.has(t)); upd(); };
  $('o-k').appendChild(b);
});

let text = '';
function upd() {
  const nm = $('o-nm').value.trim(), hp = $('o-hp').value.trim(), g = $('o-g').value, n = $('o-n').value.trim(), kl = [...pick].join(', ');
  const rows = [['👤 Nama', nm || '-'], ['🔢 Jumlah', qty + ' unit'], ['📱 Tipe HP', hp || '-'], ['🎮 Game', g], ['🔥 Keluhan', kl || '-'], ['📝 Catatan', n || '-']];
  $('o-dl').innerHTML = rows.map(() => '<div><dt></dt><dd></dd></div>').join('');
  [...$('o-dl').children].forEach((d, i) => { d.children[0].textContent = rows[i][0]; d.children[1].textContent = rows[i][1]; });
  $('o-qv').textContent = qty;
  text = 'Halo NeoZero™! Saya mau pesan:\n• Nama: ' + (nm || '-') + '\n• Jumlah: ' + qty + ' unit NeoZero™ Cooler\n• Tipe HP: ' + (hp || '-') + '\n• Game utama: ' + g + '\n• Keluhan: ' + (kl || '-') + '\n• Catatan: ' + (n || '-') + '\nBoleh minta info harga dan stoknya?';
  $('o-send').href = orderHref(text);
  $('o-hint').textContent = ORDER_URL.includes('wa.me') ? 'Ringkasan ini otomatis terisi di chat saat kamu menekan Kirim pesanan.' : 'Link pemesanan tidak membawa pesan otomatis. Tekan Salin ringkasan, lalu tempel di chat.';
}
$('o-qm').onclick = () => { qty = Math.max(1, qty - 1); upd(); };
$('o-qp').onclick = () => { qty = Math.min(20, qty + 1); upd(); };
['o-nm', 'o-hp', 'o-n'].forEach(i => $(i).addEventListener('input', upd));
$('o-g').addEventListener('change', upd);
$('o-copy').onclick = async () => {
  try { await navigator.clipboard.writeText(text); $('o-toast').textContent = '✅ Ringkasan disalin. Tempel di chat.'; }
  catch (e) { $('o-toast').textContent = 'Salin manual: blok teks ringkasan di atas.'; }
};
upd();
