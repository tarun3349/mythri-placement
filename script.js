// Cache common elements
const navShell = document.querySelector(".nav-shell");
const navMenu = document.getElementById("navMenu");
const navBurger = document.getElementById("navBurger");
const scrollButtons = document.querySelectorAll("[data-target]");
const sections = document.querySelectorAll("section[id]");
const navItems = document.querySelectorAll(".nav-item");

// Helper to reset burger icon to default state
const resetBurgerIcon = () => {
  const spans = navBurger.querySelectorAll("span");
  spans.forEach((span) => {
    span.style.transform = "";
    span.style.opacity = "";
  });
};

// Smooth scroll for menu and CTA buttons
scrollButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const target = btn.getAttribute("data-target");
    const el = document.querySelector(target);
    if (el && navShell) {
      const topOffset = navShell.offsetHeight + 10;
      const rect = el.getBoundingClientRect();
      const absoluteY = rect.top + window.scrollY - topOffset;
      window.scrollTo({ top: absoluteY, behavior: "smooth" });
    }

    // Close dashboard menu after navigation
    navMenu.classList.remove("open");
    navBurger.classList.remove("open");
    resetBurgerIcon();
  });
});

// Highlight active section in dashboard menu
const updateActiveNav = () => {
  const offset = navShell ? navShell.offsetHeight + 30 : 30;
  const scrollPos = window.scrollY + offset;
  let currentId = "#hero";

  sections.forEach((section) => {
    const offsetTop = section.offsetTop;
    if (scrollPos >= offsetTop) {
      currentId = "#" + section.id;
    }
  });

  navItems.forEach((item) => {
    const target = item.getAttribute("data-target");
    if (target === currentId) {
      item.classList.add("active");
    } else {
      item.classList.remove("active");
    }
  });
};

window.addEventListener("scroll", updateActiveNav);
window.addEventListener("load", updateActiveNav);

// Reveal animations on scroll
const revealEls = document.querySelectorAll(".reveal");
if (revealEls.length > 0) {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReducedMotion) {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  } else {
    const io = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.18, rootMargin: "0px 0px -10% 0px" }
    );
    revealEls.forEach((el) => io.observe(el));
  }
}

// Assign stagger index for grid animations
document.querySelectorAll(".grid-animate").forEach((grid) => {
  const children = Array.from(grid.children);
  children.forEach((child, idx) => {
    child.style.setProperty("--i", String(idx));
  });
});

// Dashboard (hamburger) toggle
navBurger.addEventListener("click", () => {
  navMenu.classList.toggle("open");
  navBurger.classList.toggle("open");
  const spans = navBurger.querySelectorAll("span");
  if (navBurger.classList.contains("open")) {
    if (spans[0] && spans[1] && spans[2]) {
      spans[0].style.transform = "translateY(6px) rotate(45deg)";
      spans[1].style.opacity = "0";
      spans[2].style.transform = "translateY(-6px) rotate(-45deg)";
    }
  } else {
    resetBurgerIcon();
  }
});

// Close dashboard menu if user clicks outside of it
document.addEventListener("click", (event) => {
  if (!navMenu.contains(event.target) && !navBurger.contains(event.target)) {
    if (navMenu.classList.contains("open")) {
      navMenu.classList.remove("open");
      navBurger.classList.remove("open");
      resetBurgerIcon();
    }
  }
});

// Fake form submission (front-end only)
const form = document.getElementById("applyForm");
if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("Thank you for applying! Our team will contact you within 24 hours.");
    form.reset();
  });
}

