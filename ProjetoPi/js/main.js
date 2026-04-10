const app = document.getElementById("app");
const menuToggle = document.getElementById("menuToggle");

if (menuToggle && app) {
  menuToggle.addEventListener("click", () => {
    app.classList.toggle("collapsed");
  });
}