
document.querySelectorAll('[data-order]').forEach(a => {
  a.href = orderHref();
  a.target = '_blank';
  a.rel = 'noopener';
});

/* ---------- Simulator panas ---------- */
const $ = id => document.getElementById(id);
const mins = $('mins'), phone = $('phone'), coolBtn = $('cool');
let coolOn = false, timer = null, k = 1;

function update() {
  const m = +mins.value;
  const t = coolOn ? 32 + 6 * (1 - Math.exp(-m * k / 40)) : 32 + 17 * (1 - Math.exp(-m * k / 45));
  const fps = t <= 38 ? 60 : Math.max(22, Math.round(60 - (t - 38) * 3.6));

  $('minv').textContent = m;
  $('temp').textContent = t.toFixed(0);
  $('fps').textContent = fps; $('t2').textContent = t.toFixed(0) + '°C'; $('f2').textContent = fps; $('c2').textContent = coolOn ? 'ON' : 'OFF';
  $('bar').style.width = Math.round((fps / 60) * 100) + '%';
  phone.className = 'phone ' + (fps >= 55 ? 'ok' : fps >= 35 ? 'warn' : 'bad');
  phone.style.setProperty('--st', Math.round(fps * 1.6));
  phone.style.setProperty('--st2', Math.round(fps * 2.2));

  $('msg').textContent =
    fps >= 55 ? (coolOn ? 'NeoZero™ lagi kerja. HP tetap adem, FPS stabil.' : 'Aman dulu. HP masih adem, FPS stabil.')
    : fps >= 35 ? 'HP mulai panas. FPS turun dan layar mulai patah-patah.'
    : 'Throttling! FPS anjlok dan kontrol delay. Waktunya nyalain NeoZero™.';
}

coolBtn.addEventListener('click', () => {
  coolOn = !coolOn;
  coolBtn.setAttribute('aria-checked', coolOn);
  $('coolv').textContent = coolOn ? 'ON' : 'OFF';
  update();
});
mins.addEventListener('input', () => { stop(); update(); });

function stop() { clearInterval(timer); timer = null; $('auto').textContent = 'Mulai main'; }
$('auto').addEventListener('click', () => {
  if (timer) return stop();
  mins.value = 0; update();
  $('auto').textContent = 'Berhenti';
  timer = setInterval(() => {
    if (+mins.value >= 120) return stop();
    mins.value = +mins.value + 1; update();
  }, 70);
});
update();

/* ---------- Bedah produk (hotspot) ---------- */
const spots = [
  { x: 50.5, y: 11,   i: '📟', t: 'Display digital',        d: 'Display digital 3 digit di bagian atas bikin tampilan setup kamu makin keren.', c: ['🔢 3 digit', '📍 Bagian atas', '✨ Setup makin keren'] },
  { x: 49.5, y: 44.6, i: '🌀', t: 'Kipas dengan pelindung', d: 'Kipas besar dengan grill pelindung. Aliran udaranya membantu membuang panas, dan grill menjaga kipas tetap aman.', c: ['🛡️ Grill pelindung', '💨 Aliran udara', '🖐️ Aman dari jari'] },
  { x: 87.6, y: 71.4, i: '🔩', t: 'Baut penguat di 4 sudut', d: 'Dikunci dengan baut di keempat sudut, jadi rangka lebih kokoh dan nggak gampang goyah.', c: ['🔩 4 sudut', '🏗️ Rangka kokoh', '🔒 Tidak gampang goyah'] },
  { x: 59,   y: 86,   i: '🧊', t: 'Rangka logam bersirip',  d: 'Rangka logam bersirip membantu menyerap dan menyalurkan panas, lalu dibantu kipas untuk dibuang.', c: ['🧊 Logam bersirip', '🔥 Serap panas', '💨 Dibantu kipas'] }
];
const shot = $('shot');
const btns = spots.map((sp, i) => {
  const b = document.createElement('button');
  b.className = 'hs';
  b.style.setProperty('--x', sp.x + '%');
  b.style.setProperty('--y', sp.y + '%');
  b.setAttribute('aria-label', sp.t);
  b.addEventListener('click', () => pick(i));
  shot.appendChild(b);
  return b;
});
const itabs = spots.map((sp, i) => {
  const b = document.createElement('button');
  b.className = 'chip'; b.textContent = sp.i + ' ' + sp.t;
  b.onclick = () => pick(i); $('itabs').appendChild(b); return b;
});
function pick(i) {
  btns.forEach((b, j) => b.classList.toggle('on', i === j));
  itabs.forEach((b, j) => b.classList.toggle('on', i === j));
  $('iic').textContent = spots[i].i;
  $('it').textContent = spots[i].t;
  $('id').textContent = spots[i].d;
  $('itags').innerHTML = spots[i].c.map(x => '<li>' + x + '</li>').join('');
}
pick(0);

