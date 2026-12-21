// ===== Home page photo collage =====
// Edit this list to change the photos and captions.
//  src:  a small copy (images/thumbs/...) so the page loads fast
//  full: the original (used if a photo has no href)
//  href: where clicking the photo takes you
//  pin:  true = red pushpin instead of tape
const collagePhotos = [
  { src: "images/thumbs/music.jpg",          full: "images/achievements/music.jpg", href: "achievements.html#hindustani-music",          caption: "tabla, mid-concert" },
  { src: "images/thumbs/miniatures-11.jpg",  full: "images/achievements/miniatures-11.jpg", href: "achievements.html#miniature-design",  caption: "the camper van (it moves!)", pin: true },
  { src: "images/thumbs/scioly-1.jpg",       full: "images/achievements/scioly-1.jpg", href: "achievements.html#science-olympiad",       caption: "scioly hardware" },
  { src: "images/thumbs/life-photo1.jpg",    full: "images/life/photo1.jpg", href: "life.html",                 caption: "lake day" },
  { src: "images/thumbs/miniatures-9.jpg",   full: "images/achievements/miniatures-9.jpg", href: "achievements.html#miniature-design",   caption: "Meerabai, in clay" },
  { src: "images/thumbs/orchestra.jpg",      full: "images/achievements/orchestra.jpg", href: "achievements.html#symphony-orchestra",      caption: "1st violin" },
  { src: "images/thumbs/scioly-12.jpg",      full: "images/achievements/scioly-12.jpg", href: "achievements.html#science-olympiad",      caption: "build season", pin: true },
  { src: "images/thumbs/ramayan.jpg",        full: "images/achievements/ramayan.jpg", href: "achievements.html#ramayan-volunteer",        caption: "Ramayan crew" },
  { src: "images/thumbs/track-4.jpg",        full: "images/achievements/track-4.jpg", href: "achievements.html#track-field",        caption: "VH track" },
  { src: "images/thumbs/miniatures-19.jpg",  full: "images/achievements/miniatures-19.jpg", href: "achievements.html#miniature-design",  caption: "house no. 1" },
  { src: "images/thumbs/miniatures-3.jpg",   full: "images/achievements/miniatures-3.jpg", href: "achievements.html#miniature-design",   caption: "house no. 2", pin: true },
];

