const $ = id => document.getElementById(id);
const el = (t, c, h) => { const e = document.createElement(t); if (c) e.className = c; if (h != null) e.innerHTML = h; return e; };
const avg = a => a.reduce((s, x) => s + x, 0) / (a.length || 1);

/* ---------- KPI (animasi hitung) ---------- */
const kpis = [
  { v: 9, s: '', l: 'responden kuesioner, semuanya usia 18–24 tahun' },
  { v: 4, s: ' / 9', l: 'mengalami overheating setiap hari (44%)' },
  { v: 9, s: ' / 9', l: 'terganggu oleh performa turun atau lag saat HP panas' },
  { v: 7, s: ' / 9', l: 'memilih harga wajar Rp100.000–Rp175.000' }
];
kpis.forEach((k, ki) => {
  const d = el('div', 'kpi', '<i class="ki">' + ['👥', '🔥', '🐌', '💰'][ki] + '</i><b>0</b><span></span>');
  d.querySelector('span').textContent = k.l; $('kpis').appendChild(d);
  const b = d.querySelector('b'), t0 = performance.now();
  (function step(t) {
    const p = Math.min(1, (t - t0) / 900);
    b.textContent = Math.round(k.v * p) + (p === 1 ? k.s : '');
    if (p < 1) requestAnimationFrame(step);
  })(t0);
});

/* ---------- Dashboard survei dengan filter ---------- */
const FEAT = ['Pendinginan instan', 'Operasional hening', 'Dust filter', 'Indikator suhu digital', 'Material ramah lingkungan'];
const tally = (rs, fn) => {
  const m = {}; rs.forEach(r => fn(r).forEach(x => m[x] = (m[x] || 0) + 1));
  return Object.entries(m).map(([l, v]) => ({ l, v })).sort((a, b) => b.v - a.v);
};
const panels = [
  { t: 'Ketertarikan fitur (rata-rata 1–5)', avg: true, f: rs => FEAT.map((l, i) => ({ l, v: avg(rs.map(r => r.rate[i])) })).sort((a, b) => b.v - a.v) },
  { t: 'Kisaran harga yang dianggap wajar', f: rs => tally(rs, r => [r.price]) },
  { t: 'Platform belanja favorit', f: rs => tally(rs, r => [r.plat]) },
  { t: 'Pemicu keputusan membeli', f: rs => tally(rs, r => [r.fac]) },
  { t: 'Keluhan terhadap cooler yang ada', f: rs => tally(rs, r => r.cmp) },
  { t: 'Aktivitas yang bikin HP panas', f: rs => tally(rs, r => r.act) },
  { t: 'Pentingnya garansi resmi 12 bulan', f: rs => tally(rs, r => [r.war]) }
];
const groups = [
  { k: 'freq', t: 'Frekuensi overheating', o: ['Setiap hari', '3–4× / minggu', '1–2× / minggu'] },
  { k: 'exp', t: 'Pengalaman cooler', o: ['Belum pernah, tertarik', 'Pernah, lalu berhenti', 'Masih memakai'] }
];
const sel = { freq: null, exp: null };

groups.forEach(g => {
  const box = el('div', 'fg', '<small></small>');
  box.firstChild.textContent = (g.k === 'freq' ? '🌡️ ' : '🧊 ') + g.t;
  g.o.forEach(o => {
    const b = el('button', 'chip'); b.textContent = o;
    b.onclick = () => { sel[g.k] = sel[g.k] === o ? null : o; [...box.querySelectorAll('.chip')].forEach(x => x.classList.toggle('on', x.textContent === sel[g.k])); draw(); };
    box.appendChild(b);
  });
  $('filters').appendChild(box);
});

function draw() {
  const rs = DATA.filter(r => (!sel.freq || r.freq === sel.freq) && (!sel.exp || r.exp === sel.exp));
  $('count').textContent = rs.length ? 'Menampilkan ' + rs.length + ' dari ' + DATA.length + ' responden' : 'Tidak ada responden untuk kombinasi filter ini.';
  $('panels').innerHTML = '';
  if (!rs.length) return;
  panels.forEach((p, pi) => {
    const card = el('div', 'card', '<h4></h4>'); card.firstChild.textContent = ['⭐', '💰', '🛒', '🎯', '😤', '🔥', '🛡️'][pi] + ' ' + p.t;
    const items = p.f(rs);
    if (!items.length) card.appendChild(el('p', 'none', 'Tidak ada jawaban pada kelompok ini.'));
    items.forEach((it, i) => {
      const w = p.avg ? it.v / 5 : it.v / rs.length;
      const row = el('div', 'b' + (i === 0 ? ' top' : ''), '<span></span><i></i><em></em>');
      row.querySelector('span').textContent = it.l;
      row.querySelector('em').textContent = p.avg ? it.v.toFixed(2).replace('.', ',') : it.v + ' (' + Math.round(w * 100) + '%)';
      row.title = it.l;
      card.appendChild(row);
      requestAnimationFrame(() => requestAnimationFrame(() => row.querySelector('i').style.setProperty('--w', Math.round(w * 100) + '%')));
    });
    $('panels').appendChild(card);
  });
}
draw();

