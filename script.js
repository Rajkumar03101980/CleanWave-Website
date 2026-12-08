/* ==========================================================================
   CleanWave - Smart Cleaning Solutions
   Shared JavaScript (script.js)
   Handles:
   1. Mobile Navigation Toggle
   2. Header Scroll Shadow Effect
   3. Product Category Filtering (products.html)
   4. Product Quick Enquiry Modal (index.html & products.html)
   5. Pre-filling Product Name on Contact Form via URL Parameter
   6. Client-Side Contact Form Validation (contact.html)
   ========================================================================== */

/* Placeholder WhatsApp Number (Replace with your real business number later)
   Format: Country code + phone number with no "+" or spaces */
const WHATSAPP_PLACEHOLDER_NUMBER = "15550199000";

document.addEventListener("DOMContentLoaded", () => {
  initMobileNav();
  initHeaderScroll();
  initProductFilters();
  initProductEnquiryModal();
  prefillProductInContactForm();
  initContactFormValidation();
});

/* --------------------------------------------------------------------------
   1. Mobile Responsive Navigation Menu
   -------------------------------------------------------------------------- */
function initMobileNav() {
  const navToggle = document.getElementById("navToggle");
  const navMenu = document.getElementById("navMenu");

  if (!navToggle || !navMenu) return;

  navToggle.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("open");
    navToggle.classList.toggle("open", isOpen);
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  // Close the mobile drawer automatically when a link is clicked
  navMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("open");
      navToggle.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });
}

/* --------------------------------------------------------------------------
   2. Sticky Header Shadow on Scroll
   -------------------------------------------------------------------------- */
function initHeaderScroll() {
  const header = document.querySelector(".site-header");
  if (!header) return;

  window.addEventListener("scroll", () => {
    header.classList.toggle("scrolled", window.scrollY > 12);
  });
}

/* --------------------------------------------------------------------------
   3. Product Category Filter Buttons (products.html)
   -------------------------------------------------------------------------- */
function initProductFilters() {
  const filterButtons = document.querySelectorAll(".filter-btn");
  const productCards = document.querySelectorAll(".product-card[data-category]");

  if (filterButtons.length === 0 || productCards.length === 0) return;

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      // Update active button state
      filterButtons.forEach((btn) => btn.classList.remove("active"));
      button.classList.add("active");

      const selectedCategory = button.dataset.filter;

      // Show matching product cards and hide others
      productCards.forEach((card) => {
        const matches =
          selectedCategory === "all" || card.dataset.category === selectedCategory;
        card.classList.toggle("hidden", !matches);
      });
    });
  });
}

/* --------------------------------------------------------------------------
   4. Product Enquiry Buttons & Quick Enquiry Modal
   -------------------------------------------------------------------------- */
function initProductEnquiryModal() {
  const enquireButtons = document.querySelectorAll(".enquire-btn");
  const modal = document.getElementById("enquiryModal");

  if (enquireButtons.length === 0 || !modal) return;

  const modalProductName = document.getElementById("modalProductName");
  const modalContactLink = document.getElementById("modalContactLink");
  const modalWhatsappLink = document.getElementById("modalWhatsappLink");
  const modalCloseBtn = document.getElementById("modalCloseBtn");

  // Open the modal when any product's "Enquire Now" button is clicked
  enquireButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const productName = button.dataset.product || "CleanWave Cleaning Product";

      if (modalProductName) {
        modalProductName.textContent = productName;
      }

      // Build link to contact.html with the selected product in the URL query string
      if (modalContactLink) {
        modalContactLink.href = `contact.html?product=${encodeURIComponent(productName)}`;
      }

      // Build pre-filled WhatsApp enquiry link using the placeholder number
      if (modalWhatsappLink) {
        const waMessage = `Hello CleanWave, I would like to enquire about ${productName}.`;
        modalWhatsappLink.href = `https://wa.me/${WHATSAPP_PLACEHOLDER_NUMBER}?text=${encodeURIComponent(waMessage)}`;
      }

      modal.classList.add("open");
      modal.setAttribute("aria-hidden", "false");
    });
  });

  // Helper function to close the modal
  const closeModal = () => {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
  };

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener("click", closeModal);
  }

  // Close when clicking the dark backdrop outside the dialog box
  modal.addEventListener("click", (event) => {
    if (event.target === modal) {
      closeModal();
    }
  });

  // Close when pressing the Escape key
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modal.classList.contains("open")) {
      closeModal();
    }
  });
}

