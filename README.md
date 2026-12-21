# Marketing Week

Planificador semanal de actividades de marketing. Organiza la semana de un negocio o equipo pequeño en días y bloques de trabajo, con un catálogo de actividades reutilizables, favoritas, resumen de recursos y sugerencias.

Nace como una transformación de la app open source **Mama's Kitchen** (planificador de comidas semanal): conserva su estructura y cambia recetas por actividades de marketing.

> **Estado:** Fase F0 — documentación inicial y repositorio. La app todavía no está construida; ver [`Docs/ROADMAP.md`](Docs/ROADMAP.md).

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

(Aplica a partir de la fase F1, cuando exista el código en `src/`.)

```bash
npm install
npm run start
```

## Estructura del repositorio

```text
README.md
Docs/
  PRD.md           Qué se va a construir y por qué
  ARCHITECTURE.md  Cómo está organizado el código
  ROADMAP.md       Fases y estado del avance
  CHANGELOG.md     Registro de cambios
  MAPA-APP.md      Mapa de la app (se crea en F1)
```

## Documentación

- [PRD](Docs/PRD.md)
- [Arquitectura](Docs/ARCHITECTURE.md)
- [Roadmap](Docs/ROADMAP.md)
- [Changelog](Docs/CHANGELOG.md)

## Créditos

Basado en Mama's Kitchen, de Peter Mostert (MIT).
