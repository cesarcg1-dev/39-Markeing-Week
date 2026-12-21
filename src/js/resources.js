import { loadHeaderFooter } from "./utils.js";
import { ResourcesView } from "./resourcesView.mjs";

async function init() {
  await loadHeaderFooter();
  const container = document.getElementById("main");
  container.innerHTML = "";
  const resourcesView = new ResourcesView("main");
  resourcesView.render();
}

document.addEventListener("DOMContentLoaded", init);
