# Roadmap — Marketing Week

Plan de trabajo por fases. Cada fase tiene un ID (F0, F1, …) para seguirla paso a paso.

## Resumen

| ID | Fase | Estado |
|---|---|---|
| F0 | Documentación inicial y repositorio | En curso |
| F1 | Base del proyecto Marketing Week | Pendiente |
| F2 | Catálogo base de actividades | Pendiente |
| F3 | Plan semanal con bloques de marketing | Pendiente |
| F4 | Actividades favoritas | Pendiente |
| F5 | Recursos de la semana y resumen | Pendiente |
| F6 | Ideas | Pendiente |
| F7 | Actividades propias (crear, editar, borrar) | Pendiente |
| F8 | Pulido y pruebas del MVP | Pendiente |
| F9 | Opcional: backend para sincronizar | Pendiente |

**Estados:** Pendiente · En curso · Hecho.

---

## Detalle de fases

### F0 — Documentación inicial y repositorio

- **Estado:** En curso
- **Qué:** crear la documentación base y publicarla en el repositorio `39-Markeing-Week`.
- **Archivos:** `README.md`, `.gitignore`, `Docs/PRD.md`, `Docs/ARCHITECTURE.md`, `Docs/ROADMAP.md`, `Docs/CHANGELOG.md`.
- **Prueba:** abrir el repositorio en GitHub y confirmar que se ven los 6 archivos y que los enlaces entre documentos funcionan.

### F1 — Base del proyecto Marketing Week

- **Estado:** Pendiente
- **Qué:** crear el proyecto nuevo a partir de la estructura de `70-MamasKitchen`, con marca, navegación y textos en español, y sin nada de recetas ni APIs externas.
- **Cómo (pasos tentativos):**
  1. Copiar la base (`package.json`, `vite.config.js`, `src/`, configuración de ESLint) sin `node_modules`, sin `.git` y sin `src/.env`.
  2. Cambiar el nombre visible a **Marketing Week** y las 5 rutas: `/`, `/catalogo/`, `/favoritas/`, `/recursos/`, `/ideas/`.
  3. Actualizar `header.html` con los 5 enlaces nuevos.
  4. Quitar `recipeService.js`, `inspiration.mjs` con TheMealDB, `main.js` y las imágenes de Mama's Kitchen.
  5. Traducir al español los textos base (header, footer, modal, toasts).
  6. Crear `Docs/MAPA-APP.md`.
- **Prueba:** `npm run start`, abrir las 5 rutas y confirmar que cargan sin errores en consola y que no hay peticiones a Spoonacular ni a TheMealDB.

### F2 — Catálogo base de actividades

- **Estado:** Pendiente
- **Qué:** tener 25 a 30 actividades de marketing (6 a 8 por bloque) y la pantalla de Catálogo para explorarlas.
- **Cómo (pasos tentativos):**
  1. Crear `src/js/data/activities.js` con actividades de ejemplo repartidas en los 4 bloques, con materiales y pasos.
  2. Crear `activityService.js` con listar, buscar y filtrar por bloque.
  3. Crear `ActivityCard.mjs` a partir de `RecipeCard.mjs`.
  4. Crear la página `catalogo/` con buscador y filtro por bloque.
- **Prueba:** en `/catalogo/` se ven las actividades, el buscador filtra al escribir y el filtro por bloque funciona.

### F3 — Plan semanal con bloques de marketing

- **Estado:** Pendiente
- **Qué:** la pantalla principal con los 7 días y los bloques Redes Sociales, Visitas, Llamadas y Seguimiento, guardando por semana.
- **Cómo (pasos tentativos):**
  1. Adaptar `mealPlan.mjs` a `weekPlan.mjs`: bloques nuevos, textos en español, llaves nuevas de `localStorage`.
  2. Casilla vacía → ir a `/catalogo/?bloque=...&dia=...`.
  3. Casilla ocupada → Ver (modal de detalle) y Quitar.
  4. Modal Agregar al plan en el Catálogo, con día y bloque precargados.
- **Prueba:** crear una semana, agregar actividades en varios días y bloques, recargar con **Ctrl+F5** y confirmar que se conservan.

### F4 — Actividades favoritas

- **Estado:** Pendiente
- **Qué:** poder marcar actividades como favoritas desde el Catálogo y verlas en `/favoritas/`.
- **Cómo (pasos tentativos):**
  1. Adaptar `favorites.mjs` a actividades.
  2. Reutilizar el modal Agregar al plan.
- **Prueba:** marcar una favorita en el Catálogo, verla en Favoritas, agregarla al plan y quitarla de favoritas.

### F5 — Recursos de la semana y resumen

- **Estado:** Pendiente
- **Qué:** la página `/recursos/` con los materiales de la semana agrupados por categoría, casillas para marcar y un resumen de esfuerzo.
- **Cómo (pasos tentativos):**
  1. Adaptar `shoppingView.mjs` a `resourcesView.mjs` usando `materiales` y `categoria`.
  2. Sumar cantidades cuando coincidan nombre y unidad.
  3. Agregar el resumen: total de actividades, tiempo total y conteo por bloque.
- **Prueba:** con una semana que tenga 2 actividades que pidan el mismo material, confirmar que aparece una sola vez con la cantidad sumada; con la semana vacía, ver el mensaje correspondiente.

### F6 — Ideas

- **Estado:** Pendiente
- **Qué:** `/ideas/` muestra 3 actividades al azar del catálogo con botón **Más ideas**, y permite Ver y Agregar al plan.
- **Prueba:** abrir Ideas, ver 3 actividades, pulsar Más ideas y confirmar que cambian; agregar una al plan.

### F7 — Actividades propias

- **Estado:** Pendiente
- **Qué:** crear, editar y borrar actividades propias desde el Catálogo, guardadas en `localStorage` y mezcladas con el catálogo base.
- **Prueba:** crear una actividad, verla en el Catálogo, agregarla al plan, recargar y confirmar que sigue ahí; editarla y borrarla.

### F8 — Pulido y pruebas del MVP

- **Estado:** Pendiente
- **Qué:** revisar que toda la interfaz esté en español, que en celular no se rompa nada, limpiar código heredado sin uso y actualizar `MAPA-APP.md`.
- **Prueba:** recorrer las 5 páginas en escritorio y en móvil y completar la lista de criterios de aceptación del [PRD](PRD.md#11-criterios-de-aceptación-del-mvp).

### F9 — Opcional: backend para sincronizar

- **Estado:** Pendiente
- **Qué:** evaluar guardar los datos en un backend (por ejemplo InsForge o Supabase) para usarlos desde varios dispositivos o compartir el plan con el equipo.
- **Nota:** solo se hace si F1–F8 están cerrados y hace falta.
