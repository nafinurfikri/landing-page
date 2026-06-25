// Hamburger Menu Script
const hamburgerBtn = document.getElementById("hamburger-btn");
const fullscreenMenu = document.getElementById("fullscreen-menu");

hamburgerBtn.addEventListener("click", () => {
  // Menambah/menghapus class 'active' pada tombol dan menu
  hamburgerBtn.classList.toggle("active");
  fullscreenMenu.classList.toggle("active");
});
