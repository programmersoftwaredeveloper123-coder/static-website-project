/* =========================================================
   BANGWE SECONDARY SCHOOL - VANILLA JAVASCRIPT
   Features: Mobile Menu, Smooth Scroll, Active Nav,
             Lightbox Gallery, Reveal Animations,
             Back-to-Top, Dynamic Year, Form Validation
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  // 1. Dynamic current year in footer
  const yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // 2. Mobile hamburger menu toggle
  const menuToggle = document.getElementById("menuToggle");
  const navbar = document.getElementById("navbar");
  const navLinks = document.querySelectorAll(".nav-link");

  if (menuToggle && navbar) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navbar.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        navbar.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 3. Active navigation link on scroll & back-to-top button
  const sections = document.querySelectorAll("main section[id]");
  const backToTop = document.getElementById("backToTop");

  const handleScroll = () => {
    const scrollPos = window.scrollY + 120;

    sections.forEach((section) => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute("id");

      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach((link) => {
          link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
        });
      }
    });

    if (backToTop) {
      backToTop.classList.toggle("show", window.scrollY > 400);
    }
  };

  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  if (backToTop) {
    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // 4. Scroll reveal animations
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("visible"));
  }

  // 5. Image gallery lightbox
  const lightbox = document.getElementById("lightbox");
  const lightboxClose = document.getElementById("lightboxClose");
  const lightboxPreview = document.getElementById("lightboxPreview");
  const lightboxTitle = document.getElementById("lightboxTitle");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const galleryItems = document.querySelectorAll(".gallery-item");

  const closeLightbox = () => {
    if (!lightbox) return;
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
  };

  galleryItems.forEach((item) => {
    item.addEventListener("click", () => {
      if (!lightbox) return;
      const title = item.dataset.title || "Gallery Image";
      const caption = item.dataset.caption || "";
      lightboxTitle.textContent = title;
      lightboxCaption.textContent = caption;
      lightboxPreview.textContent = title;
      lightbox.classList.add("open");
      lightbox.setAttribute("aria-hidden", "false");
    });
  });

  if (lightboxClose) {
    lightboxClose.addEventListener("click", closeLightbox);
  }

  if (lightbox) {
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeLightbox();
  });

  // 6. Contact form validation (static site demonstration only)
  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const fullName = document.getElementById("fullName").value.trim();
      const email = document.getElementById("email").value.trim();
      const subject = document.getElementById("subject").value.trim();
      const message = document.getElementById("message").value.trim();

      const nameError = document.getElementById("nameError");
      const emailError = document.getElementById("emailError");
      const subjectError = document.getElementById("subjectError");
      const messageError = document.getElementById("messageError");
      const feedback = document.getElementById("formFeedback");

      nameError.textContent = "";
      emailError.textContent = "";
      subjectError.textContent = "";
      messageError.textContent = "";
      feedback.textContent = "";

      let isValid = true;
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (fullName.length < 2) {
        nameError.textContent = "Please enter your full name.";
        isValid = false;
      }
      if (!emailPattern.test(email)) {
        emailError.textContent = "Please enter a valid email address.";
        isValid = false;
      }
      if (subject.length < 3) {
        subjectError.textContent = "Please enter a subject.";
        isValid = false;
      }
      if (message.length < 10) {
        messageError.textContent = "Please enter a message (at least 10 characters).";
        isValid = false;
      }

      if (isValid) {
        feedback.style.color = "#005b82";
        feedback.textContent =
          "Validation successful! Note: Because this is a static website, no message was sent. Connect a backend or form service to enable delivery.";
        contactForm.reset();
      } else {
        feedback.style.color = "#c62828";
        feedback.textContent = "Please fix the highlighted errors above.";
      }
    });
  }
});