const grid = document.getElementById("project-grid");
const filters = document.querySelector(".filters");
const modal = document.getElementById("modal");

function renderProjects(category = "All") {
  grid.innerHTML = "";
  projects
    .filter(p => category === "All" || p.category === category)
    .forEach(p => {
      const card = document.createElement("button");
      card.className = "card";
      card.innerHTML = `
        <img src="${p.image}" alt="Screenshot of ${p.title}" loading="lazy">
        <div class="card-body"><h3>${p.title}</h3><p>${p.summary}</p></div>`;
      card.addEventListener("click", () => openModal(p));
      grid.appendChild(card);
    });
}

function renderFilters() {
  const cats = ["All", ...new Set(projects.map(p => p.category))];
  cats.forEach((cat, i) => {
    const b = document.createElement("button");
    b.textContent = cat;
    b.setAttribute("aria-pressed", i === 0);
    b.addEventListener("click", () => {
      filters.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", "false"));
      b.setAttribute("aria-pressed", "true");
      renderProjects(cat);
    });
    filters.appendChild(b);
  });
}

function openModal(p) {
  document.getElementById("modal-img").src = p.image;
  document.getElementById("modal-img").alt = `Screenshot of ${p.title}`;
  document.getElementById("modal-title").textContent = p.title;
  document.getElementById("modal-desc").textContent = p.description;
  document.getElementById("modal-tags").innerHTML = p.tags.map(t => `<li>${t}</li>`).join("");
  document.getElementById("modal-live").href = p.live;
  document.getElementById("modal-code").href = p.code;
  modal.showModal();
}
modal.querySelector(".modal-close").addEventListener("click", () => modal.close());
modal.addEventListener("click", e => { if (e.target === modal) modal.close(); });

// Mobile menu
const toggle = document.querySelector(".nav-toggle");
const nav = document.getElementById("nav");
toggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", open);
});
nav.addEventListener("click", e => {
  if (e.target.tagName === "A") { nav.classList.remove("open"); toggle.setAttribute("aria-expanded", "false"); }
});

// Contact form: opens the visitor's email app. Swap for Formspree/Netlify Forms later.
document.getElementById("contact-form").addEventListener("submit", e => {
  e.preventDefault();
  const f = new FormData(e.target);
  const body = encodeURIComponent(`${f.get("message")}\n\nFrom: ${f.get("name")} (${f.get("email")})`);
  window.location.href = `mailto:you@example.com?subject=Portfolio%20message&body=${body}`;
  document.getElementById("form-note").textContent = "Opening your email app to send the message.";
});

document.getElementById("year").textContent = new Date().getFullYear();
renderFilters();
renderProjects();
