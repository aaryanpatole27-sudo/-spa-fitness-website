"use strict";

const Gallery = {
  init() {
    const lightbox = document.querySelector(".lightbox");
    if (!lightbox) return;

    const image = lightbox.querySelector("img");
    const caption = lightbox.querySelector("p");
    const closeButton = lightbox.querySelector(".lightbox-close");
    const items = [...document.querySelectorAll("[data-gallery-src]")];
    let activeIndex = 0;
    let lastFocusedItem = null;

    const close = () => {
      lightbox.classList.remove("open");
      lightbox.setAttribute("aria-hidden", "true");
      document.body.classList.remove("menu-open");
      if (lastFocusedItem) lastFocusedItem.focus();
    };

    const open = (index) => {
      activeIndex = index;
      const item = items[activeIndex];
      lastFocusedItem = item;
      image.src = item.dataset.gallerySrc;
      image.alt = item.dataset.galleryAlt;
      caption.textContent = item.dataset.galleryAlt;
      lightbox.classList.add("open");
      lightbox.setAttribute("aria-hidden", "false");
      document.body.classList.add("menu-open");
      closeButton.focus();
    };

    items.forEach((item, index) => item.addEventListener("click", () => open(index)));
    closeButton.addEventListener("click", close);
    lightbox.addEventListener("click", (event) => {
      if (event.target === lightbox) close();
    });

    document.addEventListener("keydown", (event) => {
      if (!lightbox.classList.contains("open")) return;
      if (event.key === "Escape") close();
      if (event.key === "ArrowRight") open((activeIndex + 1) % items.length);
      if (event.key === "ArrowLeft") open((activeIndex - 1 + items.length) % items.length);
    });
  }
};

document.addEventListener("DOMContentLoaded", Gallery.init);
