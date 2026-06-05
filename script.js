const header = document.querySelector("[data-header]");
const revealGroups = document.querySelectorAll(".reveal-group");
const faqItems = document.querySelectorAll(".faq-item");

function syncHeader() {
  header.classList.toggle("is-scrolled", window.scrollY > 20);
}

document.body.classList.add("is-loaded");

syncHeader();
window.addEventListener("scroll", syncHeader, { passive: true });

revealGroups.forEach((group) => {
  [...group.children].forEach((child, index) => {
    child.style.setProperty("--reveal-index", index);
  });
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.18 }
);

revealGroups.forEach((group) => revealObserver.observe(group));

faqItems.forEach((item) => {
  item.addEventListener("toggle", () => {
    if (!item.open) {
      return;
    }

    faqItems.forEach((otherItem) => {
      if (otherItem !== item) {
        otherItem.open = false;
      }
    });
  });
});

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const target = document.querySelector(link.getAttribute("href"));

    if (!target) {
      return;
    }

    event.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});
