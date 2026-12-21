# Mapa de la app — 39-Marketing Week

Documento de referencia rápida para entender cómo está organizada la app hoy (al terminar F2).
Basado en el código real del proyecto.

## 1. Qué es

- **Nombre:** 39-Marketing Week (planificador semanal de actividades de marketing).
- **Tipo:** sitio web de varias páginas (multi-página) con HTML, CSS y JavaScript "vanilla" (ES modules, sin framework).
- **Herramienta de desarrollo/build:** Vite (`vite.config.js`, con `root: "src/"`).
- **Datos:** `localStorage` del navegador y catálogo base en un archivo de datos del proyecto. Sin backend, sin login y sin claves de API.

## 2. Páginas (HTML) y qué script carga cada una

| Página (archivo) | URL típica | Script que carga | Vista | Qué muestra |
|---|---|---|---|---|
| `src/index.html` | `/` | `src/js/weekPlan.js` | `WeekPlan` | Plan semanal (en F1: marcador; se construye en F3). |
| `src/catalogo/index.html` | `/catalogo/` | `src/js/catalog.js` | `CatalogView` | **Catálogo de actividades** con buscador, filtro por bloque, contador y tarjetas (F2). |
| `src/favoritas/index.html` | `/favoritas/` | `src/js/favorites.js` | `FavoritesView` | Actividades favoritas (en F1: marcador; se construye en F4). |
| `src/recursos/index.html` | `/recursos/` | `src/js/resources.js` | `ResourcesView` | Recursos de la semana (en F1: marcador; se construye en F5). |
| `src/ideas/index.html` | `/ideas/` | `src/js/ideas.js` | `IdeasView` | Ideas (en F1: marcador; se construye en F6). |

Todas las páginas comparten: `#site-header`, `#main`, `#site-footer` y `#toast-container`.

## 3. Módulos JavaScript (`src/js/`)

| Archivo | Rol | Depende de |
|---|---|---|
| `utils.js` | Utilidades compartidas: cargar header/footer (`loadHeaderFooter`), modal (`showModal`), modal de detalle de actividad (`showActivityDetailsModal`), notificaciones (`toast`), `getWeekKey()`, `escapeHtml()`, `getBloqueLabel()` y `storage` (acceso a `localStorage`). | DOM / `localStorage` |
| `data/activities.js` | Catálogo base: 28 actividades de marketing repartidas en los 4 bloques (7 por bloque), con materiales, pasos, duración y etiquetas. | — |
| `activityService.js` | Constante `BLOQUES`, `listActivities()` (base + propias), `filterActivities()` (texto y bloque) y `searchActivities()`. | `data/activities.js`, `utils.js` |
| `ActivityCard.mjs` | Tarjeta reutilizable de actividad: badge de bloque, título, objetivo, duración, descripción, etiquetas y acciones configurables (Ver detalle, Agregar al plan, Favorita, Quitar). | `utils.js` |
| `weekPlan.mjs` | Clase `WeekPlan`: vista del plan semanal (marcador en F1). | `utils.js` |
| `weekPlan.js` | Punto de entrada de la página inicio. Carga header/footer y monta `WeekPlan`. | `utils.js`, `weekPlan.mjs` |
| `catalog.mjs` | Clase `CatalogView`: buscador local, chips de filtro por bloque, aviso "Filtrado por" con botón Quitar filtro, contador y cuadrícula de tarjetas. Lee `?bloque=` de la URL y lo actualiza al filtrar. | `utils.js`, `activityService.js`, `ActivityCard.mjs` |
| `catalog.js` | Punto de entrada de la página Catálogo. | `utils.js`, `catalog.mjs` |
| `favorites.mjs` | Clase `FavoritesView`: vista de favoritas (marcador en F1). | — |
| `favorites.js` | Punto de entrada de la página Favoritas. | `utils.js`, `favorites.mjs` |
| `resourcesView.mjs` | Clase `ResourcesView`: vista de recursos (marcador en F1). | — |
| `resources.js` | Punto de entrada de la página Recursos. | `utils.js`, `resourcesView.mjs` |
| `ideas.mjs` | Clase `IdeasView`: vista de ideas (marcador en F1). | — |
| `ideas.js` | Punto de entrada de la página Ideas. | `utils.js`, `ideas.mjs` |

## 4. Flujo

```text
Página HTML
  └─ carga su script de entrada (*.js)
       ├─ loadHeaderFooter()  -> src/public/partials/header.html y footer.html
       ├─ storage.*           -> localStorage (llaves marketingWeek*)
       └─ monta una Vista (*.mjs)
            ├─ CatalogView -> activityService -> data/activities.js (+ actividades propias)
            │                 └─ ActivityCard -> showActivityDetailsModal (utils)
            └─ (las demás vistas son marcadores hasta F3–F6)
```

## 5. Catálogo (F2)

- **Actividades base:** 28 en `data/activities.js`; 7 por bloque (`redes`, `visitas`, `llamadas`, `seguimiento`).
- **Búsqueda:** filtra en el navegador por título, objetivo, descripción, etiquetas y nombres de materiales.
- **Filtro por bloque:** chips ("Todos" + 4 bloques) y parámetro de URL `?bloque=redes`; el aviso "Filtrado por: …" incluye el botón **Quitar filtro**.
- **Tarjeta:** botón **Ver detalle** abre el modal con bloque, objetivo, duración, descripción, materiales y pasos.
- **Pendiente para fases siguientes:** botón Agregar al plan (F3), botón Favorita en el Catálogo (F4), actividades propias (F7).

## 6. Recursos compartidos

- `src/public/partials/header.html`: barra de marca, navegación de escritorio y menú móvil con los 5 enlaces.
- `src/public/partials/footer.html`: pie de página.
- `src/public/images/logo.svg` y `favicon.svg`: logo e ícono propios.
- `src/styles/styles.css`: estilos globales (base heredada de Mama's Kitchen + estilos nuevos de marcadores, modal y catálogo).

## 7. Datos guardados en el navegador (`localStorage`)

Definidas en `utils.js`:

- `marketingWeekWeekPlans`: planes por semana (se usa en F3).
- `marketingWeekCurrentWeek`: semana seleccionada (se usa en F3).
- `marketingWeekFavorites`: arreglo de actividades favoritas (se usa en F4).
- `marketingWeekDeletedYears`: años ocultos tras borrarlos (se usa en F3).
- `marketingWeekCustomActivities`: actividades propias (se usa en F7).

## 8. Notas útiles

- No hay peticiones a Spoonacular, TheMealDB ni a ninguna API externa.
- No existe `src/.env` ni claves de API.
- Las vistas distintas al Catálogo siguen siendo marcadores: muestran el título de la página y la fase en que se construyen.
