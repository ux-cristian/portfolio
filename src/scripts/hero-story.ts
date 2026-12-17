// Secuencia del panel animado del hero (components/organisms/HeroStory.astro).
// Cada paso ([data-step]) se muestra durante data-ms; los pasos con data-title son
// títulos intermedios. Al mostrar un paso, sus animaciones CSS empiezan de cero.

export function initHeroStory(root: HTMLElement): () => void {
  const steps = Array.from(root.querySelectorAll<HTMLElement>("[data-step]"));
  const toggle = root.querySelector<HTMLButtonElement>("[data-story-toggle]");
  if (!steps.length) return () => {};

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let index = 0;
  let playing = !reduceMotion;
  let timer = 0;

  const isTitle = (i: number) => steps[i]?.hasAttribute("data-title");

  function render() {
    steps.forEach((step, i) => (step.hidden = i !== index));
    root.toggleAttribute("data-paused", !playing);
    if (toggle) {
      const label = (playing ? toggle.dataset.labelPause : toggle.dataset.labelPlay) ?? "";
      toggle.setAttribute("aria-label", label);
      toggle.title = label;
    }
  }

  function schedule() {
    window.clearTimeout(timer);
    if (!playing) return;
    timer = window.setTimeout(() => {
      if (index === steps.length - 1) {
        // Fin: se queda en la última escena con "reiniciar" destacado
        playing = false;
        root.setAttribute("data-ended", "");
        render();
        return;
      }
      go(index + 1);
    }, Number(steps[index].dataset.ms) || 3000);
  }

  function go(next: number) {
    index = (next + steps.length) % steps.length;
    root.removeAttribute("data-ended");
    render();
    schedule();
  }

  // Al navegar a mano se saltan los títulos intermedios
  function step(direction: 1 | -1) {
    let next = index + direction;
    while (isTitle((next + steps.length) % steps.length)) next += direction;
    go(next);
  }

  function onClick(event: Event) {
    const target = event.target as HTMLElement;
    if (target.closest("[data-story-prev]")) step(-1);
    else if (target.closest("[data-story-next]")) step(1);
    else if (target.closest("[data-story-restart]")) {
      playing = true;
      go(0);
    } else if (target.closest("[data-story-toggle]")) {
      if (root.hasAttribute("data-ended")) {
        playing = true;
        go(0);
        return;
      }
      playing = !playing;
      render();
      schedule();
    }
  }

  // Con "reducir movimiento" se muestra directamente la última escena, en pausa
  if (reduceMotion) index = steps.length - 1;
  root.addEventListener("click", onClick);
  render();
  schedule();

  return () => {
    window.clearTimeout(timer);
    root.removeEventListener("click", onClick);
  };
}