/* ---------- Efek tilt pada gambar hero ---------- */
const tilt = $('tilt');
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  tilt.addEventListener('mousemove', e => {
    const r = tilt.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    tilt.style.setProperty('--ry', (px * 14) + 'deg');
    tilt.style.setProperty('--rx', (-py * 14) + 'deg');
  });
  tilt.addEventListener('mouseleave', () => {
    tilt.style.setProperty('--rx', '0deg');
    tilt.style.setProperty('--ry', '0deg');
  });
}

/* ---------- Pilih game (laju panas) ---------- */
document.querySelectorAll('#games .chip').forEach(c => c.addEventListener('click', () => {
  document.querySelectorAll('#games .chip').forEach(x => x.classList.remove('on'));
  c.classList.add('on'); k = +c.dataset.k; update();
}));

/* ---------- Kartu fitur (flip) ---------- */
document.querySelectorAll('.flip').forEach(f => f.addEventListener('click', () => f.classList.toggle('on')));

/* ---------- Slider sebelum vs sesudah ---------- */
$('cmpr').addEventListener('input', e => $('cmp').style.setProperty('--p', e.target.value + '%'));

/* ---------- Tab: cocok buat siapa ---------- */
const who = [
  { i: '🏆', t: 'Push rank', d: 'Satu frame drop di momen krusial bisa mengubah hasil match. NeoZero™ membantu menjaga suhu HP supaya performanya lebih stabil sepanjang sesi push rank.', c: ['🎯 Fokus ke match', '📉 Minim frame drop', '🧊 Suhu terjaga'] },
  { i: '👥', t: 'Mabar maraton', d: 'Mabar berjam-jam bareng tim bikin HP kerja nonstop. Dengan bahan kuat dan tahan dipakai seharian, NeoZero™ siap menemani dari game pertama sampai terakhir.', c: ['⏱️ Tahan seharian', '🛡️ Bahan kokoh', '🎮 Main nonstop'] },
  { i: '🎥', t: 'Konten kreator & live', d: 'Rekam layar atau live streaming sambil main menambah beban HP. Suhu yang lebih terjaga membantu sesi kamu berjalan lebih mulus.', c: ['🎬 Rekam & live', '📡 Sesi panjang', '🧊 HP lebih adem'] },
  { i: '🌏', t: 'Game open world', d: 'Dunia luas dan grafis tinggi seperti Genshin Impact biasanya bikin HP cepat hangat. NeoZero™ membantu menjaga HP tetap nyaman dipakai.', c: ['🌸 Grafis tinggi', '🧭 Eksplor lama', '🌀 Kipas berpelindung'] }
];
const tabs = $('tabs');
who.forEach((w, i) => {
  const b = document.createElement('button');
  b.className = 'chip' + (i ? '' : ' on'); b.textContent = w.i + ' ' + w.t;
  b.onclick = () => {
    [...tabs.children].forEach(x => x.classList.remove('on')); b.classList.add('on');
    $('wt').textContent = w.t; $('wd').textContent = w.d; $('wi').textContent = w.i;
    $('wc').innerHTML = w.c.map(x => '<li>' + x + '</li>').join('');
  };
  tabs.appendChild(b);
});
tabs.firstChild.click();

/* ---------- Mini game ---------- */
let gt, gtemp, gscore, gleft;
function grender() {
  $('gtb').style.width = Math.min(gtemp, 100) + '%';
  $('gs').textContent = 'Skor: ' + gscore + '  ·  Sisa waktu: ' + Math.max(gleft, 0) + ' detik';
}
function gend(m) { clearInterval(gt); $('gs').textContent = m; $('gstart').textContent = 'Main lagi'; }
function spawn() {
  const b = document.createElement('button');
  b.className = 'tg'; b.textContent = '❄'; b.setAttribute('aria-label', 'Dinginkan HP');
  b.style.left = (8 + Math.random() * 84) + '%'; b.style.top = (12 + Math.random() * 76) + '%';
  b.onclick = () => { gscore++; gtemp = Math.max(0, gtemp - 9); b.remove(); grender(); };
  $('garena').appendChild(b); setTimeout(() => b.remove(), 1200);
}
$('gstart').addEventListener('click', () => {
  clearInterval(gt); $('garena').innerHTML = '';
  gtemp = 10; gscore = 0; gleft = 20; let tick = 0; grender();
  gt = setInterval(() => {
    tick++; gtemp += 0.7;
    if (tick % 7 === 0) spawn();
    if (tick % 10 === 0) gleft--;
    grender();
    if (gtemp >= 100) gend('HP overheat! Kamu kalah. Coba lagi dan jangan telat ngademin.');
    else if (gleft <= 0) gend('HP selamat sampai match selesai! Skor ' + gscore + '. Adem terus!');
  }, 100);
});

