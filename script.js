/**
 * Switch the active page view and update navigation link state.
 * @param {string} pageId
 * @param {Event} [event]
 */
function navigate(pageId, event) {
  if (event) {
    event.preventDefault();
  }

  const pages = document.querySelectorAll(".page");
  pages.forEach((page) => {
    page.classList.toggle("active", page.id === `page-${pageId}`);
  });

  const targetPage = document.getElementById(`page-${pageId}`);
  if (targetPage) {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  const navLinks = document.querySelectorAll(".nav-links a");
  navLinks.forEach((link) => {
    link.classList.toggle("active", link.dataset.page === pageId);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  const pageTriggers = document.querySelectorAll("[data-page]");
  pageTriggers.forEach((trigger) => {
    trigger.addEventListener("click", (event) => {
      navigate(trigger.dataset.page, event);
    });
  });

  const hash = window.location.hash.replace("#", "");
  if (hash && document.getElementById(`page-${hash}`)) {
    navigate(hash);
  }
});
