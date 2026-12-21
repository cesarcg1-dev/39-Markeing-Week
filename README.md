# 39-Marketing Week

Planificador semanal de actividades de marketing. Organiza la semana de un negocio o equipo pequeño en días y bloques de trabajo, con un catálogo de actividades reutilizables, favoritas, resumen de recursos y sugerencias.

Nace como una transformación de la app open source **Mama's Kitchen** (planificador de comidas semanal): conserva su estructura y cambia recetas por actividades de marketing.

> **Estado:** Fase F1 — base del proyecto lista. Las 5 pantallas cargan con su navegación en español y un mensaje de "próximamente"; el contenido de cada una se construye en las fases F2 a F6. Ver [`Docs/ROADMAP.md`](Docs/ROADMAP.md).

## Qué hará

- **Plan semanal:** cuadrícula de lunes a domingo por 4 bloques: Redes Sociales, Visitas, Llamadas y Seguimiento. Historial de semanas (crear, cambiar, borrar semana o año).
- **Catálogo:** actividades de marketing con búsqueda y filtros; agregar al plan y marcar favoritas.
- **Favoritas:** las actividades que más repites, listas para agregar al plan.
- **Recursos de la semana:** materiales necesarios agrupados por categoría (con casillas para marcar) y resumen de esfuerzo semanal.
- **Ideas:** sugerencias de actividades al azar.

## Tecnología

- HTML, CSS y JavaScript (ES modules), sin framework.
- [Vite](https://vitejs.dev/) como servidor de desarrollo y build.
- Datos guardados en el navegador (`localStorage`). Sin backend, sin login y sin claves de API.

## Cómo correrlo

```bash
npm install
npm run start
```

Otros comandos:

```bash
npm run build   # genera la versión de producción en dist/
npm run lint    # revisa el estilo del código
```

## Estructura del repositorio

```text
README.md
Docs/
  PRD.md           Qué se va a construir y por qué
  ARCHITECTURE.md  Cómo está organizado el código
  ROADMAP.md       Fases y estado del avance
  CHANGELOG.md     Registro de cambios
  MAPA-APP.md      Mapa de la app (páginas, scripts y módulos)
src/
  index.html       Plan semanal
  catalogo/        Catálogo
  favoritas/       Favoritas
  recursos/        Recursos de la semana
  ideas/           Ideas
  js/              Módulos y vistas
  public/          Header, footer, logo e ícono
  styles/          styles.css
vite.config.js
package.json
```

## Documentación

- [PRD](Docs/PRD.md)
- [Arquitectura](Docs/ARCHITECTURE.md)
- [Mapa de la app](Docs/MAPA-APP.md)
- [Roadmap](Docs/ROADMAP.md)
- [Changelog](Docs/CHANGELOG.md)

## Créditos

Basado en Mama's Kitchen, de Peter Mostert (MIT).
