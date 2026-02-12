document.addEventListener("DOMContentLoaded", () => {

  /* ---------------- PRICES ---------------- */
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
    "Candy Crush Saga": 0.00,
    "Uno": 0.00,
    "Chess.com": 0.00
  };

  /* ---------------- LOAD ITEMS ---------------- */
  const checkoutMode = sessionStorage.getItem("checkoutMode");
  const buyNow = JSON.parse(sessionStorage.getItem("buyNow"));
  const cart = JSON.parse(sessionStorage.getItem("cart") || "[]");

  const itemsContainer = document.getElementById("checkout-items");
  const totalEl = document.getElementById("checkout-total");

  let items = [];
  let total = 0;

  if (checkoutMode === "buyNow" && buyNow) {
    items = buyNow;
  } else {
    items = cart.map(game => ({
      name: game,
      price: prices[game]
    }));
  }

  items.forEach(item => {
    total += item.price;
    itemsContainer.innerHTML += `
      <div class="checkout-item">
        <span>${item.name}</span>
        <span>₱${item.price.toFixed(2)}</span>
      </div>
    `;
  });

  totalEl.textContent = `₱${total.toFixed(2)}`;

  sessionStorage.removeItem("checkoutMode");
  sessionStorage.removeItem("buyNow");

  /* ---------------- PAYMENT LOGIC ---------------- */
  const paymentBtns = document.querySelectorAll(".payment-btn");
  const infoCard = document.querySelectorAll(".checkout-card")[1];
  const placeOrderBtn = document.querySelector(".checkout-btn");

  let selectedPayment = null;

  function disableCheckout() {
    placeOrderBtn.disabled = true;
    placeOrderBtn.style.background = "#444";
    placeOrderBtn.style.color = "#999";
    placeOrderBtn.style.cursor = "not-allowed";
  }

  function enableCheckout() {
    placeOrderBtn.disabled = false;
    placeOrderBtn.style.background = "#22c55e";
    placeOrderBtn.style.color = "#000";
    placeOrderBtn.style.cursor = "pointer";
  }

  disableCheckout();

  /* ---------------- VALIDATION HELPERS ---------------- */
  const isValidName = name => name.trim().length >= 3;
  const isValidEmail = email => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const isValidPhone = number => /^09\d{9}$/.test(number);
  const isValidCard = card => /^\d{16}$/.test(card);
  const isValidExpiry = expiry => /^(0[1-9]|1[0-2])\/\d{2}$/.test(expiry);
  const isValidCVV = cvv => /^\d{3}$/.test(cvv);

  paymentBtns.forEach(btn => {
    btn.addEventListener("click", () => {

      paymentBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");

      selectedPayment = btn.textContent;
      disableCheckout();

      /* ---------- GCASH / MAYA ---------- */
      if (selectedPayment === "GCash" || selectedPayment === "Maya") {
        infoCard.innerHTML = `
          <h2>${selectedPayment} Information</h2>

          <label>Full Name</label>
          <input type="text" id="full-name" placeholder="Juan Dela Cruz">

          <label>Email</label>
          <input type="email" id="email" placeholder="example@email.com">

          <label>Mobile Number</label>
          <input type="tel" id="mobile" placeholder="09XXXXXXXXX">
        `;

        const name = document.getElementById("full-name");
        const email = document.getElementById("email");
        const phone = document.getElementById("mobile");

        function validate() {
          if (
            isValidName(name.value) &&
            isValidEmail(email.value) &&
            isValidPhone(phone.value)
          ) {
            enableCheckout();
          } else {
            disableCheckout();
          }
        }

        name.addEventListener("input", validate);
        email.addEventListener("input", validate);
        phone.addEventListener("input", validate);
      }

      /* ---------- CREDIT / DEBIT ---------- */
      if (selectedPayment === "Credit / Debit") {
        infoCard.innerHTML = `
          <h2>Card Information</h2>

          <label>Full Name</label>
          <input type="text" id="card-name" placeholder="Name on card">

          <label>Card Number</label>
          <input type="text" id="card-number" placeholder="16-digit card number">

          <label>Expiry Date</label>
          <input type="text" id="expiry" placeholder="MM/YY">

          <label>CVV</label>
          <input type="password" id="cvv" placeholder="3-digit CVV">
        `;

        const name = document.getElementById("card-name");
        const card = document.getElementById("card-number");
        const expiry = document.getElementById("expiry");
        const cvv = document.getElementById("cvv");

        function validate() {
          if (
            isValidName(name.value) &&
            isValidCard(card.value) &&
            isValidExpiry(expiry.value) &&
            isValidCVV(cvv.value)
          ) {
            enableCheckout();
          } else {
            disableCheckout();
          }
        }

        name.addEventListener("input", validate);
        card.addEventListener("input", validate);
        expiry.addEventListener("input", validate);
        cvv.addEventListener("input", validate);
      }

    });
  });

  /* ---------------- PLACE ORDER ---------------- */
  function saveUsername() {
  let fullName = "";

  if (selectedPayment === "GCash" || selectedPayment === "Maya") {
    fullName = document.getElementById("full-name").value;
  }

  if (selectedPayment === "Credit / Debit") {
    fullName = document.getElementById("card-name").value;
  }

  localStorage.setItem("Username", fullName);
}


  placeOrderBtn.addEventListener("click", () => {
    if (placeOrderBtn.disabled) return;

    const confirmOrder = confirm(
      `Confirm Order?\n\nPayment Method: ${selectedPayment}\nTotal: ₱${total.toFixed(2)}`
    );

    if (!confirmOrder) return;

    saveUsername();

    placeOrderBtn.textContent = "Processing...";
    placeOrderBtn.style.background = "#16a34a";

    setTimeout(() => {
      alert(
        `✅ Payment Successful!\n\nMethod: ${selectedPayment}\nTotal: ₱${total.toFixed(2)}\n\n(This is a demo)`
      );

      /* ---------------- ADD PURCHASED ITEMS TO SESSION OWNED LIST ---------------- */
      let ownedGames = JSON.parse(sessionStorage.getItem("ownedGames") || "[]");

      items.forEach(item => {
        if (!ownedGames.includes(item.name)) {
          ownedGames.push(item.name);
        }
      });

      sessionStorage.setItem("ownedGames", JSON.stringify(ownedGames));

      /* ---------------- CLEAR CART AND RETURN ---------------- */
      sessionStorage.removeItem("cart");
      window.location.href = "Games.html";
    }, 1500);
  });

});
