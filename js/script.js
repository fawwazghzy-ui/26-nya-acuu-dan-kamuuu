/* 2026 NYA KITAA — buku cerita interaktif (slide). Data opsional ada di js/data.js */
(function () {
  'use strict';

  var NAMES = ['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'];
  var slugOf = function (i) { return NAMES[i].toLowerCase(); };
  var $ = function (id) { return document.getElementById(id); };
  var mq = function (q) { return !!(window.matchMedia && window.matchMedia(q).matches); };
  var reduce = mq('(prefers-reduced-motion: reduce)');
  var canHover = mq('(hover: hover) and (pointer: fine)');
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  var MISSING = '<div class="missing">Foto belum ditemukan ♡</div>';
  var stage = $('stage'), monthsNav = $('months');

  /* ===== DETEKSI FOTO OTOMATIS: assets/photos/<kunci>/1.jpg, 2.jpg, ... ===== */
  var EXTS = ['jpg', 'jpeg', 'png', 'webp', 'JPG', 'JPEG', 'PNG', 'WEBP'];
  var cache = {}, scanning = {}, lastExt = 'jpg';
  function metaOf(key, n) {
    var m = (typeof MEMORY_DATA !== 'undefined' && MEMORY_DATA[key]) || {};
    return (m && m[n]) || {};
  }
  function tryLoad(url) {
    return new Promise(function (ok) { var im = new Image(); im.onload = function () { ok(true); }; im.onerror = function () { ok(false); }; im.src = url; });
  }
  function findPhoto(key, n) {
    var order = [lastExt].concat(EXTS.filter(function (e) { return e !== lastExt; })), k = 0;
    function next() {
      if (k >= order.length) return Promise.resolve(null);
      var ext = order[k++], url = './assets/photos/' + key + '/' + n + '.' + ext;
      return tryLoad(url).then(function (ok) { if (ok) { lastExt = ext; return url; } return next(); });
    }
    return next();
  }
  function scan(key) {
    if (cache[key]) return Promise.resolve(cache[key]);
    if (scanning[key]) return scanning[key];
    var list = [], dd = (typeof DEFAULT_DATES !== 'undefined' && DEFAULT_DATES[key]) || '';
    function step(n) {
      if (n > 100) return Promise.resolve();
      return findPhoto(key, n).then(function (url) {
        if (!url) return;
        var m = metaOf(key, n);
        list.push({ n: n, src: m.src || url, title: m.title || '', date: m.date || dd, time: m.time || '', place: m.place || '', story: m.story || '' });
        return step(n + 1);
      });
    }
    scanning[key] = step(1).then(function () { cache[key] = list; delete scanning[key]; return list; });
    return scanning[key];
  }
  var photos = function (key) { return cache[key] || []; };

    /* ==========================================================
     EFEK: ping (cincin) + ledakan hati/bintang saat klik
     ========================================================== */
  var fx = document.createElement('div');
  fx.className = 'fx';
  fx.setAttribute('aria-hidden', 'true');
  document.body.appendChild(fx);

  function ring(x, y, color) {
    var r = document.createElement('i');
    r.className = 'ring';
    r.style.left = x + 'px'; r.style.top = y + 'px'; r.style.borderColor = color;
    fx.appendChild(r);
    var a = r.animate(
      [{ transform: 'scale(.2)', opacity: 0.95, filter: 'blur(0px)' },
       { transform: 'scale(4.8)', opacity: 0, filter: 'blur(3px)' }],
      { duration: 850, easing: 'cubic-bezier(.12,.7,.2,1)', fill: 'forwards' });
    a.onfinish = function () { r.remove(); };
  }
  var GLYPHS = ['♡', '♥', '✦', '✿', '✧'], COLORS = ['#f5a6c1', '#8abbd9', '#ffc978', '#e78eaa'];
  function burst(x, y, n) {
    for (var i = 0; i < n; i++) {
      var s = document.createElement('span');
      s.className = 'p';
      s.textContent = GLYPHS[(Math.random() * GLYPHS.length) | 0];
      s.style.color = COLORS[(Math.random() * COLORS.length) | 0];
      s.style.left = x + 'px'; s.style.top = y + 'px';
      s.style.fontSize = (14 + Math.random() * 14).toFixed(0) + 'px';
      fx.appendChild(s);
      var ang = Math.random() * Math.PI * 2, dist = 50 + Math.random() * 80;
      var dx = Math.cos(ang) * dist, dy = Math.sin(ang) * dist - 24, rot = (Math.random() - 0.5) * 140;
      (function (el, dx, dy, rot) {
        var a = el.animate([
          { transform: 'translate(0,0) scale(.3) rotate(0deg)', opacity: 1, filter: 'blur(0px)' },
          { transform: 'translate(' + dx + 'px,' + dy + 'px) scale(1.1) rotate(' + rot + 'deg)', opacity: 1, filter: 'blur(0px)', offset: 0.55 },
          { transform: 'translate(' + dx * 1.12 + 'px,' + (dy + 40) + 'px) scale(.6) rotate(' + rot * 1.4 + 'deg)', opacity: 0, filter: 'blur(4px)' }
        ], { duration: 900 + Math.random() * 450, easing: 'cubic-bezier(.2,.7,.3,1)', fill: 'forwards' });
        a.onfinish = function () { el.remove(); };
      })(s, dx, dy, rot);
    }
  }
  if (!reduce) {
    document.addEventListener('pointerdown', function (e) {
      if (e.button > 0) return;
      ring(e.clientX, e.clientY, '#f5a6c1');
      setTimeout(function () { ring(e.clientX, e.clientY, '#8abbd9'); }, 130);
      if (e.target.closest && e.target.closest('button, .btn, .card')) burst(e.clientX, e.clientY, 8);
    }, { passive: true });
  }
  function pop(el) {   // efek "kenyal" kecil
    if (reduce || !el.animate) return;
    el.animate([{ transform: 'scale(.88)' }, { transform: 'scale(1.1)' }, { transform: 'scale(1)' }],
      { duration: 480, easing: 'cubic-bezier(.34,1.56,.64,1)' });
  }

  /* ----- Judul: huruf muncul satu-satu (blur → tajam), bisa "dicolek" ----- */
  function splitTitle() {
    var h = document.querySelector('.title');
    if (!h) return;
    h.setAttribute('aria-label', h.textContent.replace(/\s+/g, ' ').trim());
    var idx = 0;
    Array.prototype.slice.call(h.childNodes).forEach(function (n) {
      if (n.nodeType !== 3) return;
      var frag = document.createDocumentFragment();
      n.textContent.split('').forEach(function (ch) {
        var s = document.createElement('span');
        s.className = 'ch';
        s.setAttribute('aria-hidden', 'true');
        s.style.setProperty('--i', idx++);
        s.textContent = ch === ' ' ? '\u00A0' : ch;
        frag.appendChild(s);
      });
      h.replaceChild(frag, n);
    });
    h.addEventListener('animationend', function (e) {
      var t = e.target;
      if (!t.classList || !t.classList.contains('ch')) return;
      if (e.animationName === 'chIn') t.classList.add('done');
      else if (e.animationName === 'jig') t.classList.remove('jig');
    });
    if (canHover && !reduce) {
      h.addEventListener('pointerover', function (e) {
        var t = e.target;
        if (t.classList && t.classList.contains('ch') && t.classList.contains('done') && !t.classList.contains('jig')) t.classList.add('jig');
      });
    }
  }



  /* ===== Efek tambahan: konfeti ===== */
  var CONF = ['#f5a6c1', '#8abbd9', '#ffc978', '#ffe69a', '#e78eaa'];
  function confetti(n) {
    if (reduce || !fx.animate) return;
    for (var i = 0; i < n; i++) {
      var c = document.createElement('i');
      c.className = 'confetti';
      c.style.background = CONF[i % CONF.length];
      c.style.left = (Math.random() * 100) + 'vw';
      c.style.borderRadius = i % 3 ? '2px' : '50%';
      document.body.appendChild(c);
      var dx = (Math.random() - .5) * 160, dur = 2200 + Math.random() * 1800;
      (function (el, dx, dur) {
        var a = el.animate([{ transform: 'translate(0,-20px) rotate(0)', opacity: 1 },
          { transform: 'translate(' + dx + 'px,' + (innerHeight + 30) + 'px) rotate(' + (Math.random() * 900 - 450) + 'deg)', opacity: .9 }],
          { duration: dur, delay: Math.random() * 600, easing: 'cubic-bezier(.3,.5,.6,1)', fill: 'forwards' });
        a.onfinish = function () { el.remove(); };
      })(c, dx, dur);
    }
  }
  function centerOf(el) { var r = el.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }
  function celebrate(el, n) { var p = centerOf(el); if (!reduce) { burst(p[0], p[1], n || 16); ring(p[0], p[1], '#f5a6c1'); } }

  /* ===== Typewriter ===== */
  var tw = 0, twEl = null, twText = '';
  function finishType() { if (tw) { clearInterval(tw); tw = 0; if (twEl) { twEl.textContent = twText; twEl.classList.remove('typing'); } } }
  function typeInto(el, text, speed) {
    finishType();
    if (!el) return;
    if (reduce || !text) { el.textContent = text; return; }
    twEl = el; twText = text;
    var i = 0; el.textContent = ''; el.classList.add('typing');
    tw = setInterval(function () {
      i++; el.textContent = text.slice(0, i);
      if (i >= text.length) { clearInterval(tw); tw = 0; el.classList.remove('typing'); }
    }, speed || 26);
  }

  /* ===== Musik (satu <audio>) ===== */
  var audio = $('audio'), musicBtn = $('musicBtn'), musicLabel = $('musicLabel'), musicFail = false;
  function syncMusic() {
    var on = !audio.paused;
    musicBtn.setAttribute('aria-pressed', String(on));
    musicLabel.textContent = musicFail ? 'Lagu belum ditambahkan' : (on ? 'Lagu kita diputar' : 'Putar lagu kita');
    var w = stage.querySelector('.wave'), v = stage.querySelector('.vinyl'), pb = stage.querySelector('[data-act="play"]');
    if (w) w.classList.toggle('on', on);
    if (v) v.classList.toggle('spin', on);
    if (pb) pb.textContent = on ? '❚❚ Pause' : '▶ Play';
  }
  function toggleMusic() {
    if (!audio.paused) { audio.pause(); return; }
    musicFail = false;
    audio.play().catch(function () { musicFail = true; syncMusic(); });
  }
  audio.addEventListener('play', syncMusic);
  audio.addEventListener('pause', syncMusic);
  audio.addEventListener('error', function () { musicFail = true; syncMusic(); });
  musicBtn.addEventListener('click', toggleMusic);

  /* ===== Struktur halaman (urutan sesuai alur) ===== */
  var S = [
    { k: 'open', label: 'Pembuka' },
    { k: 'song', label: 'Our Special Song' },
    { k: 'month', i: 0, mi: 0, nx: 'Lanjut ke Februari →' },
    { k: 'month', i: 1, mi: 1, nx: 'tebakk selanjutnyaa ada apa yaaa' },
    { k: 'anniv', mi: 2, label: 'Anniversary', nx: 'Lanjut ke kenangan Maret →' },
    { k: 'month', i: 2, mi: 2, nx: 'Lanjut ke April →' },
    { k: 'month', i: 3, mi: 3, nx: 'Lanjut ke Mei →' },
    { k: 'month', i: 4, mi: 4, nx: 'Lanjut ke Juni →' },
    { k: 'month', i: 5, mi: 5, nx: 'Lanjut ke ulang tahun Sanah →' },
    { k: 'bday', mi: 6, label: 'Juli · Ulang Tahun', nx: 'Lanjut ke cerita Agustus →' },
    { k: 'month', i: 7, mi: 7, nx: 'Lanjut ke 21 Agustus →' },
    { k: 'ldr', mi: 7, label: 'LDR 21 Agustus', nx: 'Lanjutkan cerita kita →' },
    { k: 'pap', i: 8, mi: 8, nx: 'Lanjut ke Oktober →' },
    { k: 'pap', i: 9, mi: 9, nx: 'Lanjut ke November →' },
    { k: 'pap', i: 10, mi: 10, nx: 'Lanjut ke Desember →' },
    { k: 'pap', i: 11, mi: 11, nx: 'Lanjut ke penutup →' },
    { k: 'end', label: 'Penutup' }
  ];
  var cur = 0, sub = 0, solved = false;
  S.forEach(function (s) { if (s.i != null) s.label = NAMES[s.i]; });
  var OWN = { sanah: 'SANAH ♡', fawwaz: 'FAWWAZ ♡' };

  function keysOf(s) {
    if (s.k === 'month') return [slugOf(s.i)];
    if (s.k === 'anniv') return ['jadian'];
    if (s.k === 'bday') return ['juli'];
    if (s.k === 'pap') return [slugOf(s.i) + '/sanah', slugOf(s.i) + '/fawwaz'];
    return [];
  }
  function stepsOf(s) {
    var ph = function (key) {
      var l = photos(key);
      return l.length ? l.map(function (p, j) { return { t: 'photo', key: key, p: p, j: j, n: l.length }; }) : [{ t: 'empty', key: key }];
    };
    if (s.k === 'month') { var key = slugOf(s.i), l = photos(key); return [{ t: 'cover' }].concat(l.length ? ph(key) : []); }
    if (s.k === 'anniv') return solved ? [{ t: 'cal' }].concat(ph('jadian')) : [{ t: 'cal' }];
    if (s.k === 'bday') return [{ t: 'bcover' }].concat(ph('juli'), [{ t: 'bmsg' }]);
    if (s.k === 'pap') return s.owner ? [{ t: 'choose' }].concat(ph(slugOf(s.i) + '/' + s.owner), [{ t: 'aend' }]) : [{ t: 'choose' }];
    return [{ t: s.k }];
  }

  /* ===== Tampilan ===== */
  function calHTML(m, pick, mark, cls) {
    var first = new Date(2026, m, 1).getDay(), days = new Date(2026, m + 1, 0).getDate();
    var h = '<div class="cal ' + (cls || '') + '"><div class="cal-top">' + NAMES[m] + ' 2026</div><div class="cal-grid">';
    ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'].forEach(function (d) { h += '<span class="dw">' + d + '</span>'; });
    for (var b = 0; b < first; b++) h += '<span></span>';
    for (var d = 1; d <= days; d++) {
      h += pick ? '<button type="button" data-act="day" data-d="' + d + '" aria-label="Tanggal ' + d + '">' + d + '</button>'
                : '<span class="' + (d === mark ? 'mark' : '') + '">' + d + '</span>';
    }
    return h + '</div></div>';
  }
  function nextBtn(s, cls) { return '<button type="button" class="btn ' + (cls || '') + '" data-act="next">' + esc(s.nx) + '</button>'; }
  function backBtn(label) { return '<button type="button" class="btn alt sm" data-act="back">' + label + '</button>'; }
  /* Pertama kali selesai satu album → ajak buka album satunya; kalau sudah dibuka dua-duanya → lanjut bulan berikutnya */
  function otherBtn(s) {
    var oth = s.owner === 'sanah' ? 'fawwaz' : 'sanah';
    if (s.seen && s.seen[oth]) return nextBtn(s, '');
    return '<button type="button" class="btn" data-act="album" data-o="' + oth + '">Yukk liatt punya ' + oth + '</button>';
  }
  function isLast(s, st, idx) { return idx === st.length - 1; }

  function photoHTML(s, st, idx, st1) {
    var p = st1.p, isPap = s.k === 'pap', isB = s.k === 'bday', own = isPap ? s.owner : '';
    var where = isPap ? OWN[own] + ' · ' + NAMES[s.i] : isB ? 'Ulang tahun Sanah' : s.k === 'anniv' ? 'Anniversary' : NAMES[s.i];
    var when = [p.date || '2026', p.time, p.place].filter(Boolean).join(' · ');
    var label = p.title || (where + ' · foto ' + p.n);
    var last = st1.j === st1.n - 1, dots = '';
    if (st1.n <= 14) { for (var d = 0; d < st1.n; d++) dots += '<i class="' + (d === st1.j ? 'on' : '') + '"></i>'; }
    var acts = '';
    if (s.k === 'month') acts += backBtn('↺ Halaman bulan');
    if (isPap) acts += backBtn('← Pilihan album');
    if (s.k === 'month' && last) acts += nextBtn(s, '');
    if (s.k === 'anniv' && last) acts += nextBtn(s, '');
    return '<div class="pview"><p class="m-meta">' + esc(where) + ' · ' + esc(when) + '</p>' +
      '<figure class="polaroid" style="--r:' + (st1.j % 2 ? 1.6 : -1.6) + 'deg;margin:0"><div class="frame static"><img src="' + esc(p.src) + '" alt="' + esc(label) + '"></div></figure>' +
      '<div class="pcap">' + (p.title ? '<h3>' + esc(p.title) + '</h3>' : '') + '<p class="m-story" data-story="' + esc(p.story) + '"></p></div>' +
      '<div class="dots" aria-hidden="true">' + dots + '</div><p class="count">' + (st1.j + 1) + ' / ' + st1.n + '</p>' +
      (acts ? '<div class="actions">' + acts + '</div>' : '') + '</div>';
  }

  function balloons() {
    var cols = ['#f5a6c1', '#8abbd9', '#ffc978', '#fde3ec', '#ffe69a', '#e78eaa'], h = '<div class="balloons">';
    cols.forEach(function (c, i) {
      h += '<svg class="balloon" viewBox="0 0 44 70" style="left:' + (6 + i * 16) + '%;--d:' + (-i * 1.6) + 's;--x:' + (i % 2 ? 30 : -30) + 'px" data-act="pop" aria-hidden="true"><ellipse cx="22" cy="24" rx="18" ry="22" fill="' + c + '"/><path d="M22 46l-4 6h8z" fill="' + c + '"/><path d="M22 52q-6 8 0 16" fill="none" stroke="#b9b3ae" stroke-width="1.5"/><ellipse cx="15" cy="15" rx="4" ry="6" fill="#fff" opacity=".5"/></svg>';
    });
    return h + '</div>';
  }
  var CAKE = '<svg class="cake" id="cake" viewBox="0 0 120 120" data-act="blow" role="button" aria-label="Tiup lilin"><ellipse cx="60" cy="108" rx="52" ry="8" fill="#d7ebff"/><rect x="14" y="70" width="92" height="36" rx="8" fill="#fde3ec" stroke="#f5a6c1" stroke-width="2"/><path d="M14 80q8 8 15 0t15 0 15 0 15 0 15 0 17 0" fill="none" stroke="#fff" stroke-width="5"/><rect x="28" y="46" width="64" height="26" rx="7" fill="#ffe69a" stroke="#e3c06a" stroke-width="2"/><path d="M28 56q8 7 16 0t16 0 16 0 16 0" fill="none" stroke="#fff" stroke-width="4"/><g stroke="#8abbd9" stroke-width="5" stroke-linecap="round"><path d="M44 46V30"/><path d="M60 46V28"/><path d="M76 46V30"/></g><g fill="#ffc978"><path class="flame" d="M44 26q-5-6 0-12 5 6 0 12z"/><path class="flame" d="M60 24q-5-6 0-12 5 6 0 12z"/><path class="flame" d="M76 26q-5-6 0-12 5 6 0 12z"/></g><g fill="#7a4a35"><circle cx="46" cy="90" r="2"/><circle cx="74" cy="90" r="2"/></g><path d="M54 95q6 5 12 0" fill="none" stroke="#7a4a35" stroke-width="2" stroke-linecap="round"/></svg>';

  function viewOf(s, st, idx) {
    var t = st[idx], T = t.t;
    if (T === 'open') return '<div class="opening"><p class="kicker">couple memory archive</p><h1 class="title">2026 NYA<br>KITAA <span class="heart">♡</span></h1><p class="lead">Dua belas bulan, banyak cerita, dan satu perjalanan yang ingin kita simpan selamanya.</p><button class="btn" id="openBtn" type="button" data-act="next">Buka cerita kita ♡</button></div>';
    if (T === 'song') return '<p class="kicker">sebelum melihat kenangan</p><h2 class="title sm">Our Special Song ♡</h2><div class="vinyl" data-act="play" role="button" tabindex="0" aria-label="Putar atau jeda lagu">♪</div><div class="wave" aria-hidden="true">' + new Array(13).join('<i></i>').replace(/<i><\/i>/g, function () { return '<i style="animation-delay:' + (-Math.random()).toFixed(2) + 's"></i>'; }) + '</div><p class="hint">Musik tidak diputar otomatis — ketuk piringan atau tombol di bawah ♡</p><div class="actions"><button type="button" class="btn alt" data-act="play">▶ Play</button><button type="button" class="btn" data-act="next">Lanjut melihat kenangan ♡</button></div>';
    if (T === 'cover') {
      var n = photos(slugOf(s.i)).length;
      return '<div class="pile" aria-hidden="true"><b></b><b></b><b></b></div><p class="kicker">kenangan bulan ke-' + (s.i + 1) + ' dari 12</p><h2 class="month-title">' + NAMES[s.i] + '</h2><p class="month-sub">' + esc((typeof MONTH_SUBTITLES !== 'undefined' && MONTH_SUBTITLES[slugOf(s.i)]) || '') + '</p>' +
        (n ? '<p class="month-count">' + n + ' foto kenangan</p><button type="button" class="btn" data-act="next">Mulai lihat foto ♡</button>'
           : '<div class="empty"><b>Belum ada foto di bulan ' + NAMES[s.i] + ' ✿</b><p>Bagian ini masih menunggu cerita barunya.</p></div>' + nextBtn(s, 'alt'));
    }
    if (T === 'empty') return '<div class="empty"><b>Foto belum ditemukan ✿</b><p>Upload foto ke <code>assets/photos/' + esc(t.key) + '/</code> (1.jpg, 2.jpg, ...).</p></div><div class="actions">' + (s.k === 'pap' ? backBtn('← Pilihan album') : '') + (s.k === 'anniv' || s.k === 'bday' ? '' : '') + '</div>';
    if (T === 'photo') return photoHTML(s, st, idx, t);
    if (T === 'cal') {
      var msg = solved ? '<b class="yay">BENARRR!! ♡</b>YAPPP, 4 MARET 2026. Tanggal spesial yang jadi awal dari cerita kita. ♡' : '';
      return '<p class="kicker">anniversary special</p><h2 class="q">hayoo tanggal berapa kita jadian nihh?</h2>' + calHTML(2, true) + '<p class="calmsg" id="calMsg" aria-live="polite">' + msg + '</p><div class="actions" id="calAct">' + (solved ? '<button type="button" class="btn" data-act="next">Lihat kenangan hari itu →</button>' : '') + '</div>';
    }
    if (T === 'bcover') return balloons() + '<p class="kicker">special day</p><h2 class="title sm bday-title">SANAH\'S BIRTHDAY<br>— 18 JULY 2026 ♡</h2><div class="gcard" id="gcard" data-act="card" role="button" tabindex="0" aria-label="Buka kartu ucapan"><div class="inside">Happy Birthday, Sanah!</div><div class="front">Untuk Sanah ♡</div></div>' + CAKE + '<p class="hint">Ketuk lilinnya, make a wish ♡ — balon juga bisa dipecahkan</p><button type="button" class="btn" data-act="next">Lihat album ulang tahun →</button>';
    if (T === 'bmsg') return '<h2 class="title sm">Happy Birthday,<br>My Favorite Person! ♡</h2><div class="letter" id="bmsg">' + (typeof BIRTHDAY_MESSAGE !== 'undefined' && BIRTHDAY_MESSAGE ? '' : '<span class="hint">Pesan ulang tahun belum ditulis. Isi <code>BIRTHDAY_MESSAGE</code> di <code>js/data.js</code> ♡</span>') + '</div><div class="actions">' + backBtn('↺ Kembali ke awal') + nextBtn(s, '') + '</div>';
    if (T === 'ldr') {
      return '<p class="kicker">21 agustus 2026</p><h2 class="title sm">Palangkaraya - jogja dekett kokk ♡</h2><p class="ldr-sub">Hari ketika masing masing kotanya memiliki cerita ♡</p><div class="ldr-scene">' + calHTML(7, false, 21, 'sm') +
        '<svg class="route" viewBox="0 0 600 190" role="img" aria-label="Palangkaraya dan Jogja terhubung oleh satu garis"><defs><symbol id="faceB" viewBox="0 0 100 100"><circle cx="50" cy="52" r="36" fill="#FDDDA0"/><path d="M17 38q33-16 66 0l-2 12q-31-12-62 0z" fill="#83B9D5" stroke="#3b2b33" stroke-width="2"/><g class="eyes" fill="#3b2b33"><ellipse cx="40" cy="62" rx="2.8" ry="4"/><ellipse cx="60" cy="62" rx="2.8" ry="4"/></g><g fill="#F5A6C1" opacity=".7"><ellipse cx="32" cy="70" rx="5" ry="3"/><ellipse cx="68" cy="70" rx="5" ry="3"/></g><path d="M45 71q5 4 10 0" fill="none" stroke="#3b2b33" stroke-width="2" stroke-linecap="round"/></symbol></defs><g fill="#fde3ec" stroke="#f5a6c1" stroke-width="2"><rect x="30" y="120" width="26" height="50"/><rect x="60" y="100" width="30" height="70"/><rect x="94" y="130" width="24" height="40"/></g><g fill="#d7ebff" stroke="#8abbd9" stroke-width="2"><path d="M500 170v-50l24-24 24 24v50z"/><rect x="556" y="130" width="24" height="40"/></g><path d="M20 170h580" stroke="#b6d6e7" stroke-width="2"/><use href="#face" x="40" y="48" width="56" height="56"/><use href="#faceB" x="504" y="30" width="56" height="56"/><text x="30" y="186">Palangkaraya</text><text x="510" y="186">Jogja</text><path id="rt" class="path" d="M100 70Q300 -40 500 55"/>' + (reduce ? '<text x="300" y="28" text-anchor="middle" style="font-size:26px;fill:#f5a6c1">♡</text>' : '<g><text style="font-size:26px;fill:#f5a6c1" text-anchor="middle" dy="8">♡<animateMotion dur="4.5s" repeatCount="indefinite" rotate="0"><mpath href="#rt"/></animateMotion></text></g>') + '</svg></div>' +
        '<p class="ldr-text" id="ldrText" data-text="1"></p><button type="button" class="btn" data-act="next">' + esc(s.nx) + '</button>';
    }
    if (T === 'choose') {
      var h = '<p class="kicker">daily pap archive</p><h2 class="month-title">' + NAMES[s.i] + '</h2><p class="month-sub">Foto keseharian yang kita kirim satu sama lain. Pilih albumnya ♡</p><div class="albums">';
      ['sanah', 'fawwaz'].forEach(function (o) {
        var l = photos(slugOf(s.i) + '/' + o), cv = l.length ? '<img src="' + esc(l[0].src) + '" alt="" loading="lazy">' : '♡';
        h += '<button type="button" class="album" data-act="album" data-o="' + o + '"><span class="notif">' + (l.length ? '💌 ' + l.length + ' pap' : 'kosong') + '</span><span class="stack"><i></i><i></i><span class="cv">' + cv + '</span></span><b>' + OWN[o] + '</b><small>' + (l.length ? l.length + ' daily pap' : 'belum ada foto') + '</small></button>';
      });
      return h + '</div><div class="chat" aria-hidden="true"><span class="bubble" style="animation-delay:.6s">ada daily pap baru nih ♡</span><span class="bubble r" style="animation-delay:1.4s">liat dongg~</span></div>' + nextBtn(s, 'alt sm');
    }
    if (T === 'aend') return '<p class="kicker">' + NAMES[s.i] + '</p><h2 class="title sm">Itu dia daily pap ' + OWN[s.owner] + '</h2><p class="lead">Mau lihat album yang satunya?</p><div class="actions">' + backBtn('← Kembali ke pilihan album') + otherBtn(s) + '</div>';
    if (T === 'end') return '<svg class="c-orn float" aria-hidden="true" style="width:70px;height:70px"><use href="#sun"/></svg><p class="closing-text" style="--d:.2s">Terima kasih sudah menjadi bagian dari setiap cerita di tahun ini.</p><p class="closing-text soft" style="--d:1.2s">Kalau suatu hari kita lupa bagaimana rasanya hari-hari itu, semoga foto-foto ini bisa mengingatkan kita kembali.</p><div class="memos" id="memos" aria-hidden="true"></div><p class="closing-end">And I hope, there will be more chapters of us. <span class="heart">♡</span></p><div class="actions"><button type="button" class="btn alt" data-act="archive">Kembali ke arsip ↑</button><button type="button" class="btn alt" data-act="restart">Ulangi dari awal ↺</button></div>';
    return '';
  }

  /* ===== Gambar & transisi ===== */
  function mount(html, dir) {
    finishType();
    var old = stage.querySelector('.slide:not(.out-n):not(.out-p)');
    if (old) { old.classList.add(dir < 0 ? 'out-p' : 'out-n'); setTimeout(function () { old.remove(); }, 420); }
    var el = document.createElement('section');
    el.className = 'slide ' + (dir > 0 ? 'in-n' : dir < 0 ? 'in-p' : 'in-f');
    el.innerHTML = '<div class="in">' + html + '</div>';
    stage.appendChild(el);
    el.querySelectorAll('img').forEach(function (im) { im.addEventListener('error', function () { im.outerHTML = MISSING; }); });
    return el;
  }
  function chips() {
    var s = S[cur], mi = s.mi;
    monthsNav.hidden = !(cur > 1 && s.k !== 'end');
    monthsNav.querySelectorAll('button').forEach(function (b) {
      if (Number(b.dataset.i) === mi) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current');
    });
  }
  function ui(st) {
    var s = S[cur];
    $('dockLabel').textContent = s.label + (st.length > 1 ? ' · ' + (sub + 1) + '/' + st.length : '');
    $('prevBtn').disabled = cur === 0 && sub === 0;
    var lastStep = sub >= st.length - 1;
    $('nextBtn').disabled = (cur === S.length - 1 && lastStep) || (s.k === 'anniv' && !solved && sub === 0);
    chips();
  }
  function draw(dir) {
    var s = S[cur], miss = keysOf(s).filter(function (k) { return !cache[k]; });
    if (miss.length) {
      mount('<div class="empty"><b>Memuat foto… ✿</b><p>Sebentar ya.</p></div>', dir);
      var me = s, ms = sub;
      Promise.all(miss.map(scan)).then(function () { if (me === S[cur]) draw(0); });
      return;
    }
    var st = stepsOf(s);
    if (sub > st.length - 1) sub = st.length - 1;
    var el = mount(viewOf(s, st, sub), dir);
    ui(st);
    after(s, st[sub], el);
    var nk = S[cur + 1] ? keysOf(S[cur + 1]) : [];
    nk.forEach(function (k) { scan(k); });
  }
  function after(s, t, el) {
    var T = t.t;
    if (T === 'open') splitTitle();
    if (T === 'song') syncMusic();
    if (T === 'photo') typeInto(el.querySelector('.m-story'), el.querySelector('.m-story').dataset.story, 24);
    if (T === 'ldr') typeInto($('ldrText'), 'Mulai hari ini, mungkin kita nggak bisa bertemu sesering dulu, terus juga bakal kangen dengan suasana makan yang biasanya itu sudah menjadi ritual wajib ketika kita jalan, kecuali bulan puasa ya wkwkwk, but its okey sayangg setiap jalan yang kita pilih pasti selalu ada cahaya didepan nya ♡', 30);
    if (T === 'bmsg' && typeof BIRTHDAY_MESSAGE !== 'undefined' && BIRTHDAY_MESSAGE) typeInto($('bmsg'), BIRTHDAY_MESSAGE, 24);
    if (T === 'bcover') {
      confetti(40);
      setTimeout(function () { var g = $('gcard'); if (g && S[cur] === s) g.classList.add('open'); }, 1100);
    }
    if (T === 'end') {
      var all = [];
      Object.keys(cache).forEach(function (k) { all = all.concat(cache[k]); });
      all.sort(function () { return Math.random() - .5; });
      $('memos').innerHTML = all.slice(0, 7).map(function (p, i) { return '<img class="memo" src="' + esc(p.src) + '" alt="" style="--r:' + ((i % 2 ? 1 : -1) * (3 + i)) + 'deg;--d:' + (1.4 + i * .35) + 's">'; }).join('');
      confetti(14);
    }
  }
  function move(d) {
    var s = S[cur], st = stepsOf(s), ns = sub + d;
    if (d > 0 && s.k === 'anniv' && !solved && sub === 0) return;
    if (ns >= 0 && ns < st.length) { sub = ns; draw(d); return; }
    var nc = cur + d;
    if (nc < 0 || nc >= S.length) return;
    cur = nc; sub = d > 0 ? 0 : 1e6;
    draw(d);
  }
  function jump(c, sb) { var d = c >= cur ? 1 : -1; cur = c; sub = sb || 0; draw(d); }

  /* ===== Interaksi ===== */
  var WRONG = ['Eitss, bukan tanggal itu hehe, coba lagi!', 'Hmm, kayaknya bukan deh… coba lagi ya ♡', 'Ayoo diingat-ingat lagi hehe~', 'Belum bener nih, semangat tebak lagi!'], wi = 0;
  stage.addEventListener('click', function (e) {
    var b = e.target.closest('[data-act]');
    if (!b) { if (e.target.closest('.ldr-text')) finishType(); return; }
    var a = b.dataset.act, s = S[cur];
    if (a === 'next') { if (!reduce) celebrate(b, 12); move(1); }
    else if (a === 'back') {
      if (s.k === 'pap') { s.owner = null; sub = 0; draw(-1); }
      else { sub = 0; draw(-1); }
    }
    else if (a === 'play') toggleMusic();
    else if (a === 'archive') jump(2, 0);
    else if (a === 'restart') jump(0, 0);
    else if (a === 'pop') { b.classList.add('pop'); celebrate(b, 10); setTimeout(function () { b.remove(); }, 260); }
    else if (a === 'card') { $('gcard').classList.toggle('open'); celebrate(b, 14); }
    else if (a === 'blow') { b.classList.add('blown'); celebrate(b, 18); confetti(60); $('cake').setAttribute('aria-label', 'Lilin sudah ditiup'); }
    else if (a === 'day') {
      var msg = $('calMsg');
      if (b.dataset.d === '4') {
        solved = true; b.classList.add('hit');
        msg.classList.remove('bad');
        msg.innerHTML = '<b class="yay">BENARRR!! ♡</b>YAPPP, 4 MARET 2026. Tanggal spesial yang jadi awal dari cerita kita. ♡';
        $('calAct').innerHTML = '<button type="button" class="btn" data-act="next">Lihat kenangan hari itu →</button>';
        celebrate(b, 26); confetti(70); ui(stepsOf(s));
      } else {
        b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake');
        msg.classList.remove('bad'); void msg.offsetWidth; msg.classList.add('bad');
        msg.textContent = WRONG[wi++ % WRONG.length];
      }
    }
    else if (a === 'album') {
      var o = b.dataset.o, ov = document.createElement('div');
      s.seen = s.seen || {}; s.seen[o] = true;
      ov.className = 'envelope'; ov.innerHTML = '<div class="env"></div>'; stage.appendChild(ov);
      setTimeout(function () { s.owner = o; sub = 1; ov.remove(); draw(1); }, reduce ? 0 : 900);
    }
  });
  stage.addEventListener('keydown', function (e) {
    if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('[role="button"]')) { e.preventDefault(); e.target.click(); }
  });
  $('nextBtn').addEventListener('click', function () { move(1); });
  $('prevBtn').addEventListener('click', function () { move(-1); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight') move(1); else if (e.key === 'ArrowLeft') move(-1);
  });
  var sx = null, sy = 0;
  stage.addEventListener('pointerdown', function (e) { sx = e.clientX; sy = e.clientY; }, { passive: true });
  stage.addEventListener('pointerup', function (e) {
    if (sx === null) return;
    var dx = e.clientX - sx, dy = e.clientY - sy; sx = null;
    if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 1.5) move(dx < 0 ? 1 : -1);
  });
  stage.addEventListener('pointercancel', function () { sx = null; });

  monthsNav.innerHTML = NAMES.map(function (n, i) { return '<button type="button" data-i="' + i + '" style="--k:' + i + '">' + n + '</button>'; }).join('');
  monthsNav.addEventListener('click', function (e) {
    var b = e.target.closest('button[data-i]'); if (!b) return;
    pop(b);
    var i = Number(b.dataset.i), idx = -1;
    S.forEach(function (s, k) { if (idx < 0 && s.mi === i && s.k !== 'anniv' && s.k !== 'ldr') idx = k; });
    if (idx >= 0) jump(idx, 0);
  });

    /* ==========================================================
     INTERAKSI HALUS (hanya perangkat dengan mouse & gerak normal)
     ========================================================== */
  if (canHover && !reduce) {
    /* Tombol "magnetik": sedikit ikut tertarik ke arah kursor */
    document.querySelectorAll('.btn, .music').forEach(function (el) {
      el.addEventListener('pointermove', function (e) {
        var r = el.getBoundingClientRect();
        var dx = (e.clientX - (r.left + r.width / 2)) / r.width;
        var dy = (e.clientY - (r.top + r.height / 2)) / r.height;
        el.style.translate = (dx * 14).toFixed(1) + 'px ' + (dy * 10).toFixed(1) + 'px';
      });
      el.addEventListener('pointerleave', function () { el.style.translate = ''; });
    });

    /* Ornamen sudut bergeser tipis mengikuti kursor (parallax) */
    var corners = document.querySelector('.corners');
    var tx = 0, ty = 0, cx = 0, cy = 0, raf = 0;
    var loop = function () {
      cx += (tx - cx) * 0.08; cy += (ty - cy) * 0.08;
      corners.style.setProperty('--mx', cx.toFixed(4));
      corners.style.setProperty('--my', cy.toFixed(4));
      raf = (Math.abs(tx - cx) > 0.001 || Math.abs(ty - cy) > 0.001) ? requestAnimationFrame(loop) : 0;
    };
    window.addEventListener('pointermove', function (e) {
      tx = e.clientX / window.innerWidth - 0.5;
      ty = e.clientY / window.innerHeight - 0.5;
      if (!raf) raf = requestAnimationFrame(loop);
    }, { passive: true });
  }



  /* ----- Mulai ----- */
  draw(1);
  setTimeout(function warm() { scan('januari'); }, 800);
})();