/* --------------------------------------------------------------------------
   5. Pre-fill Contact Form Message from URL Query (?product=...)
   -------------------------------------------------------------------------- */
function prefillProductInContactForm() {
  const messageInput = document.getElementById("message");
  if (!messageInput) return;

  const params = new URLSearchParams(window.location.search);
  const selectedProduct = params.get("product");

  if (selectedProduct && messageInput.value.trim() === "") {
    messageInput.value = `Hello CleanWave team, I would like more details and pricing for: ${selectedProduct}.`;
  }
}

/* --------------------------------------------------------------------------
   6. Client-Side Contact Form Validation (contact.html)
      Note: This is a frontend-only project. It validates user inputs in the
      browser and displays an interactive confirmation without sending data
      to a backend server.
   -------------------------------------------------------------------------- */
function initContactFormValidation() {
  const form = document.getElementById("contactForm");
  if (!form) return;

  const nameInput = document.getElementById("fullName");
  const emailInput = document.getElementById("email");
  const phoneInput = document.getElementById("phone");
  const messageInput = document.getElementById("message");
  const feedbackBox = document.getElementById("formFeedback");

  // Helper to show or clear a field-level validation error
  function setFieldError(input, errorId, message) {
    const errorEl = document.getElementById(errorId);
    if (!input || !errorEl) return;

    if (message) {
      input.classList.add("is-invalid");
      errorEl.textContent = message;
      errorEl.classList.add("visible");
    } else {
      input.classList.remove("is-invalid");
      errorEl.textContent = "";
      errorEl.classList.remove("visible");
    }
  }

  // Live validation cleanup as the user types
  [
    { input: nameInput, errorId: "nameError" },
    { input: emailInput, errorId: "emailError" },
    { input: phoneInput, errorId: "phoneError" },
    { input: messageInput, errorId: "messageError" },
  ].forEach(({ input, errorId }) => {
    if (!input) return;
    input.addEventListener("input", () => {
      setFieldError(input, errorId, "");
      if (feedbackBox) {
        feedbackBox.className = "form-feedback";
        feedbackBox.textContent = "";
      }
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    let isValid = true;
    const nameVal = nameInput.value.trim();
    const emailVal = emailInput.value.trim();
    const phoneVal = phoneInput.value.trim();
    const messageVal = messageInput.value.trim();

    // Validate Full Name (at least 2 characters)
    if (nameVal.length < 2) {
      setFieldError(nameInput, "nameError", "Please enter your full name (at least 2 characters).");
      isValid = false;
    } else {
      setFieldError(nameInput, "nameError", "");
    }

    // Validate Email Format
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(emailVal)) {
      setFieldError(emailInput, "emailError", "Please enter a valid email address.");
      isValid = false;
    } else {
      setFieldError(emailInput, "emailError", "");
    }

    // Validate Phone Number (7 to 15 digits, allowing spaces, dashes, +, parentheses)
    const digitsOnly = phoneVal.replace(/\D/g, "");
    const phonePattern = /^[+\d\s()-]+$/;
    if (!phonePattern.test(phoneVal) || digitsOnly.length < 7 || digitsOnly.length > 15) {
      setFieldError(
        phoneInput,
        "phoneError",
        "Please enter a valid phone number (7 to 15 digits)."
      );
      isValid = false;
    } else {
      setFieldError(phoneInput, "phoneError", "");
    }

    // Validate Message (at least 10 characters)
    if (messageVal.length < 10) {
      setFieldError(
        messageInput,
        "messageError",
        "Please enter a message of at least 10 characters."
      );
      isValid = false;
    } else {
      setFieldError(messageInput, "messageError", "");
    }

    // Show overall status feedback
    if (!feedbackBox) return;

    if (!isValid) {
      feedbackBox.className = "form-feedback error";
      feedbackBox.textContent =
        "Please fix the highlighted fields above before submitting your enquiry.";
      return;
    }

    // Frontend-only confirmation (explicitly does not claim server storage)
    feedbackBox.className = "form-feedback success";
    feedbackBox.innerHTML = `
      <strong>Validation passed!</strong> Thank you, ${escapeHtml(nameVal)}.
      Your enquiry details look complete. <em>(Note: This is a frontend-only demo website,
      so this form does not send or store data on a server. For immediate demo enquiries,
      you can also use the WhatsApp button on this page.)</em>
    `;

    form.reset();
  });
}

/* Simple HTML escape helper to safely display user-entered names in the DOM */
function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}
