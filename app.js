const postsGrid = document.getElementById("articles");
const searchInput = document.getElementById("searchInput");
const filterButtons = document.querySelectorAll(".filter-btn");

let allPosts = [];
let activeCategory = "All";

async function loadPosts() {
  try {
    const res = await fetch("posts.json");
    allPosts = await res.json();
    renderPosts();
  } catch (err) {
    postsGrid.innerHTML = `<p style="color:#94a3b8;">Could not load articles. Please open this site via a local server or GitHub Pages.</p>`;
  }
}

function renderPosts() {
  const query = searchInput.value.trim().toLowerCase();
  const filtered = allPosts.filter((post) => {
    const matchCategory = activeCategory === "All" || post.category === activeCategory;
    const matchQuery =
      !query ||
      post.title.toLowerCase().includes(query) ||
      post.summary.toLowerCase().includes(query) ||
      post.category.toLowerCase().includes(query);
    return matchCategory && matchQuery;
  });

  if (filtered.length === 0) {
    postsGrid.innerHTML = `<p style="color:#94a3b8;">No matching guides found.</p>`;
    return;
  }

  postsGrid.innerHTML = filtered
    .map(
      (post) => `
      <article class="card">
        <div class="card-meta">
          <span>${post.category}</span>
          <span>${post.date}</span>
        </div>
        <h2>${post.title}</h2>
        <p>${post.summary}</p>
        <div class="card-actions">
          <span style="font-size:0.82rem;color:#94a3b8;">Commission: ${post.commission}</span>
          <a class="btn-primary" href="${post.affiliateUrl}" target="_blank" rel="nofollow sponsored noopener">Check Tool →</a>
        </div>
      </article>
    `
    )
    .join("");
}

searchInput.addEventListener("input", renderPosts);

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    activeCategory = btn.dataset.category;
    renderPosts();
  });
});

loadPosts();
