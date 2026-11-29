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

  function makePhoto(src, caption) {
    var fig = document.createElement("figure");
    fig.className = "photo";
    var capHtml = caption ? ('<figcaption class="cap">' + caption + '</figcaption>') : "";
    fig.innerHTML = '<img src="' + src + '" alt="' + (caption || "Photo") + '" onerror="this.removeAttribute(\'src\')" />' + capHtml;
    return fig;
  }

  function autoGallery(thumbPath, wrap) {
    if (!thumbPath || !wrap) return;
    var m = thumbPath.match(/^(.*)\.(jpg|jpeg|png)$/i);
    if (!m) return;
    var base = m[1];
    var ext = "." + m[2];
    var i = 1;
    var grid = null;
    function tryNext() {
      if (i > 500) return;
      var src = base + "-" + i + ext;
      var img = new Image();
      img.onload = function () {
        if (!grid) {
          wrap.innerHTML = '<h2 class="section-title gallery-h">Gallery</h2><div class="photo-grid"></div>';
          grid = wrap.querySelector(".photo-grid");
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
  if (pgrid && typeof photos !== "undefined") {
    for (var p = 0; p < photos.length; p++) {
      pgrid.appendChild(makePhoto(photos[p].src, photos[p].caption));
    }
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
