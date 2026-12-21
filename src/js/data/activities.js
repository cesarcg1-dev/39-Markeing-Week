/**
 * Catálogo base de actividades de marketing (fase F2).
 * Cada actividad sigue el modelo del PRD:
 * id, titulo, bloque, objetivo, descripcion, duracionMin, materiales, pasos, etiquetas.
 */
export const activities = [
  // ============================================
  // Redes Sociales
  // ============================================
  {
    id: "act-001",
    titulo: "Planear el calendario de publicaciones",
    bloque: "redes",
    objetivo: "atraer",
    descripcion:
      "Definir los temas y las publicaciones de la semana para redes sociales.",
    duracionMin: 60,
    materiales: [
      { nombre: "Publicaciones", cantidad: 4, unidad: "publicaciones", categoria: "Redes" },
      { nombre: "Banco de imágenes", cantidad: 1, unidad: "carpeta", categoria: "Contenido" },
    ],
    pasos: [
      "Elegir un tema para cada día",
      "Escribir el texto y la llamada a la acción",
      "Programar las publicaciones",
    ],
    etiquetas: ["calendario", "contenido"],
  },
  {
    id: "act-002",
    titulo: "Grabar 3 videos cortos (reels)",
    bloque: "redes",
    objetivo: "atraer",
    descripcion:
      "Grabar videos breves para mostrar el producto o resolver dudas frecuentes.",
    duracionMin: 90,
    materiales: [
      { nombre: "Videos", cantidad: 3, unidad: "videos", categoria: "Contenido" },
      { nombre: "Guiones para video", cantidad: 1, unidad: "guion", categoria: "Contenido" },
    ],
    pasos: [
      "Escribir los guiones",
      "Grabar los videos con el celular",
      "Elegir los mejores clips",
    ],
    etiquetas: ["video", "reels"],
  },
  {
    id: "act-003",
    titulo: "Responder comentarios y mensajes",
    bloque: "redes",
    objetivo: "fidelizar",
    descripcion:
      "Atender las dudas y los comentarios de la comunidad en redes sociales.",
    duracionMin: 30,
    materiales: [
      { nombre: "Bandeja de mensajes", cantidad: 1, unidad: "bandeja", categoria: "Redes" },
      { nombre: "Respuestas frecuentes", cantidad: 1, unidad: "lista", categoria: "Contenido" },
    ],
    pasos: [
      "Revisar comentarios y mensajes nuevos",
      "Responder con el tono de la marca",
      "Anotar las dudas más comunes",
    ],
    etiquetas: ["atención", "comunidad"],
  },
  {
    id: "act-004",
    titulo: "Publicar testimonio de cliente",
    bloque: "redes",
    objetivo: "nutrir",
    descripcion:
      "Compartir la opinión de un cliente satisfecho como prueba social.",
    duracionMin: 45,
    materiales: [
      { nombre: "Publicaciones", cantidad: 1, unidad: "publicacion", categoria: "Redes" },
      { nombre: "Testimonio autorizado", cantidad: 1, unidad: "testimonio", categoria: "Contenido" },
      { nombre: "Diseño gráfico", cantidad: 1, unidad: "pieza", categoria: "Contenido" },
    ],
    pasos: [
      "Pedir permiso al cliente",
      "Diseñar la publicación con la cita",
      "Publicar y responder comentarios",
    ],
    etiquetas: ["prueba social", "contenido"],
  },
  {
    id: "act-005",
    titulo: "Lanzar anuncio pagado",
    bloque: "redes",
    objetivo: "atraer",
    descripcion:
      "Crear y publicar un anuncio pagado para llegar a más clientes potenciales.",
    duracionMin: 40,
    materiales: [
      { nombre: "Presupuesto para anuncios", cantidad: 300, unidad: "pesos", categoria: "Presupuesto" },
      { nombre: "Publicaciones", cantidad: 1, unidad: "publicacion", categoria: "Redes" },
      { nombre: "Diseño gráfico", cantidad: 1, unidad: "pieza", categoria: "Contenido" },
    ],
    pasos: [
      "Definir el público y el presupuesto",
      "Preparar el anuncio",
      "Revisar resultados a los 2 días",
    ],
    etiquetas: ["pauta", "anuncios"],
  },
  {
    id: "act-006",
    titulo: "Hacer encuesta en historias",
    bloque: "redes",
    objetivo: "nutrir",
    descripcion:
      "Publicar una encuesta en historias para conocer a la audiencia y generar interacción.",
    duracionMin: 30,
    materiales: [
      { nombre: "Historias", cantidad: 3, unidad: "historias", categoria: "Redes" },
      { nombre: "Diseño gráfico", cantidad: 1, unidad: "pieza", categoria: "Contenido" },
    ],
    pasos: [
      "Elegir una pregunta útil para el negocio",
      "Diseñar las historias con la encuesta",
      "Compartir resultados con la audiencia",
    ],
    etiquetas: ["interacción", "historias"],
  },
  {
    id: "act-007",
    titulo: "Revisar métricas de redes",
    bloque: "redes",
    objetivo: "nutrir",
    descripcion:
      "Revisar el rendimiento de las publicaciones de la semana y sacar conclusiones.",
    duracionMin: 30,
    materiales: [
      { nombre: "Reporte de métricas", cantidad: 1, unidad: "reporte", categoria: "Redes" },
      { nombre: "Hoja de cálculo", cantidad: 1, unidad: "plantilla", categoria: "Herramientas" },
    ],
    pasos: [
      "Revisar alcance e interacción",
      "Identificar la publicación con mejor resultado",
      "Anotar ideas para la próxima semana",
    ],
    etiquetas: ["métricas", "análisis"],
  },

  // ============================================
  // Visitas
  // ============================================
  {
    id: "act-008",
    titulo: "Visitar 5 negocios de la zona",
    bloque: "visitas",
    objetivo: "convertir",
    descripcion:
      "Recorrer negocios cercanos para presentar el producto o servicio y dejar contacto.",
    duracionMin: 120,
    materiales: [
      { nombre: "Volantes", cantidad: 20, unidad: "piezas", categoria: "Impresión" },
      { nombre: "Tarjetas de presentación", cantidad: 10, unidad: "piezas", categoria: "Impresión" },
      { nombre: "Mapa de ruta", cantidad: 1, unidad: "ruta", categoria: "Logística" },
      { nombre: "Muestra del producto", cantidad: 2, unidad: "piezas", categoria: "Logística" },
    ],
    pasos: [
      "Armar la ruta de visitas",
      "Presentarte y entregar el volante",
      "Registrar nombre y contacto del dueño",
    ],
    etiquetas: ["prospección", "zona"],
  },
  {
    id: "act-009",
    titulo: "Entregar muestras a clientes potenciales",
    bloque: "visitas",
    objetivo: "convertir",
    descripcion:
      "Llevar muestras del producto a los prospectos más interesados.",
    duracionMin: 90,
    materiales: [
      { nombre: "Muestra del producto", cantidad: 5, unidad: "piezas", categoria: "Logística" },
      { nombre: "Volantes", cantidad: 10, unidad: "piezas", categoria: "Impresión" },
      { nombre: "Lista de prospectos", cantidad: 5, unidad: "contactos", categoria: "Contactos" },
    ],
    pasos: [
      "Elegir los 5 prospectos prioritarios",
      "Agendar la entrega",
      "Explicar el producto y acordar seguimiento",
    ],
    etiquetas: ["muestras", "prospección"],
  },
  {
    id: "act-010",
    titulo: "Presentar propuesta a cliente",
    bloque: "visitas",
    objetivo: "convertir",
    descripcion:
      "Reunirse con el cliente para presentar la propuesta económica y resolver dudas.",
    duracionMin: 60,
    materiales: [
      { nombre: "Cotización", cantidad: 1, unidad: "cotizacion", categoria: "Contenido" },
      { nombre: "Presentación", cantidad: 1, unidad: "presentacion", categoria: "Contenido" },
      { nombre: "Tarjetas de presentación", cantidad: 2, unidad: "piezas", categoria: "Impresión" },
    ],
    pasos: [
      "Preparar la propuesta con precios",
      "Ensayar la presentación en 10 minutos",
      "Resolver dudas y acordar el siguiente paso",
    ],
    etiquetas: ["propuesta", "cierre"],
  },
  {
    id: "act-011",
    titulo: "Dar seguimiento presencial a cotización",
    bloque: "visitas",
    objetivo: "convertir",
    descripcion:
      "Visitar al cliente que recibió una cotización para conocer su decisión.",
    duracionMin: 45,
    materiales: [
      { nombre: "Cotización", cantidad: 1, unidad: "cotizacion", categoria: "Contenido" },
      { nombre: "Mapa de ruta", cantidad: 1, unidad: "ruta", categoria: "Logística" },
    ],
    pasos: [
      "Confirmar que el cliente recibió la cotización",
      "Visitar y resolver dudas",
      "Acordar fecha de respuesta",
    ],
    etiquetas: ["seguimiento", "cierre"],
  },
  {
    id: "act-012",
    titulo: "Participar en exposición o bazar",
    bloque: "visitas",
    objetivo: "atraer",
    descripcion:
      "Tener presencia en una exposición o bazar para dar a conocer la marca.",
    duracionMin: 240,
    materiales: [
      { nombre: "Volantes", cantidad: 100, unidad: "piezas", categoria: "Impresión" },
      { nombre: "Muestra del producto", cantidad: 10, unidad: "piezas", categoria: "Logística" },
      { nombre: "Stand", cantidad: 1, unidad: "stand", categoria: "Logística" },
      { nombre: "Presupuesto para evento", cantidad: 500, unidad: "pesos", categoria: "Presupuesto" },
    ],
    pasos: [
      "Confirmar lugar, horario y montaje",
      "Llevar material y registro de contactos",
      "Registrar prospectos para llamar después",
    ],
    etiquetas: ["evento", "marca"],
  },
  {
    id: "act-013",
    titulo: "Visitar aliados para colaboración",
    bloque: "visitas",
    objetivo: "nutrir",
    descripcion:
      "Proponer colaboraciones a negocios que atienden al mismo cliente.",
    duracionMin: 60,
    materiales: [
      { nombre: "Propuesta de colaboración", cantidad: 1, unidad: "propuesta", categoria: "Contenido" },
      { nombre: "Tarjetas de presentación", cantidad: 2, unidad: "piezas", categoria: "Impresión" },
    ],
    pasos: [
      "Identificar negocios complementarios",
      "Presentar la idea de colaboración",
      "Acordar una acción conjunta",
    ],
    etiquetas: ["alianzas", "networking"],
  },
  {
    id: "act-014",
    titulo: "Levantar diagnóstico en negocio",
    bloque: "visitas",
    objetivo: "nutrir",
    descripcion:
      "Visitar un negocio prospecto y detectar sus necesidades principales.",
    duracionMin: 45,
    materiales: [
      { nombre: "Formato de diagnóstico", cantidad: 1, unidad: "formato", categoria: "Herramientas" },
    ],
    pasos: [
      "Observar el negocio y su clientela",
      "Hacer 3 preguntas clave al dueño",
      "Anotar oportunidades detectadas",
    ],
    etiquetas: ["diagnóstico", "prospección"],
  },

  // ============================================
  // Llamadas
  // ============================================
  {
    id: "act-015",
    titulo: "Llamar a 10 prospectos nuevos",
    bloque: "llamadas",
    objetivo: "convertir",
    descripcion:
      "Contactar por teléfono a prospectos nuevos para presentar la oferta.",
    duracionMin: 90,
    materiales: [
      { nombre: "Lista de prospectos", cantidad: 10, unidad: "contactos", categoria: "Contactos" },
      { nombre: "Guion de llamada", cantidad: 1, unidad: "guion", categoria: "Contenido" },
      { nombre: "Registro de llamadas", cantidad: 1, unidad: "bitácora", categoria: "Herramientas" },
    ],
    pasos: [
      "Preparar la lista y el guion",
      "Llamar y presentar la oferta en menos de 1 minuto",
      "Registrar interés y agendar seguimiento",
    ],
    etiquetas: ["prospección", "telemercadeo"],
  },
  {
    id: "act-016",
    titulo: "Confirmar citas de la semana",
    bloque: "llamadas",
    objetivo: "convertir",
    descripcion:
      "Llamar a los clientes con cita para confirmar día, hora y persona que atiende.",
    duracionMin: 30,
    materiales: [
      { nombre: "Agenda de citas", cantidad: 1, unidad: "agenda", categoria: "Herramientas" },
      { nombre: "Guion de llamada", cantidad: 1, unidad: "guion", categoria: "Contenido" },
    ],
    pasos: [
      "Revisar la agenda de la semana",
      "Llamar a cada cliente",
      "Confirmar día, hora y persona que atiende",
    ],
    etiquetas: ["agenda", "citas"],
  },
  {
    id: "act-017",
    titulo: "Dar seguimiento a cotizaciones",
    bloque: "llamadas",
    objetivo: "convertir",
    descripcion:
      "Llamar a los clientes que recibieron una cotización y no han respondido.",
    duracionMin: 45,
    materiales: [
      { nombre: "Lista de cotizaciones", cantidad: 1, unidad: "lista", categoria: "Contactos" },
      { nombre: "Guion de llamada", cantidad: 1, unidad: "guion", categoria: "Contenido" },
      { nombre: "Cotización", cantidad: 1, unidad: "cotizacion", categoria: "Contenido" },
    ],
    pasos: [
      "Listar las cotizaciones sin respuesta",
      "Llamar y preguntar dudas",
      "Acordar fecha de decisión",
    ],
    etiquetas: ["seguimiento", "cierre"],
  },
  {
    id: "act-018",
    titulo: "Reactivar clientes frecuentes",
    bloque: "llamadas",
    objetivo: "fidelizar",
    descripcion:
      "Llamar a clientes que no compran hace tiempo y ofrecerles una promoción.",
    duracionMin: 60,
    materiales: [
      { nombre: "Lista de clientes", cantidad: 10, unidad: "contactos", categoria: "Contactos" },
      { nombre: "Guion de llamada", cantidad: 1, unidad: "guion", categoria: "Contenido" },
      { nombre: "Oferta especial", cantidad: 1, unidad: "oferta", categoria: "Contenido" },
    ],
    pasos: [
      "Elegir clientes que no compran hace tiempo",
      "Llamar y ofrecer una promoción",
      "Registrar pedidos o visitas acordadas",
    ],
    etiquetas: ["fidelización", "clientes"],
  },
  {
    id: "act-019",
    titulo: "Agendar citas por teléfono",
    bloque: "llamadas",
    objetivo: "convertir",
    descripcion:
      "Llamar a prospectos interesados para agendar una cita o visita.",
    duracionMin: 45,
    materiales: [
      { nombre: "Agenda de citas", cantidad: 1, unidad: "agenda", categoria: "Herramientas" },
      { nombre: "Lista de prospectos", cantidad: 5, unidad: "contactos", categoria: "Contactos" },
    ],
    pasos: [
      "Revisar espacios libres de la semana",
      "Llamar a los prospectos interesados",
      "Agendar y confirmar por mensaje",
    ],
    etiquetas: ["agenda", "prospección"],
  },
  {
    id: "act-020",
    titulo: "Pedir referidos a clientes satisfechos",
    bloque: "llamadas",
    objetivo: "fidelizar",
    descripcion:
      "Llamar a clientes contentos para pedirles el contacto de alguien interesado.",
    duracionMin: 45,
    materiales: [
      { nombre: "Lista de clientes", cantidad: 5, unidad: "contactos", categoria: "Contactos" },
      { nombre: "Guion de llamada", cantidad: 1, unidad: "guion", categoria: "Contenido" },
    ],
    pasos: [
      "Elegir 5 clientes contentos",
      "Llamar y preguntar por conocidos interesados",
      "Anotar referidos y agradecer",
    ],
    etiquetas: ["referidos", "fidelización"],
  },
  {
    id: "act-021",
    titulo: "Llamar a prospectos del evento",
    bloque: "llamadas",
    objetivo: "nutrir",
    descripcion:
      "Dar seguimiento telefónico a los contactos registrados en una exposición o bazar.",
    duracionMin: 60,
    materiales: [
      { nombre: "Lista de prospectos", cantidad: 8, unidad: "contactos", categoria: "Contactos" },
      { nombre: "Guion de llamada", cantidad: 1, unidad: "guion", categoria: "Contenido" },
      { nombre: "Registro del evento", cantidad: 1, unidad: "lista", categoria: "Contactos" },
    ],
    pasos: [
      "Revisar contactos del evento",
      "Llamar en las 48 horas siguientes",
      "Agendar visita o enviar información",
    ],
    etiquetas: ["evento", "seguimiento"],
  },

  // ============================================
  // Seguimiento
  // ============================================
  {
    id: "act-022",
    titulo: "Enviar correo de cotización",
    bloque: "seguimiento",
    objetivo: "convertir",
    descripcion:
      "Enviar por correo la cotización acordada con el cliente.",
    duracionMin: 30,
    materiales: [
      { nombre: "Cotización", cantidad: 1, unidad: "cotizacion", categoria: "Contenido" },
      { nombre: "Plantilla de correo", cantidad: 1, unidad: "plantilla", categoria: "Contenido" },
      { nombre: "Lista de contactos", cantidad: 5, unidad: "contactos", categoria: "Contactos" },
    ],
    pasos: [
      "Adjuntar la cotización en PDF",
      "Escribir un correo corto y claro",
      "Programar recordatorio a los 3 días",
    ],
    etiquetas: ["correo", "cotización"],
  },
  {
    id: "act-023",
    titulo: "Enviar mensaje de WhatsApp a prospectos",
    bloque: "seguimiento",
    objetivo: "convertir",
    descripcion:
      "Mensajear a prospectos que ya mostraron interés para retomar la conversación.",
    duracionMin: 40,
    materiales: [
      { nombre: "Lista de prospectos", cantidad: 10, unidad: "contactos", categoria: "Contactos" },
      { nombre: "Plantilla de WhatsApp", cantidad: 1, unidad: "plantilla", categoria: "Contenido" },
    ],
    pasos: [
      "Personalizar el mensaje con el nombre",
      "Enviar sin hacer spam",
      "Responder y pasar a llamada si hay interés",
    ],
    etiquetas: ["whatsapp", "seguimiento"],
  },
  {
    id: "act-024",
    titulo: "Enviar encuesta de satisfacción",
    bloque: "seguimiento",
    objetivo: "fidelizar",
    descripcion:
      "Pedir a los clientes recientes que califiquen el servicio recibido.",
    duracionMin: 30,
    materiales: [
      { nombre: "Encuesta", cantidad: 1, unidad: "encuesta", categoria: "Herramientas" },
      { nombre: "Lista de clientes", cantidad: 10, unidad: "contactos", categoria: "Contactos" },
    ],
    pasos: [
      "Preparar una encuesta de 3 preguntas",
      "Enviarla por correo o mensaje",
      "Revisar respuestas y agradecer",
    ],
    etiquetas: ["encuesta", "fidelización"],
  },
  {
    id: "act-025",
    titulo: "Enviar correo de bienvenida",
    bloque: "seguimiento",
    objetivo: "fidelizar",
    descripcion:
      "Dar la bienvenida a los clientes nuevos con información útil.",
    duracionMin: 30,
    materiales: [
      { nombre: "Plantilla de correo", cantidad: 1, unidad: "plantilla", categoria: "Contenido" },
      { nombre: "Lista de clientes", cantidad: 5, unidad: "contactos", categoria: "Contactos" },
    ],
    pasos: [
      "Preparar la lista de clientes nuevos",
      "Personalizar el correo de bienvenida",
      "Incluir el siguiente paso y un contacto",
    ],
    etiquetas: ["correo", "bienvenida"],
  },
  {
    id: "act-026",
    titulo: "Enviar propuesta a prospecto",
    bloque: "seguimiento",
    objetivo: "convertir",
    descripcion:
      "Enviar por correo una propuesta personalizada a un prospecto calificado.",
    duracionMin: 45,
    materiales: [
      { nombre: "Propuesta", cantidad: 1, unidad: "propuesta", categoria: "Contenido" },
      { nombre: "Lista de prospectos", cantidad: 3, unidad: "contactos", categoria: "Contactos" },
      { nombre: "Plantilla de correo", cantidad: 1, unidad: "plantilla", categoria: "Contenido" },
    ],
    pasos: [
      "Ajustar la propuesta al prospecto",
      "Enviar el correo con un asunto claro",
      "Dar seguimiento en 2 días",
    ],
    etiquetas: ["propuesta", "correo"],
  },
  {
    id: "act-027",
    titulo: "Compartir contenido útil en grupo de clientes",
    bloque: "seguimiento",
    objetivo: "nutrir",
    descripcion:
      "Publicar un consejo útil en el grupo de clientes para mantener la conversación activa.",
    duracionMin: 30,
    materiales: [
      { nombre: "Contenido para compartir", cantidad: 1, unidad: "pieza", categoria: "Contenido" },
      { nombre: "Lista de contactos", cantidad: 1, unidad: "grupo", categoria: "Contactos" },
    ],
    pasos: [
      "Elegir un consejo útil para los clientes",
      "Adaptar el formato para el grupo",
      "Compartir y abrir conversación",
    ],
    etiquetas: ["contenido", "comunidad"],
  },
  {
    id: "act-028",
    titulo: "Recordar cita por mensaje",
    bloque: "seguimiento",
    objetivo: "convertir",
    descripcion:
      "Enviar un recordatorio por mensaje a los clientes con cita al día siguiente.",
    duracionMin: 25,
    materiales: [
      { nombre: "Agenda de citas", cantidad: 1, unidad: "agenda", categoria: "Herramientas" },
      { nombre: "Plantilla de WhatsApp", cantidad: 1, unidad: "plantilla", categoria: "Contenido" },
    ],
    pasos: [
      "Revisar las citas del día siguiente",
      "Enviar recordatorio con hora y lugar",
      "Anotar confirmaciones",
    ],
    etiquetas: ["citas", "whatsapp"],
  },
];

export default activities;
