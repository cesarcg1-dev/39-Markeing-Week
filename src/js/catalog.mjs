import { getBloqueLabel } from "./utils.js";
import { BLOQUES, searchActivities } from "./activityService.js";
import ActivityCard from "./ActivityCard.mjs";

/**
 * CatalogView - Catálogo de actividades de marketing con búsqueda y filtro por bloque.
 * Acepta el parámetro ?bloque=redes|visitas|llamadas|seguimiento en la URL.
 */
export class CatalogView {
  constructor(containerId = "main") {
    this.container = document.getElementById(containerId);
    const params = new URLSearchParams(window.location.search);
    const bloqueParam = (params.get("bloque") || "").toLowerCase();
    this.state = {
      query: "",
      bloque: BLOQUES.some((b) => b.key === bloqueParam) ? bloqueParam : "",
    };
    this.chips = [];
  }

  render() {
    this.container.innerHTML = "";

    const section = document.createElement("section");
    section.className = "page-main";

    const title = document.createElement("h2");
    title.className = "page-title";
    title.textContent = "Catálogo de actividades";
    section.appendChild(title);

    const subtitle = document.createElement("p");
    subtitle.className = "muted";
    subtitle.textContent =
      "Explora las actividades de marketing y encuentra ideas para tu semana.";
    section.appendChild(subtitle);

    // Buscador
    const searchLabel = document.createElement("label");
    searchLabel.htmlFor = "activity-search-input";
    searchLabel.className = "visually-hidden";
    searchLabel.textContent = "Buscar actividades";
    section.appendChild(searchLabel);

    const searchInput = document.createElement("input");
    searchInput.type = "search";
    searchInput.id = "activity-search-input";
    searchInput.className = "search-input catalog-search";
    searchInput.placeholder =
      "Buscar por título, objetivo, etiqueta o material...";
    searchInput.setAttribute("autocomplete", "off");
    searchInput.addEventListener("input", () => {
      this.state.query = searchInput.value;
      this.renderList();
    });
    section.appendChild(searchInput);

    // Filtros por bloque
    const filters = document.createElement("div");
    filters.className = "catalog-filters";
    filters.setAttribute("role", "group");
    filters.setAttribute("aria-label", "Filtrar por bloque");

    this.chips = [];
    filters.appendChild(this.createChip("Todos", "", () => this.setBloque("")));
    BLOQUES.forEach((bloque) => {
      filters.appendChild(
        this.createChip(bloque.label, bloque.key, () =>
          this.setBloque(bloque.key)
        )
      );
    });
    section.appendChild(filters);

    // Aviso de filtro activo (cuando hay un bloque seleccionado)
    this.filterInfo = document.createElement("div");
    this.filterInfo.className = "active-filter-info";
    this.filterInfo.hidden = true;
    section.appendChild(this.filterInfo);

    // Contador de resultados
    this.countEl = document.createElement("p");
    this.countEl.className = "catalog-count";
    section.appendChild(this.countEl);

    // Cuadrícula de actividades
    this.grid = document.createElement("div");
    this.grid.className = "activities-grid";
    section.appendChild(this.grid);

    this.container.appendChild(section);
    this.renderList();
  }

  createChip(label, bloqueKey, onClick) {
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "filter-chip";
    chip.dataset.bloque = bloqueKey;
    chip.textContent = label;
    chip.addEventListener("click", onClick);
    this.chips.push(chip);
    return chip;
  }

  setBloque(bloqueKey) {
    this.state.bloque = bloqueKey;
    const url = new URL(window.location.href);
    if (bloqueKey) {
      url.searchParams.set("bloque", bloqueKey);
    } else {
      url.searchParams.delete("bloque");
    }
    window.history.replaceState({}, "", url);
    this.renderList();
  }

  renderFilterInfo() {
    this.filterInfo.innerHTML = "";
    if (!this.state.bloque) {
      this.filterInfo.hidden = true;
      return;
    }

    const text = document.createElement("span");
    text.append("Filtrado por: ");
    const strong = document.createElement("strong");
    strong.textContent = getBloqueLabel(this.state.bloque);
    text.appendChild(strong);
    this.filterInfo.appendChild(text);

    const clearBtn = document.createElement("button");
    clearBtn.type = "button";
    clearBtn.className = "btn btn-gray btn-sm clear-filter-btn";
    clearBtn.textContent = "Quitar filtro";
    clearBtn.addEventListener("click", () => this.setBloque(""));
    this.filterInfo.appendChild(clearBtn);

    this.filterInfo.hidden = false;
  }

  renderList() {
    // Estado de los chips
    this.chips.forEach((chip) => {
      const active = (chip.dataset.bloque || "") === this.state.bloque;
      chip.classList.toggle("active", active);
      chip.setAttribute("aria-pressed", active ? "true" : "false");
    });

    this.renderFilterInfo();

    const results = searchActivities(this.state);
    const total = searchActivities({}).length;
    this.countEl.textContent =
      results.length === total
        ? `${total} actividades`
        : `Mostrando ${results.length} de ${total} actividades`;

    this.grid.innerHTML = "";
    if (results.length === 0) {
      const empty = document.createElement("div");
      empty.className = "page-placeholder catalog-empty";
      const p = document.createElement("p");
      p.textContent = "No se encontraron actividades con esos filtros.";
      empty.appendChild(p);
      this.grid.appendChild(empty);
      return;
    }

    results.forEach((activity) => {
      const card = ActivityCard.create(activity, {
        showAddToPlan: false,
        showFavorite: false,
        showRemove: false,
      });
      this.grid.appendChild(card);
    });
  }
}

export default CatalogView;
