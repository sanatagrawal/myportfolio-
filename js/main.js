// ===== Shared page logic =====

// Underline the nav link for the page you're on.
(function () {
  var page = location.pathname.split("/").pop() || "index.html";
  if (page === "detail.html" || /\/renders(\/|$)/.test(location.pathname)) page = "achievements.html";
  var links = document.querySelectorAll(".nav-links a");
  for (var i = 0; i < links.length; i++) {
    if (links[i].getAttribute("href") === page) links[i].setAttribute("aria-current", "page");
  }
})();

function esc(s) {
  return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

// ----- Achievements page: every entry gets the same layout -----
// Small icons marking the entries you can click for an effect.
var FX_ICONS = {
  sprint: '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><circle cx="15" cy="4.5" r="2.2" fill="currentColor"/><path d="M13 8l-3 5 3 2 1 5M10 13l-4 1M13 8l4 3 3-1M10.5 13.5L8 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  rocket: '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M12 2c3 3 4 7 3.5 12h-7C8 9 9 5 12 2z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M8.5 14L5 18l4-1M15.5 14L19 18l-4-1M10 17l2 4 2-4" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/><circle cx="12" cy="9" r="1.6" fill="currentColor"/></svg>',
  tabla: '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M9 18V5l11-2v13" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="6" cy="18" r="3" fill="currentColor"/><circle cx="17" cy="16" r="3" fill="currentColor"/></svg>',
  parts: '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>'
};

// "In progress" photos: a row of taped-down snapshots under the main photos.
function videoHtml(item) {
  if (!item.video) return "";
  return '<figure class="photo video-card"><video controls controlsList="nofullscreen" playsinline preload="metadata" src="' + item.video.src + '"' +
    (item.video.poster ? ' poster="' + item.video.poster + '"' : '') + '></video><button type="button" class="video-fs" aria-label="Full screen" title="Full screen">⛶</button>' +
    (item.video.caption ? '<figcaption>' + esc(item.video.caption) + '</figcaption>' : '') + '</figure>';
}

// Taped-down snapshots: photos, or { video, poster } items that play large when clicked.
function snapsHtml(list, title) {
  return list.map(function (p, i) {
    var tilt = ' style="--tilt:' + (i % 2 ? 2.5 : -2) + 'deg"';
    if (p.video) {
      return '<button type="button" class="snap snap-video"' + tilt + ' data-video="' + p.video + '" aria-label="Play a video of ' + esc(title) + ' in progress"><img src="' + p.poster + '" alt="" loading="lazy" /></button>';
    }
    return '<figure class="photo snap"' + tilt + '><img src="' + p + '" alt="' + esc(title) + ' in progress" loading="lazy" /></figure>';
  }).join("");
}

function processHtml(item) {
  if (!item.process || !item.process.length) return "";
  return '<div class="process"><p class="process-label">in progress</p><div class="process-row">' + snapsHtml(item.process, item.title) + '</div></div>';
}

// Collapsible "Mistakes" section, one row per project. Only used on the full story page.
function mistakesHtml(item) {
  if (!item.mistakes || !item.mistakes.length) return "";
  return '<details class="build-log mistakes" open><summary><h2>Mistakes</h2></summary>' + item.mistakes.map(function (m) {
    return '<details class="log-entry"><summary><h3>' + esc(m.title) + '</h3></summary><ul class="mistake-list">' +
      m.text.map(function (t) { return '<li>' + t + '</li>'; }).join("") + '</ul></details>';
  }).join("") + '</details>';
}

// Build log (item.buildLog): numbered entries, only on the "Full story" page.
function buildLogHtml(item) {
  if (!item.buildLog || !item.buildLog.length) return "";
  return '<details class="build-log" open><summary><h2>' + esc(item.buildLogTitle || "Build log") + '</h2></summary>' + item.buildLog.map(function (e, i) {
    return '<details class="log-entry"><summary><h3>Entry <span class="num">' + (i + 1) + '</span>' + (e.title ? ': ' + esc(e.title) : '') + '</h3></summary>' +
      (e.text || []).map(function (t) { return '<p class="log-text">' + t + '</p>'; }).join("") +
      '<div class="process-row gallery-set">' + snapsHtml(e.images || [], (e.title || item.title).replace(/:\s*$/, "")) + '</div></details>';
  }).join("") + '</details>';
}

// Audio clip buttons (item.clips). Files can be added later; missing ones say so instead of failing.
function clipsHtml(item) {
  if (!item.clips || !item.clips.length) return "";
  var b = "";
  item.clips.forEach(function (c) {
    // src can be one file or a list; a list plays the next one on each click.
    var src = Array.isArray(c.src) ? c.src.join("|") : c.src;
    b += '<button type="button" class="clip" data-src="' + src + '"><span class="clip-icon" aria-hidden="true">▶</span><span class="clip-label">' + esc(c.label) + '</span></button>';
  });
  return '<div class="clips">' + b + '</div>';
}
(function () {
  var current = null, currentBtn = null;
  function reset(btn) { if (btn) { btn.classList.remove("playing"); btn.querySelector(".clip-icon").textContent = "▶"; } }
  document.addEventListener("click", function (e) {
    var btn = e.target.closest && e.target.closest(".clip");
    if (!btn) return;
    var list = btn.dataset.src.split("|");
    var cycling = list.length > 1;
    if (!cycling && currentBtn === btn && current && !current.paused) { current.pause(); reset(btn); currentBtn = null; return; }
    if (current) { current.pause(); reset(currentBtn); }
    var n = Number(btn.dataset.next || 0);
    btn.dataset.next = (n + 1) % list.length;
    var audio = new Audio(list[n]);
    current = audio; currentBtn = btn;
    audio.addEventListener("ended", function () { reset(btn); });
    audio.addEventListener("error", function () {
      reset(btn);
      if (btn.classList.contains("soon")) return;
      var label = btn.querySelector(".clip-label"), text = label.textContent;
      btn.classList.add("soon"); label.textContent = "recording coming soon";
      setTimeout(function () { label.textContent = text; btn.classList.remove("soon"); }, 1800);
    });
    audio.play().then(function () {
      btn.classList.add("playing"); btn.querySelector(".clip-icon").textContent = "■";
    }).catch(function () {});
  });
})();

// Extra links under the text (item.links)
function linksHtml(item) {
  return (item.links || []).map(function (l) { return '<p class="entry-link"><a class="more" href="' + l.href + '">' + esc(l.label) + ' →</a></p>'; }).join("");
}

// small hand-drawn arrow for the "click me" notes
var HINT_ARROW = '<svg viewBox="0 0 40 36" width="40" height="36"><path d="M5 6 C 20 3, 32 8, 28 26" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M34.9 20.3 L28 26 L24.1 17.9" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';

function makeEntry(item) {
  var photos = item.photos || [];
  var full = function (p) { return p.replace("images/thumbs/", "images/achievements/"); };
  var media;
  if (photos.length) {
    var strip = "";
    photos.slice(1, item.stripMax || 5).forEach(function (p) {
      strip += '<figure class="photo"><img src="' + p + '" data-full="' + full(p) + '" alt="' + esc(item.title) + ' photo" loading="lazy" /></figure>';
    });
    media = '<figure class="cover"><img src="' + photos[0] + '" data-full="' + full(photos[0]) + '" alt="' + esc(item.title) + '" loading="lazy" /></figure>' +
      (strip ? '<div class="strip' + (Math.min(photos.length, item.stripMax || 5) === 6 ? ' strip--five' : '') + '">' + strip + '</div>' : '');
  } else {
    media = '<div class="cover cover-empty" aria-hidden="true"><span>' + esc(item.title.charAt(0)) + '</span></div>';
  }

  var clickable = item.effect === "tabla" || item.effect === "parts" || item.effect === "rocket" || item.effect === "sprint";
  var sec = document.createElement("section");
  sec.className = "entry" + (item.effect ? " entry--" + item.effect : "");
  sec.id = item.id;
  sec.innerHTML =
    '<div class="entry-text">' +
      '<h3 class="entry-title">' + esc(item.title) + '</h3>' +
      '<p class="meta"><span>' + esc(item.role) + '</span><span class="dates">' + esc(item.dates) + '</span></p>' +
      (item.hint ? '<div class="hint-note" aria-hidden="true"><span>' + esc(item.hint) + '</span>' + HINT_ARROW + '</div>' : '') +
      '<div class="blurb' + (clickable ? ' is-clickable" data-fx="' + item.effect + '" tabindex="0" role="button" aria-label="' + esc(item.title) + ': click for a sound and animation' : '') + '">' +
        (clickable ? '<span class="fx-icon">' + FX_ICONS[item.effect] + '</span>' : '') +
        '<p>' + (item.long || item.summary || "") + '</p>' +
        // a blurb ending in ":" ("Some of my projects include:") gets its list right underneath
        (/:\s*$/.test(item.long || "") && item.details && item.details.length
          ? '<ul class="detail-bullets blurb-list">' + item.details.map(function (d) { return '<li>' + d + '</li>'; }).join("") + '</ul>'
          : '') +
      '</div>' +
      clipsHtml(item) +
      linksHtml(item) +
      (item.story ? '<div class="story"><h4>The story</h4><p>' + item.story + '</p></div>' : '') +
      (item.oops ? '<p class="oops">' + item.oops + '</p>' : '') +
      '<a class="more" href="detail.html?id=' + item.id + '">Full story + all photos →</a>' +
    '</div>' +
    '<div class="gallery-set">' + media + processHtml(item) + '</div>';
  return sec;
}

var achRoot = document.getElementById("achievement-root");
if (achRoot && typeof achievements !== "undefined") {
  var currentCat = null;
  achievements.forEach(function (item) {
    if (item.category !== currentCat) {
      currentCat = item.category;
      var h = document.createElement("h2");
      h.className = "section-title cat-title";
      h.textContent = item.category;
      achRoot.appendChild(h);
    }
    achRoot.appendChild(makeEntry(item));
  });
}

// ----- Photo galleries (life page + detail pages) -----
// Loads photo1, photo2, ... in order. Skips over a missing number (e.g. a deleted photo)
// and only stops after 3 missing in a row.
// withBase: also try the un-numbered file first (e.g. scioly.jpg before scioly-1.jpg).
function loadSequence(prefix, sep, ext, container, headingWrap, withBase, onDone, startAt) {
  var i = startAt || (withBase ? 0 : 1);
  var misses = 0;
  var grid = null;
  function tryNext() {
    if (i > 500 || misses >= 3) { if (onDone) onDone(grid); return; }
    var src = i === 0 ? prefix + ext : prefix + sep + i + ext;
    var img = new Image();
    img.onload = function () {
      if (!grid) {
        if (headingWrap) {
          headingWrap.innerHTML = '<h2 class="section-title gallery-h">Gallery</h2><div class="photo-grid"></div>';
          grid = headingWrap.querySelector(".photo-grid");
        } else {
          grid = container;
        }
      }
      var fig = document.createElement("figure");
      fig.className = "photo";
      fig.appendChild(img);
      grid.appendChild(fig);
      misses = 0;
      i = i + 1;
      tryNext();
    };
    img.onerror = function () {
      misses = misses + 1;
      i = i + 1;
      tryNext();
    };
    img.src = src;
  }
  tryNext();
}

function autoGallery(thumbPath, wrap, item) {
  if (!thumbPath || !wrap) return;
  var m = thumbPath.match(/^(.*)\.(jpg|jpeg|png)$/i);
  if (!m) return;
  // once the photos are in, drop the item's video (if any) in as the last tile of the gallery
  loadSequence(m[1], "-", "." + m[2], null, wrap, true, function (grid) {
    if (grid && item && item.galleryMix) {
      item.galleryMix.forEach(function (m) {
        var spot = grid.children[m.at - 1] || null, tile = document.createElement("div");
        tile.innerHTML = m.video ? videoHtml({ video: { src: m.video, poster: m.poster } })
          : '<figure class="photo"><img src="' + m.src + '" alt="" loading="lazy" /></figure>';
        grid.insertBefore(tile.firstChild, spot);
      });
    }
    if (!item || !item.video) return;
    if (!grid) {
      wrap.innerHTML = '<h2 class="section-title gallery-h">Gallery</h2><div class="photo-grid"></div>';
      grid = wrap.querySelector(".photo-grid");
    }
    grid.insertAdjacentHTML("beforeend", videoHtml(item));
  });
}

var pgrid = document.getElementById("photo-grid");
if (pgrid) {
  // photos in the order set in js/photos.js, then any newer ones that aren't listed yet
  var order = typeof lifeOrder !== "undefined" ? lifeOrder : [];
  order.forEach(function (n) {
    var fig = document.createElement("figure");
    fig.className = "photo";
    var img = new Image();
    img.loading = "lazy";
    img.onerror = function () { fig.remove(); }; // skip deleted photos
    fig.appendChild(img);
    pgrid.appendChild(fig);
    img.src = "images/life/photo" + n + ".jpg";
  });
  loadSequence("images/life/photo", "", ".jpg", pgrid, null, false, null, Math.max.apply(null, [0].concat(order)) + 1);
}

var detailRoot = document.getElementById("detail-root");
if (detailRoot && typeof achievements !== "undefined") {
  var id = new URLSearchParams(location.search).get("id");
  var found = null;
  for (var d = 0; d < achievements.length; d++) {
    if (achievements[d].id === id) { found = achievements[d]; break; }
  }
  if (!found) {
    detailRoot.innerHTML = '<h1 class="page-title">Not found</h1><p class="section-note">That item does not exist. <a href="achievements.html">Back to the list</a></p>';
  } else {
    document.title = found.title + " — Sanat Agrawal";
    var bulletsHtml = "";
    if (found.details) {
      for (var b = 0; b < found.details.length; b++) {
        bulletsHtml = bulletsHtml + '<li>' + found.details[b] + '</li>';
      }
    }
    var html =
      '<p class="hero-eyebrow">' + found.category + '</p>' +
      '<h1 class="page-title">' + found.title + '</h1>' +
      '<div class="detail-meta"><span class="role">' + found.role + '</span><span class="dates">' + found.dates + '</span></div>';
    if (found.long) { html = html + '<p class="about-text detail-long">' + found.long + '</p>'; }
    html = html + clipsHtml(found);
    if (found.story) { html = html + '<div class="story"><h4>The story</h4><p>' + found.story + '</p></div>'; }
    if (found.oops) { html = html + '<p class="oops">' + found.oops + '</p>'; }
    if (found.more && found.more.length) {
      html = html + '<div class="about-text detail-more">' + found.more.map(function (m) { return '<p>' + m + '</p>'; }).join("") + '</div>';
    }
    if (bulletsHtml) { html = html + '<ul class="detail-bullets">' + bulletsHtml + '</ul>'; }
    html = html + buildLogHtml(found) + linksHtml(found) + mistakesHtml(found);
    if (found.process && found.process.length) { html = html + '<div class="gallery-set">' + processHtml(found) + '</div>'; }
    html = html + '<div id="gallery-wrap"></div>';
    detailRoot.innerHTML = html;
    autoGallery(found.image, document.getElementById("gallery-wrap"), found);
  }
}

// ----- Lightbox -----
var lb = document.createElement("div");
lb.className = "lightbox";
lb.innerHTML =
  '<span class="lightbox-close">&times;</span>' +
  '<span class="lightbox-nav lightbox-prev">&#8249;</span>' +
  '<img class="lightbox-img" src="" alt="" />' +
  '<span class="lightbox-nav lightbox-next">&#8250;</span>';
document.body.appendChild(lb);
var lbImg = lb.querySelector(".lightbox-img");
var lbList = [];
var lbIndex = 0;

function fullSrc(img) { return img.getAttribute("data-full") || img.src; }

function lbShow(idx) {
  if (lbList.length === 0) return;
  if (idx < 0) idx = lbList.length - 1;
  if (idx >= lbList.length) idx = 0;
  lbIndex = idx;
  lbImg.src = fullSrc(lbList[idx]);
}

// Used by the home-page collage too.
function openLightbox(list, idx) {
  lbList = list;
  lbShow(idx);
  lb.className = "lightbox open";
}

function lbClose() {
  lb.className = "lightbox";
  lbImg.src = "";
}

document.addEventListener("click", function (e) {
  var t = e.target;
  if (!t) return;
  var cls = typeof t.className === "string" ? t.className : "";
  if (t.tagName === "IMG" && t.closest && t.closest(".photo, .cover")) {
    var set = t.closest(".photo-grid, .gallery-set");
    var list = set ? Array.prototype.slice.call(set.querySelectorAll(".photo img, .cover img")) : [t];
    openLightbox(list, list.indexOf(t));
    return;
  }
  if (cls.indexOf("lightbox-prev") !== -1) { lbShow(lbIndex - 1); return; }
  if (cls.indexOf("lightbox-next") !== -1) { lbShow(lbIndex + 1); return; }
  if (t === lb || cls.indexOf("lightbox-close") !== -1) { lbClose(); }
});

document.addEventListener("keydown", function (e) {
  if (lb.className.indexOf("open") === -1) return;
  if (e.key === "Escape") { lbClose(); }
  else if (e.key === "ArrowRight") { lbShow(lbIndex + 1); }
  else if (e.key === "ArrowLeft") { lbShow(lbIndex - 1); }
});

// Videos in the "in progress" strip: click the snapshot to play it large; click outside or press Esc to close.
(function () {
  var box = null, opener = null;
  function close() {
    if (!box) return;
    box.querySelector("video").pause();
    box.remove(); box = null;
    if (opener) opener.focus();
  }
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest(".snap-video");
    if (b) {
      close();
      opener = b;
      box = document.createElement("div");
      box.className = "video-pop";
      box.innerHTML = '<video controls autoplay playsinline src="' + b.dataset.video + '"></video><button type="button" class="video-pop-close" aria-label="Close video">×</button>';
      document.body.appendChild(box);
      box.querySelector("button").focus();
    } else if (box && (e.target === box || e.target.closest(".video-pop-close"))) close();
  });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });
})();

