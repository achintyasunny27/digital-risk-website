document.addEventListener("DOMContentLoaded", () => {
  const mobileToggle = document.getElementById("mobile-menu-toggle");
  const mobileNav = document.getElementById("mobile-nav");
  const navLinks = document.querySelectorAll("nav a[href^='#']");

  if (mobileToggle && mobileNav) {
    mobileToggle.addEventListener("click", () => {
      const expanded = mobileToggle.getAttribute("aria-expanded") === "true";
      const nextExpanded = String(!expanded);
      mobileToggle.setAttribute("aria-expanded", nextExpanded);
      mobileNav.classList.toggle("show");
      mobileNav.setAttribute("aria-hidden", String(expanded));
    });

    // Ensure the mobile nav is hidden by default for accessibility
    mobileNav.setAttribute("aria-hidden", "true");
  }

  // Smooth scrolling for internal links
  navLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      const targetId = link.getAttribute("href");
      if (targetId && targetId.startsWith("#")) {
        event.preventDefault();
        const target = document.querySelector(targetId);
        if (target) {
          target.scrollIntoView({ behavior: "smooth", block: "start" });
        }
        // Close mobile nav if open
        if (mobileNav && mobileNav.classList.contains("show")) {
          mobileNav.classList.remove("show");
          mobileNav.setAttribute("aria-hidden", "true");
          if (mobileToggle) {
            mobileToggle.setAttribute("aria-expanded", "false");
          }
        }
      }
    });
  });

  const sections = document.querySelectorAll("main section[id]");
  const navItems = document.querySelectorAll("nav a");

  const updateActiveLink = () => {
    const offset = window.innerHeight / 3;
    let currentId = "";

    sections.forEach((section) => {
      const rect = section.getBoundingClientRect();
      if (rect.top <= offset && rect.bottom > offset) {
        currentId = section.id;
      }
    });

    navItems.forEach((link) => {
      const href = link.getAttribute("href");
      if (href === `#${currentId}`) {
        link.classList.add("active");
      } else {
        link.classList.remove("active");
      }
    });
  };

  window.addEventListener("scroll", updateActiveLink);
  updateActiveLink();

  const interestForm = document.getElementById("interest-form");
  const feedback = interestForm?.querySelector(".form-feedback");

  if (interestForm && feedback) {
    interestForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const formData = new FormData(interestForm);
      const name = String(formData.get("name") || "").trim();

      feedback.classList.remove("error", "success");
      feedback.textContent = "";

      if (!name) {
        feedback.classList.add("show", "error");
        feedback.textContent = "Please enter your name before sending.";
        return;
      }

      // Simulated submission (replace with real endpoint as needed)
      feedback.classList.add("show", "success");
      feedback.textContent = `Thanks, ${name}! We’ll be in touch shortly.`;

      interestForm.reset();
    });
  }
});
