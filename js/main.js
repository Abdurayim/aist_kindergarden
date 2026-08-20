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
     1. Musiqa — mp3 bo'lsa o'sha, bo'lmasa sintez
     ───────────────────────────────────────────── */
  var Music = (function () {
    var ctx = null, master = null, timer = null, step = 0, nextTime = 0;
    var el = null, useFile = false, started = false, muted = false;

    var BPM = 88, BEAT = 60 / BPM;
    // Do mazhur: C · G/B · Am · F
    var CHORDS = [[60, 64, 67], [59, 62, 67], [57, 60, 64], [53, 57, 60]];
    // [midi, davomiylik(beat)] — iliq, bayramona ohang
    var MELODY = [
      [72, 1], [76, 1], [79, 1], [76, 1],
      [74, 1], [71, 1], [74, 2],
      [72, 1], [69, 1], [72, 1], [76, 1],
      [77, 1], [76, 1], [72, 2],
      [79, 1], [83, 1], [81, 1], [79, 1],
      [77, 1], [74, 1], [77, 2],
      [76, 1], [72, 1], [69, 1], [71, 1],
      [72, 4]
    ];

    function hz(m) { return 440 * Math.pow(2, (m - 69) / 12); }

    function bell(freq, at, dur, vol, type) {
      var o = ctx.createOscillator(), g = ctx.createGain();
      o.type = type || 'triangle';
      o.frequency.value = freq;
      g.gain.setValueAtTime(0.0001, at);
      g.gain.exponentialRampToValueAtTime(vol, at + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, at + dur);
      o.connect(g); g.connect(master);
      o.start(at); o.stop(at + dur + 0.05);
    }

    function pad(notes, at, dur) {
      notes.forEach(function (m) {
        var o = ctx.createOscillator(), g = ctx.createGain(), f = ctx.createBiquadFilter();
        o.type = 'sine'; o.frequency.value = hz(m - 12);
        f.type = 'lowpass'; f.frequency.value = 900;
        g.gain.setValueAtTime(0.0001, at);
        g.gain.linearRampToValueAtTime(0.05, at + 0.5);
        g.gain.linearRampToValueAtTime(0.0001, at + dur);
        o.connect(f); f.connect(g); g.connect(master);
        o.start(at); o.stop(at + dur + 0.1);
      });
    }

    // Har chaqiruvda bitta "beat" ni rejalashtiradi
    var melIdx = 0, melLeft = 0;
    function schedule() {
      var look = ctx.currentTime + 0.35;
      while (nextTime < look) {
        var bar = Math.floor(step / 4) % CHORDS.length;
        var beat = step % 4;
        var chord = CHORDS[bar];

        if (beat === 0) pad(chord, nextTime, BEAT * 4);

        // yumshoq arpeggio
        bell(hz(chord[beat % 3] + 12), nextTime, 0.9, 0.06, 'sine');
        if (beat % 2 === 1) bell(hz(chord[(beat + 1) % 3] + 24), nextTime + BEAT / 2, 0.5, 0.028, 'sine');

        // ohang
        if (melLeft <= 0) {
          var n = MELODY[melIdx % MELODY.length];
          melIdx++;
          melLeft = n[1];
          bell(hz(n[0]), nextTime, Math.min(n[1] * BEAT * 0.95, 2.2), 0.11, 'triangle');
          bell(hz(n[0] + 12), nextTime, 0.35, 0.02, 'sine');
        }
        melLeft -= 1;

        nextTime += BEAT;
        step++;
      }
    }

    function startSynth() {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return false;
      ctx = new AC();
      master = ctx.createGain();
      master.gain.value = 0.0001;
      master.connect(ctx.destination);
      master.gain.exponentialRampToValueAtTime(0.5, ctx.currentTime + 2.2);
      nextTime = ctx.currentTime + 0.1;
      timer = setInterval(schedule, 90);
      schedule();
      return true;
    }

    return {
      start: function () {
        if (started) return;
        started = true;
        el = new Audio('audio/invitation.mp3');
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
          master.gain.exponentialRampToValueAtTime(muted ? 0.0001 : 0.5, ctx.currentTime + 0.5);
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

  soundBtn.addEventListener('click', function () {
    soundBtn.classList.toggle('muted', Music.toggle());
  });

  /* ─────────────────────────────────────────────
     4. Ochilishgacha qolgan vaqt
     ───────────────────────────────────────────── */
  var TARGET = new Date('2026-09-15T10:00:00+05:00').getTime();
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