DATA.filter(r => r.saran && r.saran.length > 3).forEach(r => {
  const q = el('blockquote', '', '<span></span><small>Responden anonim</small>');
  q.firstChild.textContent = '💬 “' + r.saran + '”'; $('quotes').appendChild(q);
});

/* ---------- Business Model Canvas ---------- */
const bmc = [
  { a: 'kp', t: 'Key Partners', i: ['Pemasok komponen elektronik (fan, Peltier)', 'Distributor & retailer (toko elektronik)', 'Platform e-commerce (Shopee, Tokopedia, dll)', 'Influencer & content creator', 'Mitra logistik'] },
  { a: 'ka', t: 'Key Activities', i: ['Riset & pengembangan produk (R&D)', 'Produksi & quality control', 'Pemasaran digital', 'Layanan purna jual'] },
  { a: 'kr', t: 'Key Resources', i: ['Teknologi pendinginan (Peltier & turbo fan)', 'Tim ahli & SDM profesional', 'Merek NeoZero™ (NZ)', 'Infrastruktur digital'] },
  { a: 'vp', t: 'Value Propositions', i: ['Pendinginan instan hingga 15°C–25°C|Klaim konsep, belum teruji', 'Desain modern, ringan & portabel', 'Pengoperasian senyap (ultra-quiet)', 'Dilengkapi dust filter dan kontrol suhu cerdas'] },
  { a: 'cr', t: 'Customer Relationship', i: ['Pelayanan responsif', 'Garansi resmi 12 bulan', 'Konten edukasi & komunitas gamer'] },
  { a: 'ch', t: 'Channels', i: ['Marketplace (Shopee, Tokopedia, dll)', 'Situs resmi NeoZero™', 'Media sosial (Instagram, TikTok, YouTube)', 'Tech reviewer & influencer'] },
  { a: 'cs', t: 'Customer Segments', i: ['Gamers & pengguna HP performa tinggi', 'Mahasiswa & pelajar teknologi', 'Profesional kreatif (editor, desainer)', 'Pekerja WFH'] },
  { a: 'co', t: 'Cost Structure', i: ['Biaya produksi & bahan baku', 'Biaya R&D dan teknologi', 'Biaya pemasaran & iklan', 'Biaya operasional (gudang, logistik, SDM)'] },
  { a: 'rv', t: 'Revenue Stream', i: ['Penjualan unit cooler NeoZero™ (NZ)', 'Penjualan aksesori pendukung (dust filter, kabel, spare part)', 'Layanan purna jual & garansi'] }
];
const BI = { kp: '🤝', ka: '⚙️', kr: '🧰', vp: '💎', cr: '💬', ch: '📣', cs: '🎯', co: '💰', rv: '📈' };
const bks = bmc.map((b, n) => {
  const x = el('button', 'bk', '<span></span><small></small>');
  x.firstChild.textContent = BI[b.a] + ' ' + b.t; x.lastChild.textContent = b.i.length + ' poin'; x.style.gridArea = b.a;
  x.onclick = () => pickB(n); $('bmcg').appendChild(x); return x;
});
function pickB(n) {
  bks.forEach((x, j) => x.classList.toggle('on', j === n));
  const d = $('bmcd'); d.innerHTML = '<h4></h4><ul></ul>'; d.querySelector('h4').textContent = BI[bmc[n].a] + ' ' + bmc[n].t;
  bmc[n].i.forEach(s => {
    const [txt, flag] = s.split('|'); const li = el('li'); li.textContent = txt;
    if (flag) { const f = el('span', 'flag'); f.textContent = flag; li.appendChild(f); }
    d.querySelector('ul').appendChild(li);
  });
}
pickB(3);

