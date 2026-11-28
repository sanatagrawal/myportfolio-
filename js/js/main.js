 // Build one achievement card (with bullet details).
  function makeCard(item) {
    const card = document.createElement("article");
    card.className = "card";
    const bullets = (item.details || []).map((d) => `<li>${d}</li>`).join("");
    card.innerHTML = `
      <img class="card-img" src="${item.image}" alt="${item.title}"
    const card = document.createElement("article");
    card.className = "card";
    const bullets = (item.details || []).map((d) => `<li>${d}</li>`).join("");
    card.innerHTML = `
      <img class="card-img" src="${item.image}" alt="${item.title}"
           onerror="this.removeAttribute('src')" />
      <div class="card-body">
    const bullets = (item.details || []).map((d) => `<li>${d}</li>`).join("");
    card.innerHTML = `
      <img class="card-img" src="${item.image}" alt="${item.title}"
           onerror="this.removeAttribute('src')" />
      <div class="card-body">
        <h3>${item.title}</h3>
        <div class="role">${item.role}</div>
        <span class="dates">${item.dates}</span>
        ${bullets ? `<ul class="details">${bullets}</ul>` : ""}
      </div>`;
    return card;
  }

  // Build one life photo tile.
  function makePhoto(item) {
    const fig = document.createElement("figure");
    fig.className = "photo";
    const cap = item.caption ? `<figcaption class="cap">${item.caption}</figcaption>` : "";
    fig.innerHTML = `
      <img src="${item.src}" alt="${item.caption || "Life photo"}"
           onerror="this.removeAttribute('src')" />${cap}`;
    return fig;
  }

  // Render achievements (only on pages that have the grid).
  const grid = document.getElementById("achievement-grid");
  if (grid && typeof achievements !== "undefined") {
    achievements.forEach((item) => grid.append(makeCard(item)));
  }

  // Render life photos (only on pages that have the photo grid).
  const pgrid = document.getElementById("photo-grid");
  if (pgrid && typeof photos !== "undefined") {
    photos.forEach((item) => pgrid.append(makePhoto(item)));
  }
