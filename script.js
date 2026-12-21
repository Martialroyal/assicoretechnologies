const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");
toggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(open));
  toggle.textContent = open ? "×" : "☰";
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  toggle.setAttribute("aria-expanded", "false");
  toggle.textContent = "☰";
}));
document.getElementById("year").textContent = new Date().getFullYear();

/*
  Pour ajouter une application plus tard :
  1. Ouvrez index.html.
  2. Copiez le bloc <article class="app-card">...</article> d'une application.
  3. Remplacez le nom, la description, la catégorie et le lien GitHub Pages.
*/
