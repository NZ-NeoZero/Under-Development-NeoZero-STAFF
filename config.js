/* ============================================================
   PENGATURAN – ganti link pemesanan di sini (cukup 1 baris).
   Kalau link berisi "wa.me", pesan otomatis (jumlah, tipe HP, game)
   ikut terkirim. Untuk link lain, pembeli langsung diarahkan ke link itu.
   ============================================================ */
const ORDER_URL = 'https://wa.me/628815375386';
const ORDER_MSG = 'Halo NeoZero™! Saya mau pesan cooler. Boleh minta info harga dan stoknya?';
const orderHref = m => ORDER_URL.includes('wa.me') ? ORDER_URL + '?text=' + encodeURIComponent(m || ORDER_MSG) : ORDER_URL;
