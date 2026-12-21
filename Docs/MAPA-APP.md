# Mapa de la app — 39-Marketing Week

Documento de referencia rápida para entender cómo está organizada la app hoy (fase F1).
Basado en el código real del proyecto.

## 1. Qué es

- **Nombre:** 39-Marketing Week (planificador semanal de actividades de marketing).
- **Tipo:** sitio web de varias páginas (multi-página) con HTML, CSS y JavaScript "vanilla" (ES modules, sin framework).
- **Herramienta de desarrollo/build:** Vite (`vite.config.js`, con `root: "src/"`).
- **Datos:** `localStorage` del navegador. Sin backend, sin login y sin claves de API.

## 2. Páginas (HTML) y qué script carga cada una

| Página (archivo) | URL típica | Script que carga | Vista | Qué muestra |
|---|---|---|---|---|
| `src/index.html` | `/` | `src/js/weekPlan.js` | `WeekPlan` | Plan semanal (en F1: marcador; se construye en F3). |
| `src/catalogo/index.html` | `/catalogo/` | `src/js/catalog.js` | `CatalogView` | Catálogo de actividades (en F1: marcador; se construye en F2). |
| `src/favoritas/index.html` | `/favoritas/` | `src/js/favorites.js` | `FavoritesView` | Actividades favoritas (en F1: marcador; se construye en F4). |
| `src/recursos/index.html` | `/recursos/` | `src/js/resources.js` | `ResourcesView` | Recursos de la semana (en F1: marcador; se construye en F5). |
| `src/ideas/index.html` | `/ideas/` | `src/js/ideas.js` | `IdeasView` | Ideas (en F1: marcador; se construye en F6). |

Todas las páginas comparten: `#site-header`, `#main`, `#site-footer` y `#toast-container`.

## 3. Módulos JavaScript (`src/js/`)

| Archivo | Rol | Depende de |
|---|---|---|
| `utils.js` | Utilidades compartidas: cargar header/footer (`loadHeaderFooter`), modal (`showModal`), modal de detalle de actividad (`showActivityDetailsModal`), notificaciones (`toast`), `getWeekKey()`, `escapeHtml()`, `getBloqueLabel()` y `storage` (acceso a `localStorage`). | DOM / `localStorage` |
| `weekPlan.mjs` | Clase `WeekPlan`: vista del plan semanal (marcador en F1). | `utils.js` |
| `weekPlan.js` | Punto de entrada de la página inicio. Carga header/footer y monta `WeekPlan`. | `utils.js`, `weekPlan.mjs` |
| `catalog.mjs` | Clase `CatalogView`: vista del catálogo (marcador en F1). | — |
| `catalog.js` | Punto de entrada de la página Catálogo. | `utils.js`, `catalog.mjs` |
| `favorites.mjs` | Clase `FavoritesView`: vista de favoritas (marcador en F1). | — |
| `favorites.js` | Punto de entrada de la página Favoritas. | `utils.js`, `favorites.mjs` |
| `resourcesView.mjs` | Clase `ResourcesView`: vista de recursos (marcador en F1). | — |
| `resources.js` | Punto de entrada de la página Recursos. | `utils.js`, `resourcesView.mjs` |
| `ideas.mjs` | Clase `IdeasView`: vista de ideas (marcador en F1). | — |
| `ideas.js` | Punto de entrada de la página Ideas. | `utils.js`, `ideas.mjs` |

Módulos planeados para fases siguientes (aún no existen): `data/activities.js`, `activityService.js`, `ActivityCard.mjs`.

## 4. Flujo

```text
Página HTML
  └─ carga su script de entrada (*.js)
       ├─ loadHeaderFooter()  -> src/public/partials/header.html y footer.html
       ├─ storage.*           -> localStorage (llaves marketingWeek*)
       └─ monta una Vista (*.mjs)
```

## 5. Recursos compartidos

- `src/public/partials/header.html`: barra de marca, navegación de escritorio y menú móvil con los 5 enlaces.
- `src/public/partials/footer.html`: pie de página.
- `src/public/images/logo.svg` y `favicon.svg`: logo e ícono propios.
- `src/styles/styles.css`: estilos globales (base heredada de Mama's Kitchen + estilos del marcador y del modal de detalle).

## 6. Datos guardados en el navegador (`localStorage`)

Ya definidas en `utils.js`; se empiezan a usar en F2–F7:

- `marketingWeekWeekPlans`: planes por semana (`{ "AÑO-Wnn": { Monday: { redes: actividad, ... } } }`).
- `marketingWeekCurrentWeek`: semana seleccionada.
- `marketingWeekFavorites`: arreglo de actividades favoritas.
- `marketingWeekDeletedYears`: años ocultos tras borrarlos.
- `marketingWeekCustomActivities`: actividades propias (F7).

## 7. Notas útiles

- No hay peticiones a Spoonacular, TheMealDB ni a ninguna API externa.
- No existe `src/.env` ni claves de API.
- Las vistas son marcadores en F1: muestran el título de la página y el número de fase en que se construyen. El header/footer y la navegación ya funcionan.
