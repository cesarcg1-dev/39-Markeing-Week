# PRD — 39-Marketing Week

- **Versión:** 0.1 (borrador inicial)
- **Fecha:** 2026-12-21
- **Estado:** Propuesta para revisión

## 1. Resumen

Marketing Week es una aplicación web para planificar la semana de marketing de un negocio pequeño: qué actividad de marketing se hace cada día, en qué bloque de trabajo y con qué recursos.

Está basada en la app open source Mama's Kitchen (planificador semanal de comidas). Se conserva su estructura y su forma de guardar datos, y se cambia el dominio: las recetas pasan a ser **actividades de marketing** y los tiempos de comida pasan a ser **bloques de trabajo**.

## 2. Problema

En un negocio pequeño las actividades de marketing (publicar en redes, visitar clientes, llamar prospectos, dar seguimiento) se hacen sobre la marcha: no hay un plan visible por día, no se mide el tiempo que llevan y los materiales necesarios se olvidan.

## 3. Objetivo

- Tener en una sola pantalla el plan de marketing de la semana, día por día.
- Reutilizar un catálogo de actividades probadas en lugar de improvisar cada semana.
- Saber de antemano qué materiales se necesitan y cuánto tiempo tomará la semana.

## 4. Usuarios

- **Principal:** el encargado de marketing o dueño del negocio. No es técnico; trabaja desde el navegador de su computadora o celular.
- **Secundario:** el equipo (2 a 5 personas) que consulta el plan para saber qué toca hacer.

No requiere cuenta, instalación ni conexión a servicios externos.

## 5. Alcance

### Dentro del MVP

- Plan semanal (7 días × 4 bloques) con historial de semanas.
- Catálogo de actividades de marketing con búsqueda y filtros.
- Actividades favoritas.
- Recursos de la semana (materiales) y resumen de esfuerzo.
- Página de ideas con actividades al azar.
- Todo en español, adaptable a celular y escritorio.

### Fuera de alcance (por ahora)

- Login, usuarios y sincronización entre dispositivos (posible fase F9 con backend).
- Métricas reales de redes sociales o integraciones (Meta, Google, etc.).
- Notificaciones o recordatorios por correo.
- Adjuntar archivos o imágenes a una actividad.
- Varias marcas o empresas a la vez.
- Generación de contenido con IA.

## 6. Conceptos y equivalencias

| Mama's Kitchen (recetas) | Marketing Week |
|---|---|
| Receta | **Actividad** de marketing |
| Breakfast | Bloque **Redes Sociales** |
| Lunch | Bloque **Visitas** |
| Dinner | Bloque **Llamadas** |
| Snack | Bloque **Seguimiento** |
| Buscar recetas (Spoonacular) | **Catálogo** de actividades (datos locales) |
| Receta favorita | **Actividad favorita** |
| Lista de compras (ingredientes por pasillo) | **Recursos de la semana** (materiales por categoría) |
| Recetas de inspiración (TheMealDB) | **Ideas** (actividades al azar del catálogo) |
| Plan de comidas de la semana | **Plan de marketing de la semana** |

## 7. Bloques de la semana

| Clave | Bloque | Qué incluye | Ejemplos |
|---|---|---|---|
| `redes` | Redes Sociales | Publicaciones y contenido en redes | Publicar reel, programar carrusel, responder comentarios |
| `visitas` | Visitas | Visitas presenciales a clientes o negocios | Visitar 5 negocios de la zona, entregar muestra |
| `llamadas` | Llamadas | Llamadas a prospectos o clientes | Llamar a prospectos, confirmar cita |
| `seguimiento` | Seguimiento | Mensajes o correos posteriores a un contacto | Enviar correo de cotización, seguimiento por WhatsApp |

## 8. Una actividad (modelo de datos)

