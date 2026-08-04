function formatDate(iso) {
  const [, m, d] = iso.split("-").map(Number);
  return `${String(d).padStart(2, "0")}.${String(m).padStart(2, "0")}`;
}

function renderHome() {
  const main = document.getElementById("entradas");
  const footerYear = document.getElementById("footerYear");
  const sorted = [...POSTS].sort((a, b) => (a.date < b.date ? 1 : -1));

  if (footerYear) {
    footerYear.textContent = `© ${new Date().getFullYear()}`;
  }

  if (sorted.length === 0) {
    main.innerHTML = `<p class="empty-state">todavía no hay entradas. abre js/posts.js y agrega la primera.</p>`;
    return;
  }

  // agrupar por año
  const groups = {};
  sorted.forEach(post => {
    const year = post.date.slice(0, 4);
    if (!groups[year]) groups[year] = [];
    groups[year].push(post);
  });

  const years = Object.keys(groups).sort((a, b) => b - a);
  let globalIndex = 0;

  main.innerHTML = years.map(year => `
    <section class="year-group">
      <p class="year-label">${year}</p>
      <ul class="entries">
        ${groups[year].map(post => {
          const delay = Math.min(globalIndex % 6, 5) * 0.08;
          globalIndex++;
          return `
          <li class="entry-row reveal" style="transition-delay: ${delay}s">
            <a class="entry-card" href="post.html?id=${encodeURIComponent(post.id)}">
              <span class="entry-date">${formatDate(post.date)}</span>
              <span class="entry-title">${post.title}</span>
              ${post.mood ? `<span class="entry-mood">${post.mood}</span>` : "<span></span>"}
              <span class="entry-plus">+</span>
            </a>
          </li>
        `;
        }).join("")}
      </ul>
    </section>
  `).join("");
}

renderHome();