/* ---------- SWOT & TOWS ---------- */
const swot = {
  S: ['Strengths (Kekuatan)', 'Konsep menggabungkan blower dan Peltier; fitur dust filter, sensor suhu, indikator digital, desain ergonomis, dan arah ramah lingkungan; masalah yang disasar relevan dengan responden.'],
  W: ['Weaknesses (Kelemahan)', 'Biaya dan kompleksitas produksi berpotensi tinggi; butuh adaptor/daya eksternal; ukuran, bobot, kebisingan, dan panas buangan perlu dioptimalkan; bukti kinerja teknis belum disertakan.'],
  O: ['Opportunities (Peluang)', 'Penggunaan smartphone untuk gaming dan kreasi konten; minat responden terhadap dust filter dan garansi; kanal e-commerce serta konten review/komparasi.'],
  T: ['Threats (Ancaman)', 'Kompetitor cooler generik berharga murah; produk tiruan; perubahan teknologi pendinginan ponsel; ekspektasi konsumen yang tinggi terhadap klaim pendinginan.']
};
const tows = {
  SO: ['S', 'O', 'Tonjolkan kombinasi pendinginan, dust filter, dan garansi melalui demonstrasi uji performa yang transparan.'],
  WO: ['W', 'O', 'Mulai dengan desain sederhana/compact dan validasi BOM untuk menekan biaya sebelum menambah fitur premium.'],
  ST: ['S', 'T', 'Bangun pembeda melalui kualitas, hasil pengujian, filter yang mudah dirawat, dan layanan purna jual.'],
  WT: ['W', 'T', 'Lakukan uji ketahanan, uji kompatibilitas, dan pengendalian kualitas sebelum produksi massal; hindari perang harga tanpa perhitungan margin.']
};
const sq = {};
Object.entries(swot).forEach(([k, [t, d]]) => {
  const c = el('div', 'sq', '<h4></h4><p></p>'); c.querySelector('h4').textContent = ({ S: '💪', W: '🩹', O: '🌟', T: '⚠️' })[k] + ' ' + t; c.querySelector('p').textContent = d;
  sq[k] = c; $('swotg').appendChild(c);
});
Object.entries(tows).forEach(([k, [a, b, d]]) => {
  const x = el('button', 'chip'); x.textContent = '🧭 Strategi ' + k;
  x.onclick = () => {
    [...$('tows').children].forEach(y => y.classList.toggle('on', y === x));
    Object.entries(sq).forEach(([q, c]) => { c.classList.toggle('hi', q === a || q === b); c.classList.toggle('dim', !(q === a || q === b)); });
    $('towd').textContent = k + ': ' + d;
  };
  $('tows').appendChild(x);
});
$('towd').textContent = 'Pilih salah satu strategi di atas.';

/* ---------- Uji teknis (checklist) ---------- */
const uji = [
  'Uji penurunan suhu pada beberapa tipe handphone, kondisi ruangan, tingkat baterai, dan beban aplikasi yang sama.',
  'Catat suhu awal, suhu setelah interval waktu tertentu, suhu lingkungan, daya listrik, dan tingkat kebisingan.',
  'Uji risiko kondensasi saat elemen Peltier bekerja pada suhu sangat rendah; pastikan tidak ada kelembapan yang membahayakan perangkat.',
  'Uji kestabilan penjepit/magnet, kompatibilitas ukuran ponsel, distribusi tekanan, dan kenyamanan genggaman.',
  'Uji debu pada filter, kemudahan lepas-pasang, serta ketahanan kipas dan kabel.',
  'Pastikan adaptor dan rangkaian listrik punya proteksi yang sesuai; lakukan pemeriksaan keselamatan sebelum dipasarkan.'
];
function meter() {
  const n = $('checks').querySelectorAll('input:checked').length;
  $('mbar').style.width = (n / uji.length * 100) + '%';
  $('mtxt').textContent = n + ' dari ' + uji.length + ' uji selesai' + (n === uji.length ? '. Semua uji lengkap: publikasikan hasil benchmark secara terbuka sebelum menyebut angka suhu.' : '.');
}
uji.forEach((u, ui) => {
  const l = el('label', 'ck', '<input type="checkbox"><span></span>'); l.querySelector('span').textContent = ['🌡️', '📝', '💧', '🧲', '🧹', '⚡'][ui] + ' ' + u;
  l.querySelector('input').onchange = e => { l.classList.toggle('on', e.target.checked); meter(); };
  $('checks').appendChild(l);
});
meter();

