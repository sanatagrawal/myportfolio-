// ===== Effects on the achievements page =====
// Each .blurb has data-fx="tabla" | "cipher" | "parts" | "rocket" | "sprint". Only those blurbs react.
(function () {
  var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function rand(a, b) { return a + Math.random() * (b - a); }
  function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

  function spawn(html, x, y, cls, color) {
    var el = document.createElement("span");
    el.className = "fx " + (cls || "");
    el.innerHTML = html;
    if (color) el.style.setProperty("--fx-color", color);
    el.style.left = x + "px";
    el.style.top = y + "px";
    document.body.appendChild(el);
    return el;
  }

  // ---- Tabla: plays one of Sanat's recorded bols, and music notes float up ----
  // Uses the same cuts as the "hear a bol" button: sounds/tabla/bols/bol-01.mp3 ... bol-13.mp3.
  // If they haven't loaded (or fail), a synthesized drum hit plays instead.
  var BOL_COUNT = 13;
  var audio = null, samples = [], loading = false, lastBol = -1, waiters = [];
  function ctx() {
    audio = audio || new (window.AudioContext || window.webkitAudioContext)();
    return audio;
  }
  // Decode with an offline context: unlike the normal one, browsers (Safari especially)
  // let it work before the visitor has clicked anything, so the very first click has sounds ready.
  function decoder() {
    var Off = window.OfflineAudioContext || window.webkitOfflineAudioContext;
    try { return Off ? new Off(1, 44100, 44100) : ctx(); } catch (e) { return ctx(); }
  }
  function loadSamples() {
    if (loading) return;
    loading = true;
    var dec = decoder();
    for (var i = 1; i <= BOL_COUNT; i++) {
      (function (n) {
        fetch("sounds/tabla/bols/bol-" + (n < 10 ? "0" : "") + n + ".mp3").then(function (r) {
          if (!r.ok) throw 0;
          return r.arrayBuffer();
        }).then(function (buf) {
          // callback form works in older Safari too
          return new Promise(function (ok, fail) { dec.decodeAudioData(buf, ok, fail); });
        }).then(function (decoded) {
          samples.push(decoded);
          var w = waiters; waiters = [];
          w.forEach(function (f) { f(); });
        }).catch(function () {});
      })(i);
    }
  }
  function synth() {
    var a = ctx(), t = a.currentTime;
    var osc = a.createOscillator(), gain = a.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(80, t);
    osc.frequency.exponentialRampToValueAtTime(140, t + 0.25);
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(0.22, t + 0.005);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.5);
    osc.connect(gain).connect(a.destination);
    osc.start(t);
    osc.stop(t + 0.8);
  }
  function playSample() {
    var a = ctx();
    var i = Math.floor(Math.random() * samples.length);
    if (samples.length > 1 && i === lastBol) i = (i + 1) % samples.length; // never the same one twice in a row
    lastBol = i;
    var src = a.createBufferSource();
    src.buffer = samples[i];
    src.connect(a.destination);
    src.start();
  }
  function play() {
    try {
      var a = ctx();
      if (a.state === "suspended") a.resume();
      if (samples.length) { playSample(); return; }
      // Not decoded yet: wait briefly for the first real bol instead of playing the fake one.
      loadSamples();
      var done = false;
      waiters.push(function () { if (!done) { done = true; playSample(); } });
      setTimeout(function () { if (!done) { done = true; synth(); } }, 1500);
    } catch (e) {}
  }
  // start loading right away so the first click already has the sounds
  loadSamples();

  function tabla(x, y, color) {
    play();
    if (reduced) return;
    var bits = ["♪", "♫", "♩", "♬", "♪", "♫"];
    for (var i = 0; i < bits.length; i++) {
      var b = bits[i];
      var el = spawn(b, x, y, "fx-note" + (b.length === 1 ? " glyph" : ""), color);
      var dx = rand(-110, 110), dy = rand(-140, -230), rot = rand(-30, 30);
      el.animate([
        { transform: "translate(-50%,-50%) scale(.4)", opacity: 0 },
        { transform: "translate(calc(-50% + " + dx * 0.3 + "px), calc(-50% + " + dy * 0.3 + "px)) scale(1.1) rotate(" + rot / 2 + "deg)", opacity: 1, offset: 0.25 },
        { transform: "translate(calc(-50% + " + dx + "px), calc(-50% + " + dy + "px)) scale(.9) rotate(" + rot + "deg)", opacity: 0 }
      ], { duration: rand(900, 1400), delay: i * 45, easing: "cubic-bezier(.2,.7,.3,1)", fill: "both" })
        .onfinish = (function (e) { return function () { e.remove(); }; })(el);
    }
  }

  // ---- Science Olympiad: the title scrambles into cipher text, then decodes ----
  // Runs by itself each time the section scrolls into view.
  function cipher(title) {
    if (!title || title.dataset.busy) return;
    var real = title.textContent;
    if (reduced) return;
    title.dataset.busy = "1";
    title.classList.add("scrambling");
    var letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    var frame = 0, hold = 14, total = 14 + real.replace(/ /g, "").length * 3;
    var timer = setInterval(function () {
      frame++;
      var revealed = Math.floor((frame - hold) / (total - hold) * real.length);
      var out = "";
      for (var i = 0; i < real.length; i++) {
        var c = real[i];
        if (c === " " || i < revealed) out += c;
        else if (frame % 2 === 0 || !title.dataset.last) out += pick(letters.split(""));
        else out += title.dataset.last[i] || pick(letters.split(""));
      }
      title.textContent = out;
      title.dataset.last = out;
      if (frame >= total) {
        delete title.dataset.last;
        clearInterval(timer);
        title.textContent = real;
        title.classList.remove("scrambling");
        delete title.dataset.busy;
      }
    }, 85);
  }

  // ---- Miniatures: little build materials pop out and fall ----
  var PARTS = [
    // cardboard square
    '<svg width="18" height="14" viewBox="0 0 18 14"><rect x="1" y="1" width="16" height="12" fill="#c9965a" stroke="#7a5228" stroke-width="1.5"/><path d="M1 5h16M1 9h16" stroke="#a8763f" stroke-width=".8"/></svg>',
    // bottle cap
    '<svg width="16" height="16" viewBox="0 0 16 16"><circle cx="8" cy="8" r="7" fill="#d9483b" stroke="#8e2a1f" stroke-width="1.5"/><circle cx="8" cy="8" r="3.5" fill="none" stroke="#f3b2a8" stroke-width="1"/></svg>',
    // screw
    '<svg width="8" height="22" viewBox="0 0 8 22"><rect x="0.5" y="0.5" width="7" height="3.5" rx="1" fill="#9aa3b2" stroke="#4b5363"/><path d="M4 4v16" stroke="#7b8494" stroke-width="2.5"/><path d="M2 7l4 1.5M2 10l4 1.5M2 13l4 1.5M2 16l4 1.5" stroke="#4b5363" stroke-width=".9"/></svg>',
    // q-tip
    '<svg width="26" height="8" viewBox="0 0 26 8"><rect x="4" y="3" width="18" height="2" fill="#f2f2f2" stroke="#b9b9b9" stroke-width=".6"/><ellipse cx="4" cy="4" rx="3.5" ry="3" fill="#fff" stroke="#c9c9c9"/><ellipse cx="22" cy="4" rx="3.5" ry="3" fill="#fff" stroke="#c9c9c9"/></svg>',
    // tiny chair
    '<svg width="16" height="20" viewBox="0 0 16 20"><path d="M3 1v18M3 11h10v8M3 11h10" stroke="#6b4423" stroke-width="2.2" fill="none" stroke-linecap="round"/><rect x="3" y="9" width="10" height="3" fill="#8a5a30"/></svg>',
    // tinfoil scrap
    '<svg width="16" height="14" viewBox="0 0 16 14"><path d="M1 4l5-3 4 2 5-1-1 6 1 5-6-1-5 1z" fill="#cfd5de" stroke="#8b94a3" stroke-width="1"/></svg>'
  ];
  function parts(x, y) {
    if (reduced) return;
    var n = 10;
    for (var i = 0; i < n; i++) {
      var el = spawn(PARTS[i % PARTS.length], x, y, "fx-part");
      var vx = rand(-170, 170), vy = rand(-320, -170), g = 900, spin = rand(-540, 540);
      var dur = rand(1.1, 1.5), frames = [];
      for (var k = 0; k <= 10; k++) {
        var t = dur * k / 10;
        var px = vx * t, py = vy * t + 0.5 * g * t * t;
        frames.push({ transform: "translate(calc(-50% + " + px + "px), calc(-50% + " + py + "px)) rotate(" + spin * t + "deg)", opacity: k < 8 ? 1 : (10 - k) / 3 });
      }
      el.animate(frames, { duration: dur * 1000, delay: i * 18, easing: "linear", fill: "both" })
        .onfinish = (function (e) { return function () { e.remove(); }; })(el);
    }
  }

  // ---- MIT Zero Robotics: a small rocket launches off the page ----
  var ROCKET = '<svg width="28" height="64" viewBox="0 0 28 64">' +
    '<path class="flame" d="M9 46 Q14 70 19 46 Z" fill="#f6a21e" stroke="#e0561b" stroke-width="1.5" stroke-linejoin="round"/>' +
    '<path d="M14 2 C21 10 22 22 21 44 L7 44 C6 22 7 10 14 2 Z" fill="#f4f1ea" stroke="#17213b" stroke-width="2" stroke-linejoin="round"/>' +
    '<path d="M14 2 C17 5 19 8 20 12 L8 12 C9 8 11 5 14 2 Z" fill="#c23b2a" stroke="#17213b" stroke-width="2" stroke-linejoin="round"/>' +
    '<circle cx="14" cy="22" r="4" fill="#9ed3f0" stroke="#17213b" stroke-width="2"/>' +
    '<path d="M7 34 L1 46 L7 44 Z M21 34 L27 46 L21 44 Z" fill="#c23b2a" stroke="#17213b" stroke-width="2" stroke-linejoin="round"/>' +
    '<rect x="9" y="44" width="10" height="4" rx="1" fill="#17213b"/></svg>';
  function rocket(x, y) {
    if (reduced) return;
    var el = spawn(ROCKET, x, y, "fx-rocket");
    var dist = y + 140;                       // all the way past the top of the window
    var dur = Math.max(900, Math.min(1500, dist * 1.6));
    var sway = rand(-14, 14);
    el.animate([
      { transform: "translate(-50%, -50%) translate(0, 0) rotate(0deg) scale(.8)", opacity: 1, offset: 0 },
      { transform: "translate(-50%, -50%) translate(" + sway * .2 + "px, -10px) rotate(0deg) scale(1)", opacity: 1, offset: .12 },
      { transform: "translate(-50%, -50%) translate(" + sway + "px, " + -dist + "px) rotate(" + sway * .4 + "deg) scale(1.1)", opacity: 1, offset: 1 }
    ], { duration: dur, easing: "cubic-bezier(.5,0,.9,.6)", fill: "both" })
      .onfinish = function () { el.remove(); };
    // little smoke puffs left along the way
    for (var i = 0; i < 7; i++) {
      (function (i) {
        setTimeout(function () {
          var t = i / 7, puff = spawn('<svg width="14" height="14" viewBox="0 0 14 14"><circle cx="7" cy="7" r="6" fill="#e8e4da" stroke="#b9b4a6" stroke-width="1"/></svg>', x + rand(-6, 6), y - dist * t * t * .9 + 30, "fx-puff");
          puff.animate([
            { transform: "translate(-50%, -50%) scale(.5)", opacity: .9 },
            { transform: "translate(-50%, calc(-50% + 26px)) scale(1.8)", opacity: 0 }
          ], { duration: 650, easing: "ease-out", fill: "both" }).onfinish = function () { puff.remove(); };
        }, dur * Math.pow(i / 7, .8) * .75);
      })(i);
    }
  }

  // ---- Track: a little runner sprints across the screen while the "huss huss huss" clip plays, fading out as he leaves ----
  var HUSS_SRC = "sounds/track/huss.mp3";
  function limbs(a) { return '<g class="' + a + '" stroke="#17213b" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" fill="none">'; }
  // Jointed stick figure: thighs, shins, upper arms and forearms each rotate at their own joint (see .rn-* in the CSS).
  var INKC = '#17213b';
  function limb(cls, x, y, len1, len2, cls2) {
    return '<g class="' + cls + '" style="transform-origin:' + x + 'px ' + y + 'px">' +
      '<line x1="' + x + '" y1="' + y + '" x2="' + x + '" y2="' + (y + len1) + '"/>' +
      '<g class="' + cls2 + '" style="transform-origin:' + x + 'px ' + (y + len1) + 'px">' +
        '<line x1="' + x + '" y1="' + (y + len1) + '" x2="' + x + '" y2="' + (y + len1 + len2) + '"/></g></g>';
  }
  var RUNNER = '<svg width="64" height="64" viewBox="0 0 64 64" fill="none" stroke="' + INKC + '" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round">' +
    '<g class="rn-speed" stroke-width="2"><path d="M-6 28h12M-12 38h14M-4 48h10"/></g>' +
    '<g class="rn-bob">' +
      // back leg + back arm (drawn first so they sit behind the body)
      '<g class="rn-leg rn-legB">' + limb("rn-thigh", 30, 36, 13, 13, "rn-shin") + '</g>' +
      '<g transform="rotate(14 30 36)">' +
        '<g class="rn-arm rn-armB">' + limb("rn-up", 31, 21, 9, 9, "rn-fore") + '</g>' +
        '<line x1="31" y1="17" x2="30" y2="36"/>' +
        '<circle cx="34" cy="9" r="6.2" fill="#f4f0e6" stroke-width="3.2"/>' +
        '<path d="M28.5 7.5 h11" stroke="#c23b2a" stroke-width="2.8"/>' +
        '<g class="rn-arm rn-armA">' + limb("rn-up", 31, 21, 9, 9, "rn-fore") + '</g>' +
      '</g>' +
      '<g class="rn-leg rn-legA">' + limb("rn-thigh", 30, 36, 13, 13, "rn-shin") + '</g>' +
    '</g></svg>';
  var running = false;
  function sprint() {
    if (running) return;
    var dur = 3.6, au = null, fadeT = null;
    try {
      au = new Audio(HUSS_SRC); au.volume = 1; au.play().catch(function () {});
    } catch (e) {}
    // fade the sound out over the last 0.7s of the run, then stop it
    function fadeOut() {
      if (!au) return;
      var t0 = performance.now(), v0 = au.volume;
      fadeT = setInterval(function () {
        var k = Math.min(1, (performance.now() - t0) / 700);
        au.volume = v0 * (1 - k);
        if (k >= 1) { clearInterval(fadeT); au.pause(); }
      }, 30);
    }
    var fadeStart = setTimeout(fadeOut, (dur - 0.7) * 1000);
    if (reduced) { setTimeout(function () { if (au) au.pause(); }, dur * 1000); return; }
    running = true;
    // Run along the footer's black line when it's on screen; otherwise along a thin line at the bottom of the window.
    var foot = document.querySelector(".footer-mini");
    var onFoot = false, line = null, groundY = window.innerHeight;
    function ground() {
      var fr = foot && foot.getBoundingClientRect();
      onFoot = !!fr && fr.top > 80 && fr.top < window.innerHeight - 10;
      groundY = onFoot ? fr.top : window.innerHeight - 2;
      man.style.top = (groundY - 62) + "px"; man.style.bottom = "auto";
      if (line) line.style.display = onFoot ? "none" : "block";
    }
    line = document.createElement("div"); line.className = "fx fx-ground";
    document.body.appendChild(line);
    line.animate([{ opacity: 0 }, { opacity: 1, offset: .08 }, { opacity: 1, offset: .92 }, { opacity: 0 }], { duration: dur * 1000, fill: "both" });
    var man = document.createElement("div"); man.className = "fx fx-runner"; man.innerHTML = RUNNER;
    document.body.appendChild(man);
    ground();
    window.addEventListener("scroll", ground, { passive: true });
    var w = window.innerWidth;
    var dust = setInterval(function () {
      var rc = man.getBoundingClientRect();
      var d = spawn('<svg width="12" height="12" viewBox="0 0 12 12"><circle cx="6" cy="6" r="5" fill="#e8e4da" stroke="#b9b4a6" stroke-width="1"/></svg>', rc.left + 14, groundY - 6, "fx-dust");
      d.animate([{ transform: "translate(-50%,-50%) scale(.4)", opacity: .9 }, { transform: "translate(-120%,-90%) scale(1.5)", opacity: 0 }], { duration: 450, easing: "ease-out", fill: "both" }).onfinish = function () { d.remove(); };
    }, 90);
    man.animate([
      { transform: "translateX(-90px)", easing: "cubic-bezier(.25,0,.55,1)" },
      { transform: "translateX(" + (w + 90) + "px)" }
    ], { duration: dur * 1000, fill: "both" }).onfinish = function () { clearInterval(dust); window.removeEventListener("scroll", ground); man.remove(); line.remove(); running = false; };
  }

  function fire(blurb, x, y) {
    var kind = blurb.getAttribute("data-fx");
    var color = getComputedStyle(blurb).getPropertyValue("--accent").trim();
    if (kind === "tabla") tabla(x, y, color);
    else if (kind === "parts") parts(x, y);
    else if (kind === "rocket") rocket(x, y);
    else if (kind === "sprint") sprint();
  }

  document.addEventListener("click", function (e) {
    var blurb = e.target.closest && e.target.closest(".blurb[data-fx]");
    if (!blurb || e.target.closest("a")) return;
    fire(blurb, e.clientX, e.clientY);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Enter" && e.key !== " ") return;
    var blurb = document.activeElement;
    if (!blurb || !blurb.matches || !blurb.matches(".blurb[data-fx]")) return;
    e.preventDefault();
    var r = blurb.getBoundingClientRect();
    fire(blurb, r.left + r.width / 2, r.top + r.height / 3);
  });

  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) setTimeout(function () { cipher(en.target); }, 250);
      });
    }, { threshold: 1, rootMargin: "0px 0px -15% 0px" });
    document.querySelectorAll(".entry--cipher .entry-title").forEach(function (t) { io.observe(t); });
  }
})();
