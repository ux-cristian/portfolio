import type { Dictionary } from "./es";

// English UI copy. Must have exactly the same shape as es.ts.
export const en: Dictionary = {
  meta: {
    title: "Cristian Narváez — UX Designer and Systems Engineer",
    description: "I design clear apps and leave the requirements ready for your team to build.",
    locale: "en_US",
    imageAlt: "Cristian Narváez smiling at a work desk",
  },

  a11y: {
    skip: "Skip to content",
    newTab: "(opens in a new tab)",
    openMenu: "Open menu",
    openMenuShort: "Menu",
    closeMenu: "Close menu",
    home: "Cristian Narváez, go to home page",
    mainNav: "Main",
  },

  nav: {
    services: "Services",
    projects: "Work",
    about: "About",
    cta: "Let's talk",
    greeting: "Hi, I'm Cristian ✨",
    switchLang: "Español",
    switchLangLabel: "Ver esta página en español",
  },

  // ---------------------------------------------------------------- Home
  hero: {
    badge: "Available for freelance projects",
    title: "I design clear apps",
    words: ["for tangled processes.", "for paper-based operations.", "for the people who build them.", "for people in a hurry."],
    lead: "I learn your operation, design it in Figma and leave it ready for development.",
    primaryCta: "Let's talk about your project",
    secondaryCta: "Services",
    photoAlt: "Photo of Cristian Narváez",
  },

  story: {
    controls: "Animation controls",
    prev: "Previous",
    next: "Next",
    pause: "Pause",
    play: "Play",
    restart: "Start again",
    titles: ["I turn it into screens", "I test it with the people who use it", "And write it down, ready to build"],
    process: {
      file: "current-process.pdf",
      steps: ["Request", "Review", "Approval", "Delivery"],
      alert: "3 days waiting",
      note: "Who approves this?",
    },
    screen: {
      title: "New batch",
      fields: ["Variety", "Weight (kg)", "Roast"],
      values: ["Castillo", "120", "Medium"],
      button: "Log batch",
    },
    test: {
      user: "Operator · test 3 of 5",
      comment: "What if I get the weight wrong?",
      fix: "It can now be edited before sending",
    },
    userStory: {
      id: "US-12",
      text: "As an operator, I want to log a batch from my phone so I don't depend on the paper form.",
      criteriaTitle: "Acceptance criteria",
      criteria: ["The batch number is generated automatically", "It can be edited before sending", "It can be completed one-handed"],
      status: "Ready for development",
    },
  },

  clients: {
    title: "I've designed alongside the teams at",
  },

  statement: "I learn your process, turn it into clear screens and write it down so your team can build it without guessing.",

  home: {
    servicesTitle: "Three ways to work with me.",
    servicesLink: "All services",
    serviceCardLink: "See the service",
    projectsTitle: "Real processes, apps people use.",
    projectsLink: "All work",
    bioTitle: "Hi, I'm Cristian. Systems Engineer and UX designer.",
    bioText: "3+ years across UX design and functional analysis. You work with me directly, from the first call to the handoff.",
    bioLink: "More about me",
  },

  services: {
    items: [
      {
        id: "diseno",
        icon: "product",
        title: "I design your app or website.",
        description: "From an idea or a paper-based process to a validated prototype.",
        phases: [
          { name: "Discovery", duration: "1 week" },
          { name: "Flows and wireframes", duration: "1–2 weeks" },
          { name: "UI and prototype", duration: "2–4 weeks" },
          { name: "Developer handoff", duration: "At the end" },
        ],
        outcomes: ["A clickable Figma prototype", "A tidy file with components", "User stories with acceptance criteria"],
      },
      {
        id: "requerimientos",
        icon: "handoff",
        title: "I sort out your requirements.",
        description: "I turn your process into user stories your team can build.",
        phases: [
          { name: "Interviews", duration: "1 week" },
          { name: "User stories", duration: "1–3 weeks" },
          { name: "Support", duration: "During development" },
        ],
        outcomes: ["A map of the current process", "Prioritized user stories", "Acceptance criteria ready for testing"],
      },
      {
        id: "revision",
        icon: "audit",
        title: "I review your app.",
        description: "I find what costs your users the most and redesign those flows.",
        phases: [
          { name: "Heuristic review", duration: "1 week" },
          { name: "Prioritized report", duration: "At the end" },
          { name: "Redesign of 3–5 flows", duration: "1–2 weeks" },
        ],
        outcomes: ["Findings ranked by impact", "Redesigned critical flows", "Recommendations for your team"],
      },
    ],
    extrasTitle: "I can also add",
    extras: ["Figma UI kit and tokens", "Working prototype or landing page with Astro and Tailwind"],
  },

  // ---------------------------------------------------------------- /services
  servicesPage: {
    title: "Services — Cristian Narváez",
    description: "App design, requirements as user stories and usability reviews.",
    heading: "UX design and clear requirements, from idea to development.",
    lead: "You work with me directly, from the first call to the handoff.",
    secondaryCta: "See my work",
    clientsTitle: "I've worked with",
    painsTitle: "What usually goes wrong.",
    painsLead: "It's rarely the screen: it's the process.",
    pains: [
      { cause: "The process lives on paper and in Excel", effect: "Nobody knows where each request stands" },
      { cause: "Every team explains the process its own way", effect: "Developers build what they understood, not what was needed" },
      { cause: "The app was designed from the office", effect: "In the field it's used standing up, in a hurry, one-handed" },
    ],
    caseTitle: "What it looks like in practice.",
    caseLink: "Read the full case",
    detailTitle: "What each service includes.",
    phasesLabel: "Phases",
    outcomesLabel: "You get",
    whyTitle: "A freelancer, not an agency.",
    why: [
      { title: "You talk to the designer", text: "No middlemen: fast decisions." },
      { title: "An engineer who designs", text: "I propose what your team can actually build." },
      { title: "Ready for development", text: "Every screen with its user story." },
      { title: "Clear scope", text: "Defined phases and timing from day one." },
    ],
    fitEyebrow: "Sound familiar?",
    fitTitle: "Let's see if we're a good fit.",
    fitLead: "Tell me about your situation and I'll send you a proposal with scope, timeline and budget.",
    fitPains: [
      "Your team doesn't know exactly what to build.",
      "Your operation still lives on paper or in Excel.",
      "Your users can't finish tasks without help.",
    ],
  },

  // ---------------------------------------------------------------- /projects
  projectsPage: {
    title: "Case studies — Cristian Narváez",
    description: "UX design case studies: apps, design systems and redesigns.",
    heading: "Real processes, apps people use.",
    lead: "Tangled processes turned into clear screens.",
    listTitle: "Featured work",
  },

  projects: {
    view: "Read the case",
    coverAlt: "Project cover",
    inProgress: "In progress",
  },

  // ---------------------------------------------------------------- /about
  about: {
    title: "About — Cristian Narváez",
    description: "Systems Engineer and UX designer. Experience, skills and CV.",
    heading: "Hi, I'm Cristian. A Systems Engineer who designs.",
    paragraphs: [
      "Systems Engineer from Universidad del Cauca, with 3+ years across UX design and functional analysis in mobility, subsidies, AI and healthcare.",
      "I understand the process, design it in Figma and write it down as user stories a developer can pick up without interpreting.",
    ],
    photoAlt: "Cristian Narváez smiling at a work desk",
    stats: [
      { value: "3+ years", label: "across UX design and functional analysis" },
      { value: "1 app", label: "of my own live on Google Play" },
      { value: "4", label: "product and software companies" },
    ],
    experienceTitle: "Where I've worked.",
    skillsTitle: "Skills",
    skills: [
      "User research",
      "User flows",
      "Wireframes",
      "Prototyping",
      "User stories",
      "Acceptance criteria",
      "Design systems",
      "Figma",
      "Notion",
      "Scrum",
    ],
    cv: "Download CV",
    quote: "I understand the process, design it and write it down so nobody has to guess.",
  },

  faq: {
    title: "Before we start.",
    items: [
      {
        q: "What kind of clients do you work with?",
        a: "Startups, small businesses and product teams, remotely and from any country.",
      },
      {
        q: "How much does a project cost?",
        a: "It depends on the scope. After a first call I send you a proposal with deliverables, timeline and budget.",
      },
      {
        q: "What do I get at the end?",
        a: "A tidy Figma file with a prototype, plus user stories with acceptance criteria.",
      },
      {
        q: "Can you work with my development team?",
        a: "Yes. I adapt to their stack and support the implementation.",
      },
      {
        q: "Which tools do you use?",
        a: "Figma, FigJam, Notion and Hotjar.",
      },
    ],
  },

  contact: {
    title: "Let's design an app your team understands and your users actually use.",
    lead: "Tell me what you're working on.",
    book: "Book a call",
    email: "Email me",
    emailSubject: "UX project",
    or: "or write to",
  },

  footer: {
    tagline: "Freelance UX designer.\nWorking remotely from Colombia.",
    credit: "Designed and built by Cristian Narváez",
    home: "Home",
  },

  project: {
    back: "All work",
    client: "Client",
    date: "Date",
    category: "Type",
    context: "Context",
    challenge: "The challenge",
    role: "My role",
    solution: "The solution",
    process: "Process",
    results: "Results",
    learnings: "Learnings",
    status: "Status",
    nextSteps: "Next steps",
    team: "Team",
    tools: "Tools",
    others: "More work.",
    empty: "No process steps available for this project.",
    ctaTitle: "Want results like these for your product?",
    ctaLead: "Tell me what you're building.",
  },

  notFound: {
    title: "This page doesn't exist",
    text: "The link may be broken or the page may have moved.",
    back: "Back to home",
  },
};
