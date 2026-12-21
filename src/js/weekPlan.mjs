import { getBloqueLabel } from "./utils.js";

/**
 * WeekPlan - Plan semanal de actividades de marketing.
 * La cuadrícula completa se construye en la fase F3.
 */
export class WeekPlan {
  constructor(containerId = "main") {
    this.container = document.getElementById(containerId);
    this.bloques = ["redes", "visitas", "llamadas", "seguimiento"];
  }

  render() {
    const bloques = this.bloques.map(getBloqueLabel).join(", ");

    this.container.innerHTML = `
      <section class="page-main">
        <h2 class="page-title">Plan semanal</h2>
        <p class="muted">Organiza la semana de marketing por día y bloque.</p>
        <div class="page-placeholder">
          <p><strong>Próximamente (fase F3):</strong> aquí se armará la cuadrícula de la semana con los bloques ${bloques}.</p>
        </div>
      </section>
    `;
  }
}

export default WeekPlan;
