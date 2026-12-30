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
// 4. Order cart & WhatsApp checkout (runs on menu.html)
const addButtons = document.querySelectorAll(".btn-add");
const cartList = document.querySelector("#cart-items");
const cartEmpty = document.querySelector("#cart-empty");
const cartTotalEl = document.querySelector("#cart-total");
const cartClearBtn = document.querySelector("#cart-clear");
const cartWhatsappBtn = document.querySelector("#cart-whatsapp");

if (addButtons.length > 0 && cartList) {
  const cart = new Map(); // key: item name, value: { price, qty }

  // TODO: Replace with your real WhatsApp number (digits only, no + or spaces)
  const phone = "256700000000";

  const formatUGX = (amount) => `UGX ${amount.toLocaleString("en-US")}`;

  function renderCart() {
    cartList.innerHTML = "";
    let total = 0;

    if (cart.size === 0) {
      cartEmpty.hidden = false;
      cartWhatsappBtn.disabled = true;
      cartTotalEl.textContent = "UGX 0";
      return;
    }

    cartEmpty.hidden = true;
    cartWhatsappBtn.disabled = false;

    cart.forEach((item, name) => {
      const lineTotal = item.price * item.qty;
      total += lineTotal;

      const li = document.createElement("li");
      li.className = "cart-row";
      li.innerHTML = `
        <span><strong>${name}</strong> <span class="muted">(${formatUGX(item.price)})</span></span>
        <div class="qty-controls">
          <button type="button" class="qty-btn" data-action="dec" data-item="${name}">−</button>
          <span>${item.qty}</span>
          <button type="button" class="qty-btn" data-action="inc" data-item="${name}">+</button>
        </div>
      `;
      cartList.appendChild(li);
    });

    cartTotalEl.textContent = formatUGX(total);
  }

  addButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const name = btn.dataset.name;
      const price = Number(btn.dataset.price);
      const existing = cart.get(name);

      if (existing) {
        existing.qty += 1;
      } else {
        cart.set(name, { price, qty: 1 });
      }
      renderCart();
    });
  });

  cartList.addEventListener("click", (event) => {
    const target = event.target.closest(".qty-btn");
    if (!target) return;

    const name = target.dataset.item;
    const item = cart.get(name);
    if (!item) return;

    if (target.dataset.action === "inc") {
      item.qty += 1;
    } else {
      item.qty -= 1;
      if (item.qty <= 0) cart.delete(name);
    }
    renderCart();
  });

  cartClearBtn.addEventListener("click", () => {
    cart.clear();
    renderCart();
  });

  cartWhatsappBtn.addEventListener("click", () => {
    if (cart.size === 0) return;

    const customer = document.querySelector("#order-customer").value.trim();
    const location = document.querySelector("#order-location").value.trim();
    let total = 0;

    let message = "Hello, I'd like to place an order:\n\n";
    cart.forEach((item, name) => {
      const lineTotal = item.price * item.qty;
      total += lineTotal;
      message += `• ${item.qty}x ${name} – ${formatUGX(lineTotal)}\n`;
    });

    message += `\nTotal: ${formatUGX(total)}`;
    if (customer) message += `\nName: ${customer}`;
    if (location) message += `\nDelivery / Table: ${location}`;

    const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank", "noopener,noreferrer");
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
