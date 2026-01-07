const slides = document.querySelectorAll('.slide');
  const nextBtn = document.querySelector('.next');
  let current = 0;
  let slideInterval = setInterval(nextSlide, 10000); // Auto-play every 5s

  function nextSlide() {
    slides[current].style.opacity = 0;
    current = (current + 1) % slides.length;
    slides[current].style.opacity = 1;
  }

  nextBtn.addEventListener('click', () => {
    clearInterval(slideInterval);
    nextSlide();
    slideInterval = setInterval(nextSlide, 5000);
  });

const accountBtn = document.getElementById("accountBtn");
const modal = document.getElementById("loginModal");
const closeBtn = document.getElementById("closeModal");

accountBtn.addEventListener("click", () => {
    modal.style.display = "flex";
});

closeBtn.addEventListener("click", () => {
    modal.style.display = "none";
});

window.addEventListener("click", (e) => {
    if (e.target === modal) {
        modal.style.display = "none";
    }
});

const signupBtn = document.getElementById("signupBtn");
const gamesLink = document.getElementById("gamesLink");
const aboutLink = document.getElementById("aboutLink");

function isRegistered() {
    return sessionStorage.getItem("registered") === "true";
}

if (signupBtn) {
    signupBtn.addEventListener("click", () => {

    const email = document.getElementById("signupEmail").value;
    const password = document.getElementById("signupPassword").value;

    if (email === "" || password === "") {
        alert("Please fill in all fields.");
        return;
    }

    sessionStorage.setItem("registered", "true");
    modal.style.display = "none";
    alert("Registration successful!");
});

// Block Games & About if not registered
gamesLink.addEventListener("click", (e) => {
    if (!isRegistered()) {
        e.preventDefault();
        modal.style.display = "flex";
        alert("Please register first.");
    }
});

aboutLink.addEventListener("click", (e) => {
    if (!isRegistered()) {
        e.preventDefault();
        modal.style.display = "flex";
        alert("Please register first.");
    }
});
}
