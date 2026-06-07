/**
 * nav-shared.js — included on every page
 * Handles: solid nav, mobile burger, active link, scroll reveal (in + out)
 */

export function initNav() {
  const navBurger = document.getElementById("navBurger");
  const navLinks  = document.getElementById("navLinks");

  // Mobile burger toggle
  navBurger?.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    navBurger.classList.toggle("open", open);
    navBurger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  });

  navLinks?.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      navBurger.classList.remove("open");
    });
  });

  // Mark active link based on current page
  const path = window.location.pathname;
  document.querySelectorAll(".nav-link").forEach(link => {
    const href = link.getAttribute("href");
    const isHome = (path === "/" || path === "/index.html") && (href === "/" || href === "/index.html");
    const isOther = href !== "/" && href !== "/index.html" && path.includes(href.replace(/\.html$/, ""));
    if (isHome || isOther) link.classList.add("active");
  });
}

// Bidirectional scroll reveal — fades in on enter, fades out on leave
export function initReveal() {
  const timers = new WeakMap();

  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        // staggered fade-in
        const delay = Number(e.target.dataset.delay || 0);
        const id = setTimeout(() => e.target.classList.add("visible"), delay);
        timers.set(e.target, id);
      } else {
        // cancel pending fade-in and fade out immediately
        clearTimeout(timers.get(e.target));
        e.target.classList.remove("visible");
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll(".reveal").forEach((el, i) => {
    el.dataset.delay = i * 55;
    observer.observe(el);
  });
}
