import type { Lang } from "../i18n";

type Localized = Record<Lang, string>;

export const experience: {
  company: string;
  url: string;
  title: Localized;
  start: Localized;
  end: Localized;
  description: Localized;
}[] = [
  {
    company: "SITIS",
    url: "https://sitis.com.co/",
    title: { es: "Analista funcional", en: "Functional Analyst" },
    start: { es: "Oct 2025", en: "Oct 2025" },
    end: { es: "Oct 2026", en: "Oct 2026" },
    description: {
      es: "Software para salud: historias de usuario, prototipos y pruebas de envíos a ERP.",
      en: "Healthcare software: user stories, prototypes and ERP submission testing.",
    },
  },
  {
    company: "Eccocar",
    url: "https://eccocar.com",
    title: { es: "Diseñador UX/UI", en: "UX/UI Designer" },
    start: { es: "Jun 2024", en: "Jun 2024" },
    end: { es: "Feb 2025", en: "Feb 2025" },
    description: {
      es: "Productos de movilidad para el sector turístico, con tokens y documentación en Figma.",
      en: "Mobility products for the travel industry, with tokens and documentation in Figma.",
    },
  },
  {
    company: "Reval SAS",
    url: "https://www.reval.com.co/",
    title: { es: "Diseñador UX/UI", en: "UX/UI Designer" },
    start: { es: "Jun 2023", en: "Jun 2023" },
    end: { es: "Abr 2024", en: "Apr 2024" },
    description: {
      es: "App móvil para la entrega de subsidios y un UI Kit para proyectos internos.",
      en: "Mobile app for distributing subsidies and a UI kit for internal projects.",
    },
  },
  {
    company: "Atix Digital",
    url: "https://atixdigital.com/es/",
    title: { es: "Diseñador UX/UI", en: "UX/UI Designer" },
    start: { es: "Ene 2023", en: "Jan 2023" },
    end: { es: "May 2023", en: "May 2023" },
    description: {
      es: "UI Kit para la app Notery y, como freelance, el rediseño UX de SEIZ.",
      en: "UI kit for the Notery app and, as a freelancer, the UX redesign of SEIZ.",
    },
  },
];