/* ---------- Kuis ---------- */
const qs = [
  { q: 'Seberapa sering kamu main game berat?', o: ['Sesekali', 'Hampir tiap hari', 'Maraton berjam-jam'] },
  { q: 'Gimana suhu HP kamu pas main?', o: ['Masih adem', 'Hangat', 'Panas banget'] },
  { q: 'Pernah FPS turun atau layar patah-patah?', o: ['Hampir nggak pernah', 'Kadang-kadang', 'Sering banget'] }
];
const res = [
  { r: 'Zona aman', d: 'HP kamu masih santai. Kalau mau main lebih tenang, NeoZero™ bisa jadi pencegahan sebelum masalah muncul.' },
  { r: 'Mulai hangat', d: 'Tanda-tandanya sudah ada. NeoZero™ cocok untuk menjaga performa sebelum FPS mulai turun.' },
  { r: 'Zona merah', d: 'HP kamu butuh pendingin sekarang. NeoZero™ dibuat untuk situasi persis seperti ini.' }
];
let qi = 0, qsum = 0;
function qshow() {
  const box = $('qbox'); box.innerHTML = '';
  if (qi < qs.length) {
    const h = document.createElement('h3'); h.textContent = (qi + 1) + '/' + qs.length + '  ' + qs[qi].q; box.appendChild(h);
    qs[qi].o.forEach((o, s) => {
      const b = document.createElement('button'); b.className = 'chip'; b.textContent = o;
      b.onclick = () => { qsum += s; qi++; qshow(); }; box.appendChild(b);
    });
  } else {
    const r = res[qsum <= 1 ? 0 : qsum <= 4 ? 1 : 2];
    box.innerHTML = '<h3></h3><p></p><a class="btn" target="_blank" rel="noopener">Pesan sekarang</a><button class="btn ghost">Ulangi kuis</button>';
    box.querySelector('h3').textContent = 'Hasil kamu: ' + r.r;
    box.querySelector('p').textContent = r.d;
    box.querySelector('a').href = orderHref('Halo NeoZero™! Hasil kuis saya: ' + r.r + '. Boleh minta info harga dan stoknya?');
    box.querySelector('button').onclick = () => { qi = 0; qsum = 0; qshow(); };
  }
}
qshow();

/* ---------- Formulir pesanan ---------- */
let qty = 1; const ob = $('orderBtn');
function oupd() {
  $('qv').textContent = qty;
  ob.href = orderHref('Halo NeoZero™! Saya mau pesan ' + qty + ' NeoZero™ Cooler. Tipe HP: ' + ($('phonetype').value || '-') + '. Game utama: ' + $('gamesel').value + '. Boleh minta info harga dan stoknya?');
}
$('qm').onclick = () => { qty = Math.max(1, qty - 1); oupd(); };
$('qp').onclick = () => { qty = Math.min(20, qty + 1); oupd(); };
$('phonetype').oninput = oupd; $('gamesel').onchange = oupd;
ob.target = '_blank'; ob.rel = 'noopener'; oupd();

/* ---------- Progress scroll ---------- */
addEventListener('scroll', () => {
  const e = document.documentElement;
  $('prog').style.width = (e.scrollTop / (e.scrollHeight - e.clientHeight) * 100) + '%';
}, { passive: true });

