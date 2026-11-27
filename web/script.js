/* Resume interactions: theme switch, print/PDF, copy email and reveal-on-scroll. */
document.documentElement.classList.add("js-motion");

const themeToggle = document.querySelector("#themeToggle");
const printButton = document.querySelector("#printButton");
const toast = document.querySelector("#toast");
const currentYear = document.querySelector("#currentYear");

if (currentYear) currentYear.textContent = new Date().getFullYear();

let toastTimer;
function showToast(message) {
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("show"), 2100);
}

themeToggle?.addEventListener("click", () => {
  const isDark = document.body.classList.toggle("dark-preview");
  themeToggle.querySelector(".button-label").textContent = isDark ? "Light theme" : "Dark theme";
  themeToggle.setAttribute("aria-pressed", String(isDark));
});

printButton?.addEventListener("click", () => window.print());

document.querySelectorAll("[data-copy]").forEach((button) => {
  button.addEventListener("click", async () => {
    const value = button.dataset.copy;
    try {
      await navigator.clipboard.writeText(value);
      showToast("Email copied to clipboard");
    } catch {
      // Fallback for browsers or contexts where Clipboard API is unavailable.
      const temporaryInput = document.createElement("textarea");
      temporaryInput.value = value;
      temporaryInput.setAttribute("readonly", "");
      temporaryInput.style.position = "absolute";
      temporaryInput.style.left = "-9999px";
      document.body.appendChild(temporaryInput);
      temporaryInput.select();
      const copied = document.execCommand("copy");
      temporaryInput.remove();
      showToast(copied ? "Email copied to clipboard" : "Could not copy email");
    }
  });
});

// Reveal sections as they enter the viewport; show everything if unsupported.
const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });

  revealItems.forEach((item, index) => {
    item.style.transitionDelay = `${Math.min(index * 55, 330)}ms`;
    observer.observe(item);
  });
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

// If a technology image is missing, keep the layout tidy and show its initials.
document.querySelectorAll(".skill-icon img").forEach((img) => {
  img.addEventListener("error", () => {
    const fallback = document.createElement("span");
    fallback.className = "icon-fallback";
    fallback.textContent = img.alt.split(" ")[0].slice(0, 2).toUpperCase();
    img.replaceWith(fallback);
  }, { once: true });
});
