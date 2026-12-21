import { loadHeaderFooter } from "./utils.js";
import { CatalogView } from "./catalog.mjs";

async function init() {
  await loadHeaderFooter();
  const container = document.getElementById("main");
  container.innerHTML = "";
  const catalogView = new CatalogView("main");
  catalogView.render();
}

document.addEventListener("DOMContentLoaded", init);
