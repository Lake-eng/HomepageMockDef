if (sessionStorage.getItem("loggedIn") !== "true") {
  window.location.href = "auto.html";
}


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

