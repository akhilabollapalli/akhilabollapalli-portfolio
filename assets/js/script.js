'use strict';

// Helper function to toggle classes
const toggleClass = (elem, className = "active") => elem.classList.toggle(className);
const addClass = (elem, className = "active") => elem.classList.add(className);
const removeClass = (elem, className = "active") => elem.classList.remove(className);

// ------------------ Sidebar ------------------
const sidebar = document.querySelector("[data-sidebar]");
const sidebarBtn = document.querySelector("[data-sidebar-btn]");

sidebarBtn.addEventListener("click", () => toggleClass(sidebar));

// ------------------ Testimonials Modal ------------------
const testimonialsItem = document.querySelectorAll("[data-testimonials-item]");
const modalContainer = document.querySelector("[data-modal-container]");
const modalCloseBtn = document.querySelector("[data-modal-close-btn]");
const overlay = document.querySelector("[data-overlay]");
const modalImg = document.querySelector("[data-modal-img]");
const modalTitle = document.querySelector("[data-modal-title]");
const modalText = document.querySelector("[data-modal-text]");

const toggleModal = () => {
  toggleClass(modalContainer);
  toggleClass(overlay);
};

testimonialsItem.forEach(item => {
  item.addEventListener("click", () => {
    const avatar = item.querySelector("[data-testimonials-avatar]");
    modalImg.src = avatar.src;
    modalImg.alt = avatar.alt;
    modalTitle.textContent = item.querySelector("[data-testimonials-title]").textContent;
    modalText.textContent = item.querySelector("[data-testimonials-text]").textContent;
    toggleModal();
  });
});

[modalCloseBtn, overlay].forEach(el => el.addEventListener("click", toggleModal));

// ------------------ Filter & Custom Select ------------------
const select = document.querySelector("[data-select]");
const selectItems = document.querySelectorAll("[data-select-item]");
const selectValue = document.querySelector("[data-select-value]");
const filterBtn = document.querySelectorAll("[data-filter-btn]");
const filterItems = document.querySelectorAll("[data-filter-item]");

// Filter function
document.addEventListener("DOMContentLoaded", () => {
  const filterSections = document.querySelectorAll(".projects-filter");

  filterSections.forEach(section => {
    const filterBtns = section.querySelectorAll("[data-filter-btn]");
    const filterItems = section.querySelectorAll("[data-filter-item]");
    const select = section.querySelector("[data-select]");
    const selectItems = section.querySelectorAll("[data-select-item]");
    const selectValue = section.querySelector("[data-select-value]");

    // Show all initially
    filterItems.forEach(item => item.classList.add("active"));

    const filterProjects = (category) => {
      const value = category.toLowerCase();
      filterItems.forEach(item => {
        const itemCategory = item.dataset.category.toLowerCase();
        if (value === "all" || itemCategory === value) {
          item.classList.add("active");
        } else {
          item.classList.remove("active");
        }
      });
    };

    // Button-based filtering
    filterBtns.forEach(btn => {
      btn.addEventListener("click", () => {
        const value = btn.textContent.trim();
        filterProjects(value);
        filterBtns.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        if (selectValue) selectValue.textContent = value;
      });
    });

    // Dropdown toggle
    if (select) {
      select.addEventListener("click", () => {
        select.classList.toggle("active");
      });
    }

    // Dropdown item select
    selectItems.forEach(item => {
      item.addEventListener("click", () => {
        const value = item.textContent.trim();
        filterProjects(value);
        filterBtns.forEach(b => b.classList.remove("active"));
        filterBtns.forEach(b => {
          if (b.textContent.trim().toLowerCase() === value.toLowerCase()) {
            b.classList.add("active");
          }
        });
        if (selectValue) selectValue.textContent = value;
        if (select) select.classList.remove("active");
      });
    });
  });
});




// ------------------ Contact Form ------------------
const form = document.querySelector("[data-form]");
const formInputs = document.querySelectorAll("[data-form-input]");
const formBtn = document.querySelector("[data-form-btn]");

formInputs.forEach(input => {
  input.addEventListener("input", () => {
    if (form.checkValidity()) formBtn.removeAttribute("disabled");
    else formBtn.setAttribute("disabled", "");
  });
});

function slugify(text) {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")  // replace non-alphanumeric with hyphen
    .replace(/^-+|-+$/g, "");     // trim leading/trailing hyphens
}

// ------------------ Page Navigation ------------------
const navigationLinks = document.querySelectorAll("[data-nav-link]");
const pages = document.querySelectorAll("[data-page]");

navigationLinks.forEach(link => {
  link.addEventListener("click", () => {
    const target = slugify(link.textContent.trim());

    pages.forEach(page => removeClass(page));
    navigationLinks.forEach(nav => removeClass(nav));

    const pageToShow = document.querySelector(`[data-page="${target}"]`);
    if (pageToShow) addClass(pageToShow);
    addClass(link);

    window.scrollTo({ top: 0, behavior: "smooth" });
  });
});



// Scroll spy
window.addEventListener("scroll", () => {
  pages.forEach((page, index) => {
    const rect = page.getBoundingClientRect();
    if (rect.top <= 100 && rect.bottom > 100) {
      navigationLinks.forEach(nav => removeClass(nav));
      addClass(navigationLinks[index]);
    }
  });
});
