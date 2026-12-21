/**
 * IdeasView - Ideas de actividades de marketing.
 * Las sugerencias al azar se construyen en la fase F6.
 */
export class IdeasView {
  constructor(containerId = "main") {
    this.container = document.getElementById(containerId);
  }

  render() {
    this.container.innerHTML = `
      <section class="page-main">
        <h2 class="page-title">Ideas</h2>
        <p class="muted">Sugerencias para llenar tu semana de marketing.</p>
        <div class="page-placeholder">
          <p><strong>Próximamente (fase F6):</strong> aquí verás 3 actividades al azar y un botón para pedir más.</p>
        </div>
      </section>
    `;
  }
}

export default IdeasView;
