  // Build one card from a data entry.
  function makeCard(item) {
    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = `
      <img class="card-img" src="${item.image}" alt="${item.title}"
           onerror="this.removeAttribute('src')" />
      <div class="card-body">
        <h3>${item.title}</h3>
        <div class="role">${item.role}</div>
        <span class="dates">${item.dates}</span>
        <p>${item.description}</p>
      </div>`;
    return card;
  }

  // Render every achievement into the grid.
  const grid = document.getElementById("achievement-grid");
  if (grid && Array.isArray(achievements)) {
    achievements.forEach((item) => grid.append(makeCard(item)));
  }

