import { loadHeaderFooter } from "./utils.js";
import { IdeasView } from "./ideas.mjs";

async function init() {
  await loadHeaderFooter();
  const container = document.getElementById("main");
  container.innerHTML = "";
  const ideasView = new IdeasView("main");
  ideasView.render();
}

document.addEventListener("DOMContentLoaded", init);
