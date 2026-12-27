/* Shabhareesh.S portfolio: navigation, print and interactive effects. */
document.documentElement.classList.add("js");

// JavaScript: mobile navigation, active page & print resume.
const nav = document.querySelector("#site-nav");
const menuButton = document.querySelector(".menu-toggle");
if (menuButton && nav) {
  function closeMenu() {
    nav.classList.remove("is-open");
    menuButton.setAttribute("aria-expanded", "false");
  }
  menuButton.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    menuButton.setAttribute("aria-expanded", String(open));
  });
  nav.querySelectorAll("a").forEach(link => link.addEventListener("click", closeMenu));
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeMenu();
  });
}

const page = location.pathname.split("/").pop() || "index.html";
document.querySelectorAll(".site-nav a").forEach(link => {
  const active = link.getAttribute("href") === page;
  link.classList.toggle("active", active);
  if (active) link.setAttribute("aria-current", "page");
  else link.removeAttribute("aria-current");
});

const printButton = document.querySelector("#print-resume");
if (printButton) printButton.addEventListener("click", () => window.print());

// jQuery: animate the skills strip and project tiles on page entry.
// Respect reduced-motion settings and keep content visible without JS.
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (window.jQuery) {
  jQuery(function ($) {
    if (!reducedMotion) {
      $(".skills-strip, .resume-grid, .bio-layout").css("opacity", 0.25).animate({opacity: 1}, 550);
    }
    $(".back-top").on("click", function (event) {
      if (!reducedMotion) {
        event.preventDefault();
        $("html, body").animate({scrollTop: 0}, 350);
      }
    });
  });
}

// Subtle on-scroll reveals. All text is visible even without this effect.
if (!reducedMotion && "IntersectionObserver" in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, {threshold: 0.15});
  document.querySelectorAll(".reveal").forEach(section => observer.observe(section));
}
