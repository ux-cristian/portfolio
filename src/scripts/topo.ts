// Curvas de nivel de fondo (templates/TopoBlock.astro).
// Un campo de ruido Perlin se dibuja como mapa topográfico con marching squares.
// Con un puntero fino, el cursor levanta una colina que lo sigue con suavidad: las
// curvas se cierran en anillos a su alrededor y se tiñen de azul. Un clic lanza una
// onda que empuja las curvas hacia afuera. Solo se redibuja mientras algo se mueve.

const STEP = 12; // px entre muestras del campo
const SPACING = 0.11; // distancia entre curvas, en unidades del campo
const NOISE_SCALE = 1 / 420; // tamaño de las "montañas" del fondo
const HILL_SIGMA = 80; // ancho de la colina del cursor
const HILL_HEIGHT = 0.5; // ≈ 4-5 anillos alrededor del cursor
const GLOW_RADIUS = 220;
const RIPPLE_MS = 1100;
const RIPPLE_REACH = 340;
const RIPPLE_WIDTH = 26;
const FOLLOW = 0.14; // suavizado con el que la colina sigue al cursor

// Perlin 2D con semilla fija: el mapa es el mismo en cada visita
const perm = (() => {
  let seed = 7;
  const random = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
  const p = Array.from({ length: 256 }, (_, i) => i);
  for (let i = 255; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [p[i], p[j]] = [p[j], p[i]];
  }
  return Uint8Array.from([...p, ...p]);
})();

const fade = (t: number) => t * t * t * (t * (t * 6 - 15) + 10);
const grad = (hash: number, x: number, y: number) => {
  const h = hash & 7;
  const u = h < 4 ? x : y;
  const v = h < 4 ? y : x;
  return (h & 1 ? -u : u) + (h & 2 ? -2 * v : 2 * v);
};

function perlin(x: number, y: number) {
  const xi = Math.floor(x) & 255;
  const yi = Math.floor(y) & 255;
  const xf = x - Math.floor(x);
  const yf = y - Math.floor(y);
  const u = fade(xf);
  const v = fade(yf);
  const aa = perm[perm[xi] + yi];
  const ab = perm[perm[xi] + yi + 1];
  const ba = perm[perm[xi + 1] + yi];
  const bb = perm[perm[xi + 1] + yi + 1];
  const x1 = grad(aa, xf, yf) + u * (grad(ba, xf - 1, yf) - grad(aa, xf, yf));
  const x2 = grad(ab, xf, yf - 1) + u * (grad(bb, xf - 1, yf - 1) - grad(ab, xf, yf - 1));
  return (x1 + v * (x2 - x1)) * 0.5;
}

const terrain = (x: number, y: number) =>
  perlin(x * NOISE_SCALE + 3.1, y * NOISE_SCALE + 7.7) + 0.35 * perlin(x * NOISE_SCALE * 2.3 + 11, y * NOISE_SCALE * 2.3 + 5);

function withAlpha(color: string, alpha: number) {
  const hex = color.replace("#", "");
  if (hex.length !== 6) return `rgba(39, 65, 234, ${alpha})`;
  const n = parseInt(hex, 16);
  return `rgba(${n >> 16}, ${(n >> 8) & 255}, ${n & 255}, ${alpha})`;
}