| Campo | Tipo | Obligatorio | Descripción |
|---|---|---|---|
| `id` | texto | Sí | Identificador único (ej. `act-001`) |
| `titulo` | texto | Sí | Nombre corto de la actividad |
| `bloque` | texto | Sí | `redes`, `visitas`, `llamadas` o `seguimiento` |
| `objetivo` | texto | No | `atraer`, `nutrir`, `convertir` o `fidelizar` |
| `descripcion` | texto | No | Explicación breve |
| `duracionMin` | número | Sí | Tiempo estimado en minutos |
| `materiales` | lista | No | Recursos necesarios (ver abajo) |
| `pasos` | lista de textos | No | Cómo se hace |
| `etiquetas` | lista de textos | No | Ej. `instagram`, `zona`, `presupuesto` |

Cada material:

| Campo | Tipo | Descripción |
|---|---|---|
| `nombre` | texto | Ej. `Volantes` |
| `cantidad` | número | Ej. `50` |
| `unidad` | texto | Ej. `piezas`, `hojas`, `pesos` |
| `categoria` | texto | Ej. `Impresión`, `Digital`, `Presupuesto`, `Contactos` |

Ejemplo:

```json
{
  "id": "act-001",
  "titulo": "Calendario de publicaciones de la semana",
  "bloque": "redes",
  "objetivo": "atraer",
  "descripcion": "Diseñar y programar las publicaciones de la semana.",
  "duracionMin": 90,
  "materiales": [
    { "nombre": "Publicaciones programadas", "cantidad": 4, "unidad": "publicaciones", "categoria": "Redes" },
    { "nombre": "Banco de imágenes", "cantidad": 1, "unidad": "carpeta", "categoria": "Contenido" }
  ],
  "pasos": [
    "Elegir temas por día",
    "Escribir textos y llamadas a la acción",
    "Programar en la herramienta"
  ],
  "etiquetas": ["contenido", "instagram"]
}
```

## 9. Requisitos funcionales

### 9.1 Plan semanal (pantalla de inicio)

- **RF-P01** Mostrar una cuadrícula con 7 días (lunes a domingo) y los 4 bloques de la semana seleccionada.
- **RF-P02** Casilla vacía: muestra “+ Nombre del bloque”. Al hacer clic lleva al Catálogo filtrado por ese bloque, con el día y el bloque precargados (parámetros `bloque` y `dia` en la URL).
- **RF-P03** Casilla ocupada: muestra el título de la actividad y los botones **Ver** y **Quitar**.
- **RF-P04** **Ver** abre un modal con: título, bloque, objetivo, duración, descripción, materiales y pasos.
- **RF-P05** **Quitar** elimina la actividad de esa casilla y avisa con un mensaje temporal (toast).
- **RF-P06** Barra lateral izquierda con las semanas disponibles agrupadas por año; la semana actual siempre aparece.
- **RF-P07** Agregar una semana nueva con selector de semana (`input type="week"`) y botón **Agregar semana**; queda seleccionada.
- **RF-P08** Al hacer clic en una semana se carga su plan.
- **RF-P09** Borrar semana con confirmación; si era la seleccionada, se pasa a otra disponible.
- **RF-P10** Borrar un año completo con confirmación (indica cuántas semanas se borrarán); si era el año seleccionado, se pasa a otra semana y el año no vuelve a aparecer.
- **RF-P11** Todo cambio se guarda por semana en `localStorage`.
- **RF-P12** Escritorio: cuadrícula. Móvil (≤ 768 px): tarjetas apiladas por día.

### 9.2 Catálogo

- **RF-C01** Listar las actividades del catálogo base y, cuando exista F7, las actividades propias.
- **RF-C02** Buscar por texto dentro de las actividades cargadas (título, objetivo, etiquetas, materiales). No consulta ningún servidor.
- **RF-C03** Filtrar por bloque. Si se llega con `?bloque=redes`, aplicar el filtro, mostrar “Filtrado por: Redes Sociales” y un botón **Quitar filtro**.
- **RF-C04** **Ver** abre el modal de detalle.
- **RF-C05** **Agregar al plan** abre un modal para elegir día y bloque (preseleccionados si vienen en la URL) y guarda la actividad en la semana seleccionada.
- **RF-C06** Botón de favorito por actividad (marca/desmarca).
- **RF-C07** *(F7)* Crear, editar y borrar actividades propias.

