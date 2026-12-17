// Interacción del sitio. Con <ClientRouter /> las páginas se cambian sin recargar:
// los listeners globales se registran una sola vez y lo que depende del DOM de cada
// página se monta en "astro:page-load" y se desmonta en "astro:before-swap".
import { initReveal, initRotator, initScrollEffects } from "./motion";
import { initTopo } from "./topo";
import { initHeroStory } from "./hero-story";

// --- Menú móvil (panel que se abre sobre la navegación inferior) ---------------
function setMenuOpen(open: boolean) {
  const nav = document.getElementById("main-nav");
  const toggle = document.getElementById("menu-toggle");
  if (!nav || !toggle) return;
  nav.toggleAttribute("data-open", open);
  toggle.setAttribute("aria-expanded", String(open));
  toggle.setAttribute("aria-label", (open ? toggle.dataset.labelClose : toggle.dataset.labelOpen) ?? "");
}

const isMenuOpen = () => document.getElementById("main-nav")?.hasAttribute("data-open") ?? false;

document.addEventListener("click", (event) => {
  const target = event.target as HTMLElement;

  if (target.closest("#menu-toggle")) {
    setMenuOpen(!isMenuOpen());
    return;
  }

  // Cerrar el menú al elegir una opción o al hacer clic fuera
  if (isMenuOpen() && (target.closest("#mobile-menu a") || !target.closest("#main-nav"))) {
    setMenuOpen(false);
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && isMenuOpen()) {
    setMenuOpen(false);
    document.getElementById("menu-toggle")?.focus();
  }
});

// --- Barra de lectura de los casos de estudio ----------------------------------
let ticking = false;

function updateProgress() {
  ticking = false;
  const progress = document.getElementById("reading-progress");
  if (!progress) return;
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.transform = `scaleX(${max > 0 ? Math.min(window.scrollY / max, 1) : 0})`;
}

window.addEventListener(
  "scroll",
  () => {
    if (!ticking) {
      requestAnimationFrame(updateProgress);
      ticking = true;
    }
  },
  { passive: true },
);

// --- Montaje por página ------------------------------------------------------------
let cleanups: (() => void)[] = [];

document.addEventListener("astro:page-load", () => {
  document.documentElement.classList.add("js");
  setMenuOpen(false);
  updateProgress();

  cleanups = [
    initReveal(),
    initRotator(),
    initScrollEffects(),
    ...Array.from(document.querySelectorAll<HTMLElement>("[data-topo]"), initTopo),
    ...Array.from(document.querySelectorAll<HTMLElement>("[data-story]"), initHeroStory),
  ];
});

document.addEventListener("astro:before-swap", () => {
  cleanups.forEach((cleanup) => cleanup());
  cleanups = [];
});
