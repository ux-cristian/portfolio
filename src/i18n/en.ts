import type { Dictionary } from "./es";

// English UI copy. Must have exactly the same shape as es.ts.
export const en: Dictionary = {
  meta: {
    title: "Cristian Narváez — UX Designer and Systems Engineer",
    description:
      "I design clear apps and websites for processes that aren't: I learn how your operation works, design it in Figma and hand over user stories your team can build from.",
    locale: "en_US",
    imageAlt: "Profile photo of Cristian Narváez",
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
    lead:
      "I learn how your operation works, design it in Figma and hand over the user stories so your team can build it without guessing.",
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

  statement:
    "Your process, your design and your code should tell the same story. I learn how your operation works, turn it into clear screens and write it down so your team can build it without guessing.",

  home: {
    servicesTitle: "Three ways to work with me.",
    servicesLink: "All services",
    serviceCardLink: "See the service",
    projectsTitle: "Real processes, apps people use.",
    projectsLink: "All work",
    bioTitle: "Hi, I'm Cristian. Systems Engineer and UX designer.",
    bioText:
      "I've spent more than three years across UX design and functional analysis, in mobility, subsidies, AI and healthcare. You work with me directly, from the first conversation to the developer handoff.",
    bioLink: "More about me",
  },

  services: {
    items: [
      {
        id: "diseno",
        icon: "product",
        title: "I design your app or website.",
        description:
          "From an idea or a paper-based process to a validated prototype: I learn about your users and your operation, define the flows and design the interface screen by screen.",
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
        description:
          "Your team is ready to build, but nobody is sure what. I interview the people who run the process and turn it into user stories with acceptance criteria.",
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
        description:
          "I review your product against usability heuristics, prioritize what costs your users the most and redesign the most critical flows.",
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
    description:
      "App and website design, requirements as user stories and usability reviews. You work with me directly, from the first call to the handoff.",
    heading: "UX design and clear requirements, from idea to development.",
    lead:
      "Three ways to work with me. I learn how your operation works, design it and write it down for your team. You work with me directly, from the first call to the handoff.",
    secondaryCta: "See my work",
    clientsTitle: "I've worked with",
    painsTitle: "This is what I see when I review a process.",
    painsLead: "The problem is rarely the screen: it's that everyone works from a different version of the process.",
    pains: [
      { cause: "The process lives on paper and in Excel", effect: "Nobody knows where each request stands" },
      { cause: "Every team explains the process its own way", effect: "Developers build what they understood, not what was needed" },
      { cause: "The app was designed from the office", effect: "In the field it's used standing up, in a hurry, one-handed" },
    ],
    benefitsTitle: "Less rework, a process everyone understands.",
    benefits: [
      { title: "One process", text: "Business, design and development work from the same version." },
      { title: "No-manual screens", text: "Interfaces you understand at a glance, in the field too." },
      { title: "No-guess requirements", text: "User stories with criteria you can actually test." },
      { title: "Less rework", text: "Validated before it's coded, not after it ships." },
    ],
    caseTitle: "What it looks like in practice.",
    caseProblem: "Problem",
    caseSolution: "Solution",
    caseLink: "Read the full case",
    detailTitle: "What each service includes.",
    phasesLabel: "Phases",
    outcomesLabel: "You get",
    processTitle: "Four phases, each with a clear outcome.",
    processLead: "So you always know where your project stands.",
    steps: [
      {
        title: "Discovery",
        description:
          "We talk about your business, your users and the problem. Then I send you a proposal with scope, timeline and budget.",
      },
      {
        title: "Research & definition",
        description: "I analyze your product, your users and your competitors so we can decide together what to solve first.",
      },
      {
        title: "Design & iteration",
        description: "Wireframes, interface and prototype. We review every stage and I refine based on your feedback and your users'.",
      },
      {
        title: "Delivery & support",
        description: "A well-organized Figma file, documentation and support for your development team during implementation.",
      },
    ],
    whyTitle: "A freelancer, not an agency.",
    why: [
      { title: "You talk to the designer", text: "No middlemen or internal meetings, so decisions happen fast." },
      { title: "An engineer who designs", text: "I understand the technical side, so I propose what your team can actually build." },
      { title: "Documented for developers", text: "Every screen comes with its user story and acceptance criteria." },
      { title: "Clear scope from day one", text: "Defined phases and timing, so you decide with all the information." },
    ],
    fitEyebrow: "Is your team unsure what to build?",
    fitTitle: "Let's see if we're a good fit.",
    fitLead:
      "You tell me about your situation, we talk and, if we're aligned, I send you a proposal with scope, timeline and budget. Fully remote.",
    fitPains: [
      "Your team doesn't know exactly what to build.",
      "Your operation still lives on paper or in Excel.",
      "Your users can't finish tasks without help.",
    ],
  },

  // ---------------------------------------------------------------- /projects
  projectsPage: {
    title: "Case studies — Cristian Narváez",
    description:
      "UX design case studies: role-based apps, design systems, redesigns and my own products, with the context, the decisions and what I learned.",
    heading: "Real processes, apps people use.",
    lead: "Mobility, coffee, restaurants and AI data extraction: products where I turned tangled processes into clear screens.",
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
    description:
      "Systems Engineer and UX designer with more than three years across design and functional analysis. Experience, skills and CV.",
    heading: "Hi, I'm Cristian. A Systems Engineer who designs.",
    paragraphs: [
      "I'm a Systems Engineer from Universidad del Cauca with more than three years across UX design and functional analysis: mobility platforms, apps for distributing subsidies, AI data-extraction software and ERP data submissions in the health sector.",
      "That mix is what sets me apart: I understand the business process, design it in Figma and write it down as user stories a developer can pick up without interpreting. With a partner, I designed and launched Tasty, our own app for restaurants.",
      "I see myself as a lifelong learner: I read, listen to podcasts and talk to people with genuine curiosity. That's how I learned to play the guitar, and how I keep learning to design.",
    ],
    photoAlt: "Portrait of Cristian Narváez",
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
        a: "Startups, small businesses and product teams that need to design something new or improve an existing product. I work remotely with teams in any country.",
      },
      {
        q: "How much does a project cost?",
        a: "It depends on the scope. After a first conversation I send you a proposal with deliverables, timeline and budget, so you know exactly what you'll get.",
      },
      {
        q: "What do I get at the end?",
        a: "An organized Figma file with components and an interactive prototype, plus the user stories with acceptance criteria your team needs to build it. If the project includes research, you also get the findings and the prioritization.",
      },
      {
        q: "Can you work with my development team?",
        a: "Yes. As a Systems Engineer I adapt to your team's tech stack and support the implementation so the final product matches the design.",
      },
      {
        q: "Which tools do you use?",
        a: "Figma for design, prototypes and design systems; FigJam and Notion for research, user stories and documentation; Hotjar to analyze real user behavior.",
      },
    ],
  },

  contact: {
    title: "Let's design an app your team understands and your users actually use.",
    lead: "Tell me what you're working on and I'll get back to you with next steps.",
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
    ctaLead: "Tell me what you're building and let's see how I can help.",
  },

  notFound: {
    title: "This page doesn't exist",
    text: "The link may be broken or the page may have moved.",
    back: "Back to home",
  },
};
