const btn = document.getElementById("filtre");
const filtre = document.getElementById("filters");

btn.addEventListener("click", () => {
  filtre.classList.toggle("cache");
});