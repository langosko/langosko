import { PORTFOLIO, CATEGORIES } from "./data.js";
import { initNav, initReveal } from "./nav-shared.js";

initNav();

const filterBar        = document.getElementById("filterBar");
const portfolioGrid    = document.getElementById("portfolioGrid");
const lightboxBackdrop = document.getElementById("lightboxBackdrop");
const lightboxClose    = document.getElementById("lightboxClose");
const lightboxContent  = document.getElementById("lightboxContent");

let activeFilter = "All";

// Build filter buttons
CATEGORIES.forEach(cat => {
  const btn = document.createElement("button");
  btn.className = "filter-btn" + (cat === "All" ? " active" : "");
  btn.textContent = cat;
  btn.addEventListener("click", () => {
    activeFilter = cat;
    filterBar.querySelectorAll(".filter-btn").forEach(b => b.classList.toggle("active", b.textContent === cat));
    renderGrid();
  });
  filterBar.appendChild(btn);
});

function renderGrid() {
  portfolioGrid.innerHTML = "";
  const items = activeFilter === "All" ? PORTFOLIO : PORTFOLIO.filter(p => p.category === activeFilter);
  items.forEach(item => {
    const el = document.createElement("div");
    el.className = "portfolio-item reveal";
    el.setAttribute("role", "button");
    el.setAttribute("tabindex", "0");
    el.setAttribute("aria-label", item.title);
    el.innerHTML = `
      <span class="portfolio-tag">${item.category}</span>
      <img src="${item.image}" alt="${item.title}" loading="lazy" />
      <div class="portfolio-overlay">
        <h3>${item.title}</h3>
        <p>${item.client || ""}</p>
      </div>
    `;
    el.addEventListener("click", () => openLightbox(item));
    el.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") openLightbox(item); });
    portfolioGrid.appendChild(el);
  });
  initReveal();
}

function openLightbox(item) {
  lightboxContent.innerHTML = `
    <div class="lightbox-image">
      <img src="${item.image}" alt="${item.title}" />
    </div>
    <div class="lightbox-info">
      <p class="label">${item.category}</p>
      <h3>${item.title}</h3>
      <p>${item.description}</p>
      <div class="lightbox-meta">
        ${item.client ? `<div class="lightbox-meta-item"><span>Client</span><span>${item.client}</span></div>` : ""}
        <div class="lightbox-meta-item"><span>Year</span><span>${item.year}</span></div>
        ${item.tools ? `<div class="lightbox-meta-item"><span>Tools</span><span>${item.tools.join(", ")}</span></div>` : ""}
      </div>
    </div>
  `;
  lightboxBackdrop.classList.add("open");
  lightboxBackdrop.removeAttribute("aria-hidden");
  document.body.style.overflow = "hidden";
  lightboxClose.focus();
}

function closeLightbox() {
  lightboxBackdrop.classList.remove("open");
  lightboxBackdrop.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

lightboxClose.addEventListener("click", closeLightbox);
lightboxBackdrop.addEventListener("click", e => { if (e.target === lightboxBackdrop) closeLightbox(); });
document.addEventListener("keydown", e => { if (e.key === "Escape") closeLightbox(); });

renderGrid();
