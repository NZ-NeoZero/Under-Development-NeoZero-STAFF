/* ===== Efek bersama: logo, splash, salju, reveal, sorotan kursor ===== */
(() => {
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let n = 0;

  /* Logo NeoZero™ (SVG): cincin orbit berputar + huruf NZ bergradasi */
  const logo = c => {
    const i = 'nzg' + n++;
    return `<svg class="nzlogo ${c || ''}" viewBox="0 0 120 120" role="img" aria-label="Logo NeoZero™"><defs><linearGradient id="${i}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".55" stop-color="#7FD4FF"/><stop offset="1" stop-color="#2B8EDB"/></linearGradient></defs><circle cx="60" cy="60" r="55" fill="#0A2236"/><circle cx="60" cy="60" r="55" fill="none" stroke="url(#${i})" stroke-width="3"/><circle class="orb" cx="60" cy="60" r="55" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-dasharray="26 320"/><text class="tm" x="108" y="16" font-size="16" font-weight="800" fill="#7FD4FF" text-anchor="middle" font-family="Arial,sans-serif">™</text><g fill="none" stroke="url(#${i})" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"><polyline points="26,82 35,40 57,80 66,38"/><polyline points="68,40 94,40 70,80 98,80"/></g></svg>`;
  };
  const brand = document.querySelector('.brand');
  if (brand) brand.innerHTML = logo('sm') + '<span>NeoZero™</span>';
  document.querySelectorAll('[data-logo]').forEach(e => e.innerHTML = logo(e.dataset.logo));

  /* Splash intro (sekali per sesi) */
  let seen = false;
  try { seen = sessionStorage.getItem('nz-splash'); sessionStorage.setItem('nz-splash', '1'); } catch (e) {}
  if (!RM && !seen && document.querySelector('.hero')) {
    const sp = document.createElement('div');
    sp.id = 'splash';
    sp.innerHTML = logo('xl') + '<b>NEOZERO™</b><small class="slg"><span>Zero Latency,</span> <span>Zero Problem</span></small><span class="ldr"><u></u></span>';
    document.body.appendChild(sp);
    setTimeout(() => sp.classList.add('out'), 1400);
    setTimeout(() => sp.remove(), 2100);
  }

  /* Navigasi antar halaman: pilihan Beranda / Riset / Pesanan + tombol kembali */
  const file = location.pathname.split('/').pop() || 'index.html';
  const page = file.startsWith('riset') ? 'riset' : file.startsWith('pesanan') ? 'pesanan' : 'index';
  const MODES = [
    ['index', 'index.html', '🏠', 'Beranda', 'Beranda produk', 'Lihat produk, simulasi, dan uji suhu HP.'],
    ['riset', 'riset.html', '📊', 'Riset', 'Riset Produk', 'Data kuesioner, model bisnis, SWOT, dan rencana pengembangan.'],
    ['pesanan', 'pesanan.html', '🛒', 'Pesanan', 'Pesanan', 'Isi detail, cek ringkasan, lalu kirim pesanan.']
  ];
  const pill = m => '<a href="' + m[1] + '"' + (m[0] === page ? ' class="on" aria-current="page"' : '') + '><span>' + m[2] + '</span>' + m[3] + '</a>';
  const hd = document.querySelector('.nav');
  if (hd) {
    const sw = document.createElement('div'); sw.className = 'sw'; sw.innerHTML = MODES.map(pill).join('');
    const old = hd.querySelector(':scope > .btn');
    if (old) old.replaceWith(sw); else hd.appendChild(sw);
    if (page !== 'index') hd.insertAdjacentHTML('afterbegin', '<a class="navback" href="index.html" aria-label="Kembali ke Beranda">← <span>Kembali</span></a>');
  }
  const tb = document.createElement('div'); tb.className = 'tabbar'; tb.innerHTML = MODES.map(pill).join(''); document.body.appendChild(tb);
  document.querySelectorAll('[data-choose]').forEach(c => {
    const cards = MODES.filter(m => m[0] !== page).map(m => [m[1], m[2], m[4], m[5], 'Buka']);
    cards.push([page === 'index' ? '#suhu' : 'index.html#suhu', '🌡️', 'Lab Suhu', 'Uji dingin virtual dan bandingkan suhu HP sebelum dan sesudah.', 'Coba']);
    c.innerHTML = '<h2>' + (page === 'index' ? 'Mau ke mana dulu?' : 'Lanjut ke bagian lain') + '</h2><p class="lead">Pilih salah satu opsi di bawah.</p><div class="chs">' +
      cards.map(k => '<a class="chc" href="' + k[0] + '"><span class="ci">' + k[1] + '</span><b>' + k[2] + '</b><small>' + k[3] + '</small><em>' + k[4] + ' →</em></a>').join('') + '</div>';
  });

  /* Marquee */
  document.querySelectorAll('.marq div').forEach(d => d.innerHTML += d.innerHTML);

  /* Salju / partikel */
  if (!RM) document.querySelectorAll('[data-snow]').forEach(host => {
    const c = document.createElement('canvas'), x = c.getContext('2d'), P = [];
    c.className = 'snow'; host.prepend(c);
    let W, H;
    const rs = () => { W = c.width = host.offsetWidth; H = c.height = host.offsetHeight; };
    rs(); addEventListener('resize', rs);
    for (let i = 0; i < 44; i++) P.push({ x: Math.random() * 1200, y: Math.random() * 900, r: 1 + Math.random() * 2.6, v: .3 + Math.random() * .9, s: Math.random() * 6 });
    (function f() {
      x.clearRect(0, 0, W, H); x.fillStyle = host.dataset.snow;
      P.forEach(p => {
        p.y += p.v; p.s += .01; p.x += Math.sin(p.s) * .4;
        if (p.y > H) { p.y = -4; p.x = Math.random() * W; }
        x.globalAlpha = .65; x.beginPath(); x.arc(p.x % W, p.y, p.r, 0, 7); x.fill();
      });
      requestAnimationFrame(f);
    })();
  });

  /* Sorotan mengikuti kursor */
  document.querySelectorAll('.spot').forEach(s => s.addEventListener('mousemove', e => {
    const r = s.getBoundingClientRect();
    s.style.setProperty('--mx', (e.clientX - r.left) + 'px');
    s.style.setProperty('--my', (e.clientY - r.top) + 'px');
  }));

  /* Reveal saat scroll */
  const sel = 'section>h2,section>.lead,section>h3,.cols>p,.kpi,.card,.quotes>*,.recs>*,.checks>*,.eco>*,.gal>*,.qbox,.tp,.info,details,.warn,.flips>*,.lab-grid>*,.hbrand';
  const items = document.querySelectorAll(sel);
  if (RM || !('IntersectionObserver' in window)) items.forEach(e => e.classList.add('in'));
  else {
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.add('in'); io.unobserve(e.target);
      setTimeout(() => e.target.style.removeProperty('--d'), 1600);
    }), { threshold: .12, rootMargin: '0px 0px -6% 0px' });
    items.forEach(e => {
      const i = [...e.parentNode.children].indexOf(e);
      e.style.setProperty('--d', Math.min(i * .07, .5) + 's');
      e.classList.add('rv'); io.observe(e);
    });
  }

  /* Ikon besar samar di sudut tiap bagian (mengisi ruang kosong) */
  const WM = { tentang: '🧊', fitur: '⭐', simulasi: '🔥', suhu: '🌡️', produk: '🔬', cocok: '🎯', game: '🎮', kuis: '🧠', faq: '💬', pesan: '🛒', ringkasan: '📊', survei: '👥', bmc: '🧩', swot: '⚖️', uji: '🧪', rencana: '🗺️', galeri: '🖼️', form: '🧾', cara: '🪜', qr: '📲', tanya: '💬' };
  Object.entries(WM).forEach(([id, e]) => {
    const sct = document.getElementById(id);
    if (sct) { const w = document.createElement('span'); w.className = 'wm'; w.setAttribute('aria-hidden', 'true'); w.textContent = e; sct.appendChild(w); }
  });

  /* Bayangan navigasi saat scroll */
  const nav = document.querySelector('.nav');
  addEventListener('scroll', () => nav && nav.classList.toggle('sc', scrollY > 30), { passive: true });
})();

