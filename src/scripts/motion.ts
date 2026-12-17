// Interacciones ligadas al scroll y al tiempo. Cada init devuelve su limpieza,
// para poder desmontarla al cambiar de página con <ClientRouter />.
// Con "reducir movimiento" el CSS ya muestra todo en su estado final; aquí solo
// se evita trabajo innecesario.

type Cleanup = () => void;

const reduceMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const clamp01 = (n: number) => Math.min(Math.max(n, 0), 1);

// --- Aparición al entrar en pantalla ([data-reveal] y títulos [data-words]) -------
export function initReveal(): Cleanup {
  const targets = document.querySelectorAll<HTMLElement>("[data-reveal], [data-words]");
  if (!targets.length) return () => {};

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        // Entra cuando su borde superior pasa del 90% de la pantalla (o ya quedó arriba)
        if (entry.isIntersecting || entry.boundingClientRect.top < 0) {
          entry.target.classList.add("is-in");
          observer.unobserve(entry.target);
        }
      }
    },
    { rootMargin: "0px 0px -10% 0px" },
  );

  targets.forEach((el) => observer.observe(el));
  return () => observer.disconnect();
}

// --- Palabra rotativa del hero ([data-rotator]) ---------------------------------------
export function initRotator(): Cleanup {
  const rotator = document.querySelector<HTMLElement>("[data-rotator]");
  const words = rotator ? Array.from(rotator.children) as HTMLElement[] : [];
  if (words.length < 2 || reduceMotion()) return () => {};

  let current = 0;
  words.forEach((word, i) => word.classList.toggle("is-active", i === 0));

  const timer = window.setInterval(() => {
    const previous = current;
    current = (current + 1) % words.length;
    words.forEach((word, i) => {
      word.classList.toggle("is-active", i === current);
      word.classList.toggle("is-leaving", i === previous);
    });
    // La palabra que sale vuelve abajo sin animación, lista para su próximo turno
    window.setTimeout(() => {
      const leaving = words[previous];
      leaving.style.transition = "none";
      leaving.classList.remove("is-leaving");
      void leaving.offsetHeight;
      leaving.style.transition = "";
    }, 750);
  }, 2400);

  return () => window.clearInterval(timer);
}

// --- Scroll: frase que se enciende y casos apilados -----------------------------------
export function initScrollEffects(): Cleanup {
  const texts = Array.from(document.querySelectorAll<HTMLElement>("[data-scroll-text]")).map((el) => ({
    el,
    words: Array.from(el.querySelectorAll<HTMLElement>(".st-w")),
  }));
  const stacks = Array.from(document.querySelectorAll<HTMLElement>("[data-stack]")).map((el) => ({
    el,
    cards: Array.from(el.querySelectorAll<HTMLElement>("[data-stack-card]")),
  }));
  if ((!texts.length && !stacks.length) || reduceMotion()) return () => {};

  let frame = 0;

  function update() {
    frame = 0;
    const vh = window.innerHeight;

    // Cada palabra pasa de 0.14 a 1 de opacidad mientras el párrafo va del 85% al 45%
    // de la pantalla (de su borde superior a su borde inferior)
    for (const { el, words } of texts) {
      const rect = el.getBoundingClientRect();
      const progress = clamp01((vh * 0.85 - rect.top) / (vh * 0.4 + rect.height));
      const n = words.length;
      words.forEach((word, i) => {
        const local = clamp01((progress - i / n) * n);
        word.style.setProperty("--o", String(0.14 + 0.86 * local));
      });
    }

    // Mientras se recorre el bloque, cada tarjeta se encoge un 4% y se oscurece un 8%
    // por cada tarjeta que queda encima de ella
    for (const { el, cards } of stacks) {
      const rect = el.getBoundingClientRect();
      const progress = clamp01(-rect.top / Math.max(rect.height - vh, 1));
      const n = cards.length;
      cards.forEach((card, i) => {
        const start = i / n;
        const local = clamp01((progress - start) / (1 - start));
        const above = n - i - 1;
        card.style.transform = `scale(${1 - local * above * 0.04})`;
        card.style.filter = `brightness(${1 - local * above * 0.08})`;
      });
    }
  }

  const request = () => {
    if (!frame) frame = requestAnimationFrame(update);
  };

  update();
  window.addEventListener("scroll", request, { passive: true });
  window.addEventListener("resize", request, { passive: true });

  return () => {
    if (frame) cancelAnimationFrame(frame);
    window.removeEventListener("scroll", request);
    window.removeEventListener("resize", request);
  };
}
