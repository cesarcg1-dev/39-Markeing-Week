/**
 * CatalogView - Catálogo de actividades de marketing.
 * La lista y los filtros se construyen en la fase F2.
 */
export class CatalogView {
  constructor(containerId = "main") {
    this.container = document.getElementById(containerId);
  }

  render() {
    this.container.innerHTML = `
      <section class="page-main">
        <h2 class="page-title">Catálogo de actividades</h2>
        <p class="muted">Explora las actividades de marketing y agrégalas a tu plan.</p>
        <div class="page-placeholder">
          <p><strong>Próximamente (fase F2):</strong> aquí estarán las actividades con buscador y filtro por bloque.</p>
        </div>
      </section>
    `;
  }
}

export default CatalogView;
