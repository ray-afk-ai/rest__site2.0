// 1. Mobile navigation toggle (runs on all 4 pages)
const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");

if (navToggle && navLinks) {
  navToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });
}

// 2. Menu category filter (runs on menu.html)
const filterButtons = document.querySelectorAll(".filter-btn");
const menuCards = document.querySelectorAll("[data-category]");

if (filterButtons.length > 0 && menuCards.length > 0) {
  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const selected = button.dataset.filter;

      filterButtons.forEach((btn) => btn.classList.remove("active"));
      button.classList.add("active");

      menuCards.forEach((card) => {
        const matches = selected === "all" || card.dataset.category === selected;
        card.hidden = !matches;
      });
    });
  });
}

// 3. WhatsApp reservation message builder (runs on contact.html)
const waForm = document.querySelector("#wa-booking-form");

if (waForm) {
  waForm.addEventListener("submit", (event) => {
    event.preventDefault();

    // TODO: Replace with your real WhatsApp number (digits only, no + or spaces)
    const phone = "256700000000";

    const name = document.querySelector("#guest-name").value.trim();
    const date = document.querySelector("#guest-date").value;
    const time = document.querySelector("#guest-time").value;
    const guests = document.querySelector("#guest-count").value;
    const note = document.querySelector("#guest-note").value.trim();

    let message = `Hello, I'd like to book a table.\n`;
    if (name) message += `Name: ${name}\n`;
    if (date) message += `Date: ${date}\n`;
    if (time) message += `Time: ${time}\n`;
    if (guests) message += `Guests: ${guests}\n`;
    if (note) message += `Note: ${note}`;

    const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  });
}
