import { initNav, initReveal } from "./nav-shared.js";

initNav();
initReveal();

// Parallax zoom on hero background as user scrolls
const heroImg  = document.querySelector(".hero-img");
const heroEl   = document.querySelector(".hero");

if (heroImg && heroEl) {
  const onScroll = () => {
    const scrolled  = window.scrollY;
    const heroH     = heroEl.offsetHeight;
    const progress  = Math.min(scrolled / heroH, 1);      // 0 → 1
    const scale     = 1.04 + progress * 0.1;              // 1.04 → 1.14
    const blur      = 2 + progress * 2;                   // 2px → 4px
    heroImg.style.transform = `scale(${scale})`;
    heroImg.style.filter    = `blur(${blur}px) brightness(0.58) saturate(0.75)`;
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll(); // run once on load
}