/* Aplikasi terpasang (PWA): bisa di-install di Windows (Edge/Chrome) dan "Tambahkan ke layar utama" di HP */
if ('serviceWorker' in navigator && (location.protocol === 'https:' || ['localhost', '127.0.0.1'].includes(location.hostname))) {
  addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
}

/* Cadangan gambar: tetap tampil walau folder assets tidak ikut terunggah (mis. di GitHub Pages) */
(() => {
  const PH = 'data:image/svg+xml;utf8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300"><rect width="400" height="300" rx="24" fill="#0A2236"/><circle cx="200" cy="112" r="46" fill="none" stroke="#7FD4FF" stroke-width="5"/><text x="200" y="128" font-family="Arial" font-weight="800" font-size="42" fill="#7FD4FF" text-anchor="middle">NZ</text><text x="200" y="208" font-family="Arial" font-size="16" fill="#CFE6F7" text-anchor="middle">Gambar belum terunggah</text><text x="200" y="234" font-family="Arial" font-size="13" fill="#7FA6C4" text-anchor="middle">Pastikan folder assets ikut di-upload</text></svg>');
  let loader;
  const loadFb = () => loader || (loader = new Promise(res => { const s = document.createElement('script'); s.src = 'fallback-images.js'; s.onload = s.onerror = () => res(); document.head.appendChild(s); }));
  function fix(img) {
    const src = img.getAttribute('src') || '';
    if (src.startsWith('data:')) return;
    const name = src.split('?')[0].split('/').pop();
    if (img.dataset.fbn !== name) { img.dataset.fbn = name; img.dataset.fb = 0; }
    const n = +img.dataset.fb; img.dataset.fb = n + 1;
    if (n === 0 && /(^|\/)assets\//.test(src)) { img.src = name; return; }            // folder assets hilang: coba di folder utama
    if (n <= 1) {                                                                       // terakhir: pakai gambar cadangan bawaan
      loadFb().then(() => {
        const d = window.NZ_FALLBACK && window.NZ_FALLBACK[name];
        if (d) img.src = d; else { img.classList.add('img-broken'); img.src = PH; }
      });
      return;
    }
    img.classList.add('img-broken'); img.src = PH;
  }
  document.addEventListener('error', e => { if (e.target && e.target.tagName === 'IMG') fix(e.target); }, true);
  document.querySelectorAll('img').forEach(i => { if (i.complete && i.naturalWidth === 0 && i.getAttribute('src')) fix(i); });
})();

