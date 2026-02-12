const slides = document.querySelectorAll('.slide');
const nextBtn = document.querySelector('.next');
let current = 0;

let slideInterval = setInterval(nextSlide, 10000);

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
  if (e.target === modal) modal.style.display = "none";
});

const signupBtn = document.getElementById("signupBtn");
const loginBtn = document.getElementById("loginBtn");
const gamesLink = document.getElementById("gamesLink");
const aboutLink = document.getElementById("aboutLink");

const signupEmail = document.getElementById("signupEmail");
const signupPassword = document.getElementById("signupPassword");
const typeofUser = document.getElementById("typeofUser");

function isLoggedIn() {
  return sessionStorage.getItem("loggedIn") === "true";
}

signupBtn.addEventListener("click", () => {
  const email = signupEmail.value.trim();
  const password = signupPassword.value.trim();
  const Type = typeofUser.value.trim();

  if (!email || !password || !Type) {
    alert("Please fill in all fields.");
    return;
  }

  const userKey = "user_" + email;

  // Prevent duplicate email registration
  if (localStorage.getItem(userKey)) {
    alert("Email already registered.");
    return;
  }

  const user = { email, password, Type };

  localStorage.setItem(userKey, JSON.stringify(user));

  alert("Registration successful! Please log in.");
  modal.style.display = "flex";
});

loginBtn.addEventListener("click", () => {
  const email = signupEmail.value.trim();
  const password = signupPassword.value.trim();
  const Type = typeofUser.value.trim().toLowerCase();

  const userKey = "user_" + email;
  const storedUser = JSON.parse(localStorage.getItem(userKey));

  if (!storedUser) {
    alert("No account found. Please register first.");
    return;
  }

  if (
    storedUser.password === password &&
    storedUser.Type.toLowerCase() === Type
  ) {
    sessionStorage.setItem("loggedIn", "true");
    modal.style.display = "none";

    if (Type === "admin") {
      alert("Login successful! You are an Admin!");
    } else {
      alert("Login successful! You are a Client!");
    }
  } else {
    alert("Invalid password or user type.");
  }
});

gamesLink.addEventListener("click", (e) => {
  if (!isLoggedIn()) {
    e.preventDefault();
    modal.style.display = "flex";
    alert("Please register then log in first.");
  }
});

aboutLink.addEventListener("click", (e) => {
  if (!isLoggedIn()) {
    e.preventDefault();
    modal.style.display = "flex";
    alert("Please register and log in first.");
  }
});
