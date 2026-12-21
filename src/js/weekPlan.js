import { loadHeaderFooter } from "./utils.js";
import { WeekPlan } from "./weekPlan.mjs";

async function init() {
  await loadHeaderFooter();
  const container = document.getElementById("main");
  container.innerHTML = "";
  const weekPlan = new WeekPlan("main");
  weekPlan.render();
}

document.addEventListener("DOMContentLoaded", init);
