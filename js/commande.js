

const btn = document.getElementById("commandes");
const commandes = document.getElementById("liste");

btn.addEventListener("click", () => {
  commandes.classList.toggle("cache");
});