export function initTopo(root: HTMLElement): () => void {
  const canvas = root.querySelector("canvas");
  const ctx = canvas?.getContext("2d");
  if (!canvas || !ctx) return () => {};

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(pointer: fine)").matches;
  const css = getComputedStyle(document.documentElement);
  const lineColor = css.getPropertyValue("--color-line").trim() || "#e5e5e5";
  const brandColor = css.getPropertyValue("--color-brand").trim() || "#2741ea";

  let width = 0;
  let height = 0;
  let cols = 0;
  let rows = 0;
  let base = new Float32Array(0);
  let field = new Float32Array(0);
  let frame = 0;

  // colina del cursor: posición objetivo y suavizada, y su altura (0 a 1)
  const hill = { x: 0, y: 0, tx: 0, ty: 0, amp: 0, target: 0 };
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

    cols = Math.ceil(width / STEP) + 1;
    rows = Math.ceil(height / STEP) + 1;
    base = new Float32Array(cols * rows);
    field = new Float32Array(cols * rows);
    for (let j = 0; j < rows; j++) {
      for (let i = 0; i < cols; i++) base[j * cols + i] = terrain(i * STEP, j * STEP);
    }
    request();
  }

  // Suma una forma radial al campo, solo dentro de su caja
  function addRadial(cx: number, cy: number, reach: number, shape: (d: number) => number) {
    const i0 = Math.max(0, Math.floor((cx - reach) / STEP));
    const i1 = Math.min(cols - 1, Math.ceil((cx + reach) / STEP));
    const j0 = Math.max(0, Math.floor((cy - reach) / STEP));
    const j1 = Math.min(rows - 1, Math.ceil((cy + reach) / STEP));
    for (let j = j0; j <= j1; j++) {
      for (let i = i0; i <= i1; i++) {
        const dx = i * STEP - cx;
        const dy = j * STEP - cy;
        field[j * cols + i] += shape(Math.sqrt(dx * dx + dy * dy));
      }
    }
  }

  // Marching squares: todas las curvas del campo en un solo trazado
  function contours() {
    const path = new Path2D();
    for (let j = 0; j < rows - 1; j++) {
      for (let i = 0; i < cols - 1; i++) {
        const a = field[j * cols + i]; // arriba-izquierda
        const b = field[j * cols + i + 1]; // arriba-derecha
        const c = field[(j + 1) * cols + i + 1]; // abajo-derecha
        const d = field[(j + 1) * cols + i]; // abajo-izquierda
        const lo = Math.ceil(Math.min(a, b, c, d) / SPACING);
        const hi = Math.floor(Math.max(a, b, c, d) / SPACING);
        if (hi < lo) continue;
        const x = i * STEP;
        const y = j * STEP;
        for (let k = lo; k <= hi; k++) {
          const level = k * SPACING;
          const code = (a > level ? 8 : 0) | (b > level ? 4 : 0) | (c > level ? 2 : 0) | (d > level ? 1 : 0);
          if (code === 0 || code === 15) continue;
          const top = () => [x + (STEP * (level - a)) / (b - a), y] as const;
          const right = () => [x + STEP, y + (STEP * (level - b)) / (c - b)] as const;
          const bottom = () => [x + (STEP * (level - d)) / (c - d), y + STEP] as const;
          const left = () => [x, y + (STEP * (level - a)) / (d - a)] as const;
          const seg = (p: readonly [number, number], q: readonly [number, number]) => {
            path.moveTo(p[0], p[1]);
            path.lineTo(q[0], q[1]);
          };
          switch (code) {
            case 1: case 14: seg(left(), bottom()); break;
            case 2: case 13: seg(bottom(), right()); break;
            case 3: case 12: seg(left(), right()); break;
            case 4: case 11: seg(top(), right()); break;
            case 6: case 9: seg(top(), bottom()); break;
            case 7: case 8: seg(left(), top()); break;
            case 5: seg(left(), top()); seg(bottom(), right()); break;
            case 10: seg(top(), right()); seg(left(), bottom()); break;
          }
        }
      }
    }
    return path;
  }

  function draw(now: number) {
    frame = 0;
    let animating = false;

    hill.x += (hill.tx - hill.x) * FOLLOW;
    hill.y += (hill.ty - hill.y) * FOLLOW;
    hill.amp += (hill.target - hill.amp) * 0.08;
    if (Math.abs(hill.tx - hill.x) > 0.3 || Math.abs(hill.ty - hill.y) > 0.3 || Math.abs(hill.target - hill.amp) > 0.004) {
      animating = true;
    } else {
      hill.amp = hill.target;
    }

    field.set(base);
    if (hill.amp > 0.001) {
      const lift = HILL_HEIGHT * hill.amp;
      addRadial(hill.x, hill.y, HILL_SIGMA * 3, (d) => lift * Math.exp(-(d * d) / (2 * HILL_SIGMA * HILL_SIGMA)));
    }

    const live: { x: number; y: number; r: number; p: number }[] = [];
    for (let n = ripples.length - 1; n >= 0; n--) {
      const p = (now - ripples[n].t) / RIPPLE_MS;
      if (p >= 1) {
        ripples.splice(n, 1);
        continue;
      }
      animating = true;
      const eased = 1 - Math.pow(1 - p, 3);
      const r = 20 + RIPPLE_REACH * eased;
      const strength = 0.32 * (1 - p) * (1 - p);
      live.push({ x: ripples[n].x, y: ripples[n].y, r, p });
      addRadial(ripples[n].x, ripples[n].y, r + RIPPLE_WIDTH * 3, (d) => strength * Math.exp(-((d - r) ** 2) / (RIPPLE_WIDTH * RIPPLE_WIDTH)));
    }

    const path = contours();
    ctx!.clearRect(0, 0, width, height);
    ctx!.lineWidth = 1;
    ctx!.lineCap = "round";
    ctx!.strokeStyle = lineColor;
    ctx!.stroke(path);

    // tinte azul alrededor de la colina y de cada onda
    if (hill.amp > 0.01) {
      const glow = ctx!.createRadialGradient(hill.x, hill.y, 0, hill.x, hill.y, GLOW_RADIUS);
      glow.addColorStop(0, withAlpha(brandColor, 0.7 * hill.amp));
      glow.addColorStop(0.55, withAlpha(brandColor, 0.25 * hill.amp));
      glow.addColorStop(1, withAlpha(brandColor, 0));
      ctx!.strokeStyle = glow;
      ctx!.stroke(path);
    }
    for (const { x, y, r, p } of live) {
      const ring = ctx!.createRadialGradient(x, y, Math.max(0, r - 70), x, y, r + 70);
      ring.addColorStop(0, withAlpha(brandColor, 0));
      ring.addColorStop(0.5, withAlpha(brandColor, 0.6 * (1 - p)));
      ring.addColorStop(1, withAlpha(brandColor, 0));
      ctx!.strokeStyle = ring;
      ctx!.stroke(path);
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
    if (hill.target === 0 && hill.amp < 0.01) {
      // al entrar, la colina nace donde está el cursor en vez de deslizarse desde lejos
      hill.x = x;
      hill.y = y;
    }
    hill.tx = x;
    hill.ty = y;
    hill.target = 1;
    request();
  }

  function onLeave() {
    hill.target = 0;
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
