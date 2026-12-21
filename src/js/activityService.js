import { activities as baseActivities } from "./data/activities.js";
import { storage } from "./utils.js";

/**
 * Bloques de trabajo de la semana, en el orden en que se muestran.
 */
export const BLOQUES = [
  { key: "redes", label: "Redes Sociales" },
  { key: "visitas", label: "Visitas" },
  { key: "llamadas", label: "Llamadas" },
  { key: "seguimiento", label: "Seguimiento" },
];

/**
 * Catálogo completo: actividades base + actividades propias (F7).
 */
export function listActivities() {
  const custom = storage.getCustomActivities();
  return [...baseActivities, ...custom];
}

/**
 * Filtra una lista de actividades por texto y por bloque.
 * El texto busca en título, objetivo, descripción, etiquetas y materiales.
 */
export function filterActivities(activities, { query = "", bloque = "" } = {}) {
  const q = query.trim().toLowerCase();
  const bloqueKey = (bloque || "").trim().toLowerCase();

  return activities.filter((activity) => {
    if (bloqueKey && activity.bloque !== bloqueKey) return false;
    if (!q) return true;

    const materiales = (activity.materiales || []).map((m) => m.nombre);
    const searchable = [
      activity.titulo,
      activity.objetivo,
      activity.descripcion,
      ...(activity.etiquetas || []),
      ...materiales,
    ]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();

    return searchable.includes(q);
  });
}

/**
 * Devuelve las actividades del catálogo que cumplen con la búsqueda y el bloque.
 */
export function searchActivities({ query = "", bloque = "" } = {}) {
  return filterActivities(listActivities(), { query, bloque });
}