[['Blower / turbo fan ber-RPM tinggi', 'Mendorong aliran udara untuk membantu membuang panas.'],
 ['Pendinginan Peltier mini', 'Menambah kemampuan pendinginan aktif; perlu pengujian daya dan pengendalian kondensasi.'],
 ['Smart temperature sensor & indikator digital', 'Membantu memantau suhu dan mengatur operasi pendinginan.'],
 ['Dust filter lepas-pasang', 'Membantu menahan debu dan memudahkan pembersihan.'],
 ['Desain ultra-quiet dan ergonomis', 'Mengurangi gangguan suara serta meningkatkan kenyamanan penggunaan.'],
 ['Bodi/kemasan ramah lingkungan', 'Mengurangi plastik sekali pakai dan mendukung daur ulang.']
].forEach(([t, d]) => {
  const x = el('details', '', '<summary></summary><p></p>'); x.querySelector('summary').textContent = t; x.querySelector('p').textContent = d;
  $('feats').appendChild(x);
});
['Heatsink', 'Fan', 'Kabel tis', 'Solder', 'Jepitan', 'Copper', 'Baut', 'Dust cover', 'Pasta thermal', 'Lem thermal', 'Timah solder', 'Kabel plus, min, dan ground']
  .forEach(b => { const c = el('span', 'chip'); c.textContent = '🔧 ' + b; $('bahan').appendChild(c); });

/* ---------- Rencana 90 hari ---------- */
const ph = [
  ['Minggu 1–2', 2, 'Finalisasi kebutuhan pengguna, spesifikasi, desain, dan BOM.', 'Dokumen spesifikasi dan estimasi biaya.'],
  ['Minggu 3–6', 6, 'Pembuatan prototipe dan iterasi desain compact/filter.', 'Prototipe fungsional.'],
  ['Minggu 7–8', 8, 'Benchmark suhu, kebisingan, daya, kompatibilitas, dan ketahanan.', 'Laporan pengujian dan daftar perbaikan.'],
  ['Minggu 9–10', 10, 'Uji coba pengguna terbatas dan survei kepuasan.', 'Masukan penggunaan nyata.'],
  ['Minggu 11–12', 12, 'Penetapan harga, materi pemasaran, garansi, dan persiapan penjualan awal.', 'Paket produk siap diuji pasar.']
];
const PHI = ['📝', '🔧', '🧪', '👥', '🚀'];
const pe = ph.map((p, pi) => { const x = el('div', 'ph'); x.textContent = PHI[pi] + ' ' + p[0]; $('phases').appendChild(x); return x; });
function wk() {
  const w = +$('wks').value; $('wk').textContent = w;
  const i = ph.findIndex(p => w <= p[1]);
  pe.forEach((x, j) => x.classList.toggle('on', j === i));
  $('phd').innerHTML = '<h4></h4><p><b>Aktivitas:</b> <span></span></p><p><b>Output:</b> <span></span></p>';
  const s = $('phd').querySelectorAll('span'), h = $('phd').querySelector('h4');
  h.textContent = PHI[i] + ' ' + ph[i][0]; s[0].textContent = ph[i][2]; s[1].textContent = ph[i][3];
}
$('wks').addEventListener('input', wk); wk();

/* ---------- Prioritas rekomendasi ---------- */
const recs = [
  ['Wajib', 'Buat prototipe yang compact, stabil, dan mudah dipasang.', 'Responden meminta ukuran lebih ringkas; portabilitas juga bagian dari kebutuhan.'],
  ['Wajib', 'Optimalkan pendinginan dan durasi kerja; publikasikan hasil benchmark.', 'Masalah utama adalah lag/performa turun dan pengguna ingin efek dingin tahan lama.'],
  ['Wajib', 'Rancang dust filter yang mudah dilepas dan dicuci.', 'Fitur dengan ketertarikan tertinggi (4,11 dari 5).'],
  ['Wajib', 'Jaga tingkat kebisingan dan suhu operasional aman.', 'Kebisingan disebut sebagai keluhan pada cooler yang pernah dipakai.'],
  ['Penting', 'Sediakan garansi resmi 12 bulan dan alur servis yang jelas.', 'Semua responden menilai garansi penting atau sangat penting.'],
  ['Penting', 'Uji harga pada beberapa paket fitur. Dokumen analisis menyarankan Rp150.000–Rp250.000.', 'Data survei: 7 dari 9 responden memilih Rp100.000–Rp175.000, jadi rentang uji sebaiknya mencakup angka ini.'],
  ['Pemasaran', 'Buat video komparasi suhu dan kerja sama dengan tech reviewer.', 'Review influencer (5) dan video komparasi suhu (3) adalah pemicu keputusan teratas.']
];
let rf = 'Semua';
function drawRecs() {
  $('recs').innerHTML = '';
  recs.filter(r => rf === 'Semua' || r[0] === rf).forEach(r => {
    const d = el('div', 'rec', '<span></span><b></b><small></small>');
    d.querySelector('span').textContent = ({ Wajib: '🔥', Penting: '⭐', Pemasaran: '📣' })[r[0]] + ' ' + r[0]; d.querySelector('b').textContent = r[1]; d.querySelector('small').textContent = r[2];
    $('recs').appendChild(d);
  });
}
['Semua', 'Wajib', 'Penting', 'Pemasaran'].forEach(f => {
  const b = el('button', 'chip' + (f === 'Semua' ? ' on' : '')); b.textContent = ({ Semua: '📋', Wajib: '🔥', Penting: '⭐', Pemasaran: '📣' })[f] + ' ' + f;
  b.onclick = () => { rf = f; [...$('pf').children].forEach(x => x.classList.toggle('on', x === b)); drawRecs(); };
  $('pf').appendChild(b);
});
drawRecs();

