/**
 * FavoritesView - Actividades favoritas.
 * La lista se construye en la fase F4.
 */
export class FavoritesView {
  constructor(containerId = "main") {
    this.container = document.getElementById(containerId);
  }

  render() {
    this.container.innerHTML = `
      <section class="page-main">
        <h2 class="page-title">Favoritas</h2>
        <p class="muted">Las actividades que más repites, listas para agregar al plan.</p>
        <div class="page-placeholder">
          <p><strong>Próximamente (fase F4):</strong> aquí verás las actividades que marques como favoritas.</p>
        </div>
      </section>
    `;
  }
}

export default FavoritesView;
