# Arquitectura — 39-Marketing Week

Documento técnico de referencia. Explica con qué está hecha la app, cómo se organiza y cómo se conectan sus partes.

## 1. Visión general

- Sitio web de **varias páginas** (multi-página) hecho con HTML, CSS y JavaScript (ES modules), sin framework.
- **Vite** como servidor de desarrollo y para el build (`root: "src/"`).
- **Sin backend, sin login y sin claves de API.** Todo vive en el navegador:
  - datos del usuario en `localStorage`;
  - catálogo base de actividades en un archivo de datos del proyecto.
- Se reutiliza la base de Mama's Kitchen (Vite + vanilla JS + `localStorage`) quitando las APIs externas (Spoonacular y TheMealDB).

## 2. Stack

| Pieza | Herramienta |
|---|---|
| Lenguaje | JavaScript (ES modules) |
| Marcado y estilos | HTML5 y CSS (un solo `styles.css`) |
| Servidor / build | Vite 7 |
| Datos | `localStorage` + archivo de catálogo |
| Calidad (heredado) | ESLint, Prettier, Jest (`npm run lint`, `npm run format`, `npm run test`) |

## 3. Estructura de carpetas (propuesta, se crea en F1)

```text
39-MarketingWeek/                  (carpeta local del repo 39-MarketingWeek)
├── Docs/
│   ├── PRD.md
│   ├── ARCHITECTURE.md
│   ├── ROADMAP.md
│   ├── CHANGELOG.md
│   └── MAPA-APP.md                (se crea en F1)
├── src/
│   ├── index.html                 Plan semanal
│   ├── catalogo/index.html        Catálogo
│   ├── favoritas/index.html       Favoritas
│   ├── recursos/index.html        Recursos de la semana
│   ├── ideas/index.html           Ideas
│   ├── js/
│   │   ├── data/activities.js     Catálogo base de actividades
│   │   ├── activityService.js     Lectura, filtros y actividades propias
│   │   ├── ActivityCard.mjs       Tarjeta reutilizable de actividad
│   │   ├── weekPlan.mjs           Clase WeekPlan (lógica del plan)
│   │   ├── weekPlan.js            Entrada de la página inicio
│   │   ├── catalog.mjs            Clase CatalogView
│   │   ├── catalog.js             Entrada de Catálogo
│   │   ├── favorites.mjs          Clase FavoritesView
│   │   ├── favorites.js           Entrada de Favoritas
│   │   ├── resourcesView.mjs      Clase ResourcesView
│   │   ├── resources.js           Entrada de Recursos
│   │   ├── ideas.mjs              Clase IdeasView
│   │   ├── ideas.js               Entrada de Ideas
│   │   └── utils.js               Header/footer, modal, toast, storage, semana ISO
│   ├── public/
│   │   ├── partials/header.html
│   │   ├── partials/footer.html
│   │   └── images/                logo, favicon
│   └── styles/styles.css
├── README.md
├── package.json
├── vite.config.js
└── .gitignore
```

## 4. Páginas

| Página (archivo) | URL | Script de entrada | Vista | Qué muestra |
|---|---|---|---|---|
| `src/index.html` | `/` | `weekPlan.js` | `WeekPlan` | Plan semanal + barra lateral de semanas |
| `src/catalogo/index.html` | `/catalogo/` | `catalog.js` | `CatalogView` | Catálogo con búsqueda y filtro por bloque |
| `src/favoritas/index.html` | `/favoritas/` | `favorites.js` | `FavoritesView` | Actividades favoritas |
| `src/recursos/index.html` | `/recursos/` | `resources.js` | `ResourcesView` | Materiales y resumen de la semana |
| `src/ideas/index.html` | `/ideas/` | `ideas.js` | `IdeasView` | 3 actividades al azar |

Todas las páginas comparten `#site-header`, `#main`, `#site-footer` y `#toast-container`.

## 5. Flujo

```text
Página HTML
  └─ carga su script de entrada (*.js)
       ├─ loadHeaderFooter()  -> header.html y footer.html
       ├─ storage.*           -> localStorage
       └─ monta una Vista (*.mjs)
            ├─ WeekPlan      -> lee/guarda plan por semana
            │                   casilla vacía -> /catalogo/?bloque=...&dia=...
            ├─ CatalogView   -> activityService -> catálogo base + propias
            ├─ FavoritesView -> favoritas
            ├─ ResourcesView -> materiales del plan de la semana
            └─ IdeasView     -> activityService (3 al azar)
```

## 6. Módulos y responsabilidades

