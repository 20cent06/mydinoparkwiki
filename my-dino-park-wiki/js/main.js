/* =========================================================
   MAIN — behaviors shared across all pages
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  // mobile menu
  const toggle = document.querySelector(".nav-toggle");
  if (toggle) {
    toggle.addEventListener("click", () => {
      const expanded = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!expanded));
    });
  }

  // close the mobile menu when a link is clicked
  document.querySelectorAll(".nav-links a").forEach(a => {
    a.addEventListener("click", () => toggle?.setAttribute("aria-expanded", "false"));
  });

  // mark the current nav link as active based on the current file
  const current = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-links a").forEach(a => {
    const href = a.getAttribute("href");
    if (href === current) a.setAttribute("aria-current", "page");
  });

  // close the specimen dialog when clicking outside it (on the backdrop)
  const dlg = document.getElementById("specimen-dialog");
  dlg?.addEventListener("click", (e) => {
    const rect = dlg.getBoundingClientRect();
    const inside = e.clientX >= rect.left && e.clientX <= rect.right && e.clientY >= rect.top && e.clientY <= rect.bottom;
    if (!inside) dlg.close();
  });
});
