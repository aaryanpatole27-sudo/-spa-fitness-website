"use strict";

const App = {
  qs(selector, scope = document) {
    return scope.querySelector(selector);
  },

  qsa(selector, scope = document) {
    return [...scope.querySelectorAll(selector)];
  },

  setYear() {
    App.qsa("[data-year]").forEach((element) => {
      element.textContent = new Date().getFullYear();
    });
  },

  initRevealAnimations() {
    const elements = App.qsa(".reveal");
    if (!elements.length) return;

    if (!("IntersectionObserver" in window)) {
      elements.forEach((element) => element.classList.add("visible"));
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    elements.forEach((element) => observer.observe(element));
  },

  initBackToTop() {
    const button = App.qs(".back-to-top");
    if (!button) return;

    window.addEventListener("scroll", () => {
      button.classList.toggle("visible", window.scrollY > 500);
    }, { passive: true });

    button.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  },

  initContactForm() {
    const form = App.qs("#contact-form");
    if (!form) return;

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const status = App.qs(".form-status", form);
      status.classList.remove("error");

      if (!form.checkValidity()) {
        status.classList.add("error");
        status.textContent = "Please complete all required fields correctly.";
        form.reportValidity();
        return;
      }

      status.textContent = "Thank you. Your enquiry is ready for backend integration.";
      form.reset();
    });
  },

  init() {
    App.setYear();
    App.initRevealAnimations();
    App.initBackToTop();
    App.initContactForm();
  }
};

document.addEventListener("DOMContentLoaded", App.init);