| Archivo | Rol | Depende de |
|---|---|---|
| `utils.js` | Cargar header/footer, `showModal`, modal de detalle de actividad, `toast`, `getWeekKey` y `storage` (todo el acceso a `localStorage`). | DOM / `localStorage` |
| `data/activities.js` | Exporta el arreglo del catálogo base de actividades. | — |
| `activityService.js` | Devuelve el catálogo completo (base + propias), busca por texto y filtra por bloque. En F7 expone crear/editar/borrar. | `data/activities.js`, `utils.js` |
| `ActivityCard.mjs` | Tarjeta reutilizable: título, bloque, objetivo, duración, materiales; botones Ver, Agregar al plan, Favorito, Quitar (según opciones). | `utils.js` |
| `weekPlan.mjs` / `weekPlan.js` | Cuadrícula semanal (escritorio y móvil), barra lateral de semanas, agregar/quitar/ver actividades. | `utils.js`, `activityService.js` |
| `catalog.mjs` / `catalog.js` | Búsqueda local, filtro por bloque desde la URL, modal Agregar al plan. | `utils.js`, `activityService.js`, `ActivityCard.mjs` |
| `favorites.mjs` / `favorites.js` | Lista de favoritas; agregar al plan y quitar de favoritas. | `utils.js`, `ActivityCard.mjs` |
| `resourcesView.mjs` / `resources.js` | Extrae materiales del plan, agrupa por categoría, suma cantidades y arma el resumen semanal. | `utils.js` |
| `ideas.mjs` / `ideas.js` | 3 actividades al azar y botón Más ideas. | `utils.js`, `activityService.js`, `ActivityCard.mjs` |

## 7. Datos

### 7.1 Actividad

Se guarda como objeto completo (copia) dentro del plan. Campos en [`PRD.md`](PRD.md#8-una-actividad-modelo-de-datos).

### 7.2 `localStorage`

| Llave | Contenido |
|---|---|
| `marketingWeekWeekPlans` | `{ "AÑO-Wnn": { Monday: { redes: actividad }, ... } }` |
| `marketingWeekCurrentWeek` | Semana seleccionada (`AÑO-Wnn`) |
| `marketingWeekFavorites` | Arreglo de actividades favoritas |
| `marketingWeekDeletedYears` | Arreglo de años ocultos (`["2025"]`) |
| `marketingWeekCustomActivities` | Arreglo de actividades propias (F7) |

### 7.3 Semana

Se usa la semana ISO con la llave `AÑO-Wnn` (ej. `2026-W51`), calculada con `getWeekKey()`.

### 7.4 Catálogo base

Arreglo estático en `src/js/data/activities.js` (25 a 30 actividades repartidas entre los 4 bloques). Las actividades propias (F7) se guardan en `localStorage` y se mezclan con el catálogo base al leer.

## 8. Decisiones técnicas

- **Copia completa de la actividad en el plan:** si una actividad del catálogo se edita o borra después, el plan guardado no cambia. Además simplifica la lectura y es igual a como lo hace Mama's Kitchen.
- **Sin API externa ni claves:** las actividades son datos locales; no hay `.env`, ni `recipeService.js`, ni llamadas a Spoonacular o TheMealDB.
- **Rutas con query params:** el Catálogo recibe `?bloque=` y `?dia=` para precargar el filtro y el modal Agregar al plan (equivale a `?type=&day=&meal=` en Mama's Kitchen).
- **Un solo `styles.css`:** se conserva el enfoque de Mama's Kitchen para no introducir herramientas de estilo.
- **Vistas en `.mjs` y entradas en `.js`:** se mantiene la convención heredada.
- **Sin dependencias nuevas:** solo las de desarrollo heredadas (Vite, ESLint, Prettier, Jest).

## 9. Qué se reutiliza de Mama's Kitchen

| Se reutiliza (adaptando nombres y textos) | Se elimina |
|---|---|
| Estructura de páginas y partials de header/footer | `recipeService.js` y llamadas a Spoonacular |
| `storage` en `utils.js` (con llaves nuevas) | `inspiration.mjs` con TheMealDB |
| Modal, `toast`, `getWeekKey`, detección de enlace activo | `src/.env` y cualquier clave |
| Barra lateral de semanas (crear, cambiar, borrar semana y año) | `main.js` sin uso |
| Lógica de la lista de compras (agrupar, sumar cantidades) | Logo e imágenes de Mama's Kitchen (se reemplazan en F1) |
| `RecipeCard.mjs` como base de `ActivityCard.mjs` | — |

## 10. Convenciones

- Código (variables, clases, archivos) en inglés; textos de la interfaz y documentación en español.
- Una vista por pantalla, en su archivo `.mjs`, y un punto de entrada `.js` por página.
- Acceso a `localStorage` solo a través de `storage` en `utils.js`.
- No usar `innerHTML` con texto que venga del usuario sin escapar (actividades propias, F7).

## 11. Seguridad y privacidad

- No se guardan credenciales ni datos personales.
- No hay peticiones a servidores externos.
- Los datos solo existen en el navegador del usuario; borrar los datos del sitio los elimina.
