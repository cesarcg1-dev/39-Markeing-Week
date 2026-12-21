import {
  storage,
  toast,
  showActivityDetailsModal,
  getBloqueLabel,
} from "./utils.js";

/**
 * ActivityCard - Tarjeta reutilizable de una actividad de marketing.
 * Los botones de Agregar al plan, Favorito y Quitar se activan por opciones.
 */
export const ActivityCard = {
  create(activity, options = {}) {
    const {
      showAddToPlan = false,
      showFavorite = false,
      showRemove = false,
      onAddToPlan = null,
      onRemove = null,
      favorites = [],
    } = options;

    const article = document.createElement("article");
    article.className = "activity-card";

    // Bloque (badge)
    const top = document.createElement("div");
    top.className = "activity-card-top";
    const badge = document.createElement("span");
    badge.className = `activity-bloque activity-bloque-${activity.bloque}`;
    badge.textContent = getBloqueLabel(activity.bloque);
    top.appendChild(badge);
    article.appendChild(top);

    // Cuerpo
    const body = document.createElement("div");
    body.className = "activity-body";

    const title = document.createElement("h3");
    title.className = "activity-title";
    title.textContent = activity.titulo;
    body.appendChild(title);

    const meta = document.createElement("div");
    meta.className = "activity-meta";
    const objetivo = activity.objetivo
      ? activity.objetivo.charAt(0).toUpperCase() + activity.objetivo.slice(1)
      : "";
    meta.textContent = [objetivo, `${activity.duracionMin} min`]
      .filter(Boolean)
      .join(" · ");
    body.appendChild(meta);

    if (activity.descripcion) {
      const desc = document.createElement("p");
      desc.className = "activity-desc muted";
      desc.textContent = activity.descripcion;
      body.appendChild(desc);
    }

    // Etiquetas
    const etiquetas = activity.etiquetas || [];
    if (etiquetas.length > 0) {
      const tagsRow = document.createElement("div");
      tagsRow.className = "activity-tags";
      etiquetas.forEach((etiqueta) => {
        const tag = document.createElement("span");
        tag.className = "tag muted";
        tag.textContent = etiqueta;
        tagsRow.appendChild(tag);
      });
      body.appendChild(tagsRow);
    }

    // Acciones
    const actions = document.createElement("div");
    actions.className = "activity-actions";

    const viewBtn = document.createElement("button");
    viewBtn.type = "button";
    viewBtn.className = "btn btn-light";
    viewBtn.textContent = "Ver detalle";
    viewBtn.addEventListener("click", () =>
      showActivityDetailsModal(activity)
    );
    actions.appendChild(viewBtn);

    if (showAddToPlan && onAddToPlan) {
      const addBtn = document.createElement("button");
      addBtn.type = "button";
      addBtn.className = "btn btn-primary";
      addBtn.textContent = "Agregar al plan";
      addBtn.addEventListener("click", () => onAddToPlan(activity));
      actions.appendChild(addBtn);
    }

    if (showFavorite) {
      actions.appendChild(this.createFavoriteButton(activity, favorites));
    }

    if (showRemove && onRemove) {
      const removeBtn = document.createElement("button");
      removeBtn.type = "button";
      removeBtn.className = "btn btn-danger";
      removeBtn.textContent = "Quitar";
      removeBtn.addEventListener("click", () => onRemove(activity.id));
      actions.appendChild(removeBtn);
    }

    body.appendChild(actions);
    article.appendChild(body);

    return article;
  },

  createFavoriteButton(activity, favorites = []) {
    const favBtn = document.createElement("button");
    favBtn.type = "button";
    const isFavorite = favorites.some(
      (fav) =>
        fav &&
        typeof fav === "object" &&
        "id" in fav &&
        String(fav.id) === String(activity.id)
    );

    favBtn.className =
      "favorite-btn " + (isFavorite ? "favorite-active" : "favorite-inactive");
    favBtn.setAttribute(
      "aria-label",
      isFavorite ? "Quitar de favoritas" : "Agregar a favoritas"
    );
    favBtn.innerHTML = isFavorite ? "♥ Favorita" : "♡ Favorita";

    favBtn.addEventListener("click", () => {
      let currentFavorites = storage.getFavorites() || [];
      const isCurrentlyFavorite = currentFavorites.some(
        (fav) => String(fav.id) === String(activity.id)
      );

      if (isCurrentlyFavorite) {
        currentFavorites = currentFavorites.filter(
          (fav) => String(fav.id) !== String(activity.id)
        );
        favBtn.className = "favorite-btn favorite-inactive";
        favBtn.setAttribute("aria-label", "Agregar a favoritas");
        favBtn.innerHTML = "♡ Favorita";
        toast.info(`Se quitó "${activity.titulo}" de favoritas`);
      } else {
        currentFavorites.push(activity);
        favBtn.className = "favorite-btn favorite-active";
        favBtn.setAttribute("aria-label", "Quitar de favoritas");
        favBtn.innerHTML = "♥ Favorita";
        toast.success(`Se agregó "${activity.titulo}" a favoritas`);
      }

      storage.setFavorites(currentFavorites);
    });

    return favBtn;
  },
};

export default ActivityCard;
