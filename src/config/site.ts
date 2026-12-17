// Datos de contacto y enlaces del sitio. Cambia aquí y se actualiza en todas partes.
export const site = {
  name: "Cristian Narváez",
  url: "https://uxcristian.site",
  email: "cristian08nc@gmail.com",
  linkedin: "https://www.linkedin.com/in/ux-cristian/",
  behance: "https://www.behance.net/cristianarvez",
  github: "https://github.com/ux-cristian",
  cv: "/cv_cristian_narvaez.pdf",
  // Enlace de agenda (Cal.com, Calendly…). Si lo rellenas, el CTA principal
  // pasa a ser "Agenda una llamada". Ej.: "https://cal.com/ux-cristian/30min"
  bookingUrl: "",
};

// Empresas con las que he trabajado. `logo` es un SVG o PNG transparente en public/logos/ que se
// pinta en un solo color para adaptarse al tema; sin logo se muestra el nombre.
// Sin `url`, el nombre se muestra sin enlace. Los archivos van recortados a su
// contenido, sin márgenes: `ratio` es su ancho/alto real. Todos los logos ocupan
// una superficie parecida (Clients.astro); `optical` corrige a ojo los que se ven
// más pesados (<1) o más ligeros (>1) por el grosor de su trazo.
export const clients: { name: string; url?: string; logo?: string; ratio?: number; optical?: number }[] = [
  { name: "SITIS", url: "https://sitis.com.co/", logo: "/logos/sitis.png", ratio: 708 / 122, optical: 0.97 },
  { name: "Eccocar", url: "https://eccocar.com", logo: "/logos/eccocar.svg", ratio: 1192 / 304 },
  { name: "Atix Digital", url: "https://atixdigital.com/es/", logo: "/logos/atix.svg", ratio: 120 / 49 },
  { name: "Reval", url: "https://www.reval.com.co/" },
];