/* ---------- Lab suhu ---------- */
(() => {
  const TMIN = 20, TMAX = 56;
  const Tno = (t, a, l) => a + 4 + 14 * l * (1 - Math.exp(-t / 25));   // tanpa cooler (ilustrasi)
  const Tc  = (t, a, l) => a + 4 + 6 * l * (1 - Math.exp(-t / 18));    // dengan NeoZero™ (ilustrasi)
  const col = T => 'hsl(' + Math.max(0, Math.min(220, 220 - (T - 28) * 10)) + ' 92% 55%)';
  let on = true, timer = null, mode = 'sim', sim = [NaN, NaN];

  /* Termometer sebelum vs sesudah */
  const BP = T => Math.max(0, Math.min(100, (T - 24) / 32 * 100));
  const ST = T => T < 34 ? ['🧊 Dingin', '#7FD4FF'] : T < 40 ? ['😎 Hangat', '#6BE3A5'] : T < 45 ? ['🥵 Panas', '#FFB347'] : ['🔥 Kritis', '#FF5A3C'];
  function ba(b, a, tag) {
    const ok = !isNaN(b) && !isNaN(a);
    [['b', b], ['a', a]].forEach(([k, T]) => {
      const has = !isNaN(T), st = has ? ST(T) : ['--', '#9FC3E0'];
      $('ba-' + k).textContent = has ? T.toFixed(1) : '--';
      $('bp-' + k).style.setProperty('--p', has ? BP(T) + '%' : '0%');
      $('bs-' + k).textContent = st[0]; $('bs-' + k).style.background = st[1];
    });
    $('bd').textContent = ok ? (b >= a ? '−' : '+') + Math.abs(b - a).toFixed(1) + '°C' : '--';
    $('bdi').textContent = ok && b < a ? '📈' : '📉';
    $('bdt').textContent = ok ? (b >= a ? 'HP lebih adem dengan NeoZero™ ' : 'Suhu naik, cek kondisi ukur ') + tag : 'Isi dua angka suhu di atas';
  }
  const own = () => ba(parseFloat($('in-b').value), parseFloat($('in-a').value), '(angka kamu)');
  const refresh = () => mode === 'sim' ? ba(sim[0], sim[1], '(simulasi)') : own();
  function setMode(m) {
    mode = m;
    document.querySelectorAll('#bm .chip').forEach(x => x.classList.toggle('on', x.dataset.m === m));
    $('in-b').hidden = $('in-a').hidden = m !== 'own';
    refresh();
  }
  document.querySelectorAll('#bm .chip').forEach(x => x.onclick = () => setMode(x.dataset.m));
  ['in-b', 'in-a'].forEach(i => $(i).addEventListener('input', refresh));

  function chart(m, a, l) {
    const X = t => 46 + t / 60 * 580, Y = T => 226 - (T - TMIN) / (TMAX - TMIN) * 200;
    let s = '';
    for (let T = 20; T <= 55; T += 5) s += '<line x1="46" x2="626" y1="' + Y(T) + '" y2="' + Y(T) + '" stroke="#ffffff22"/><text x="38" y="' + (Y(T) + 4) + '" text-anchor="end" fill="#9FC3E0" font-size="11">' + T + '°</text>';
    s += '<line x1="46" x2="626" y1="' + Y(40) + '" y2="' + Y(40) + '" stroke="#FFB347" stroke-dasharray="6 6"/><text x="626" y="' + (Y(40) - 6) + '" text-anchor="end" fill="#FFB347" font-size="11">40°C</text>';
    for (let t = 0; t <= 60; t += 15) s += '<text x="' + X(t) + '" y="246" text-anchor="middle" fill="#9FC3E0" font-size="11">' + t + ' mnt</text>';
    const pts = f => { const p = []; for (let t = 0; t <= m; t++) p.push(X(t) + ',' + Y(f(t, a, l))); p.push(X(m) + ',' + Y(f(m, a, l))); return p.join(' '); };
    s += '<polyline points="' + pts(Tno) + '" fill="none" stroke="#FF5A3C" stroke-width="3"/><polyline points="' + pts(Tc) + '" fill="none" stroke="#4FB6F2" stroke-width="3"/>';
    s += '<circle cx="' + X(m) + '" cy="' + Y(Tno(m, a, l)) + '" r="5" fill="#FF5A3C"/><circle cx="' + X(m) + '" cy="' + Y(Tc(m, a, l)) + '" r="5" fill="#4FB6F2"/>';
    s += '<text x="56" y="18" fill="#FF8A70" font-size="12">— Tanpa cooler</text><text x="172" y="18" fill="#7FD4FF" font-size="12">— Dengan NeoZero™</text>';
    $('chart').innerHTML = s;
  }

  function draw() {
    const a = +$('amb').value, l = +$('load').value, m = +$('tmr').value;
    const hot = Tno(m, a, l), cool = Tc(m, a, l), T = on ? cool : hot;
    $('amb-v').textContent = a; $('tm').textContent = Math.floor(m);
    $('lt').textContent = T.toFixed(1);
    ['s1', 's2'].forEach(i => $(i).setAttribute('stop-color', col(T)));
    $('hb1').setAttribute('stop-color', col(T - 7)); $('hb2').setAttribute('stop-color', col(T - 15));
    $('h1').setAttribute('r', 48 + (T - 25) * 2); $('h2').setAttribute('r', 54 + (T - 25) * 1.8);
    const s = T < 34 ? ['Dingin', '#7FD4FF'] : T < 40 ? ['Hangat', '#6BE3A5'] : T < 45 ? ['Panas', '#FFB347'] : ['Kritis', '#FF5A3C'];
    $('lstat').textContent = s[0]; $('lstat').style.background = s[1];
    $('fan').classList.toggle('spin', on); $('fan').style.opacity = on ? 1 : .25;
    $('lres').textContent = 'Menit ' + Math.floor(m) + ': tanpa cooler ' + hot.toFixed(1) + '°C, dengan NeoZero™ ' + cool.toFixed(1) + '°C (selisih ' + (hot - cool).toFixed(1) + '°C, simulasi).';
    chart(m, a, l);
    sim = [hot, cool]; if (mode === 'sim') ba(hot, cool, '(simulasi)');
  }

  const stop = () => { clearInterval(timer); timer = null; $('lplay').textContent = '▶ Mulai uji'; };
  $('lplay').onclick = () => {
    if (timer) return stop();
    if (+$('tmr').value >= 60) $('tmr').value = 0;
    $('lplay').textContent = '❚❚ Jeda';
    timer = setInterval(() => {
      const v = +$('tmr').value + .5;
      $('tmr').value = Math.min(v, 60); draw();
      if (v >= 60) { clearInterval(timer); timer = null; $('lplay').textContent = '↻ Ulangi uji'; }
    }, 120);
  };
  $('tmr').addEventListener('input', () => { stop(); draw(); });
  $('amb').addEventListener('input', draw);
  $('load').addEventListener('change', draw);
  $('lcool').onclick = () => { on = !on; $('lcool').setAttribute('aria-checked', on); $('lcv').textContent = on ? 'ON' : 'OFF'; draw(); };
  document.querySelectorAll('#labtabs .chip').forEach(b => b.onclick = () => {
    document.querySelectorAll('#labtabs .chip').forEach(x => x.classList.toggle('on', x === b));
    $('tab-simu').hidden = b.dataset.t !== 'simu'; $('tab-real').hidden = b.dataset.t !== 'real';
  });

  /* Catat uji asli (tersimpan di browser) */
  const KEY = 'nz-uji'; let log = [];
  try { log = JSON.parse(localStorage.getItem(KEY) || '[]'); } catch (e) {}
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(log)); } catch (e) {} };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  function rdraw() {
    const o = $('r-out');
    if (!log.length) { o.innerHTML = '<p class="none">Belum ada data. Isi formulir lalu tekan “Hitung & simpan”.</p>'; return; }
    const av = log.reduce((s, r) => s + (r.b - r.c), 0) / log.length;
    o.innerHTML = '<div class="rsum">Rata-rata selisih: ' + av.toFixed(1) + '°C dari ' + log.length + ' uji (data input kamu sendiri).</div><div style="overflow-x:auto"><table class="rtab"><tr><th>HP</th><th>Menit</th><th>Awal</th><th>Tanpa</th><th>Dengan NZ</th><th>Selisih</th></tr>' +
      log.map(r => { const x = r.b - r.c; return '<tr><td>' + esc(r.hp) + '</td><td>' + r.m + '</td><td>' + r.a + '°</td><td>' + r.b + '°</td><td>' + r.c + '°</td><td><b>' + x.toFixed(1) + '°C</b><span class="bar2"><u style="--w:' + Math.max(0, Math.min(100, x / 20 * 100)) + '%"></u></span></td></tr>'; }).join('') + '</table></div>';
  }
  $('r-add').onclick = () => {
    const v = i => parseFloat($(i).value), hp = $('r-hp').value.trim() || 'HP tanpa nama';
    const a = v('r-0'), b = v('r-1'), c = v('r-2'), m = v('r-m');
    if ([a, b, c, m].some(isNaN)) { $('r-err').textContent = 'Lengkapi semua angka dulu ya.'; return; }
    $('r-err').textContent = c > b ? 'Catatan: suhu dengan NeoZero™ lebih tinggi dari tanpa cooler. Data tetap disimpan apa adanya.' : '';
    log.push({ hp, m, a, b, c }); save(); rdraw();
    $('in-b').value = b; $('in-a').value = c; setMode('own');
  };
  $('r-clr').onclick = () => { log = []; save(); rdraw(); };
  rdraw(); draw();
})();
