/* ═══════════════════════════════════════════════
   AIST Private Kindergarten — taklifnoma
   ═══════════════════════════════════════════════ */
(function () {
  'use strict';

  /* ─────────────────────────────────────────────
     0. Logo fallback (agar PNG topilmasa)
     ───────────────────────────────────────────── */
  var NS = 'http://www.w3.org/2000/svg';

  function shieldMarkup(x, y, s) {
    return '' +
      '<g transform="translate(' + x + ',' + y + ') scale(' + s + ')">' +
        '<path d="M20 0H180A20 20 0 0 1 200 20V190A20 20 0 0 1 180 210H118Q104 210 100 224Q96 210 82 210H20A20 20 0 0 1 0 190V20A20 20 0 0 1 20 0Z" fill="#f5a623"/>' +
        '<path d="M28 105a72 72 0 0 1 60-71" fill="none" stroke="#16255c" stroke-width="3" stroke-linecap="round"/>' +
        '<path d="M172 105a72 72 0 0 1-60 71" fill="none" stroke="#16255c" stroke-width="3" stroke-linecap="round"/>' +
        '<path d="M112 34a72 72 0 0 1 60 45" fill="none" stroke="#16255c" stroke-width="3" stroke-linecap="round"/>' +
        '<path d="M88 176a72 72 0 0 1-60-45" fill="none" stroke="#16255c" stroke-width="3" stroke-linecap="round"/>' +
        /* crane */
        '<g fill="#16255c">' +
          '<path d="M92 118c-6-14-2-30 10-38 10-7 22-6 28 2 4 6 3 13-2 18l-20 20-16-2Z"/>' +
          '<path d="M126 80l24-18 6 6-22 20-8-8Z"/>' +
          '<path d="M150 62l16-10-14 16-2-6Z"/>' +
          '<path d="M96 96C82 78 62 66 40 62c16 12 26 24 30 36 4 12 12 18 24 16l2-18Z"/>' +
          '<path d="M112 128c16 12 26 28 30 48-16-8-30-12-44-10-12 2-20-4-22-16l36-22Z"/>' +
          '<path d="M92 122L46 160l-8 12 14-8 44-32-4-10Z"/>' +
          '<path d="M100 130L58 168l-8 12 14-8 40-32-4-10Z"/>' +
        '</g>' +
        /* sparkles */
        '<path d="M160 26l5 17 17 5-17 5-5 17-5-17-17-5 17-5 5-17Z" fill="#fff"/>' +
        '<path d="M62 44l3 9 9 3-9 3-3 9-3-9-9-3 9-3 3-9Z" fill="#fff"/>' +
        '<path d="M150 108l3 9 9 3-9 3-3 9-3-9-9-3 9-3 3-9Z" fill="#fff"/>' +
        '<path d="M52 116l3 9 9 3-9 3-3 9-3-9-9-3 9-3 3-9Z" fill="#fff"/>' +
        '<path d="M104 172l3 9 9 3-9 3-3 9-3-9-9-3 9-3 3-9Z" fill="#fff"/>' +
      '</g>';
  }

  function makeFallback(kind, cls) {
    var svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('role', 'img');
    svg.setAttribute('aria-label', 'AIST Private Kindergarten');
    if (cls) svg.setAttribute('class', cls);

    if (kind === 'horizontal') {
      svg.setAttribute('viewBox', '0 0 720 230');
      svg.innerHTML =
        shieldMarkup(0, 4, 1) +
        '<text x="240" y="150" font-family="Georgia,\'Times New Roman\',serif" font-size="150" font-weight="700" letter-spacing="6" fill="#16255c">AIST</text>' +
        '<text x="243" y="208" font-family="Nunito,Arial,sans-serif" font-size="46" font-weight="600" fill="#16255c">Private Kindergarten</text>';
    } else {
      svg.setAttribute('viewBox', '0 0 200 226');
      svg.innerHTML = shieldMarkup(0, 0, 1);
    }
    return svg;
  }

  // PNG topilmasa — SVG bilan almashtiramiz
  function applyFallbacks() {
    [].slice.call(document.querySelectorAll('img[data-fb]')).forEach(function (img) {
      function swap() {
        if (!img.parentNode) return;
        var svg = makeFallback(img.getAttribute('data-fb'), img.className);
        img.parentNode.replaceChild(svg, img);
      }
      if (img.complete) {
        if (!img.naturalWidth) swap();
      } else {
        img.addEventListener('error', swap, { once: true });
      }
    });
  }
  applyFallbacks();

  /* ─────────────────────────────────────────────
     0b. Bayram bayroqchalari — arqon bo'ylab joylanadi
     ───────────────────────────────────────────── */
  var FLAG_COLORS = ['#f5a623', '#ff8fa3', '#7ec8ff', '#a8e6a1', '#ffc046', '#c4a6ff'];

  function buildBunting(svg) {
    var rope = svg.querySelector('.bunting-rope');
    var host = svg.querySelector('.bunting-flags');
    // kenglikni SVG ning o'zidan emas, ota elementdan olamiz:
    // viewBox ni o'zgartirish SVG ning o'lchamiga ta'sir qilib, halqa hosil qiladi
    var w = svg.parentElement ? svg.parentElement.clientWidth : 0;
    if (!rope || !host || !w) return;
    svg.dataset.w = w;

    // viewBox ni piksellarga tenglashtiramiz — bayroqchalar cho'zilmaydi
    var h = 110;
    svg.setAttribute('viewBox', '0 0 ' + w + ' ' + h);
    rope.setAttribute('d',
      'M0 12 Q' + (w * .25).toFixed(1) + ' 76 ' + (w * .5).toFixed(1) + ' 42 T' + w + ' 12');

    while (host.firstChild) host.removeChild(host.firstChild);

    var len = rope.getTotalLength();
    var n = Math.max(7, Math.round(w / 52));

    for (var i = 0; i < n; i++) {
      var pt = rope.getPointAtLength((i + 0.5) / n * len);

      var outer = document.createElementNS(NS, 'g');
      outer.setAttribute('transform', 'translate(' + pt.x.toFixed(1) + ',' + pt.y.toFixed(1) + ')');

      var inner = document.createElementNS(NS, 'g');
      inner.setAttribute('class', 'flag');
      inner.style.animationDelay = (i * 0.13).toFixed(2) + 's';

      var tri = document.createElementNS(NS, 'path');
      tri.setAttribute('d', 'M-13 0L13 0L0 30Z');
      tri.setAttribute('fill', FLAG_COLORS[i % FLAG_COLORS.length]);
      tri.setAttribute('stroke', 'none');

      inner.appendChild(tri);
      outer.appendChild(inner);
      host.appendChild(outer);
    }
  }

  var buntings = [].slice.call(document.querySelectorAll('.bunting'));

  function buildAllBunting() { buntings.forEach(buildBunting); }
  buildAllBunting();

  // kengligi o'zgarsa (ekran burildi, shrift yuklandi) — qayta chiziladi.
  // faqat kenglik haqiqatan o'zgargandagina ishlaydi.
  function refreshBunting() {
    buntings.forEach(function (svg) {
      var p = svg.parentElement;
      if (p && svg.dataset.w !== String(p.clientWidth)) buildBunting(svg);
    });
  }

  var buntingTimer = null;
  addEventListener('resize', function () {
    clearTimeout(buntingTimer);
    buntingTimer = setTimeout(refreshBunting, 180);
  });
  addEventListener('load', refreshBunting);
  if (window.ResizeObserver) {
    var ro = new ResizeObserver(refreshBunting);
    buntings.forEach(function (b) { if (b.parentElement) ro.observe(b.parentElement); });
  }

  /* ─────────────────────────────────────────────
     1. Musiqa — W. A. Mozart, Piano Sonata No. 16
        in C major, K. 545, I. Allegro ("Sonata facile").
        mp3 bo'lsa — o'sha, bo'lmasa 1–8-taktlar sintez qilinadi.
        Nota manbasi: Mutopia Project (public domain).
     ───────────────────────────────────────────── */
  var Music = (function () {
    var ctx = null, master = null, timer = null;
    var nextBeat = 0, beatTime = 0;
    var el = null, useFile = false, started = false, muted = false;

    var BPM = 116;            // Allegro
    var BEAT = 60 / BPM;      // bitta chorak nota
    var LOOP = 32;            // 8 takt × 4/4

    /* O'ng qo'l — [midi, boshlanishi (chorakda), davomiyligi (chorakda)] */
    var RH = [
      /* 1-takt */ [72, 0, 2], [76, 2, 1], [79, 3, 1],
      /* 2-takt */ [71, 4, 1.5], [72, 5.5, .25], [74, 5.75, .25], [72, 6, 1],
      /* 3-takt */ [81, 8, 2], [79, 10, 1], [84, 11, 1],
      /* 4-takt */ [79, 12, 1], [77, 13, .5], [76, 13.5, .25], [77, 13.75, .25], [76, 14, 1]
    ];

    /* 5–8-taktlar — pasayuvchi sekvensiyadagi gammalar:
       sakkizlik ko'tarilish, so'ng 14 ta o'n oltilik */
    [
      [69, [71, 72, 74, 76, 77, 79, 81, 79, 77, 76, 74, 72, 71, 69]],
      [67, [69, 71, 72, 74, 76, 77, 79, 77, 76, 74, 72, 71, 69, 67]],
      [65, [67, 69, 71, 72, 74, 76, 77, 76, 74, 72, 71, 69, 67, 65]],
      [64, [65, 67, 69, 71, 72, 74, 76, 74, 72, 71, 69, 67, 65, 64]]
    ].forEach(function (bar, i) {
      var at = 16 + i * 4;
      RH.push([bar[0], at, .5]);
      bar[1].forEach(function (m, j) { RH.push([m, at + .5 + j * .25, .25]); });
    });

    /* Chap qo'l — 1–4-taktlar Alberti bassi (sakkizliklar) */
    var LH = [];
    [
      [48, 55, 52, 55, 48, 55, 52, 55],
      [50, 55, 53, 55, 48, 55, 52, 55],
      [48, 57, 53, 57, 48, 55, 52, 55],
      [47, 55, 50, 55, 48, 55, 52, 55]
    ].forEach(function (bar, i) {
      bar.forEach(function (m, j) { LH.push([m, i * 4 + j * .5, .5]); });
    });

    /* 5–8-taktlar — 1- va 4-zarbdagi staccato akkordlar */
    [
      [16, [53], [41, 48]],
      [20, [40, 48], [40, 48]],
      [24, [38, 48], [38, 47]],
      [28, [36, 48], [48, 52]]
    ].forEach(function (bar) {
      bar[1].forEach(function (m) { LH.push([m, bar[0], .9]); });
      bar[2].forEach(function (m) { LH.push([m, bar[0] + 3, .9]); });
    });

    function hz(m) { return 440 * Math.pow(2, (m - 69) / 12); }

    /* pianosimon tovush: bir nechta oberton + tez susayuvchi ogib */
    var PARTIALS = [[1, 1], [2, .3], [3, .11], [4, .045]];

    function note(midi, at, beats, vol) {
      var f = hz(midi);
      var dur = Math.max(beats * BEAT * 1.7, .45);

      var g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, at);
      g.gain.exponentialRampToValueAtTime(vol, at + .008);
      g.gain.exponentialRampToValueAtTime(vol * .28, at + .13);
      g.gain.exponentialRampToValueAtTime(0.0001, at + dur);

      var lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(Math.min(f * 7 + 800, 9000), at);
      lp.frequency.exponentialRampToValueAtTime(Math.max(f * 2, 380), at + dur);

      PARTIALS.forEach(function (h) {
        var o = ctx.createOscillator(), og = ctx.createGain();
        o.type = h[0] === 1 ? 'triangle' : 'sine';
        o.frequency.value = f * h[0];
        og.gain.value = h[1];
        o.connect(og); og.connect(lp);
        o.start(at); o.stop(at + dur + .05);
      });

      lp.connect(g); g.connect(master);
    }

    /* har chaqiruvda oldinda turgan zarblarni rejalashtiradi */
    function schedule() {
      var look = ctx.currentTime + .4;
      while (beatTime < look) {
        var pos = nextBeat % LOOP;
        RH.forEach(function (n) {
          if (n[1] >= pos && n[1] < pos + 1) note(n[0], beatTime + (n[1] - pos) * BEAT, n[2], .17);
        });
        LH.forEach(function (n) {
          if (n[1] >= pos && n[1] < pos + 1) note(n[0], beatTime + (n[1] - pos) * BEAT, n[2], .085);
        });
        beatTime += BEAT;
        nextBeat++;
      }
    }

    function startSynth() {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return false;
      ctx = new AC();
      if (ctx.state === 'suspended' && ctx.resume) ctx.resume();
      master = ctx.createGain();
      master.gain.value = 0.0001;
      master.connect(ctx.destination);
      master.gain.exponentialRampToValueAtTime(.55, ctx.currentTime + 1.8);
      beatTime = ctx.currentTime + .12;
      nextBeat = 0;
      timer = setInterval(schedule, 60);
      schedule();
      return true;
    }

    return {
      start: function () {
        if (started) return;
        started = true;
        // web uchun yengillashtirilgan nusxa (mono 96 kbps, ~1.4 MB)
        el = new Audio('audio/invitation-web.mp3');
        el.loop = true;
        el.volume = 0;
        el.play().then(function () {
          useFile = true;
          var v = 0;
          var fade = setInterval(function () {
            v = Math.min(0.65, v + 0.03);
            el.volume = v;
            if (v >= 0.65) clearInterval(fade);
          }, 90);
        }).catch(function () {
          useFile = false;
          startSynth();
        });
      },
      toggle: function () {
        muted = !muted;
        if (useFile && el) {
          el.muted = muted;
        } else if (master && ctx) {
          master.gain.cancelScheduledValues(ctx.currentTime);
          master.gain.setValueAtTime(Math.max(master.gain.value, 0.0001), ctx.currentTime);
          master.gain.exponentialRampToValueAtTime(muted ? 0.0001 : 0.55, ctx.currentTime + 0.5);
        }
        return muted;
      }
    };
  })();

  /* ─────────────────────────────────────────────
     2. Konfetti
     ───────────────────────────────────────────── */
  var Confetti = (function () {
    var cv = document.getElementById('confetti');
    var cx = cv.getContext('2d');
    var bits = [], raf = null, dpr = Math.min(window.devicePixelRatio || 1, 2);
    var COLORS = ['#f5a623', '#ffc046', '#16255c', '#ffffff', '#ff8fa3', '#7ec8ff', '#a8e6a1'];

    function size() {
      cv.width = innerWidth * dpr;
      cv.height = innerHeight * dpr;
      cx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    addEventListener('resize', size);
    size();

    function burst(n) {
      for (var i = 0; i < n; i++) {
        bits.push({
          x: innerWidth * (0.15 + Math.random() * 0.7),
          y: innerHeight * (0.35 + Math.random() * 0.2),
          vx: (Math.random() - 0.5) * 13,
          vy: -6 - Math.random() * 12,
          w: 6 + Math.random() * 7,
          h: 9 + Math.random() * 9,
          r: Math.random() * Math.PI,
          vr: (Math.random() - 0.5) * 0.32,
          c: COLORS[(Math.random() * COLORS.length) | 0],
          life: 1
        });
      }
      if (!raf) raf = requestAnimationFrame(tick);
    }

    function tick() {
      cx.clearRect(0, 0, innerWidth, innerHeight);
      for (var i = bits.length - 1; i >= 0; i--) {
        var b = bits[i];
        b.vy += 0.32;
        b.vx *= 0.995;
        b.x += b.vx;
        b.y += b.vy;
        b.r += b.vr;
        if (b.y > innerHeight * 0.62) b.life -= 0.012;
        if (b.life <= 0 || b.y > innerHeight + 60) { bits.splice(i, 1); continue; }
        cx.save();
        cx.globalAlpha = Math.max(b.life, 0);
        cx.translate(b.x, b.y);
        cx.rotate(b.r);
        cx.fillStyle = b.c;
        cx.fillRect(-b.w / 2, -b.h / 2, b.w, b.h);
        cx.restore();
      }
      if (bits.length) { raf = requestAnimationFrame(tick); }
      else { cx.clearRect(0, 0, innerWidth, innerHeight); raf = null; }
    }

    return { burst: burst };
  })();

  /* ─────────────────────────────────────────────
     3. Konvertni ochish
     ───────────────────────────────────────────── */
  var body = document.body;
  var stage = document.getElementById('stage');
  var envelope = document.getElementById('envelope');
  var invite = document.getElementById('invite');
  var soundBtn = document.getElementById('soundBtn');
  var opened = false;

  function open() {
    if (opened) return;
    opened = true;

    Music.start();
    soundBtn.hidden = false;

    envelope.classList.add('is-open');
    envelope.setAttribute('aria-expanded', 'true');

    setTimeout(function () { Confetti.burst(90); }, 1250);
    setTimeout(function () { Confetti.burst(60); }, 1750);

    setTimeout(function () { envelope.classList.add('is-flying'); }, 2050);

    setTimeout(function () {
      stage.classList.add('is-gone');
      body.classList.remove('is-sealed');
      invite.classList.add('is-visible');
      invite.setAttribute('aria-hidden', 'false');
      invite.removeAttribute('inert');
      revealAll();
    }, 2500);
  }

  envelope.addEventListener('click', open);
  envelope.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); }
  });

  // Katta "Taklifnomani oching" tugmasi
  var openBtn = document.getElementById('openBtn');
  if (openBtn) openBtn.addEventListener('click', open);

  soundBtn.addEventListener('click', function () {
    soundBtn.classList.toggle('muted', Music.toggle());
  });

  /* ─────────────────────────────────────────────
     4. Ochilishgacha qolgan vaqt
     ───────────────────────────────────────────── */
  var TARGET = new Date('2026-08-22T10:00:00+05:00').getTime();
  var cells = {
    D: document.getElementById('cdD'),
    H: document.getElementById('cdH'),
    M: document.getElementById('cdM'),
    S: document.getElementById('cdS')
  };
  var cdDone = document.getElementById('cdDone');
  var cdBox = document.getElementById('cd');
  var last = {};

  function pad2(n) { return n < 10 ? '0' + n : '' + n; }

  function put(key, val) {
    var v = pad2(val);
    if (last[key] === v) return;
    last[key] = v;
    var el = cells[key];
    el.textContent = v;
    el.classList.add('tick');
    setTimeout(function () { el.classList.remove('tick'); }, 300);
  }

  function countdown() {
    var diff = TARGET - Date.now();
    if (diff <= 0) {
      cdBox.hidden = true;
      cdDone.hidden = false;
      clearInterval(cdTimer);
      return;
    }
    var s = Math.floor(diff / 1000);
    put('D', Math.floor(s / 86400));
    put('H', Math.floor(s / 3600) % 24);
    put('M', Math.floor(s / 60) % 60);
    put('S', s % 60);
  }
  var cdTimer = setInterval(countdown, 1000);
  countdown();

  /* ─────────────────────────────────────────────
     5. Xarita havolalari
     ───────────────────────────────────────────── */
  var ADDRESS = "TXAY Yoqasi ko'chasi 28, Toshkent, Uzbekistan";
  document.getElementById('mapGoogle').href =
    'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(ADDRESS);
  document.getElementById('mapYandex').href =
    'https://yandex.uz/maps/?text=' + encodeURIComponent(ADDRESS);

  /* ─────────────────────────────────────────────
     6. Scroll animatsiyalari
     ───────────────────────────────────────────── */
  var items = [].slice.call(document.querySelectorAll('.reveal'));
  var io = null;

  if ('IntersectionObserver' in window) {
    io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var i = items.indexOf(en.target);
        en.target.style.transitionDelay = ((i % 6) * 0.09) + 's';
        en.target.classList.add('in');
        io.unobserve(en.target);
      });
    }, { threshold: 0.14, rootMargin: '0px 0px -8% 0px' });
  }

  function revealAll() {
    if (!io) { items.forEach(function (el) { el.classList.add('in'); }); return; }
    items.forEach(function (el) { io.observe(el); });
  }
})();
