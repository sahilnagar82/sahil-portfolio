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

// Resume controls stay disabled until the PDF is actually present.
const resumeViewButton = document.querySelector(".resume-view");
const resumeDownloadButton = document.querySelector(".resume-download");
const resumePath = resumeViewButton.getAttribute("href");

async function enableResumeLinks() {
  try {
    const response = await fetch(resumePath, { cache: "no-store" });
    if (!response.ok) return;

    [resumeViewButton, resumeDownloadButton].forEach((link) => {
      link.setAttribute("aria-disabled", "false");
      link.querySelector("small").textContent = "PDF resume";
    });

    resumeViewButton.addEventListener("click", (event) => {
      event.preventDefault();
      window.open(resumePath, "_blank", "noopener,noreferrer");
    });

    resumeDownloadButton.addEventListener("click", async (event) => {
      event.preventDefault();
      try {
        const response = await fetch(resumePath, { cache: "no-store" });
        if (!response.ok) return;

        const resumeBlob = await response.blob();
        const blobUrl = URL.createObjectURL(resumeBlob);
        const downloadLink = document.createElement("a");
        downloadLink.href = blobUrl;
        downloadLink.download = "Sahil_Nagar_Resume.pdf";
        document.body.appendChild(downloadLink);
        downloadLink.click();
        downloadLink.remove();
        window.setTimeout(() => URL.revokeObjectURL(blobUrl), 1000);
      } catch (error) {
        // Leave the existing link available if the browser blocks the blob download.
      }
    });
  } catch (error) {
    // The PDF is absent or unavailable; the clearly marked placeholder remains disabled.
  }
}

enableResumeLinks();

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
