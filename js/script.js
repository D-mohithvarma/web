/**
 * Wanderlust Travel Agency — Site Scripts
 * Sticky navbar, mobile menu, FAQ accordion, contact form validation,
 * gallery lightbox, and scroll-reveal animations.
 */

document.addEventListener("DOMContentLoaded", function () {

  /* ============ 1. STICKY NAVBAR ON SCROLL ============ */
  var navbar = document.querySelector(".navbar");
  if (navbar) {
    var handleScroll = function () {
      if (window.scrollY > 40) {
        navbar.classList.add("scrolled");
      } else {
        navbar.classList.remove("scrolled");
      }
    };
    window.addEventListener("scroll", handleScroll);
    handleScroll();
  }

  /* ============ 2. MOBILE HAMBURGER MENU ============ */
  var hamburger = document.querySelector(".hamburger");
  var mobileMenu = document.querySelector(".mobile-menu");
  if (hamburger && mobileMenu) {
    hamburger.addEventListener("click", function () {
      var isOpen = hamburger.classList.toggle("open");
      mobileMenu.classList.toggle("open");
      hamburger.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });

    // Close mobile menu when a link is tapped
    mobileMenu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        hamburger.classList.remove("open");
        mobileMenu.classList.remove("open");
        hamburger.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ============ 3. FAQ ACCORDION ============ */
  var faqItems = document.querySelectorAll(".faq-item");
  faqItems.forEach(function (item) {
    var question = item.querySelector(".faq-question");
    if (!question) return;
    question.addEventListener("click", function () {
      var isOpen = item.classList.contains("open");

      // Close all other open FAQ items (single-open accordion)
      faqItems.forEach(function (other) {
        other.classList.remove("open");
        var btn = other.querySelector(".faq-question");
        if (btn) btn.setAttribute("aria-expanded", "false");
      });

      if (!isOpen) {
        item.classList.add("open");
        question.setAttribute("aria-expanded", "true");
      }
    });
  });

  /* ============ 4. CONTACT FORM VALIDATION ============ */
  var form = document.getElementById("contactForm");
  if (form) {
    var successBanner = document.getElementById("successBanner");

    var validators = {
      name: function (v) { return v.trim().length > 1; },
      email: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()); },
      phone: function (v) {
        if (!v.trim()) return true; // optional field
        return /^[+]?[\d\s-]{7,15}$/.test(v.trim());
      },
      destination: function (v) { return v.trim().length > 0; },
      travelDate: function (v) { return v.trim().length > 0; },
      message: function (v) { return v.trim().length >= 10; }
    };

    function showError(fieldId) {
      var field = document.getElementById(fieldId);
      var error = document.getElementById(fieldId + "Error");
      if (field) field.classList.add("error");
      if (error) error.classList.add("show");
    }

    function clearError(fieldId) {
      var field = document.getElementById(fieldId);
      var error = document.getElementById(fieldId + "Error");
      if (field) field.classList.remove("error");
      if (error) error.classList.remove("show");
    }

    // Live validation as the user types/changes a field
    Object.keys(validators).forEach(function (fieldId) {
      var field = document.getElementById(fieldId);
      if (!field) return;
      var eventType = field.tagName === "SELECT" ? "change" : "input";
      field.addEventListener(eventType, function () {
        if (validators[fieldId](field.value)) {
          clearError(fieldId);
        }
      });
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var isValid = true;

      Object.keys(validators).forEach(function (fieldId) {
        var field = document.getElementById(fieldId);
        if (!field) return;
        if (validators[fieldId](field.value)) {
          clearError(fieldId);
        } else {
          showError(fieldId);
          isValid = false;
        }
      });

      if (!isValid) {
        var firstError = form.querySelector(".error");
        if (firstError) firstError.focus();
        return;
      }

      // Simulate a successful submission (no backend wired up)
      if (successBanner) {
        successBanner.textContent = "Thank you! Your enquiry has been sent — our team will get back to you within 24 hours.";
        successBanner.classList.add("show");
        successBanner.scrollIntoView({ behavior: "smooth", block: "center" });
      }
      form.reset();

      setTimeout(function () {
        if (successBanner) successBanner.classList.remove("show");
      }, 6000);
    });
  }

  /* ============ 5. GALLERY LIGHTBOX ============ */
  var lightbox = document.getElementById("lightbox");
  var lightboxImg = document.getElementById("lightboxImg");
  var lightboxClose = document.getElementById("lightboxClose");
  var galleryImages = document.querySelectorAll(".gallery-item img");

  if (lightbox && lightboxImg && galleryImages.length) {
    galleryImages.forEach(function (img) {
      img.style.cursor = "pointer";
      img.addEventListener("click", function () {
        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt;
        lightbox.classList.add("open");
        document.body.style.overflow = "hidden";
      });
    });

    function closeLightbox() {
      lightbox.classList.remove("open");
      document.body.style.overflow = "";
      lightboxImg.src = "";
    }

    if (lightboxClose) {
      lightboxClose.addEventListener("click", closeLightbox);
    }

    lightbox.addEventListener("click", function (e) {
      if (e.target === lightbox) closeLightbox();
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && lightbox.classList.contains("open")) {
        closeLightbox();
      }
    });
  }

  /* ============ 6. SCROLL-REVEAL ANIMATIONS ============ */
  var revealTargets = document.querySelectorAll(
    ".feature-card, .dest-card, .service-card, .team-card, .test-card, .gallery-item, .faq-item"
  );

  if (revealTargets.length && "IntersectionObserver" in window) {
    revealTargets.forEach(function (el) {
      el.classList.add("reveal");
    });

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("reveal-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );

    revealTargets.forEach(function (el) {
      observer.observe(el);
    });
  }

});
