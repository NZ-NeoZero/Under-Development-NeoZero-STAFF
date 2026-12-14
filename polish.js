/* ===== Polish: ikon latar anti-tabrakan, jejak kursor, ledakan klik, kembali ke atas ===== */
(() => {
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const POOL = {
    ice:  ['❄️', '🧊', '☃️', '💎', '🌨️', '🥶', '💧', '🌬️', '✨', '⛄'],
    heat: ['🔥', '🌡️', '♨️', '🥵', '⚡', '☀️', '🧯', '💥'],
    game: ['🎮', '🕹️', '🏆', '🎯', '⚔️', '👾', '🎲', '🚀', '🛡️', '🎧'],
    tech: ['📱', '🔋', '🔌', '⚙️', '🔩', '🧲', '📟', '💻', '🛠️', '🧰', '🌀'],
    data: ['📊', '📈', '🧪', '🔬', '📝', '🧠', '📐', '🗂️', '💡', '🔍', '📌'],
    shop: ['🛒', '📦', '💬', '🎁', '⭐', '💰', '📲', '✅', '🏷️', '🎉']
  };
  const BY_ID = {
    simulasi: ['heat', 'ice'], suhu: ['heat', 'ice'], game: ['game', 'ice'], produk: ['tech', 'ice'], fitur: ['tech', 'ice'],
    tentang: ['ice', 'tech'], cocok: ['game', 'tech'], kuis: ['game', 'ice'], faq: ['shop', 'ice'], pesan: ['shop', 'ice'],
    pilih: ['ice', 'game', 'tech'], ringkasan: ['data', 'ice'], survei: ['data', 'tech'], bmc: ['data', 'shop'], swot: ['data', 'game'],
    uji: ['data', 'heat'], rencana: ['data', 'game'], galeri: ['tech', 'ice'], form: ['shop', 'tech'], cara: ['shop', 'ice'],
    qr: ['tech', 'shop'], tanya: ['shop', 'ice'], top: ['ice', 'shop']
  };
  const BY_CLASS = [['hero', ['ice', 'game']], ['choose', ['ice', 'game', 'tech']], ['cmpw', ['ice', 'heat']]];
  const themeOf = s => BY_ID[s.id] || (BY_CLASS.find(c => s.classList.contains(c[0])) || [0, ['ice', 'tech']])[1];

  const mul = a => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const hash = s => [...s].reduce((h, c) => Math.imul(h ^ c.charCodeAt(0), 16777619), 2166136261) >>> 0;
  const hit = (a, b) => a[0] < b[2] && a[2] > b[0] && a[1] < b[3] && a[3] > b[1];

  /* Elemen yang tidak boleh ditabrak ikon */
  const TXT = 'h1,h2,h3,h4,p,li,dt,dd,summary,small,blockquote,label,.lead';
  const CON = '.card,.kpi,.detail,.qbox,.tp,.info,.ocard,.osum,.qrc,.chc,.help,.steps>div,.bk,.sq,.ck,.rec,.mini,.warn,.ba,.thermo,details,table,.gal>*,button,a';
  const BLK = CON + ',img,svg,canvas,input,select,textarea,.phone,.cmp,.chart,.garena,.wm,.art,.bdg,.tilt,.hbrand,.faqg,.ogrid';   // .faqg/.ogrid: kartu sticky bergerak saat scroll

  const vis = e => e.offsetParent !== null || (e.getClientRects && e.getClientRects().length > 0);
  function off(el, sec) {               // posisi tanpa terpengaruh transform animasi
    let x = 0, y = 0, e = el;
    while (e && e !== sec) { if (e.offsetLeft === undefined) break; x += e.offsetLeft; y += e.offsetTop; e = e.offsetParent; }
    if (e === sec) return { x, y, w: el.offsetWidth, h: el.offsetHeight };
    const r = el.getBoundingClientRect(), s = sec.getBoundingClientRect();
    return { x: r.left - s.left, y: r.top - s.top, w: r.width, h: r.height };
  }
  function txt(el, sec) {               // kotak teks yang rapat (bukan selebar kontainer)
    const o = off(el, sec), rg = document.createRange(); rg.selectNodeContents(el);
    const rr = rg.getBoundingClientRect(); if (!rr.width) return o;
    const b = el.getBoundingClientRect(), s = sec.getBoundingClientRect();
    let x = rr.left - s.left + (o.x - (b.left - s.left)), w = rr.width;
    if (/^H[1-4]$/.test(el.tagName)) { x -= 80; w += 88; }   // lencana ikon di depan judul
    return { x, y: o.y, w, h: o.h };
  }

  function lay(sec) {
    if (!sec._bg) return;
    const W = sec.offsetWidth, H = sec.offsetHeight, G = 14, obs = [];
    const push = r => r && r.w > 0 && r.h > 0 && obs.push([r.x - G, r.y - G, r.x + r.w + G, r.y + r.h + G]);
    sec.querySelectorAll(TXT).forEach(e => {
      if (!vis(e)) return;
      const c = e.parentElement && e.parentElement.closest(CON);
      if (c && sec.contains(c)) return;
      push(txt(e, sec));
    });
    sec.querySelectorAll(BLK).forEach(e => {
      if (e.closest('.bgi') || e.classList.contains('snow') || !vis(e)) return;
      push(off(e, sec));
    });
    const rnd = mul(sec._seed), placed = [];
    sec._bg.forEach(it => {
      const s = it.size * 1.3; let ok = false;   // kotak emoji sebenarnya sedikit lebih besar dari font-size
      for (let t = 0; t < 90 && !ok; t++) {
        const x = 8 + rnd() * (W - s - 16), y = 8 + rnd() * (H - s - 16), B = [x, y, x + s, y + s];
        if (obs.some(o => hit(B, o)) || placed.some(p => hit(B, p))) continue;
        placed.push([x - 11, y - 11, x + s + 11, y + s + 11]);
        it.el.style.left = x + 'px'; it.el.style.top = y + 'px'; it.el.style.opacity = ''; ok = true;
      }
      if (!ok) it.el.style.opacity = '0';
    });
  }

  function init(sec) {
    if (sec._bg) return;
    const W = sec.offsetWidth, H = sec.offsetHeight; if (W < 200 || H < 200) return;
    const mob = innerWidth <= 860, rnd = mul(hash(sec.id || sec.className) + 7);
    const n = Math.max(6, Math.min(mob ? 14 : 26, Math.round(W * H / (mob ? 36000 : 26000))));
    const pool = themeOf(sec).flatMap(k => POOL[k]);
    for (let i = pool.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [pool[i], pool[j]] = [pool[j], pool[i]]; }
    sec._seed = hash(sec.id || sec.className) + 99; sec._bg = [];
    for (let i = 0; i < n; i++) {
      const size = Math.round((mob ? 20 : 26) + rnd() * (mob ? 16 : 26));
      const el = document.createElement('span'), ic = document.createElement('i');
      el.className = 'bgi'; el.setAttribute('aria-hidden', 'true'); el.style.fontSize = size + 'px'; el.style.opacity = '0';
      el.style.setProperty('--r', Math.round(rnd() * 50 - 25) + 'deg'); el.style.setProperty('--o', (.3 + rnd() * .25).toFixed(2));
      ic.style.setProperty('--d', (5 + rnd() * 4).toFixed(1) + 's'); ic.style.setProperty('--dl', '-' + (rnd() * 6).toFixed(1) + 's');
      ic.textContent = pool[i % pool.length]; el.appendChild(ic); sec.appendChild(el);
      sec._bg.push({ el, size });
    }
    lay(sec);
  }

  function boot() {
    const secs = [...document.querySelectorAll('main section')];
    secs.forEach(init);
    const ro = new ResizeObserver(es => es.forEach(e => { const s = e.target; clearTimeout(s._t); s._t = setTimeout(() => lay(s), 250); }));
    secs.forEach(s => ro.observe(s));
    const all = () => secs.forEach(lay);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(all);
    setTimeout(all, 2500);
  }
  document.readyState === 'complete' ? boot() : addEventListener('load', boot);

  /* Jejak serpihan es di kursor */
  if (!RM && matchMedia('(hover:hover)').matches) {
    let last = 0;
    addEventListener('mousemove', e => {
      const n = performance.now(); if (n - last < 90) return; last = n;
      const s = document.createElement('i'); s.className = 'spk'; s.textContent = ['❄', '✦', '✧'][Math.floor(Math.random() * 3)];
      s.style.left = e.clientX + 'px'; s.style.top = e.clientY + 'px'; s.style.setProperty('--dx', (Math.random() * 30 - 15) + 'px');
      document.body.appendChild(s); setTimeout(() => s.remove(), 900);
    }, { passive: true });
  }

  /* Ledakan kecil saat klik tombol / chip / kartu */
  if (!RM) addEventListener('click', e => {
    if (!e.target.closest('.btn,.chip,.bk,.flip,.hs,.sw a,.tabbar a,.chc,.switch')) return;
    for (let i = 0; i < 8; i++) {
      const p = document.createElement('i'), a = i / 8 * 6.283; p.className = 'bst'; p.textContent = ['❄', '✦', '💧'][i % 3];
      p.style.left = e.clientX + 'px'; p.style.top = e.clientY + 'px';
      p.style.setProperty('--x', Math.cos(a) * 46 + 'px'); p.style.setProperty('--y', Math.sin(a) * 46 + 'px');
      document.body.appendChild(p); setTimeout(() => p.remove(), 700);
    }
  });

  /* Tombol kembali ke atas */
  const up = document.createElement('button');
  up.className = 'totop'; up.setAttribute('aria-label', 'Kembali ke atas'); up.textContent = '↑';
  up.onclick = () => scrollTo({ top: 0, behavior: 'smooth' }); document.body.appendChild(up);
  addEventListener('scroll', () => up.classList.toggle('show', scrollY > 700), { passive: true });

  /* Transisi halus antar halaman */
  addEventListener('pageshow', () => document.body.classList.remove('leave'));
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href]');
    if (RM || !a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button || a.target === '_blank') return;
    const u = new URL(a.href, location.href);
    if (u.origin !== location.origin || !/\.html$/.test(u.pathname) || (u.pathname === location.pathname && u.hash)) return;
    e.preventDefault(); document.body.classList.add('leave'); setTimeout(() => { location.href = a.href; }, 240);
  });
})();
