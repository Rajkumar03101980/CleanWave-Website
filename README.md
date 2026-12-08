# CleanWave – Smart Cleaning Solutions

CleanWave – Smart Cleaning Solutions is a responsive, multi-page frontend business website for a liquid detergent and cleaning products company. It is designed with a clean blue, white, and light green color palette to present company information, product offerings, and customer enquiry options in a clear, user-friendly layout.

> **Note:** This is a **frontend-only** static website built for learning and demonstration purposes. It does not include a backend server, database, or server-side message storage.

---

## 1. Project Objectives

- Build a complete, multi-page business website using core web technologies without external frameworks.
- Practice clean semantic **HTML5** page structure, shared **CSS3** styling, and modular **vanilla JavaScript**.
- Create a responsive layout that adapts smoothly across desktop, tablet, and mobile screens.
- Implement interactive frontend features such as mobile navigation, product category filtering, product enquiry modals, and client-side contact form validation.
- Keep the codebase well-commented and easy to understand for beginners learning web development.

---

## 2. Technologies Used

- **HTML5** – Semantic markup for page structure, accessibility attributes, forms, and navigation.
- **CSS3** – Custom properties (CSS variables), Flexbox, CSS Grid, media queries, and smooth hover/modal transitions.
- **Vanilla JavaScript (ES6+)** – DOM manipulation, event handling, URL query parameter parsing, and client-side form validation.

---

## 3. Project Features

- **Consistent Navigation & Footer:** Shared header with a custom SVG CleanWave logo and active page indicators, plus a structured footer across all pages.
- **Mobile-Responsive Menu:** Collapsible hamburger navigation menu (`#navToggle` / `#navMenu`) for tablet and mobile viewports.
- **Interactive Product Filtering:** Filter buttons on the Products page to view **All Products**, **Laundry Care**, **Kitchen & Dish**, or **Surface Hygiene**.
- **Working Product Enquiry Flow:** Clicking **Enquire Now** on any product card opens a Quick Enquiry modal with two options:
  - Navigate to the Contact page with the selected product name automatically pre-filled in the message box.
  - Open a pre-filled WhatsApp enquiry link (configured with a clearly marked placeholder phone number).
- **Client-Side Contact Form Validation:** Validates Full Name, Email Address, Phone Number, and Message length in the browser, displaying clear inline error messages and a frontend-only confirmation notice upon valid submission.

---

## 4. Project Folder Structure

```text
CleanWave-Website/
├── index.html                  # Home page (hero, benefits, featured products, CTA)
├── about.html                  # About Us page (overview, mission, vision, standards)
├── products.html               # Products catalogue with category filters and enquiry buttons
├── contact.html                # Contact page with placeholder details and validated form
├── style.css                   # Shared stylesheet for layout, colors, and responsiveness
├── script.js                   # Shared JavaScript for navigation, filters, modal, and validation
├── README.md                   # Project documentation
└── images/                     # Product and brand visuals
    ├── about-lab.jpg           # Formulation workspace visual for About Us
    ├── hero-cleaning.jpg       # Homepage hero banner image
    ├── product-dishwash.jpg    # Bio-Active Dishwash Gel product image
    ├── product-fabric.jpg      # Eco Fabric Softener product image
    ├── product-laundry.jpg     # Smart Liquid Laundry Detergent product image
    └── product-surface.jpg     # Multi-Surface Disinfectant Spray product image
```

---

## 5. Website Pages Description

- **`index.html` (Home):** Introduces CleanWave with a hero banner, key product highlights ("Why Choose CleanWave"), featured liquid cleaning products, a quick enquiry modal, and call-to-action links.
- **`about.html` (About Us):** Presents the brand story, company **Mission** and **Vision**, and quality/sustainability standards.
- **`products.html` (Our Products):** Showcases the full liquid cleaning range (`Smart Liquid Laundry Detergent`, `Bio-Active Dishwash Gel`, `Multi-Surface Disinfectant Spray`, and `Eco Fabric Softener`) with interactive category filtering and enquiry buttons.
- **`contact.html` (Contact Us):** Displays placeholder contact information, a WhatsApp enquiry link using a clearly marked placeholder number, and a client-side validated enquiry form (`Full Name`, `Email Address`, `Phone Number`, and `Message`). Submissions are validated locally in the browser and are not stored or sent to a server.

---

## 6. How to Run the Website Locally

Because this is a static HTML, CSS, and JavaScript project, no build tools or package installations are required.

### Option 1: Open Directly in a Browser
1. Open the `CleanWave-Website` folder on your computer.
2. Double-click **`index.html`** to open it in any modern web browser (Chrome, Edge, Firefox, or Safari).
3. Use the navigation bar to move between **Home**, **About Us**, **Our Products**, and **Contact Us**.

### Option 2: Using VS Code Live Server (Recommended for Development)
1. Open the `CleanWave-Website` folder in **Visual Studio Code**.
2. Install the **Live Server** extension if you do not already have it.
3. Right-click `index.html` in the Explorer panel and select **Open with Live Server**.
4. Test desktop and mobile layouts using your browser's Developer Tools (`F12` -> Toggle Device Toolbar).

> **Before Publishing Live:** Replace the placeholder WhatsApp number (`WHATSAPP_PLACEHOLDER_NUMBER` in `script.js` and the `https://wa.me/...` links in the HTML files) and the sample contact details in the HTML files with real business details.

---

## 7. Future Improvements

- **Backend Integration:** Connect the contact form to a backend API (e.g., Node.js/Express, Python/FastAPI, or a serverless form handler) to store enquiries and send email notifications.
- **Expanded Product Catalogue:** Add individual product detail pages with pack sizes, ingredient lists, and downloadable safety/usage sheets.
- **Search Functionality:** Add a live search bar alongside the category filters on `products.html`.
- **Shopping Cart / Quote Request List:** Allow visitors to add multiple products and quantities to an enquiry cart before submitting a bulk quote request.
- **Performance & SEO Enhancements:** Add Open Graph metadata, a `favicon`, and compressed WebP image variants for faster page loads.
