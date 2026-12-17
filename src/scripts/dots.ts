// Retícula de puntos de fondo (templates/DotsBlock.astro).
// Con un puntero fino, los puntos cercanos al cursor se apartan de él, crecen y se
// tiñen del color de marca; el efecto sigue al cursor con suavidad y se desvanece
// al salir. Un clic (o un toque) lanza una onda que empuja los puntos hacia afuera.
// Solo se redibuja mientras algo se mueve.

const GAP = 24; // px entre puntos
const DOT = 1.1; // radio en reposo
const DOT_COLOR = "#d4d4d4";
const REACH = 150; // radio de influencia del cursor
const PUSH = 12; // px que se aparta un punto justo junto al cursor
const GROW = 1.7; // radio extra en el centro
const FOLLOW = 0.16; // suavizado con el que el efecto sigue al cursor
const RIPPLE_MS = 1000;
const RIPPLE_REACH = 320;
const RIPPLE_WIDTH = 34;
const RIPPLE_PUSH = 9;

function rgb(color: string) {
  const hex = color.replace("#", "");
  if (hex.length !== 6) return [24, 83, 220];
  const n = parseInt(hex, 16);
  return [n >> 16, (n >> 8) & 255, n & 255];
}

export function initDots(root: HTMLElement): () => void {
  const canvas = root.querySelector("canvas");
  const ctx = canvas?.getContext("2d");
  if (!canvas || !ctx) return () => {};

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(pointer: fine)").matches;
  const css = getComputedStyle(document.documentElement);
  const [br, bg, bb] = rgb(css.getPropertyValue("--color-brand").trim() || "#1853dc");

  let width = 0;
  let height = 0;
  let frame = 0;
  // posición del efecto del cursor (suavizada) y su intensidad (0 a 1)
  const hover = { x: 0, y: 0, tx: 0, ty: 0, amp: 0, target: 0 };
  const ripples: { x: number; y: number; t: number }[] = [];

  function resize() {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    width = root.clientWidth;
    height = root.clientHeight;
    canvas!.width = width * ratio;
    canvas!.height = height * ratio;
    canvas!.style.width = `${width}px`;
    canvas!.style.height = `${height}px`;
    ctx!.setTransform(ratio, 0, 0, ratio, 0, 0);
    request();
  }

  function draw(now: number) {
    frame = 0;
    let animating = false;

    hover.x += (hover.tx - hover.x) * FOLLOW;
    hover.y += (hover.ty - hover.y) * FOLLOW;
    hover.amp += (hover.target - hover.amp) * 0.1;
    if (Math.abs(hover.tx - hover.x) > 0.3 || Math.abs(hover.ty - hover.y) > 0.3 || Math.abs(hover.target - hover.amp) > 0.004) {
      animating = true;
    } else {
      hover.amp = hover.target;
    }

    const waves: { x: number; y: number; r: number; s: number }[] = [];
    for (let n = ripples.length - 1; n >= 0; n--) {
      const p = (now - ripples[n].t) / RIPPLE_MS;
      if (p >= 1) {
        ripples.splice(n, 1);
        continue;
      }
      animating = true;
      waves.push({ x: ripples[n].x, y: ripples[n].y, r: 16 + RIPPLE_REACH * (1 - Math.pow(1 - p, 3)), s: (1 - p) * (1 - p) });
    }

    ctx!.clearRect(0, 0, width, height);
    const rest = new Path2D();
    const lit: [number, number, number, number][] = []; // x, y, radio, intensidad

    const offset = (GAP / 2) % GAP;
    for (let y = offset; y < height; y += GAP) {
      for (let x = offset; x < width; x += GAP) {
        let dx = 0;
        let dy = 0;
        let k = 0;

        if (hover.amp > 0.001) {
          const ox = x - hover.x;
          const oy = y - hover.y;
          const d = Math.sqrt(ox * ox + oy * oy);
          if (d < REACH) {
            const t = 1 - d / REACH;
            const influence = t * t * (3 - 2 * t) * hover.amp; // smoothstep
            const len = d || 1;
            dx += (ox / len) * PUSH * influence;
            dy += (oy / len) * PUSH * influence;
            k = Math.max(k, influence);
          }
        }

        for (const w of waves) {
          const ox = x - w.x;
          const oy = y - w.y;
          const d = Math.sqrt(ox * ox + oy * oy);
          const band = (d - w.r) / RIPPLE_WIDTH;
          if (band > -3 && band < 3) {
            const influence = Math.exp(-band * band) * w.s;
            const len = d || 1;
            dx += (ox / len) * RIPPLE_PUSH * influence;
            dy += (oy / len) * RIPPLE_PUSH * influence;
            k = Math.max(k, influence);
          }
        }

        if (k < 0.02) {
          rest.moveTo(x + DOT, y);
          rest.arc(x, y, DOT, 0, Math.PI * 2);
        } else {
          lit.push([x + dx, y + dy, DOT + GROW * k, k]);
        }
      }
    }

    ctx!.fillStyle = DOT_COLOR;
    ctx!.fill(rest);
    for (const [x, y, r, k] of lit) {
      ctx!.fillStyle = `rgba(${br}, ${bg}, ${bb}, ${0.25 + 0.75 * k})`;
      ctx!.beginPath();
      ctx!.arc(x, y, r, 0, Math.PI * 2);
      ctx!.fill();
    }

    if (animating) request();
  }

  function request() {
    if (!frame) frame = requestAnimationFrame(draw);
  }

  function localPoint(event: PointerEvent) {
    const rect = root.getBoundingClientRect();
    return { x: event.clientX - rect.left, y: event.clientY - rect.top };
  }

  function onMove(event: PointerEvent) {
    const { x, y } = localPoint(event);
    if (hover.target === 0 && hover.amp < 0.01) {
      // al entrar, el efecto nace donde está el cursor en vez de deslizarse desde lejos
      hover.x = x;
      hover.y = y;
    }
    hover.tx = x;
    hover.ty = y;
    hover.target = 1;
    request();
  }

  function onLeave() {
    hover.target = 0;
    request();
  }

  function onDown(event: PointerEvent) {
    ripples.push({ ...localPoint(event), t: performance.now() });
    request();
  }

  resize();
  const observer = new ResizeObserver(resize);
  observer.observe(root);
  if (!reduceMotion) {
    if (finePointer) {
      root.addEventListener("pointermove", onMove, { passive: true });
      root.addEventListener("pointerleave", onLeave, { passive: true });
    }
    root.addEventListener("pointerdown", onDown, { passive: true });
  }

  return () => {
    if (frame) cancelAnimationFrame(frame);
    observer.disconnect();
    root.removeEventListener("pointermove", onMove);
    root.removeEventListener("pointerleave", onLeave);
    root.removeEventListener("pointerdown", onDown);
  };
}
