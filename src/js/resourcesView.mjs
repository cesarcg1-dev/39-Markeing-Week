/**
 * ResourcesView - Recursos de la semana.
 * Los materiales y el resumen se construyen en la fase F5.
 */
export class ResourcesView {
  constructor(containerId = "main") {
    this.container = document.getElementById(containerId);
  }

  render() {
    this.container.innerHTML = `
      <section class="page-main">
        <h2 class="page-title">Recursos de la semana</h2>
        <p class="muted">Los materiales que necesitas para ejecutar el plan.</p>
        <div class="page-placeholder">
          <p><strong>Próximamente (fase F5):</strong> aquí verás los materiales agrupados por categoría y el resumen de esfuerzo.</p>
        </div>
      </section>
    `;
  }
}

export default ResourcesView;
