  function makeCard(item) {
    var a = document.createElement("a");
    a.className = "card-link";
    a.href = "detail.html?id=" + item.id;
    a.innerHTML =
      '<article class="card">' +
      '<img class="card-img" src="' + item.image + '" alt="' + item.title + '" onerror="this.removeAttribute(\'src\')" />' +
      '<div class="card-body">' +
      '<h3>' + item.title + '</h3>' +
      '<div class="role">' + item.role + '</div>' +
      '<span class="dates">' + item.dates + '</span>' +
      '<p class="card-summary">' + (item.summary || "") + '</p>' +
      '<span class="view">View &rarr;</span>' +
      '</div></article>';
    return a;
  }

  function loadSequence(prefix, sep, ext, container, headingWrap) {
    var i = 1;
    var grid = null;
    function tryNext() {
      if (i > 500) return;
      var src = prefix + sep + i + ext;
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
        i = i + 1;
        tryNext();
      };
      img.onerror = function () {};
      img.src = src;
    }
    tryNext();
  }

  function autoGallery(thumbPath, wrap) {
    if (!thumbPath || !wrap) return;
    var m = thumbPath.match(/^(.*)\.(jpg|jpeg|png)$/i);
    if (!m) return;
    loadSequence(m[1], "-", "." + m[2], null, wrap);
  }

  var achRoot = document.getElementById("achievement-root");
  if (achRoot && typeof achievements !== "undefined") {
    var currentCat = null;
    var cgrid = null;
    for (var k = 0; k < achievements.length; k++) {
      var aItem = achievements[k];
      if (aItem.category !== currentCat) {
        currentCat = aItem.category;
        var sec = document.createElement("section");
        sec.className = "cat";
        sec.innerHTML = '<h2 class="section-title cat-title">' + aItem.category + '</h2>';
        cgrid = document.createElement("div");
        cgrid.className = "grid";
        sec.appendChild(cgrid);
        achRoot.appendChild(sec);
      }
      cgrid.appendChild(makeCard(aItem));
    }
  }

  var pgrid = document.getElementById("photo-grid");
  if (pgrid) {
    loadSequence("images/life/photo", "", ".jpg", pgrid, null);
  }

  var detailRoot = document.getElementById("detail-root");
  if (detailRoot && typeof achievements !== "undefined") {
    var id = new URLSearchParams(location.search).get("id");
    var found = null;
    for (var d = 0; d < achievements.length; d++) {
      if (achievements[d].id === id) { found = achievements[d]; break; }
    }
    if (!found) {
      detailRoot.innerHTML = '<h1 class="page-title">Not found</h1><p class="section-note">That item does not exist. <a href="achievements.html">Back to achievements</a></p>';
    } else {
      document.title = found.title + " - Sanat Agrawal";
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
      if (bulletsHtml) { html = html + '<ul class="detail-bullets">' + bulletsHtml + '</ul>'; }
      html = html + '<div id="gallery-wrap"></div>';
      detailRoot.innerHTML = html;
      autoGallery(found.image, document.getElementById("gallery-wrap"));
    }
  }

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

  function lbShow(idx) {
    if (lbList.length === 0) return;
    if (idx < 0) idx = lbList.length - 1;
    if (idx >= lbList.length) idx = 0;
    lbIndex = idx;
    lbImg.src = lbList[idx].src;
  }

  function lbClose() {
    lb.className = "lightbox";
    lbImg.src = "";
  }

  document.addEventListener("click", function (e) {
    var t = e.target;
    if (!t) return;
    var cls = t.className || "";
    if (t.tagName === "IMG" && t.closest && t.closest(".photo")) {
      var gridEl = t.closest(".photo-grid");
      if (gridEl) {
        lbList = Array.prototype.slice.call(gridEl.querySelectorAll(".photo img"));
      } else {
        lbList = [t];
      }
      lbIndex = lbList.indexOf(t);
      lbImg.src = t.src;
      lb.className = "lightbox open";
      return;
    }
    if (cls.indexOf && cls.indexOf("lightbox-prev") !== -1) { lbShow(lbIndex - 1); return; }
    if (cls.indexOf && cls.indexOf("lightbox-next") !== -1) { lbShow(lbIndex + 1); return; }
    if (t === lb || (cls.indexOf && cls.indexOf("lightbox-close") !== -1)) { lbClose(); }
  });

  document.addEventListener("keydown", function (e) {
    if (lb.className.indexOf("open") === -1) return;
    if (e.key === "Escape") { lbClose(); }
    else if (e.key === "ArrowRight") { lbShow(lbIndex + 1); }
    else if (e.key === "ArrowLeft") { lbShow(lbIndex - 1); }
  });