(function () {
  var box = document.getElementById("collage");
  if (!box) return;
  var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var cards = [];
  var topZ = 1;

  function rand(a, b) { return a + Math.random() * (b - a); }
  function bounds() { return { w: box.clientWidth, h: box.clientHeight }; }
  function place(c) {
    c.el.style.transform = "translate(" + c.x + "px," + c.y + "px) rotate(" + c.r + "deg)" + (c.lift ? " scale(1.06)" : "");
  }
  function clamp(c) {
    var b = bounds(), w = c.el.offsetWidth, h = c.el.offsetHeight;
    // keep photos (and their captions) inside the board, with a tiny bit of overhang
    c.x = Math.max(-w * 0.06, Math.min(b.w - w * 0.94, c.x));
    c.y = Math.max(-h * 0.04, Math.min(b.h - h * 0.96, c.y));
  }

  // Loose grid with lots of jitter, so it looks tossed but nothing is fully hidden.
  function scatter() {
    var b = bounds();
    var cols = b.w > 640 ? 4 : 3;
    var rows = Math.ceil(cards.length / cols);
    var order = cards.slice().sort(function () { return Math.random() - 0.5; });
    order.forEach(function (c, i) {
      var w = c.el.offsetWidth, h = c.el.offsetHeight;
      var col = i % cols, row = Math.floor(i / cols);
      var cw = b.w / cols, rh = b.h / rows;
      c.x = col * cw + (cw - w) / 2 + rand(-cw * 0.25, cw * 0.25) + (row % 2 ? cw * 0.18 : 0);
      c.y = row * rh + (rh - h) / 2 + rand(-rh * 0.2, rh * 0.2);
      c.r = rand(-11, 11);
      clamp(c);
      c.el.style.zIndex = ++topZ;
      place(c);
    });
  }

  // phones get fewer photos so the board doesn't turn into a pile
  var shown = box.clientWidth < 500 ? collagePhotos.slice(0, 7) : collagePhotos;
  shown.forEach(function (p, i) {
    var fig = document.createElement("figure");
    fig.className = "polaroid" + (p.pin ? " pin" : "");
    fig.style.setProperty("--tape", rand(-8, 8).toFixed(1) + "deg");
    fig.innerHTML = '<img src="' + p.src + '" data-full="' + (p.full || p.src) + '" alt="' + (p.caption || "photo") + '" draggable="false" />' +
      '<figcaption>' + (p.caption || "") + '</figcaption>';
    box.appendChild(fig);
    var c = { el: fig, x: 0, y: 0, r: 0, lift: false };
    cards.push(c);

    var startX, startY, ox, oy, moved, lastX, lastY, lastT, vx, vy, raf;

    fig.addEventListener("pointerdown", function (e) {
      if (e.button !== 0) return;
      cancelAnimationFrame(raf);
      box.classList.remove("settling");
      fig.setPointerCapture(e.pointerId);
      fig.classList.add("dragging");
      fig.style.zIndex = ++topZ;
      startX = lastX = e.clientX; startY = lastY = e.clientY; lastT = performance.now();
      ox = c.x; oy = c.y; moved = false; vx = vy = 0;
      c.lift = true;
      c.r0 = c.r;
      place(c);
    });

    fig.addEventListener("pointermove", function (e) {
      if (!fig.hasPointerCapture(e.pointerId)) return;
      var dx = e.clientX - startX, dy = e.clientY - startY;
      if (Math.abs(dx) + Math.abs(dy) > 4) moved = true;
      var now = performance.now(), dt = Math.max(1, now - lastT);
      vx = (e.clientX - lastX) / dt; vy = (e.clientY - lastY) / dt;
      lastX = e.clientX; lastY = e.clientY; lastT = now;
      c.x = ox + dx; c.y = oy + dy;
      c.r = c.r0 + Math.max(-8, Math.min(8, vx * 6)); // swings a bit as you drag
      place(c);
    });

    function release(e) {
      if (!fig.hasPointerCapture(e.pointerId)) return;
      fig.releasePointerCapture(e.pointerId);
      fig.classList.remove("dragging");
      c.lift = false;
      c.r = c.r0 + rand(-4, 4);
      if (!moved) {
        // a click, not a drag: open the full photo
        place(c);
        if (p.href) { location.href = p.href; return; }
        var imgs = cards.map(function (k) { return k.el.querySelector("img"); });
        if (typeof openLightbox === "function") openLightbox(imgs, i);
        return;
      }
      if (reduced) { clamp(c); place(c); return; }
      // toss: keep sliding and slow down
      var sx = vx * 16, sy = vy * 16;
      (function glide() {
        sx *= 0.9; sy *= 0.9;
        c.x += sx; c.y += sy;
        clamp(c);
        place(c);
        if (Math.abs(sx) + Math.abs(sy) > 0.4) raf = requestAnimationFrame(glide);
      })();
    }
    fig.addEventListener("pointerup", release);
    fig.addEventListener("pointercancel", release);
  });

  function ready() { scatter(); }
  // wait for the first image so card heights are right
  var first = box.querySelector("img");
  if (first && !first.complete) { first.addEventListener("load", ready, { once: true }); first.addEventListener("error", ready, { once: true }); }
  else ready();
  // the polaroid frame is square, so heights are stable even before images load
  requestAnimationFrame(ready);

  // if the board changes size (phone rotated, window resized), stretch the layout to match
  var last = bounds();
  window.addEventListener("resize", function () {
    var b = bounds();
    if (!last.w || !last.h) { last = b; return; }
    var sx = b.w / last.w, sy = b.h / last.h;
    cards.forEach(function (c) { c.x *= sx; c.y *= sy; clamp(c); place(c); });
    last = b;
  });
})();
