if (sessionStorage.getItem("loggedIn") !== "true") {
  window.location.href = "auto.html";
}

document.addEventListener("DOMContentLoaded", () => {

  const prices = {
    "Genshin Impact": 349.99,
    "Wuthering Waves": 499.99,
    "Elden Ring": 3557.17,
    "Where Winds Meet": 1499.99,
    "Until then": 1183.65,
    "A Space for the Unbound": 1183.65,
    "Before Your Eyes": 599.99,
    "Omori": 1183.65,
    "Phasmaphobia": 1999.99,
    "Little Nightmares III": 2371.25,
    "Fears to Fathom - Home Alone": 999.99,
    "Dead Feed": 1183.33,
    "Minecraft": 499.99
  };

  let ownedGames = JSON.parse(sessionStorage.getItem("ownedGames") || "[]");
  let cart = new Set(JSON.parse(sessionStorage.getItem("cart") || "[]"));
  let cartCount = cart.size;

  const cartCountEl = document.getElementById("cart-count");
  const addCartButtons = document.querySelectorAll(".add-cart");

  if (cartCount > 0) {
    cartCountEl.textContent = cartCount;
    cartCountEl.style.display = "block";
  }

  addCartButtons.forEach(btn => {
    const game = btn.dataset.game;
    const cardElement = btn.closest(".game-item");

    let ownedLabel = cardElement.querySelector(".owned-label");
    if (!ownedLabel) {
      ownedLabel = document.createElement("div");
      ownedLabel.className = "owned-label";
      ownedLabel.textContent = "Owned";
      ownedLabel.style.display = "none";

      const priceTag = cardElement.querySelector(".price-tag");
      if (priceTag) priceTag.appendChild(ownedLabel);
    }

    if (ownedGames.includes(game)) {
      btn.style.opacity = "0.3";
      btn.style.pointerEvents = "none";
      ownedLabel.style.display = "block";
      return;
    }

    if (cart.has(game)) {
      btn.style.opacity = "0.4";
      btn.style.pointerEvents = "none";
    }

    btn.addEventListener("click", e => {
      e.preventDefault();
      e.stopPropagation();

      if (cart.has(game) || ownedGames.includes(game)) return;

      cart.add(game);
      sessionStorage.setItem("cart", JSON.stringify([...cart]));

      cartCount++;
      cartCountEl.textContent = cartCount;
      cartCountEl.style.display = "block";

      btn.style.opacity = "0.4";
      btn.style.pointerEvents = "none";
    });
  });

  /* ===================================================
     ✅ ADDED: OWNED LABEL FOR FREE GAMES (Candy, Uno)
     =================================================== */
  document.querySelectorAll(".game-item").forEach(card => {
    const titleEl = card.querySelector(".game-title");
    const priceTag = card.querySelector(".price-tag");
    const hasCartBtn = card.querySelector(".add-cart");

    if (!titleEl || !priceTag || hasCartBtn) return;

    const gameName = titleEl.textContent.trim();

    if (ownedGames.includes(gameName)) {
      let ownedLabel = card.querySelector(".owned-label");

      if (!ownedLabel) {
        ownedLabel = document.createElement("div");
        ownedLabel.className = "owned-label";
        ownedLabel.textContent = "Owned";
        priceTag.appendChild(ownedLabel);
      }
    }
  });

  const cartIcon = document.getElementById("cart-icon");
  const cartModal = document.getElementById("cart-modal");
  const cartItems = document.getElementById("cart-items");
  const cartTotal = document.getElementById("cart-total");
  const closeCart = document.getElementById("close-cart");
  const checkoutBtn = document.getElementById("checkout-btn");

  cartIcon.addEventListener("click", () => {
    cartItems.innerHTML = "";
    let total = 0;

    cart.forEach(game => {
      const price = prices[game];
      total += price;

      cartItems.innerHTML += `
        <div class="cart-item">
          <span>${game}</span>
          <span>₱${price.toFixed(2)}</span>
        </div>
      `;
    });

    cartTotal.textContent = total.toFixed(2);
    cartModal.style.display = "flex";
  });

  closeCart.addEventListener("click", () => {
    cartModal.style.display = "none";
  });

  checkoutBtn.addEventListener("click", () => {
    sessionStorage.setItem("checkoutMode", "cart");
    sessionStorage.removeItem("buyNow");
    window.location.href = "Check.html";
  });

const unregisterBtn = document.getElementById("unregisterBtn");
const accountStatus = document.getElementById("accountStatus");


// Account modal behavior
if (accountBtn) {
  accountBtn.addEventListener("click", () => {
    modal.style.display = "flex";
  });
}

if (unregisterBtn) {
  unregisterBtn.addEventListener("click", () => {
    sessionStorage.removeItem("loggedIn");

    // Optional: also clear cart & owned games
    sessionStorage.removeItem("cart");
    sessionStorage.removeItem("ownedGames");

    window.location.href = "auto.html";
  });
}

});

const accountBtn = document.getElementById("accountBtn");
const modal = document.getElementById("loginModal");
const closeBtn = document.getElementById("closeModal");

if (accountBtn) {
  accountBtn.addEventListener("click", () => {
    modal.style.display = "flex";
  });
}

if (closeBtn) {
  closeBtn.addEventListener("click", () => {
    modal.style.display = "none";
  });
}

window.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.style.display = "none";
  }
});



