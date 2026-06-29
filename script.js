// Hamburger Menu Script
const hamburgerBtn = document.getElementById("hamburger-btn");
const fullscreenMenu = document.getElementById("fullscreen-menu");

hamburgerBtn.addEventListener("click", () => {
  // Menambah/menghapus class 'active' pada tombol dan menu
  hamburgerBtn.classList.toggle("active");
  fullscreenMenu.classList.toggle("active");
});

// Script untuk menampilkan tahun saat ini di footer
document.getElementById("currentYear").innerHTML = new Date().getFullYear();

// Parallax Effect Script
const astronaut = document.getElementById("astronaut");

let targetX = 0;
let targetY = 0;

let currentX = 0;
let currentY = 0;

document.addEventListener("mousemove", function (e) {
  const centerX = window.innerWidth / 2;
  const centerY = window.innerHeight / 2;

  targetX = (e.clientX - centerX) / 5;
  targetY = (e.clientY - centerY) / 5;
});

function animateElement() {
  currentX += (targetX - currentX) * 0.05;
  currentY += (targetY - currentY) * 0.05;

  astronaut.style.transform = `translate(${-currentX}px, ${-currentY}px)`;

  requestAnimationFrame(animateElement);
}

animateElement();