// Full-screen button for video cards (the built-in one is hidden so this always works).
// Uses real full screen when the browser allows it, otherwise fills the window.
(function () {
  function closeFill() {
    var c = document.querySelector(".video-card.is-fill");
    if (c) { c.classList.remove("is-fill"); document.body.classList.remove("video-fill"); }
  }
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeFill(); });
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest(".video-fs");
    if (!b) return;
    var card = b.parentNode, v = card.querySelector("video");
    if (card.classList.contains("is-fill")) { closeFill(); return; }
    function fill() { card.classList.add("is-fill"); document.body.classList.add("video-fill"); }
    var go = v.requestFullscreen || v.webkitRequestFullscreen;
    if (go) {
      var r; try { r = go.call(v); } catch (err) { fill(); return; }
      if (r && r.catch) r.catch(fill);
      // some embedded browsers accept the request but never enter full screen
      setTimeout(function () { if (!document.fullscreenElement && !document.webkitFullscreenElement) fill(); }, 350);
    } else if (v.webkitEnterFullscreen) { v.webkitEnterFullscreen(); }
    else fill();
  });
})();

// ===== Little profile bubble in the nav: click for a joke =====
(function () {
  var nav = document.querySelector(".nav");
  if (!nav) return;
  var JOKES = [
    "Why was the JavaScript developer sad? He didn't know how to Node his feelings.",
    "Track is just paying money to voluntarily experience cardiovascular distress in public.",
    "My code works perfectly. Unfortunately, I have no idea why, so I'm afraid to touch it.",
    "Why don't Science Olympiad students trust atoms? Because they make up everything, including our test scores.",
    "Math Team is just a group of people who think getting a 6-minute problem down to 5 minutes is a personality trait.",
    "My miniature house has better interior design than my actual room. The tiny residents are living better than me.",
    "My miniature residents have a fully furnished house. I have a pile of laundry.",
    "The hardest part of tabla is explaining to people that you're not just hitting two drums.",
    "Nothing builds character like constructing something for three months and watching it fail during impound.",
    "BPA is where we learn professional communication by sending each other messages that say \"are you done yet.\"",
    "My favorite part of track is the part where practice ends.",
    "Why do we press harder on the remote when the batteries are dying? Are we trying to intimidate it?"
  ];
  var last = -1;
  var wrap = document.createElement("div");
  wrap.className = "pfp-wrap";
  wrap.innerHTML = '<button type="button" class="pfp" aria-label="Tell me a joke" aria-expanded="false"><img src="images/pfp.jpg" alt="Sanat" /></button>' +
    '<div class="pfp-bubble" role="status" aria-live="polite" hidden></div>' +
    '<div class="pfp-hint" aria-hidden="true"><svg viewBox="0 0 30 38" width="30" height="38"><path d="M11 36 C 3 25, 16 22, 16 4.5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><path d="M11.2 13.4 L16 4.5 L20.8 13.4" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg><span>wanna laugh?</span></div>';
  nav.appendChild(wrap);
  // the little "wanna laugh?" note goes away for the rest of the visit once the face has been clicked
  var hint = wrap.querySelector(".pfp-hint");
  try { if (sessionStorage.getItem("pfpHint")) hint.hidden = true; } catch (e) {}
  var btn = wrap.querySelector(".pfp"), bubble = wrap.querySelector(".pfp-bubble"), timer = null;
  function hide() { bubble.hidden = true; btn.setAttribute("aria-expanded", "false"); clearTimeout(timer); }
  btn.addEventListener("click", function (e) {
    e.stopPropagation();
    hint.hidden = true; try { sessionStorage.setItem("pfpHint", "1"); } catch (err) {}
    var n; do { n = Math.floor(Math.random() * JOKES.length); } while (n === last && JOKES.length > 1);
    last = n;
    bubble.textContent = JOKES[n];
    bubble.hidden = false;
    btn.setAttribute("aria-expanded", "true");
    bubble.classList.remove("pop"); void bubble.offsetWidth; bubble.classList.add("pop");
    clearTimeout(timer); timer = setTimeout(hide, 7000);
  });
  document.addEventListener("click", function (e) { if (!wrap.contains(e.target)) hide(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") hide(); });
})();
