# Changelog — 39-Marketing Week

Registro de cambios del proyecto. La entrada más reciente va arriba.

## 2026-12-21 — F1: base del proyecto

- Se crea la base del proyecto con Vite, HTML, CSS y JavaScript: `package.json`, `package-lock.json`, `vite.config.js`, `.eslintrc.json`, `src/styles/styles.css`.
- Se crean las 5 páginas en español: Plan semanal (`/`), Catálogo (`/catalogo/`), Favoritas (`/favoritas/`), Recursos (`/recursos/`) e Ideas (`/ideas/`).
- Se crean `header.html`, `footer.html`, `logo.svg` y `favicon.svg` propios de 39-Marketing Week.
- Se adapta `src/js/utils.js`: textos en español, modal de detalle de actividad, llaves nuevas de `localStorage` (`marketingWeek*`) y semana ISO.
- Se crean los puntos de entrada y las vistas en modo marcador (el contenido llega en F2–F6).
- Se elimina todo lo de Mama's Kitchen: Spoonacular, TheMealDB, `.env` y el logo anterior.
- Se crea `Docs/MAPA-APP.md` y se actualiza `README.md`.

## 2026-12-21 — F0: documentación inicial

- Se crean `README.md`, `Docs/PRD.md`, `Docs/ARCHITECTURE.md`, `Docs/ROADMAP.md`, `Docs/CHANGELOG.md` y `.gitignore`.
- Se definen los conceptos base: actividades de marketing, 4 bloques (Redes Sociales, Visitas, Llamadas, Seguimiento), catálogo local y almacenamiento en `localStorage`.
- Se crea el repositorio `39-MarketingWeek` y se sube la documentación.
