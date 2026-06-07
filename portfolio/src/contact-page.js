import { initNav, initReveal } from "./nav-shared.js";
import { AVAILABLE, AVAILABILITY_GIST_URL } from "./data.js";

initNav();
initReveal();

// ---- AVAILABILITY BADGE ----
const availBadge = document.getElementById("availBadge");
const availText  = availBadge?.querySelector(".avail-text");

function setAvail(isAvailable) {
  if (!availBadge) return;
  availBadge.classList.toggle("avail--yes", isAvailable);
  availBadge.classList.toggle("avail--no",  !isAvailable);
  availText.textContent = isAvailable
    ? "Available for new projects"
    : "Currently fully booked";
}

// Show local value immediately, then refresh from Gist if configured
setAvail(AVAILABLE);

if (AVAILABILITY_GIST_URL) {
  fetch(AVAILABILITY_GIST_URL, { cache: "no-store" })
    .then(r => r.json())
    .then(data => {
      if (typeof data.available === "boolean") setAvail(data.available);
    })
    .catch(() => {}); // silently fall back to local value
}

// ---- CONTACT FORM ----
const contactForm = document.getElementById("contactForm");
const submitBtn   = document.getElementById("submitBtn");
const formStatus  = document.getElementById("formStatus");

contactForm?.addEventListener("submit", async e => {
  e.preventDefault();

  const fields = ["name", "email", "subject", "message"];
  let valid = true;
  fields.forEach(f => {
    const el = contactForm.querySelector(`[name="${f}"]`);
    const empty = !el.value.trim();
    el.style.borderColor = empty ? "#f87171" : "";
    if (empty) valid = false;
  });

  if (!valid) {
    formStatus.textContent = "Please fill in all fields.";
    formStatus.className = "form-status error";
    return;
  }

  const emailEl = contactForm.querySelector('[name="email"]');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailEl.value)) {
    emailEl.style.borderColor = "#f87171";
    formStatus.textContent = "Please enter a valid email address.";
    formStatus.className = "form-status error";
    return;
  }

  submitBtn.disabled = true;
  submitBtn.textContent = "Sending…";

  try {
    const res = await fetch("https://formspree.io/f/xdavavva", {
      method: "POST",
      headers: { Accept: "application/json" },
      body: new FormData(contactForm),
    });

    if (res.ok) {
      formStatus.textContent = "Message sent! I'll get back to you within 24 hours.";
      formStatus.className = "form-status success";
      contactForm.reset();
    } else {
      const data = await res.json().catch(() => ({}));
      formStatus.textContent = data.errors
        ? data.errors.map(err => err.message).join(", ")
        : "Something went wrong. Please try again.";
      formStatus.className = "form-status error";
    }
  } catch {
    formStatus.textContent = "Network error. Please try again.";
    formStatus.className = "form-status error";
  }

  submitBtn.disabled = false;
  submitBtn.textContent = "Send message";
});
