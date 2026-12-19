document.addEventListener("DOMContentLoaded", () => {
  // Smooth scroll fallback for hash links
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (e) => {
      const id = link.getAttribute("href");
      if (!id || id === "#") return;
      const target = document.querySelector(id);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });

  // Keep only one FAQ item open at a time for cleaner mobile reading
  const faqs = Array.from(document.querySelectorAll(".faq-item"));
  faqs.forEach((item) => {
    item.addEventListener("toggle", () => {
      if (!item.open) return;
      faqs.forEach((other) => {
        if (other !== item && other.open) other.open = false;
      });
    });
  });
});