/* Gambar rusak? (mis. folder assets tidak ikut ter-upload ke GitHub) -> pakai cadangan base64 dari imgdata.js */
(() => {
  let loading = null;
  const key = src => decodeURIComponent((src || '').split('?')[0].split('#')[0].split('/').pop());
  const fix = img => {
    const src = img.getAttribute('src');
    if (!src || src.startsWith('data:') || img.dataset.fb === src) return;
    img.dataset.fb = src;
    const go = () => { const d = window.NZ_IMG && window.NZ_IMG[key(src)]; if (d) img.src = d; };
    if (window.NZ_IMG) return go();
    if (!loading) loading = new Promise(r => { const s = document.createElement('script'); s.src = 'imgdata.js'; s.onload = r; s.onerror = r; document.head.appendChild(s); });
    loading.then(go);
  };
  document.addEventListener('error', e => { if (e.target && e.target.tagName === 'IMG') fix(e.target); }, true);
  const scan = () => document.querySelectorAll('img').forEach(i => { if (i.complete && i.naturalWidth === 0) fix(i); });
  scan(); addEventListener('load', scan);
})();

/* Peringatan untuk pengunjung HP: disarankan membuka di PC / laptop agar tampilan lebih rapi */
(() => {
  const ua = /Android.+Mobile|iPhone|iPod|Windows Phone|Mobile Safari|Opera Mini/i.test(navigator.userAgent);
  const small = matchMedia('(pointer:coarse)').matches && Math.min(screen.width, screen.height) <= 600;
  if (!(ua || small)) return;
  try { if (localStorage.getItem('nz-pcwarn') === 'off' || sessionStorage.getItem('nz-pcwarn')) return; } catch (e) {}
  const show = () => {
    const d = document.createElement('div');
    d.id = 'pcw'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true'); d.setAttribute('aria-labelledby', 'pcw-t');
    d.innerHTML = '<div class="pcw-card"><div class="pcw-ic"><span>📱</span><i>→</i><span>💻</span></div><h2 id="pcw-t">Lebih rapi di PC atau laptop</h2>' +
      '<p>Website NeoZero™ dirancang berformat lanskap dengan banyak grafik dan simulasi. Untuk tampilan yang lebih lengkap dan rapi, kami sarankan membukanya di PC atau laptop.</p>' +
      '<button class="btn" id="pcw-ok">📱 Lanjut di HP</button><button class="btn ghost" id="pcw-copy">🔗 Salin link untuk dibuka di PC</button>' +
      '<button class="pcw-off" id="pcw-off">Jangan ingatkan lagi</button><small id="pcw-msg" aria-live="polite"></small></div>';
    document.body.appendChild(d); document.documentElement.classList.add('pcw-open');
    const $ = id => d.querySelector('#' + id);
    const close = remember => {
      try { sessionStorage.setItem('nz-pcwarn', '1'); if (remember) localStorage.setItem('nz-pcwarn', 'off'); } catch (e) {}
      d.classList.add('out'); document.documentElement.classList.remove('pcw-open'); setTimeout(() => d.remove(), 300);
    };
    $('pcw-ok').onclick = () => close(false);
    $('pcw-off').onclick = () => close(true);
    $('pcw-copy').onclick = async () => {
      const url = location.href.split('#')[0];
      try { await navigator.clipboard.writeText(url); $('pcw-msg').textContent = '✅ Link disalin. Kirim ke PC lalu buka di browser.'; }
      catch (e) { const t = document.createElement('textarea'); t.value = url; document.body.appendChild(t); t.select(); try { document.execCommand('copy'); $('pcw-msg').textContent = '✅ Link disalin.'; } catch (x) { $('pcw-msg').textContent = url; } t.remove(); }
    };
    addEventListener('keydown', e => { if (e.key === 'Escape' && document.getElementById('pcw')) close(false); });
    $('pcw-ok').focus();
  };
  setTimeout(show, document.getElementById('splash') ? 2300 : 700);
})();
