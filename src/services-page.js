import { SERVICES } from "./data.js";
import { initNav, initReveal } from "./nav-shared.js";

initNav();

const servicesGrid  = document.getElementById("servicesGrid");
const modalBackdrop = document.getElementById("modalBackdrop");
const modalClose    = document.getElementById("modalClose");
const modalBody     = document.getElementById("modalBody");

function buildCard(service) {
  const card = document.createElement("div");
  card.className = "service-card reveal";
  card.setAttribute("role", "button");
  card.setAttribute("tabindex", "0");
  card.setAttribute("aria-label", `${service.title} — ${service.price}`);

  card.innerHTML = `
    <span class="service-card-tag">${service.price}</span>
    <h3>${service.title}</h3>
    <p>${service.summary}</p>
    <div class="service-card-footer">
      <span class="service-card-price">View details</span>
      <span class="service-card-arrow">
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
          <path d="M2 7h10M7 2l5 5-5 5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </span>
    </div>
  `;

  card.addEventListener("click", () => openModal(service));
  card.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") openModal(service); });
  return card;
}

function openModal(service) {
  modalBody.innerHTML = `
    <div class="modal-img">
      <img src="${service.image}" alt="${service.title}" />
    </div>
    <div class="modal-inner">
      <h3>${service.title}</h3>
      <p class="modal-desc">${service.description}</p>
      <div class="modal-includes">
        <h4>What's included</h4>
        <ul>${service.includes.map(i => `<li>${i}</li>`).join("")}</ul>
      </div>
      <div class="modal-price-row">
        <span class="modal-price-label">Price range</span>
        <span class="modal-price-value">${service.price}</span>
      </div>
      <a href="/contact.html" class="btn btn-primary modal-cta-btn">Start a project</a>
    </div>
  `;
  modalBackdrop.classList.add("open");
  modalBackdrop.removeAttribute("aria-hidden");
  document.body.style.overflow = "hidden";
  modalClose.focus();
}

function closeModal() {
  modalBackdrop.classList.remove("open");
  modalBackdrop.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

modalClose.addEventListener("click", closeModal);
modalBackdrop.addEventListener("click", e => { if (e.target === modalBackdrop) closeModal(); });
document.addEventListener("keydown", e => { if (e.key === "Escape") closeModal(); });

SERVICES.forEach(svc => servicesGrid.appendChild(buildCard(svc)));
initReveal();
