const menuButton = document.querySelector("#menu-toggle");
const nav = document.querySelector("#nav");
const closeMenu = () => {
  nav?.classList.remove("open");
  menuButton?.setAttribute("aria-expanded", "false");
  menuButton?.setAttribute("aria-label", "Open navigation");
};
menuButton?.addEventListener("click", () => {
  const open = menuButton.getAttribute("aria-expanded") !== "true";
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  nav?.classList.toggle("open", open);
});
document.querySelectorAll(".nav a").forEach(link => link.addEventListener("click", closeMenu));
document.addEventListener("keydown", event => { if (event.key === "Escape") closeMenu(); });

const targets = document.querySelectorAll(".section-label,.about-layout,.principles,.work-heading,.project,.all-work,.approach-layout,.contact-main");
if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
  targets.forEach(target => target.classList.add("visible"));
} else {
  targets.forEach(target => target.classList.add("reveal"));
  const observer = new IntersectionObserver((entries, current) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        current.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -30px 0px" });
  targets.forEach(target => observer.observe(target));
}
const year = document.querySelector("#year");
if (year) year.textContent = new Date().getFullYear();
