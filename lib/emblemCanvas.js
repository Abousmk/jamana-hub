import { EMBLEM_CENTER, EMBLEM_FRAME, EMBLEM_LAYERS, EMBLEM_SIZE } from "@/lib/emblem";

/**
 * Draws the emblem as four solid pieces that can leave one at a time.
 * Every value is derived from the scene passed in, with no memory between
 * frames, so scrubbing backwards rebuilds the mark exactly.
 *
 * Offsets are in emblem units (the mark is 414 across). `depth` is how far the
 * piece travels toward the viewer (positive) or away (negative).
 */
const FLIGHTS = {
  crescent: {
    x: 150, y: -46, depth: 190, turn: 0.62, stretch: 0.2,
    pivot: [330, 210], sweep: [420, 30, 90, 400], wind: [1, -0.35],
  },
  ring: {
    x: -96, y: 26, depth: -300, turn: -1.35, stretch: 0.12,
    pivot: [213, 210], sweep: [60, 420, 190, 0], wind: [-0.55, -0.85],
  },
  stairsUp: {
    x: -120, y: -104, depth: 170, turn: -0.42, stretch: 0.16,
    pivot: [120, 130], sweep: [20, 210, 215, 30], wind: [-0.6, -0.8],
  },
  stairsDown: {
    x: -128, y: 84, depth: 90, turn: 0.4, stretch: 0.16,
    pivot: [70, 260], sweep: [120, 300, 20, 220], wind: [-1, -0.1],
  },
};

const ORDER = ["ring", "stairsUp", "stairsDown", "crescent", "figure"];
const FOCAL = 900;
/** Half-thickness of the pieces, in emblem units. Only visible once they turn. */
const THICKNESS = 15;

const clamp = (v) => Math.min(1, Math.max(0, v));
const smooth = (v) => {
  const t = clamp(v);
  return t * t * (3 - 2 * t);
};
const mix = (a, b, t) => a + (b - a) * t;

const GOLD = [200, 169, 81];
const PALE = [232, 217, 160];
const SHADE = [104, 84, 34];
const DUST_DAY = [156, 124, 44];
const rgba = ([r, g, b], a) => `rgba(${r | 0}, ${g | 0}, ${b | 0}, ${a.toFixed(3)})`;

function samplePoints(ctx, path, count, seed) {
  let s = seed;
  const random = () => {
    s = (s * 16807) % 2147483647;
    return s / 2147483647;
  };
  const points = [];
  for (let tries = 0; points.length < count && tries < count * 60; tries += 1) {
    const x = random() * EMBLEM_FRAME.width;
    const y = random() * EMBLEM_FRAME.height;
    if (ctx.isPointInPath(path, x, y)) {
      points.push({ x, y, a: random(), b: random(), c: random(), d: random() });
    }
  }
  return points;
}

