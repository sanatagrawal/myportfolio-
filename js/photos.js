  // ===== LIFE PHOTOS =====
  // Drop images into images/life/ and list them here.
  // caption is optional (shows on hover). Add as many as you like.
  const photos = [
    { src: "images/life/photo1.jpg", caption: "" },
    { src: "images/life/photo2.jpg", caption: "" },
    { src: "images/life/photo3.jpg", caption: "" },
    { src: "images/life/photo4.jpg", caption: "" },
    { src: "images/life/photo5.jpg", caption: "" },
    { src: "images/life/photo6.jpg", caption: "" },
  ];

  5. js/main.js

  // Build one achievement card from a data entry.
  function makeCard(item) {
    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = `
      <img class="card-img" src="${item.image}" alt="${item.title}"
           onerror="this.removeAttribute('src')" />
      <div class="card-body">
  ];

