  // ---- Build one achievement card (links to its detail page) ----
  function makeCard(item) {
    const a = document.createElement("a");
    a.className = "card-link";
    a.href = `detail.html?id=${item.id}`;
    a.innerHTML = `
      <article class="card">
        <img class="card-img" src="${item.image}" alt="${item.title}"
             onerror="this.removeAttribute('src')" />
        <div class="card-body">
          <h3>${item.title}</h3>
          <div class="role">${item.role}</div>
          <span class="dates">${item.dates}</span>
          <p class="card-summary">${item.summary || ""}</p>
          <span class="view">View →</span>
        </div>
      </article>`;
    return a;
  }

  // ---- Build one photo tile ----
  function makePhoto(src, caption) {
    const fig = document.createElement("figure");
    fig.className = "photo";
    const cap = caption ? `<figcaption class="cap">${caption}</figcaption>` : "";
    fig.innerHTML = `
      <img src="${src}" alt="${caption || "Photo"}"
           onerror="this.removeAttribute('src')" />${cap}`;
    return fig;
  }

  // ---- Auto-gallery: load <base>-1, <base>-2, ... until one is missing ----
  function autoGallery(thumbPath, wrap) {
    if (!thumbPath || !wrap) return;
    const m = thumbPath.match(/^(.*)\.(jpg|jpeg|png)$/i);
    if (!m) return;
    const base = m[1];          // e.g. "images/achievements/scioly"
    const ext = "." + m[2];     // e.g. ".jpg"
    const MAX = 500;            // safety cap (effectively unlimited)
    let i = 1, grid = null;

    (function tryNext() {
      if (i > MAX) return;
      const src = `${base}-${i}${ext}`;
      const img = new Image();
      img.onload = () => {
        if (!grid) {
          wrap.innerHTML =
            `<h2 class="section-title gallery-h">Gallery</h2><div class="photo-grid"></div>`;
          grid = wrap.querySelector(".photo-grid");
        }
        const fig = document.createElement("figure");
        fig.className = "photo";
        fig.append(img);
        grid.append(fig);
        i++;
        tryNext();            // look for the next number
      };
      img.onerror = () => { /* no more photos — stop quietly */ };
      img.src = src;
    })();
  }

  // ---- Achievements page: group cards by category ----
  const achRoot = document.getElementById("achievement-root");
  if (achRoot && typeof achievements !== "undefined") {
    const order = ["Music & Arts", "STEM & Academics", "Service & Community", "Athletics"];
    const cats = [];
    achievements.forEach((a) => { if (!cats.includes(a.category)) cats.push(a.category); });
    cats.sort((a, b) => {
      const ia = order.indexOf(a), ib = order.indexOf(b);
      return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
    });
    cats.forEach((cat) => {
      const sec = document.createElement("section");
      sec.className = "cat";
      const grid = document.createElement("div");
      grid.className = "grid";
      achievements.filter((a) => a.category === cat).forEach((item) => grid.append(makeCard(item)));
      sec.innerHTML = `<h2 class="section-title cat-title">${cat}</h2>`;
      sec.append(grid);
      achRoot.append(sec);
    });
  }

  // ---- Life page: render photos ----
  const pgrid = document.getElementById("photo-grid");
  if (pgrid && typeof photos !== "undefined") {
    photos.forEach((item) => pgrid.append(makePhoto(item.src, item.caption)));
  }

  // ---- Detail page: render one achievement ----
  // ---- Life page: render photos ----
  const pgrid = document.getElementById("photo-grid");
  if (pgrid && typeof photos !== "undefined") {
    photos.forEach((item) => pgrid.append(makePhoto(item.src, item.caption)));
  }

  // ---- Detail page: render one achievement ----
  const detailRoot = document.getElementById("detail-root");
  if (detailRoot && typeof achievements !== "undefined") {
    const id = new URLSearchParams(location.search).get("id");
    const item = achievements.find((a) => a.id === id);
    if (!item) {
      detailRoot.innerHTML = `
        <h1 class="page-title">Not found</h1>
        <p class="section-note">That item doesn't exist.
          <a href="achievements.html">Back to achievements →</a></p>`;
    } else {
      document.title = `${item.title} — Sanat Agrawal`;
      const bullets = (item.details || []).map((d) => `<li>${d}</li>`).join("");
      detailRoot.innerHTML = `
        <p class="hero-eyebrow">${item.category}</p>
        <h1 class="page-title">${item.title}</h1>
        <div class="detail-meta">
          <span class="role">${item.role}</span>
          <span class="dates">${item.dates}</span>
        </div>
        ${item.long ? `<p class="about-text detail-long">${item.long}</p>` : ""}
        ${bullets ? `<ul class="detail-bullets">${bullets}</ul>` : ""}
        <div id="gallery-wrap"></div>`;
      autoGallery(item.image, document.getElementById("gallery-wrap"));
    }
  }