export function createEmblem({ particles }) {
  const probe = document.createElement("canvas").getContext("2d");
  const pieces = {};
  Object.entries(EMBLEM_LAYERS).forEach(([name, list], i) => {
    const path = new Path2D(list.join(""));
    const flight = FLIGHTS[name];
    const share = name === "stairsDown" ? 0.45 : 1;
    let dust = [];
    if (flight) {
      const [x0, y0, x1, y1] = flight.sweep;
      const length = (x1 - x0) ** 2 + (y1 - y0) ** 2;
      dust = samplePoints(probe, path, Math.round(particles * share), 97 + i * 31).map((p) => ({
        ...p,
        // Where the point sits along the sweep: that is when it lets go.
        s: ((p.x - x0) * (x1 - x0) + (p.y - y0) * (y1 - y0)) / length,
      }));
    }
    pieces[name] = { path, flight, dust };
  });

  /**
   * scene: { x, y, size, yaw, pitch, gone: {piece: 0..1}, day: 0..1 }
   * x and y are the emblem's centre on the canvas, size its diameter.
   */
  return function draw(ctx, scene) {
    const { x, y, size, yaw, pitch, gone, day } = scene;
    const scale = size / EMBLEM_SIZE;
    if (scale < 0.004) return;

    ORDER.forEach((name) => {
      const { path, flight, dust } = pieces[name];
      const q = flight ? clamp(gone[name] || 0) : 0;
      if (q >= 1) return;

      const move = flight ? q * q * (1.6 - 0.6 * q) : 0;
      const z = flight ? flight.depth * move : 0;
      const zoom = FOCAL / (FOCAL - z);
      const turn = flight ? flight.turn * move : 0;
      const pieceYaw = yaw + (flight ? Math.sin(q * Math.PI * 0.8) * 0.55 * Math.sign(flight.x) : 0);
      const piecePitch = pitch + (flight ? Math.sin(q * Math.PI * 0.8) * -0.3 * Math.sign(flight.y) : 0);
      const [px, py] = flight ? flight.pivot : [EMBLEM_CENTER.x, EMBLEM_CENTER.y];
      const long = flight ? 1 + flight.stretch * move : 1;

      // Orthographic turn about two axes, then the in-plane roll and stretch.
      const cy = Math.cos(pieceYaw);
      const sy = Math.sin(pieceYaw);
      const cp = Math.cos(piecePitch);
      const sp = Math.sin(piecePitch);
      const cr = Math.cos(turn);
      const sr = Math.sin(turn);
      const k = scale * zoom;
      const a = k * long * cy * cr;
      const b = k * long * (cp * sr + sp * sy * cr);
      const c = (k * -cy * sr) / long;
      const d = (k * (cp * cr - sp * sy * sr)) / long;
      const ox = x + ((px - EMBLEM_CENTER.x) + (flight ? flight.x * move : 0)) * scale * mix(1, zoom, 0.6);
      const oy = y + ((py - EMBLEM_CENTER.y) + (flight ? flight.y * move : 0)) * scale * mix(1, zoom, 0.6);
      const depthX = k * sy;
      const depthY = k * -sp * cy;

      const fade = flight ? clamp((q - 0.16) / 0.66) : 0;
      const paint = (color, strength) => {
        if (!flight || fade <= 0) return rgba(color, strength);
        const [x0, y0, x1, y1] = flight.sweep;
        const gradient = ctx.createLinearGradient(x0, y0, x1, y1);
        const front = fade * 1.16 - 0.16;
        gradient.addColorStop(clamp(front), rgba(color, 0));
        gradient.addColorStop(clamp(front + 0.16), rgba(color, strength));
        return gradient;
      };

      if (fade < 1) {
        const edge = Math.hypot(depthX, depthY) * THICKNESS * 2;
        const slices = Math.min(14, Math.ceil(edge / 1.4));
        for (let i = slices; i >= 0; i -= 1) {
          const t = slices ? i / slices : 0;
          const back = t * THICKNESS * 2;
          ctx.save();
          ctx.transform(a, b, c, d, ox - depthX * back, oy - depthY * back);
          ctx.translate(-px, -py);
          ctx.fillStyle = i === 0 ? paint(GOLD, 1) : paint(mixColor(SHADE, GOLD, (1 - t) * 0.28), 1);
          ctx.fill(path);
          ctx.restore();
        }
      }

      if (!flight || q <= 0.16) return;

      // Gold dust: each grain lets go when the front passes it, then drifts.
      const front = fade * 1.16;
      const [wx, wy] = flight.wind;
      dust.forEach((g) => {
        const age = (front - g.s + (g.a - 0.5) * 0.12) / (0.34 + g.b * 0.5);
        if (age <= 0 || age >= 1) return;
        const lx = g.x - px;
        const ly = g.y - py;
        const drift = age ** 1.25 * (70 + g.c * 170) * scale;
        const swirl = Math.sin(age * 5 + g.d * 6.28) * 26 * age * scale;
        const gx = ox + a * lx + c * ly + wx * drift - wy * swirl;
        const gy = oy + b * lx + d * ly + wy * drift + wx * swirl;
        const strength = Math.min(1, age * 9) * (1 - age) ** 1.35;
        const r = (0.55 + g.c * 1.25) * Math.max(0.7, k * 0.75) * (1 + age * 0.4);
        ctx.fillStyle = rgba(mixColor(g.d > 0.6 ? PALE : GOLD, DUST_DAY, day), strength);
        ctx.fillRect(gx - r, gy - r, r * 2, r * 2);
      });
    });
  };
}

function mixColor(from, to, t) {
  return [mix(from[0], to[0], t), mix(from[1], to[1], t), mix(from[2], to[2], t)];
}

export { clamp, mix, smooth };
