function formatDateLong(iso) {
  const [y, m, d] = iso.split("-").map(Number);
  const meses = [
    "enero", "febrero", "marzo", "abril", "mayo", "junio",
    "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"
  ];
  return `${d} de ${meses[m - 1]} de ${y}`;
}

function renderPost() {
  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");
  const post = POSTS.find(p => p.id === id);
  const article = document.getElementById("postArticle");
  const footerYear = document.getElementById("footerYear");

  if (footerYear) {
    footerYear.textContent = `© ${new Date().getFullYear()}`;
  }

  if (!post) {
    article.innerHTML = `
      <p class="not-found">
        No encontré esa entrada. Puede que el link esté mal o que la hayas borrado de posts.js.
      </p>`;
    return;
  }

  document.getElementById("pageTitle").textContent = `diario — ${post.title}`;

  article.innerHTML = `
    <div class="post-meta">
      <span class="entry-date">${formatDateLong(post.date)}</span>
      ${post.mood ? `<span class="entry-mood">${post.mood}</span>` : ""}
    </div>
    <h1 class="post-title">${post.title}</h1>
    <div class="post-body">
      ${post.content.map(p => `<p>${p}</p>`).join("")}
    </div>
  `;
}

renderPost();
