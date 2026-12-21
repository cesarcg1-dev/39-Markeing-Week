import { loadHeaderFooter } from "./utils.js";
import { FavoritesView } from "./favorites.mjs";

async function init() {
  await loadHeaderFooter();
  const container = document.getElementById("main");
  container.innerHTML = "";
  const favoritesView = new FavoritesView("main");
  favoritesView.render();
}

document.addEventListener("DOMContentLoaded", init);