### 9.3 Favoritas

- **RF-F01** Listar las actividades marcadas como favoritas. Si no hay, mostrar “Aún no tienes actividades favoritas.”.
- **RF-F02** Cada favorita permite **Ver**, **Agregar al plan** (mismo modal) y **Quitar de favoritas**.

### 9.4 Recursos de la semana

- **RF-R01** Leer las actividades del plan de la semana seleccionada.
- **RF-R02** Extraer los materiales de cada actividad.
- **RF-R03** Agrupar los materiales por categoría (orden alfabético).
- **RF-R04** Si dos materiales tienen el mismo nombre y la misma unidad, sumar sus cantidades.
- **RF-R05** Cada material tiene una casilla para marcarlo como conseguido.
- **RF-R06** Mostrar un resumen de la semana: número de actividades, tiempo total estimado (en horas y minutos) y cuántas actividades hay por bloque.
- **RF-R07** Si la semana no tiene actividades, mostrar “Tu semana no tiene actividades. Agrega actividades al plan para ver los recursos.”.

### 9.5 Ideas

- **RF-I01** Mostrar 3 actividades al azar del catálogo.
- **RF-I02** Botón **Más ideas** para cargar otras 3.
- **RF-I03** Cada idea permite **Ver** y **Agregar al plan**.

## 10. Datos guardados en el navegador (`localStorage`)

| Llave | Contenido |
|---|---|
| `marketingWeekWeekPlans` | Objeto por semana: `{ "2026-W52": { Monday: { redes: actividad, ... } } }` |
| `marketingWeekCurrentWeek` | Semana seleccionada, ej. `2026-W51` |
| `marketingWeekFavorites` | Arreglo de actividades favoritas |
| `marketingWeekDeletedYears` | Años ocultos después de borrarlos |
| `marketingWeekCustomActivities` | Actividades propias creadas por el usuario (F7) |

La app es nueva: no se migran datos de Mama's Kitchen.

## 11. Criterios de aceptación del MVP

- [ ] Puedo crear una semana, agregar actividades en distintos días y bloques, recargar la página y el plan sigue ahí.
- [ ] Puedo cambiar de semana y cada una conserva su propio plan.
- [ ] Puedo borrar una semana y un año completo con confirmación.
- [ ] El catálogo me deja buscar y filtrar por bloque, ver el detalle, agregar al plan y marcar favoritas.
- [ ] La página de recursos muestra los materiales de la semana agrupados por categoría, con cantidades sumadas cuando coinciden nombre y unidad, y el resumen de esfuerzo.
- [ ] La página de ideas muestra 3 actividades al azar y puedo pedir otras.
- [ ] En celular el plan se ve como tarjetas por día y no se rompe el diseño.
- [ ] Toda la interfaz está en español y no hay llamadas a Spoonacular, TheMealDB ni claves de API.

## 12. Decisiones y supuestos

| Tema | Decisión propuesta | Estado |
|---|---|---|
| Origen de las actividades | Catálogo local editable dentro del proyecto (sin API externa) | Propuesta |
| Bloques | Redes Sociales, Visitas, Llamadas, Seguimiento | Propuesta |
| Días | Lunes a domingo | Propuesta |
| Idioma de la interfaz | Español | Propuesta |
| Marcas o equipos | Uno solo por navegador | Propuesta |
| Almacenamiento | `localStorage` (sin backend) | Propuesta |
| Actividades propias | Fase F7, después del MVP | Propuesta |

## 13. Riesgos

- **Datos solo en el navegador:** si se limpia el navegador o se cambia de equipo, se pierde el plan. Mitigación futura: exportar/importar respaldo o backend (F9).
- **Catálogo inicial poco útil:** las actividades sugeridas deben revisarse con uso real y ajustarse.
- **Alcance:** las actividades propias (F7) agregan pantallas de formulario; no deben retrasar el MVP.
