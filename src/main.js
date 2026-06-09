const carouselSlots = document.querySelectorAll("[data-meadow-carousel]");

carouselSlots.forEach((slot) => {
  const observer = new MutationObserver(() => {
    if (slot.querySelector("iframe")) {
      slot.classList.add("is-live");
      observer.disconnect();
    }
  });

  observer.observe(slot, { childList: true, subtree: true });

  const script = document.createElement("script");
  script.src = "https://embed-demo.getmeadow.com/assets/embed-carousel.js";
  script.dataset.organizationId = "73";
  script.dataset.collectionType = slot.dataset.collectionType;
  script.dataset.collectionId = slot.dataset.collectionId;
  script.dataset.baseMenuUrl = new URL("/shop.html", window.location.origin).href;
  script.async = false;
  script.onerror = () => slot.classList.add("is-failed");

  slot.appendChild(script);
});

const navToggle = document.querySelector(".nav-toggle");
const nav = document.querySelector(".primary-nav");

if (navToggle && nav) {
  navToggle.addEventListener("click", () => {
    const isOpen = navToggle.getAttribute("aria-expanded") === "true";
    navToggle.setAttribute("aria-expanded", String(!isOpen));
    nav.classList.toggle("is-open", !isOpen);
  });
}
