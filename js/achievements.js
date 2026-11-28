  // ===== EDIT THIS LIST =====
  // Each object is one card. Copy a block to add another achievement.
  // Leave "image" pointing at a real file once you add photos; until then
  // it shows a clean gray placeholder automatically.
  const achievements = [
    {
      title: "Example Club",
      role: "President",
      dates: "2024 – Present",
      image: "images/achievements/placeholder1.jpg",
      description:
        "What you did and the impact, ideally with a number (e.g. grew the club from 10 to 50 members).",
    },
    {
      title: "Research Internship",
      role: "Research Intern",
      dates: "Summer 2025",
      image: "images/achievements/placeholder2.jpg",
      description:
        "The project and your specific contribution, in one or two sentences.",
    },
    {
      title: "National Competition",
      role: "Finalist",
      dates: "2025",
      image: "images/achievements/placeholder3.jpg",
      description:
        "Name the award, the scope (regional / national), and what you achieved.",
    },
    {
      title: "Volunteer Work",
      role: "Volunteer Lead",
      dates: "2023 – 2024",
      image: "images/achievements/placeholder4.jpg",
      description:
        "Who you helped and how often — show commitment and consistency.",
    },
  ];
  
  ---
  js/main.js — renders the cards (rarely touch this)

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
      description:
        "Who you helped and how often — show commitment and consistency.",
    },
  ];

  ---
  js/main.js — renders the cards (rarely touch this)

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
    font-weight: 600; color: var(--muted); margin-bottom: 20px;
  }
  .hero h1 {
    font-size: clamp(48px, 11vw, 104px);
    font-weight: 800; letter-spacing: -.04em; line-height: 1;
  }
  .hero-sub {
    font-size: clamp(17px, 2.4vw, 21px); color: var(--muted);
    margin-top: 22px; max-width: 520px; margin-left: auto; margin-right: auto;
  }
  .hero-cta { margin-top: 34px; display: flex; gap: 12px; justify-content: center; flex-wrap: wrap; }

  /* ---- Buttons ---- */
  .btn {
    display: inline-block; text-decoration: none; font-weight: 600; font-size: 15px;
    padding: 12px 24px; border-radius: 999px; transition: transform .12s, background .15s, color .15s;
    border: 1.5px solid var(--ink);
  }
  .btn:active { transform: translateY(1px); }
  .btn-dark { background: var(--ink); color: var(--bg); }
  .btn-dark:hover { background: #2c2c34; }
  .btn-ghost { background: transparent; color: var(--ink); }
  .btn-ghost:hover { background: var(--ink); color: var(--bg); }

  /* ---- Sections ---- */
  .section { max-width: var(--maxw); margin: 0 auto; padding: clamp(50px, 9vh, 90px) clamp(20px, 7vw,
  80px); }
  .section-title { font-size: clamp(26px, 4vw, 36px); font-weight: 700; letter-spacing: -.02em; }
  .section-head { display: flex; align-items: baseline; justify-content: space-between; gap: 16px;
  flex-wrap: wrap; margin-bottom: 30px; }
  .section-note { color: var(--muted); font-size: 15px; }
  .about-text { font-size: clamp(18px, 2.4vw, 22px); color: var(--muted); max-width: 680px; margin-top:
  14px; }

  /* ---- Achievement grid ---- */
  .grid {
    display: grid; gap: 22px;
    grid-template-columns: repeat(auto-fill, minmax(290px, 1fr));
  }
  .card {
    background: var(--surface); border: 1px solid var(--line);
    border-radius: var(--radius); overflow: hidden;
    box-shadow: var(--shadow); transition: transform .2s ease, box-shadow .2s ease;
  }
  .card:hover { transform: translateY(-5px); box-shadow: 0 18px 50px rgba(20,20,26,.13); }
  .card-img {
    width: 100%; height: 180px; object-fit: cover; display: block;
    background: linear-gradient(135deg, #ededea, #e2e1dc);
  }
  .card-body { padding: 20px 22px 24px; }
  .card h3 { font-size: 19px; font-weight: 700; letter-spacing: -.01em; }
  .card .role { font-weight: 600; font-size: 13.5px; margin-top: 3px; }
  .card .dates {
    display: inline-block; color: var(--muted); font-size: 12.5px;
    margin: 8px 0 12px; padding: 3px 10px; border: 1px solid var(--line); border-radius: 999px;
  }
  .card p { color: var(--muted); font-size: 15px; }

  /* ---- Footer ---- */
  .footer {
    text-align: center; padding: clamp(70px, 12vh, 120px) clamp(20px, 7vw, 80px) 70px;
    border-top: 1px solid var(--line); margin-top: 40px;
  }
  .footer-title { font-size: clamp(28px, 5vw, 44px); font-weight: 800; letter-spacing: -.03em; }
  .footer-links { margin: 22px 0 28px; display: flex; gap: 10px; justify-content: center; flex-wrap:
  wrap; }
  .footer-links a {
    text-decoration: none; font-weight: 600; font-size: 15px;
    padding: 10px 20px; border: 1.5px solid var(--ink); border-radius: 999px; transition: background
  .15s, color .15s;
  }
  .footer-links a:hover { background: var(--ink); color: var(--bg); }
  .footer-copy { color: var(--muted); font-size: 13px; }

  /* ---- Mobile ---- */
  @media (max-width: 560px) {
    .nav-links a { margin-left: 16px; font-size: 14px; }
    .grid { grid-template-columns: 1fr; }
  }

