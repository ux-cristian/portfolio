// Textos de la interfaz en español. en.ts debe tener exactamente la misma forma.
export const es = {
  meta: {
    title: "Cristian Narváez — Diseñador UX e Ingeniero de Sistemas",
    description: "Diseño apps claras y dejo los requerimientos listos para que tu equipo las construya.",
    locale: "es_CO",
    imageAlt: "Cristian Narváez sonriendo frente a su escritorio de trabajo",
  },

  a11y: {
    skip: "Saltar al contenido",
    newTab: "(se abre en otra pestaña)",
    openMenu: "Abrir menú",
    openMenuShort: "Menú",
    closeMenu: "Cerrar menú",
    home: "Cristian Narváez, ir al inicio",
    mainNav: "Principal",
  },

  nav: {
    services: "Servicios",
    projects: "Casos",
    about: "Sobre mí",
    cta: "Hablemos",
    greeting: "Hola, soy Cristian ✨",
    switchLang: "English",
    switchLangLabel: "View this page in English",
  },

  // ---------------------------------------------------------------- Portada
  hero: {
    badge: "Disponible para proyectos freelance",
    title: "Diseño apps claras",
    // Rotan en la segunda línea del titular
    words: ["para procesos enredados.", "para operaciones en papel.", "para quien las construye.", "para personas con prisa."],
    lead: "Entiendo tu operación, la diseño en Figma y la dejo lista para desarrollo.",
    primaryCta: "Hablemos de tu proyecto",
    secondaryCta: "Servicios",
    photoAlt: "Foto de Cristian Narváez",
  },

  // Panel animado del hero: el proceso de trabajo contado en escenas
  story: {
    controls: "Controles de la animación",
    prev: "Anterior",
    next: "Siguiente",
    pause: "Pausar",
    play: "Reproducir",
    restart: "Empezar de nuevo",
    titles: ["Lo convierto en pantallas", "Lo pruebo con quien lo usa", "Y lo dejo escrito para construir"],
    process: {
      file: "proceso-actual.pdf",
      steps: ["Solicitud", "Revisión", "Aprobación", "Entrega"],
      alert: "3 días esperando",
      note: "¿Quién aprueba esto?",
    },
    screen: {
      title: "Nuevo lote",
      fields: ["Variedad", "Peso (kg)", "Tostión"],
      values: ["Castillo", "120", "Media"],
      button: "Registrar lote",
    },
    test: {
      user: "Operario · prueba 3 de 5",
      comment: "¿Y si me equivoco en el peso?",
      fix: "Ahora se puede editar antes de enviar",
    },
    userStory: {
      id: "HU-12",
      text: "Como operario, quiero registrar un lote desde el celular para no depender del formato en papel.",
      criteriaTitle: "Criterios de aceptación",
      criteria: ["El número de lote se genera solo", "Se puede editar antes de enviar", "Se completa con una sola mano"],
      status: "Lista para desarrollo",
    },
  },

  clients: {
    title: "He diseñado junto a los equipos de",
  },

  statement: "Entiendo tu proceso, lo convierto en pantallas claras y lo dejo escrito para que tu equipo lo construya sin adivinar.",

  home: {
    servicesTitle: "Tres formas de trabajar conmigo.",
    servicesLink: "Todos los servicios",
    serviceCardLink: "Ver el servicio",
    projectsTitle: "Procesos reales, apps que se usan.",
    projectsLink: "Todos los casos",
    bioTitle: "Hola, soy Cristian. Ingeniero de Sistemas y diseñador UX.",
    bioText: "Más de tres años entre diseño UX y análisis funcional. Trabajas directamente conmigo, de la primera llamada a la entrega.",
    bioLink: "Más sobre mí",
  },

  // Datos de cada servicio: se usan en la portada y en /services
  services: {
    items: [
      {
        id: "diseno",
        icon: "product",
        title: "Diseño tu app o tu web.",
        description: "De la idea o el proceso en papel a un prototipo validado.",
        phases: [
          { name: "Descubrimiento", duration: "1 semana" },
          { name: "Flujos y wireframes", duration: "1 a 2 semanas" },
          { name: "UI y prototipo", duration: "2 a 4 semanas" },
          { name: "Entrega a desarrollo", duration: "Al cierre" },
        ],
        outcomes: ["Prototipo navegable en Figma", "Archivo ordenado, con componentes", "Historias de usuario con criterios de aceptación"],
      },
      {
        id: "requerimientos",
        icon: "handoff",
        title: "Ordeno tus requerimientos.",
        description: "Convierto tu proceso en historias de usuario que tu equipo puede construir.",
        phases: [
          { name: "Entrevistas", duration: "1 semana" },
          { name: "Historias de usuario", duration: "1 a 3 semanas" },
          { name: "Acompañamiento", duration: "Durante el desarrollo" },
        ],
        outcomes: ["Mapa del proceso actual", "Historias de usuario priorizadas", "Criterios de aceptación listos para pruebas"],
      },
      {
        id: "revision",
        icon: "audit",
        title: "Reviso tu app.",
        description: "Encuentro lo que más les cuesta a tus usuarios y rediseño esos flujos.",
        phases: [
          { name: "Revisión heurística", duration: "1 semana" },
          { name: "Informe priorizado", duration: "Al cierre" },
          { name: "Rediseño de 3 a 5 flujos", duration: "1 a 2 semanas" },
        ],
        outcomes: ["Hallazgos ordenados por impacto", "Rediseño de los flujos críticos", "Recomendaciones para tu equipo"],
      },
    ],
    extrasTitle: "También puedo sumar",
    extras: ["UI Kit y tokens en Figma", "Prototipo funcional o landing con Astro y Tailwind"],
  },

  // ---------------------------------------------------------------- /services
  servicesPage: {
    title: "Servicios — Cristian Narváez",
    description: "Diseño de apps, requerimientos en historias de usuario y revisiones de usabilidad.",
    heading: "Diseño UX y requerimientos claros, de la idea al desarrollo.",
    lead: "Trabajas directamente conmigo, de la primera llamada a la entrega.",
    secondaryCta: "Ver casos",
    clientsTitle: "He trabajado con",
    painsTitle: "Lo que suele fallar.",
    painsLead: "Casi nunca es la pantalla: es el proceso.",
    pains: [
      { cause: "El proceso vive en papel y en Excel", effect: "Nadie sabe en qué estado está cada solicitud" },
      { cause: "Cada área explica el proceso a su manera", effect: "Desarrollo construye lo que entendió, no lo que se necesitaba" },
      { cause: "La app se pensó desde la oficina", effect: "En campo se usa de pie, con prisa y con una sola mano" },
    ],
    caseTitle: "Cómo se ve en la práctica.",
    caseLink: "Ver el caso completo",
    detailTitle: "Lo que incluye cada servicio.",
    phasesLabel: "Fases",
    outcomesLabel: "Recibes",
    whyTitle: "Un freelance, no una agencia.",
    why: [
      { title: "Hablas con quien diseña", text: "Sin intermediarios: decisiones rápidas." },
      { title: "Ingeniero que diseña", text: "Propongo lo que tu equipo sí puede construir." },
      { title: "Listo para desarrollo", text: "Cada pantalla con su historia de usuario." },
      { title: "Alcance claro", text: "Fases y tiempos definidos desde el inicio." },
    ],
    fitEyebrow: "¿Te suena esto?",
    fitTitle: "Veamos si encajamos.",
    fitLead: "Cuéntame tu situación y te envío una propuesta con alcance, tiempos y presupuesto.",
    fitPains: [
      "Tu equipo no sabe exactamente qué construir.",
      "Tu operación todavía vive en papel o en Excel.",
      "Tus usuarios no terminan las tareas sin ayuda.",
    ],
  },

  // ---------------------------------------------------------------- /projects
  projectsPage: {
    title: "Casos de estudio — Cristian Narváez",
    description: "Casos de estudio de diseño UX: apps, sistemas de diseño y rediseños.",
    heading: "Procesos reales, apps que se usan.",
    lead: "Procesos enredados convertidos en pantallas claras.",
    listTitle: "Casos destacados",
  },

  projects: {
    view: "Leer el caso",
    coverAlt: "Portada del proyecto",
    inProgress: "En curso",
  },

  // ---------------------------------------------------------------- /about
  about: {
    title: "Sobre mí — Cristian Narváez",
    description: "Ingeniero de Sistemas y diseñador UX. Trayectoria, habilidades y CV.",
    heading: "Hola, soy Cristian. Ingeniero de Sistemas que diseña.",
    paragraphs: [
      "Ingeniero de Sistemas de la Universidad del Cauca, con más de tres años entre diseño UX y análisis funcional en movilidad, subsidios, IA y salud.",
      "Entiendo el proceso, lo diseño en Figma y lo dejo escrito en historias de usuario que un desarrollador puede tomar sin interpretar.",
    ],
    photoAlt: "Cristian Narváez sonriendo frente a su escritorio de trabajo",
    stats: [
      { value: "+3 años", label: "entre diseño UX y análisis funcional" },
      { value: "1 app", label: "propia publicada en Google Play" },
      { value: "4", label: "empresas de producto y software" },
    ],
    experienceTitle: "Dónde he trabajado.",
    skillsTitle: "Habilidades",
    skills: [
      "Investigación de usuarios",
      "Flujos de usuario",
      "Wireframes",
      "Prototipado",
      "Historias de usuario",
      "Criterios de aceptación",
      "Sistemas de diseño",
      "Figma",
      "Notion",
      "Scrum",
    ],
    cv: "Descargar CV",
    quote: "Entiendo el proceso, lo diseño y lo dejo escrito para que nadie tenga que adivinar.",
  },

  faq: {
    title: "Antes de empezar.",
    items: [
      {
        q: "¿Con qué tipo de clientes trabajas?",
        a: "Startups, pymes y equipos de producto, en remoto y desde cualquier país.",
      },
      {
        q: "¿Cuánto cuesta un proyecto?",
        a: "Depende del alcance. Tras una primera llamada te envío una propuesta con entregables, tiempos y presupuesto.",
      },
      {
        q: "¿Qué recibo al final?",
        a: "Un archivo de Figma ordenado con prototipo y las historias de usuario con criterios de aceptación.",
      },
      {
        q: "¿Puedes trabajar con mi equipo de desarrollo?",
        a: "Sí. Me adapto a su tecnología y acompaño la implementación.",
      },
      {
        q: "¿Qué herramientas usas?",
        a: "Figma, FigJam, Notion y Hotjar.",
      },
    ],
  },

  contact: {
    title: "Diseñemos una app que tu equipo entienda y tus usuarios usen.",
    lead: "Cuéntame en qué estás trabajando.",
    book: "Agenda una llamada",
    email: "Escríbeme",
    emailSubject: "Proyecto UX",
    or: "o escríbeme a",
  },

  footer: {
    tagline: "Diseñador UX freelance.\nTrabajo en remoto desde Colombia.",
    credit: "Diseñado y construido por Cristian Narváez",
    home: "Inicio",
  },

  project: {
    back: "Todos los casos",
    client: "Cliente",
    date: "Fecha",
    category: "Tipo",
    context: "Contexto",
    challenge: "El reto",
    role: "Mi rol",
    solution: "La solución",
    process: "Proceso",
    results: "Resultados",
    learnings: "Aprendizajes",
    status: "Estado",
    nextSteps: "Próximos pasos",
    team: "Equipo",
    tools: "Herramientas",
    others: "Más casos.",
    empty: "No hay procesos disponibles para este proyecto.",
    ctaTitle: "¿Quieres resultados así en tu producto?",
    ctaLead: "Cuéntame qué estás construyendo.",
  },

  notFound: {
    title: "Esta página no existe",
    text: "Puede que el enlace esté roto o que la página se haya movido.",
    back: "Volver al inicio",
  },
};

export type Dictionary = typeof es;
