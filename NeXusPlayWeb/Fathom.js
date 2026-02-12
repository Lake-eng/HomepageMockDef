document.addEventListener("DOMContentLoaded", () => {

  /* =======================
     IMAGE LIGHTBOX
  ======================= */
  const images = document.querySelectorAll(".img-box img");
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");

  images.forEach(img => {
    img.addEventListener("click", () => {
      lightboxImg.src = img.src;
      lightbox.style.display = "flex";
    });
  });

  if (lightbox) {
    lightbox.addEventListener("click", () => {
      lightbox.style.display = "none";
    });
  }

  /* =======================
     GAME DATA
  ======================= */
  const GAME_NAME = "Fears to Fathom - Home Alone";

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
    "Minecraft": 499.99,
    "Uno": 0.00,
    "Candy Crush Saga": 0.00,
    "Chess.com": 0.00
};

  /* =======================
     OWNED CHECK (SESSION ONLY)
  ======================= */
  const ownedGames = JSON.parse(sessionStorage.getItem("ownedGames") || "[]");

  const buyNowBtn = document.querySelector(".buy-now");
  const addCartBtn = document.querySelector(".add-cart");

  if (ownedGames.includes(GAME_NAME)) {
    if (buyNowBtn) {
      buyNowBtn.textContent = "Owned";
      buyNowBtn.disabled = true;
      buyNowBtn.style.background = "#444";
      buyNowBtn.style.border = "2px solid #222";
      buyNowBtn.style.cursor = "not-allowed";
    }

    if (addCartBtn) {
      addCartBtn.textContent = "Owned";
      addCartBtn.disabled = true;
      addCartBtn.classList.add("disabled");
      addCartBtn.style.background = "#222";
      addCartBtn.style.color = "#aaa";
      addCartBtn.style.cursor = "not-allowed";
    }
  }

  /* =======================
     CART STATE
  ======================= */
  let cart = new Set(JSON.parse(sessionStorage.getItem("cart") || "[]"));
  let cartCount = cart.size;

  const cartCountEl = document.getElementById("cart-count");

  if (cartCount > 0) {
    cartCountEl.textContent = cartCount;
    cartCountEl.style.display = "block";
  }

  /* =======================
     ADD TO CART
  ======================= */
  if (addCartBtn && !ownedGames.includes(GAME_NAME)) {
    if (cart.has(GAME_NAME)) {
      addCartBtn.classList.add("disabled");
      addCartBtn.textContent = "Already added";
    }

    addCartBtn.addEventListener("click", e => {
      e.preventDefault();
      e.stopPropagation();

      if (cart.has(GAME_NAME)) return;

      cart.add(GAME_NAME);
      sessionStorage.setItem("cart", JSON.stringify([...cart]));

      cartCount++;
      cartCountEl.textContent = cartCount;
      cartCountEl.style.display = "block";

      addCartBtn.classList.add("disabled");
      addCartBtn.textContent = "Already added";
    });
  }

  /* =======================
     BUY NOW
  ======================= */
  if (buyNowBtn && !ownedGames.includes(GAME_NAME)) {
    buyNowBtn.addEventListener("click", () => {
      sessionStorage.setItem(
        "buyNow",
        JSON.stringify([{ name: GAME_NAME, price: prices[GAME_NAME] }])
      );

      sessionStorage.setItem("checkoutMode", "buyNow");
      window.location.href = "Check.html";
    });
  }

  /* =======================
     CART MODAL
  ======================= */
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
      const price = prices[game] || 0;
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

});
