// Mobile navigation, reveal-on-scroll animations, and the footer year.
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

function closeMenu() {
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation");
  navLinks.classList.remove("is-open");
}

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  menuToggle.setAttribute("aria-label", isExpanded ? "Open navigation" : "Close navigation");
  navLinks.classList.toggle("is-open", !isExpanded);
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", closeMenu);
});

// Keep navigation state in sync if the viewport changes while the menu is open.
const desktopBreakpoint = window.matchMedia("(min-width: 681px)");
desktopBreakpoint.addEventListener("change", (event) => {
  if (event.matches) closeMenu();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && navLinks.classList.contains("is-open")) {
    closeMenu();
    menuToggle.focus();
  }
});

const yearElement = document.querySelector("#current-year");
yearElement.textContent = new Date().getFullYear();

const profileImage = document.querySelector(".profile-image");
const profileFallback = document.querySelector(".profile-fallback");

function showProfileFallback() {
  profileImage.hidden = true;
  profileFallback.hidden = false;
}

profileImage.addEventListener("error", showProfileFallback);
if (profileImage.complete && profileImage.naturalWidth === 0) {
  showProfileFallback();
}

const revealElements = document.querySelectorAll(".reveal");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if ("IntersectionObserver" in window && !prefersReducedMotion) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealElements.forEach((element) => revealObserver.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add("is-visible"));
}