/* ---------- Visi jangka panjang ---------- */
const vis = {
  'Tahun 1': ['Peluncuran produk perdana NeoZero™ Pro-Cooler Series 1.', 'Target penjualan 5.000 unit di platform e-commerce.', 'Kemitraan brand awareness dengan 20+ tech reviewer dan creator gaming.'],
  'Tahun 2–3': ['Lini baru: cooler smartphone/tablet dan stand ergonomis tanpa kipas.', 'Distribusi ke toko fisik elektronik di kota-kota besar Indonesia.', 'Ekspansi awal ke Singapura, Malaysia, dan Vietnam.'],
  'Tahun 4–5': ['Menjadi market leader kategori handphone thermal solution di Asia Tenggara.', 'Ekosistem pendingin pintar berbasis IoT yang dipantau lewat aplikasi mobile.', 'Rantai pasok manufaktur 100% zero-carbon emission.']
};
Object.keys(vis).forEach((k, i) => {
  const b = el('button', 'chip' + (i ? '' : ' on')); b.textContent = ['🚀', '📈', '🌏'][i] + ' ' + k;
  b.onclick = () => {
    [...$('vt').children].forEach(x => x.classList.toggle('on', x === b));
    $('vd').innerHTML = '<h4></h4><ul></ul>'; $('vd').querySelector('h4').textContent = k + ' (target rencana bisnis)';
    vis[k].forEach(s => { const li = el('li'); li.textContent = s; $('vd').querySelector('ul').appendChild(li); });
  };
  $('vt').appendChild(b); if (!i) b.click();
});

/* ---------- Ramah lingkungan ---------- */
[['Bahan bodi', 'Campuran plastik daur ulang (recycled ABS) dan aluminium yang dapat didaur ulang kembali.'],
 ['Kemasan', 'Kardus daur ulang tanpa pembungkus plastik sekali pakai (plastic-free packaging).'],
 ['Program daur ulang', 'Unit cooler bekas diterima untuk diolah kembali, dengan imbalan voucher diskon pembelian unit baru.']
].forEach(([t, d]) => {
  const c = el('div', 'card', '<h4></h4><p></p>'); c.querySelector('h4').textContent = ({ 'Bahan bodi': '♻️', 'Kemasan': '📦', 'Program daur ulang': '🔄' })[t] + ' ' + t; c.querySelector('p').textContent = d; $('eco').appendChild(c);
});

/* ---------- Lightbox ---------- */
const lb = $('lb');
document.querySelectorAll('[data-img]').forEach(b => b.addEventListener('click', () => { lb.querySelector('img').src = b.dataset.img; lb.showModal(); }));
$('lbx').onclick = () => lb.close();
lb.addEventListener('click', e => { if (e.target === lb) lb.close(); });

/* ---------- Scrollspy & progress ---------- */
const links = [...document.querySelectorAll('#spy a')];
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) links.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id));
}), { rootMargin: '-40% 0px -55% 0px' });
document.querySelectorAll('main section').forEach(s => io.observe(s));
addEventListener('scroll', () => {
  const e = document.documentElement;
  $('prog').style.width = (e.scrollTop / (e.scrollHeight - e.clientHeight) * 100) + '%';
}, { passive: true });
