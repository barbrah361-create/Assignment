// ===== MOBILE MENU TOGGLE =====
const menuBtn = document.getElementById("menu-btn");
const nav = document.getElementById("nav");

menuBtn.addEventListener("click", () => {
  nav.classList.toggle("active");
});

// ===== DARK / LIGHT MODE TOGGLE =====
const themeBtn = document.getElementById("theme-btn");

if(localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark");
  themeBtn.textContent = "☀️";
}

themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  if(document.body.classList.contains("dark")) {
    themeBtn.textContent = "☀️";
    localStorage.setItem("theme", "dark");
  } else {
    themeBtn.textContent = "🌙";
    localStorage.setItem("theme", "light");
  }
});

// ===== TAB FUNCTIONALITY =====
const navButtons = document.querySelectorAll(".nav-btn");
const sections = document.querySelectorAll(".content-section");

navButtons.forEach(button => {
  button.addEventListener("click", () => {
    const target = button.getAttribute("data-section");

    // Hide all sections
    sections.forEach(section => section.classList.remove("active"));

    // Show target section
    document.getElementById(target).classList.add("active");

    // Close mobile menu after click
    nav.classList.remove("active");
  });
});