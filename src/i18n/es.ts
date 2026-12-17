// Textos de la interfaz en español. en.ts debe tener exactamente la misma forma.
export const es = {
  meta: {
    title: "Cristian Narváez — Diseñador UX e Ingeniero de Sistemas",
    description:
      "Diseño apps y webs claras para procesos que no lo son: entiendo tu operación, la diseño en Figma y entrego historias de usuario listas para que tu equipo la construya.",
    locale: "es_CO",
    imageAlt: "Foto de perfil de Cristian Narváez",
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
    lead:
      "Entiendo cómo trabaja tu operación, la diseño en Figma y te entrego las historias de usuario para que tu equipo la construya sin adivinar.",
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

  statement:
    "Tu proceso, tu diseño y tu código deberían contar la misma historia. Entiendo cómo trabaja tu operación, la convierto en pantallas claras y la dejo escrita para que tu equipo la construya sin adivinar.",

  home: {
    servicesTitle: "Tres formas de trabajar conmigo.",
    servicesLink: "Todos los servicios",
    serviceCardLink: "Ver el servicio",
    projectsTitle: "Procesos reales, apps que se usan.",
    projectsLink: "Todos los casos",
    bioTitle: "Hola, soy Cristian. Ingeniero de Sistemas y diseñador UX.",
    bioText:
      "Llevo más de tres años entre el diseño UX y el análisis funcional, en movilidad, subsidios, inteligencia artificial y salud. Trabajas directamente conmigo, desde la primera conversación hasta la entrega a desarrollo.",
    bioLink: "Más sobre mí",
  },

  // Datos de cada servicio: se usan en la portada y en /services
  services: {
    items: [
      {
        id: "diseno",
        icon: "product",
        title: "Diseño tu app o tu web.",
        description:
          "De la idea o el proceso en papel a un prototipo validado: entiendo a tus usuarios y tu operación, defino los flujos y diseño la interfaz pantalla por pantalla.",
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
        description:
          "Tu equipo ya va a desarrollar, pero nadie tiene claro qué construir. Entrevisto a quienes viven el proceso y lo convierto en historias de usuario con criterios de aceptación.",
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
        description:
          "Reviso tu producto con heurísticas de usabilidad, priorizo lo que más les cuesta a tus usuarios y rediseño los flujos más críticos.",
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
    description:
      "Diseño de apps y webs, requerimientos en historias de usuario y revisiones de usabilidad. Trabajas directamente conmigo, de la primera llamada a la entrega.",
    heading: "Diseño UX y requerimientos claros, de la idea al desarrollo.",
    lead:
      "Tres formas de trabajar conmigo. Entiendo tu operación, la diseño y la dejo escrita para tu equipo. Trabajas directamente conmigo, de la primera llamada a la entrega.",
    secondaryCta: "Ver casos",
    clientsTitle: "He trabajado con",
    painsTitle: "Esto es lo que veo cuando reviso un proceso.",
    painsLead: "El problema casi nunca es la pantalla: es que cada persona trabaja con una versión distinta del proceso.",
    pains: [
      { cause: "El proceso vive en papel y en Excel", effect: "Nadie sabe en qué estado está cada solicitud" },
      { cause: "Cada área explica el proceso a su manera", effect: "Desarrollo construye lo que entendió, no lo que se necesitaba" },
      { cause: "La app se pensó desde la oficina", effect: "En campo se usa de pie, con prisa y con una sola mano" },
    ],
    benefitsTitle: "Menos retrabajo, un proceso que todos entienden.",
    benefits: [
      { title: "Un solo proceso", text: "Negocio, diseño y desarrollo trabajan sobre la misma versión." },
      { title: "Pantallas sin manual", text: "Interfaces que se entienden de un vistazo, también en campo." },
      { title: "Requerimientos sin adivinar", text: "Historias de usuario con criterios que se pueden probar." },
      { title: "Menos retrabajo", text: "Se valida antes de programar, no después de lanzar." },
    ],
    caseTitle: "Cómo se ve en la práctica.",
    caseProblem: "Problema",
    caseSolution: "Solución",
    caseLink: "Ver el caso completo",
    detailTitle: "Lo que incluye cada servicio.",
    phasesLabel: "Fases",
    outcomesLabel: "Recibes",
    processTitle: "Cuatro fases, cada una con un resultado claro.",
    processLead: "Para que en cada momento sepas en qué punto está tu proyecto.",
    steps: [
      {
        title: "Descubrimiento",
        description:
          "Conversamos sobre tu negocio, tus usuarios y el problema. Con eso te envío una propuesta de alcance, tiempos y presupuesto.",
      },
      {
        title: "Investigación y definición",
        description: "Analizo tu producto, a tus usuarios y a tu competencia para decidir juntos qué resolver primero.",
      },
      {
        title: "Diseño e iteración",
        description: "Wireframes, interfaz y prototipo. Revisamos cada etapa y ajusto con tu feedback y el de tus usuarios.",
      },
      {
        title: "Entrega y acompañamiento",
        description: "Archivo de Figma ordenado, documentación y soporte a tu equipo de desarrollo durante la implementación.",
      },
    ],
    whyTitle: "Un freelance, no una agencia.",
    why: [
      { title: "Hablas con quien diseña", text: "Sin intermediarios ni reuniones internas: las decisiones se toman rápido." },
      { title: "Ingeniero que diseña", text: "Entiendo lo técnico, así que propongo lo que tu equipo sí puede construir." },
      { title: "Documento para desarrollo", text: "Cada pantalla llega con su historia de usuario y sus criterios de aceptación." },
      { title: "Alcance claro desde el inicio", text: "Fases y tiempos definidos, para que decidas con toda la información." },
    ],
    fitEyebrow: "¿Tu equipo no tiene claro qué construir?",
    fitTitle: "Veamos si encajamos.",
    fitLead:
      "Me cuentas tu situación, hablamos y, si encajamos, te envío una propuesta con alcance, tiempos y presupuesto. En remoto.",
    fitPains: [
      "Tu equipo no sabe exactamente qué construir.",
      "Tu operación todavía vive en papel o en Excel.",
      "Tus usuarios no terminan las tareas sin ayuda.",
    ],
  },

  // ---------------------------------------------------------------- /projects
  projectsPage: {
    title: "Casos de estudio — Cristian Narváez",
    description:
      "Casos de estudio de diseño UX: apps por roles, sistemas de diseño, rediseños y productos propios, con el contexto, las decisiones y lo que aprendí.",
    heading: "Procesos reales, apps que se usan.",
    lead:
      "Movilidad, café, restaurantes y extracción de datos con IA: productos donde convertí procesos enredados en pantallas claras.",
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
    description:
      "Ingeniero de Sistemas y diseñador UX con más de tres años entre el diseño y el análisis funcional. Trayectoria, habilidades y CV.",
    heading: "Hola, soy Cristian. Ingeniero de Sistemas que diseña.",
    paragraphs: [
      "Soy Ingeniero de Sistemas de la Universidad del Cauca y llevo más de tres años entre el diseño UX y el análisis funcional: plataformas de movilidad, aplicaciones para la entrega de subsidios, software de extracción de datos con inteligencia artificial y envíos de información a ERP en el sector salud.",
      "Esa mezcla es mi diferencial: entiendo el proceso de negocio, lo diseño en Figma y lo dejo escrito en historias de usuario que un desarrollador puede tomar sin interpretar. Con un compañero diseñé y publicamos Tasty, nuestra propia app para restaurantes.",
      "Me considero un eterno aprendiz: leo, escucho podcasts y converso con curiosidad genuina. Así aprendí a tocar la guitarra, y así sigo aprendiendo a diseñar.",
    ],
    photoAlt: "Retrato de Cristian Narváez",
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
        a: "Con startups, pymes y equipos de producto que necesitan diseñar algo nuevo o mejorar un producto que ya existe. Trabajo en remoto con equipos de cualquier país.",
      },
      {
        q: "¿Cuánto cuesta un proyecto?",
        a: "Depende del alcance. Después de una primera conversación te envío una propuesta con entregables, tiempos y presupuesto, para que sepas exactamente qué vas a recibir.",
      },
      {
        q: "¿Qué recibo al final?",
        a: "Un archivo de Figma organizado, con componentes y prototipo interactivo, y las historias de usuario con criterios de aceptación que tu equipo necesita para implementarlo. Si el proyecto incluye investigación, también los hallazgos y la priorización.",
      },
      {
        q: "¿Puedes trabajar con mi equipo de desarrollo?",
        a: "Sí. Como Ingeniero de Sistemas me adapto a las tecnologías de tu equipo y acompaño la implementación para que el producto final se parezca al diseño.",
      },
      {
        q: "¿Qué herramientas usas?",
        a: "Figma para diseño, prototipos y sistemas de diseño; FigJam y Notion para investigación, historias de usuario y documentación; Hotjar para analizar el comportamiento real de los usuarios.",
      },
    ],
  },

  contact: {
    title: "Diseñemos una app que tu equipo entienda y tus usuarios usen.",
    lead: "Cuéntame en qué estás trabajando y te respondo con los siguientes pasos.",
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
    ctaLead: "Cuéntame qué estás construyendo y vemos cómo puedo ayudarte.",
  },

  notFound: {
    title: "Esta página no existe",
    text: "Puede que el enlace esté roto o que la página se haya movido.",
    back: "Volver al inicio",
  },
};

export type Dictionary = typeof es;
