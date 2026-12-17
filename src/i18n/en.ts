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
    backToTop: "Back to top",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    toggleTheme: "Toggle light and dark mode",
    home: "Cristian Narváez, go to home page",
    mainNav: "Main",
  },

  nav: {
    services: "Services",
    projects: "Work",
    process: "Process",
    about: "About",
    cta: "Let's talk",
    switchLang: "Español",
    switchLangLabel: "Ver esta página en español",
  },

  hero: {
    badge: "Available for freelance projects",
    title: "I design clear apps for processes that aren't.",
    lead:
      "I'm Cristian, a Systems Engineer and UX designer. I learn your process, design it in Figma and hand over the user stories so your team can build it without guessing.",
    primaryCta: "Let's talk about your project",
    secondaryCta: "See my work",
    role: "UX Designer · Systems Engineer",
    photoAlt: "Photo of Cristian Narváez",
    chips: ["Clear processes", "User stories", "Developer-ready"],
    stats: [
      { value: "3+ years", label: "across UX design and functional analysis" },
      { value: "1 app", label: "of my own live on Google Play" },
      { value: "4", label: "product and software companies" },
    ],
  },

  clients: {
    title: "I've designed alongside the teams at",
  },

  services: {
    eyebrow: "Services",
    title: "Three ways to work with me",
    lead:
      "I research before I draw, validate before I deliver and document so developers don't have to guess. Every project starts with a conversation and a proposal with scope and timing.",
    items: [
      {
        icon: "product",
        title: "I design your app or website",
        description:
          "From an idea or a paper-based process to a validated prototype: I learn about your users and your operation, define the flows and design the interface screen by screen.",
        deliverables: ["Discovery · 1 week", "Flows and wireframes · 1–2 weeks", "UI and prototype · 2–4 weeks", "Handoff with user stories"],
      },
      {
        icon: "handoff",
        title: "I sort out your requirements",
        description:
          "If your team is ready to build but nobody is sure what, I interview the people who run the process and turn it into user stories with acceptance criteria.",
        deliverables: ["Interviews · 1 week", "User stories · 1–3 weeks", "Support during development"],
      },
      {
        icon: "audit",
        title: "I review your app",
        description:
          "I review your product against usability heuristics, prioritize what costs your users the most and redesign the most critical flows.",
        deliverables: ["Heuristic review · 1 week", "Prioritized report", "Redesign of 3–5 flows · 1–2 weeks"],
      },
    ],
    extrasTitle: "I can also add",
    extras: ["Figma UI kit and tokens", "Working prototype or landing page with Astro and Tailwind"],
  },

  projects: {
    eyebrow: "Case studies",
    title: "Real processes, apps people use",
    lead: "How I approach a project end to end: the context, the decisions I made, what came out of it and what I learned.",
    view: "View case study",
    coverAlt: "Project cover",
    inProgress: "In progress",
  },

  process: {
    eyebrow: "Process",
    title: "How we work together",
    lead: "A clear process, so you always know where your project stands.",
    steps: [
      {
        title: "Discovery",
        description:
          "We talk about your business, your users and the problem. Then I send you a proposal with scope, timeline and budget.",
      },
      {
        title: "Research & definition",
        description:
          "I analyze your product, your users and your competitors so we can decide together what to solve first.",
      },
      {
        title: "Design & iteration",
        description:
          "Wireframes, interface and prototype. We review every stage and I refine based on your feedback and your users'.",
      },
      {
        title: "Delivery & support",
        description:
          "A well-organized Figma file, documentation and support for your development team during implementation.",
      },
    ],
  },

  about: {
    eyebrow: "About",
    title: "Hi, I'm Cristian. An engineer who designs.",
    paragraphs: [
      "I'm a Systems Engineer from Universidad del Cauca with more than three years across UX design and functional analysis: mobility platforms, apps for distributing subsidies, AI data-extraction software and ERP data submissions in the health sector.",
      "That mix is what sets me apart: I understand the business process, design it in Figma and write it down as user stories a developer can pick up without interpreting. With a partner, I designed and launched Tasty, our own app for restaurants.",
      "I see myself as a lifelong learner: I read, listen to podcasts and talk to people with genuine curiosity. That's how I learned to play the guitar, and how I keep learning to design.",
    ],
    photoAlt: "Portrait of Cristian Narváez",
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
    experienceTitle: "Experience",
    cv: "Download CV",
  },

  faq: {
    eyebrow: "FAQ",
    title: "Before we start",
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
    eyebrow: "Contact",
    title: "Got a product that needs to get better?",
    lead: "Tell me what you're working on and I'll get back to you with next steps.",
    book: "Book a call",
    email: "Email me",
    emailSubject: "UX project",
    or: "or write to",
  },

  footer: {
    tagline: "Freelance UX design. Made with care in Colombia.",
  },

  project: {
    back: "All projects",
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
    others: "More case studies",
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
