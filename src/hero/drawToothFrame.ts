/**
 * Procedural, Apple-style "image sequence" frame painter.
 *
 * No images / video / 3D model are used yet: every frame of the hero
 * tooth reveal is drawn with Canvas 2D (gradients, bezier tooth path,
 * specular highlights, light sweep, glow and sparkles).
 *
 * `t` goes 0 -> 1 across the sequence:
 *   0.00 - 0.35  tooth materialises, small, three-quarter turn
 *   0.35 - 0.75  tooth rotates (simulated Y-rotation), grows, glow builds
 *   0.75 - 1.00  tooth settles front-facing, light sweep, gentle float
 *
 * Later, real frames can replace this painter without touching the
 * scroll / scrub logic — see `useFrameSequence`.
 */

export interface FrameSetConfig {
  id: 'desktop' | 'mobile';
  width: number;
  height: number;
  /** Number of frames in the sequence (Apple-style scrub). */
  frames: number;
}

/** Separate frame sets per orientation, generated at exact sizes. */
export const FRAME_SETS: Record<'desktop' | 'mobile', FrameSetConfig> = {
  desktop: { id: 'desktop', width: 1280, height: 720, frames: 180 },
  mobile: { id: 'mobile', width: 720, height: 1280, frames: 180 },
};

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

const easeInOutCubic = (x: number) =>
  x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
const easeOutCubic = (x: number) => 1 - Math.pow(1 - x, 3);

/** Deterministic pseudo-random number in [0,1) from a seed. */
function seeded(seed: number): number {
  const v = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return v - Math.floor(v);
}

/** Molar tooth path in local coordinates. Caller sets the transform; `s` is the unit size. */
function traceToothPath(ctx: CanvasRenderingContext2D, s: number) {
  ctx.beginPath();
  ctx.moveTo(-0.38 * s, -0.42 * s);
  // Top crown edge (gentle centre dip)
  ctx.bezierCurveTo(-0.24 * s, -0.56 * s, -0.07 * s, -0.57 * s, 0, -0.52 * s);
  ctx.bezierCurveTo(0.07 * s, -0.57 * s, 0.24 * s, -0.56 * s, 0.38 * s, -0.42 * s);
  // Right crown bulge
  ctx.bezierCurveTo(0.5 * s, -0.28 * s, 0.5 * s, -0.08 * s, 0.46 * s, 0.06 * s);
  // Right side tapering into right root
  ctx.bezierCurveTo(0.43 * s, 0.2 * s, 0.44 * s, 0.32 * s, 0.42 * s, 0.44 * s);
  ctx.bezierCurveTo(0.4 * s, 0.54 * s, 0.34 * s, 0.6 * s, 0.27 * s, 0.58 * s);
  // Right root inner edge up to the centre notch
  ctx.bezierCurveTo(0.21 * s, 0.54 * s, 0.2 * s, 0.34 * s, 0.13 * s, 0.22 * s);
  ctx.bezierCurveTo(0.07 * s, 0.12 * s, 0.03 * s, 0.2 * s, 0, 0.24 * s);
  // Centre notch down to left root inner edge
  ctx.bezierCurveTo(-0.03 * s, 0.2 * s, -0.07 * s, 0.12 * s, -0.13 * s, 0.22 * s);
  ctx.bezierCurveTo(-0.2 * s, 0.34 * s, -0.21 * s, 0.54 * s, -0.27 * s, 0.58 * s);
  // Left root bottom + outer edge
  ctx.bezierCurveTo(-0.34 * s, 0.6 * s, -0.4 * s, 0.54 * s, -0.42 * s, 0.44 * s);
  ctx.bezierCurveTo(-0.44 * s, 0.32 * s, -0.43 * s, 0.2 * s, -0.46 * s, 0.06 * s);
  // Left crown bulge back to start
  ctx.bezierCurveTo(-0.5 * s, -0.08 * s, -0.5 * s, -0.28 * s, -0.38 * s, -0.42 * s);
  ctx.closePath();
}

export function drawToothFrame(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  t: number,
): void {
  const portrait = height > width;
  const reveal = easeOutCubic(smoothstep(0, 0.6, t));
  const grow = easeInOutCubic(smoothstep(0, 0.85, t));

  // --- Tooth motion -------------------------------------------------------
  const angle = lerp(-2.6, Math.PI * 4 - 0.32, easeInOutCubic(t)); // ~2 full turns, ends 3/4 facing
  const cosA = Math.cos(angle);
  const sinA = Math.sin(angle);
  const widthFactor = 0.2 + 0.8 * Math.abs(cosA); // simulated Y-rotation squeeze
  const scaleBase = lerp(0.52, 1.06, grow) * (1 + 0.02 * Math.sin(t * Math.PI * 2) * (1 - t));
  const tilt = lerp(-0.1, 0.02, t);
  const bob = Math.sin(t * Math.PI * 4) * (1 - t) * height * 0.012 + Math.sin(t * Math.PI * 2) * height * 0.006;

  const cx = portrait ? width * 0.5 : width * 0.585;
  const cy = (portrait ? height * 0.375 : height * 0.45) + (1 - reveal) * height * 0.05 + bob;
  const s = (portrait ? width * 0.6 : Math.min(width * 0.34, height * 0.66)) * scaleBase;
  const effW = Math.max(s * widthFactor, s * 0.2);
  const glowPulse = 0.11 + 0.22 * smoothstep(0.25, 0.9, t) + 0.02 * Math.sin(t * Math.PI * 6);

  // --- Background ---------------------------------------------------------
  const bg = ctx.createLinearGradient(0, 0, width * 0.3, height);
  bg.addColorStop(0, '#08294d');
  bg.addColorStop(0.45, '#0a3a68');
  bg.addColorStop(1, '#041a33');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, width, height);

  // Centre halo behind the tooth
  const halo = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.max(width, height) * 0.55);
  halo.addColorStop(0, `rgba(96, 191, 255, ${glowPulse})`);
  halo.addColorStop(0.45, `rgba(48, 130, 210, ${glowPulse * 0.45})`);
  halo.addColorStop(1, 'rgba(48, 130, 210, 0)');
  ctx.fillStyle = halo;
  ctx.fillRect(0, 0, width, height);

  // Drifting bokeh dots (deterministic, slowly twinkling)
  for (let i = 0; i < 26; i++) {
    const bx = seeded(i * 3 + 1) * width + Math.sin(t * 5 + i * 1.7) * width * 0.012;
    const by = seeded(i * 3 + 2) * height - ((t * height * 0.05 + i * 13) % (height * 0.2));
    const br = (0.25 + seeded(i * 3 + 3) * 1.6) * (width / 1280) * 10;
    const baseA = 0.03 + seeded(i * 7 + 1) * 0.08;
    const tw = 0.65 + 0.35 * Math.sin(t * Math.PI * 4 + i * 2.3);
    ctx.globalAlpha = baseA * tw * (0.4 + 0.6 * reveal);
    ctx.fillStyle = i % 3 === 0 ? '#bfe9ff' : '#7cc4ff';
    ctx.beginPath();
    ctx.arc(bx, by, Math.max(br, 1.2), 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  // --- Orbit sparkles behind tooth ---------------------------------------
  const orbitR = effW * 0.85 + s * 0.12;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(-0.28);
  ctx.scale(1, 0.42);
  ctx.strokeStyle = `rgba(125, 205, 255, ${0.1 + 0.22 * reveal})`;
  ctx.lineWidth = Math.max(1.5, width / 900);
  ctx.beginPath();
  const orbitStart = t * Math.PI * 3;
  ctx.arc(0, 0, orbitR, orbitStart, orbitStart + Math.PI * 1.15);
  ctx.stroke();
  ctx.restore();

  // --- Floor shadow / reflection -----------------------------------------
  ctx.save();
  ctx.translate(cx, cy + s * 0.72);
  ctx.scale(1, 0.26);
  const shadow = ctx.createRadialGradient(0, 0, 0, 0, 0, effW * 0.75);
  shadow.addColorStop(0, `rgba(1, 6, 16, ${0.32 + 0.25 * reveal})`);
  shadow.addColorStop(1, 'rgba(1, 6, 16, 0)');
  ctx.fillStyle = shadow;
  ctx.beginPath();
  ctx.arc(0, 0, effW * 0.75, 0, Math.PI * 2);
  ctx.fill();
  const refl = ctx.createRadialGradient(0, 0, 0, 0, 0, effW * 0.5);
  refl.addColorStop(0, `rgba(110, 200, 255, ${0.08 + 0.12 * reveal})`);
  refl.addColorStop(1, 'rgba(110, 200, 255, 0)');
  ctx.fillStyle = refl;
  ctx.beginPath();
  ctx.arc(0, 0, effW * 0.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // --- The tooth ----------------------------------------------------------
  ctx.save();
  ctx.globalAlpha = 0.25 + 0.75 * smoothstep(0, 0.4, t);
  ctx.translate(cx, cy);
  ctx.rotate(tilt);
  ctx.scale(widthFactor, 1);

  // Soft outer glow pass (stroke the silhouette large + faint)
  traceToothPath(ctx, s);
  ctx.strokeStyle = `rgba(140, 215, 255, ${0.18 + 0.3 * reveal})`;
  ctx.lineWidth = s * 0.05;
  ctx.stroke();

  // Body fill
  traceToothPath(ctx, s);
  const body = ctx.createLinearGradient(-s * 0.2, -s * 0.58, s * 0.22, s * 0.62);
  body.addColorStop(0, '#ffffff');
  body.addColorStop(0.28, '#f2faff');
  body.addColorStop(0.52, '#dcefff');
  body.addColorStop(0.8, '#a9cce8');
  body.addColorStop(1, '#6fa8d2');
  ctx.fillStyle = body;
  ctx.fill();

  // Shading + light inside the silhouette
  traceToothPath(ctx, s);
  ctx.clip();

  // Side shading that follows the simulated rotation
  const lightSide = 0.5 + 0.5 * sinA; // highlight swings across as it turns
  const sideShade = ctx.createLinearGradient(-s * 0.5, 0, s * 0.5, 0);
  const backAlpha = 0.05 + 0.16 * (1 - Math.abs(cosA));
  sideShade.addColorStop(0, `rgba(255,255,255,${0.16 * lightSide})`);
  sideShade.addColorStop(0.5, 'rgba(255,255,255,0)');
  sideShade.addColorStop(1, `rgba(10, 60, 110, ${backAlpha + 0.08 * (1 - lightSide)})`);
  ctx.fillStyle = sideShade;
  ctx.fillRect(-s * 0.55, -s * 0.65, s * 1.1, s * 1.35);

  // Bottom root shading
  const rootShade = ctx.createLinearGradient(0, s * 0.05, 0, s * 0.62);
  rootShade.addColorStop(0, 'rgba(90, 150, 200, 0)');
  rootShade.addColorStop(1, 'rgba(90, 150, 200, 0.28)');
  ctx.fillStyle = rootShade;
  ctx.fillRect(-s * 0.55, -s * 0.65, s * 1.1, s * 1.35);

  // Specular highlight (elongated, top-left, moves with rotation)
  const specX = (-0.2 + lightSide * 0.22) * s;
  ctx.save();
  ctx.translate(specX, -0.24 * s);
  ctx.rotate(-0.32);
  ctx.scale(1, 2.4);
  const spec = ctx.createRadialGradient(0, 0, 0, 0, 0, s * 0.09);
  spec.addColorStop(0, `rgba(255,255,255,${0.75 + 0.2 * Math.abs(cosA)})`);
  spec.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = spec;
  ctx.beginPath();
  ctx.arc(0, 0, s * 0.09, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Small bright dot highlight
  ctx.save();
  ctx.translate(specX - s * 0.06, -0.38 * s);
  const dot = ctx.createRadialGradient(0, 0, 0, 0, 0, s * 0.035);
  dot.addColorStop(0, 'rgba(255,255,255,0.95)');
  dot.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = dot;
  ctx.beginPath();
  ctx.arc(0, 0, s * 0.035, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Light sweep across the crown (late in the sequence)
  const sweep = smoothstep(0.5, 0.92, t);
  if (sweep > 0 && sweep < 1) {
    const sweepX = lerp(-s * 0.75, s * 0.75, sweep);
    const sweepGrad = ctx.createLinearGradient(sweepX - s * 0.22, 0, sweepX + s * 0.22, 0);
    sweepGrad.addColorStop(0, 'rgba(255,255,255,0)');
    sweepGrad.addColorStop(0.5, 'rgba(255,255,255,0.34)');
    sweepGrad.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = sweepGrad;
    ctx.fillRect(sweepX - s * 0.22, -s * 0.65, s * 0.44, s * 1.35);
  }

  ctx.restore(); // un-clip (clip was inside this save block)

  // Crisp rim light outline
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(tilt);
  ctx.scale(widthFactor, 1);
  traceToothPath(ctx, s);
  ctx.strokeStyle = 'rgba(255,255,255,0.7)';
  ctx.lineWidth = Math.max(1.2, s * 0.012);
  ctx.stroke();
  ctx.restore();

  // --- Front sparkles -----------------------------------------------------
  for (let i = 0; i < 12; i++) {
    const ang = seeded(i * 5 + 11) * Math.PI * 2 + t * 1.5;
    const dist = effW * (0.55 + seeded(i * 5 + 12) * 0.55);
    const sx = cx + Math.cos(ang) * dist;
    const sy = cy + Math.sin(ang) * dist * 0.8;
    const tw = Math.max(0, Math.sin(t * Math.PI * 6 + i * 2.1));
    const len = (3 + seeded(i * 5 + 13) * 7) * (width / 1280) * tw * reveal;
    if (len < 0.6) continue;
    ctx.strokeStyle = `rgba(210, 240, 255, ${0.75 * tw * reveal})`;
    ctx.lineWidth = Math.max(1, width / 1100);
    ctx.beginPath();
    ctx.moveTo(sx - len, sy);
    ctx.lineTo(sx + len, sy);
    ctx.moveTo(sx, sy - len);
    ctx.lineTo(sx, sy + len);
    ctx.stroke();
  }

  // --- Vignette -----------------------------------------------------------
  const vig = ctx.createRadialGradient(
    width / 2,
    height / 2,
    Math.min(width, height) * 0.35,
    width / 2,
    height / 2,
    Math.max(width, height) * 0.78,
  );
  vig.addColorStop(0, 'rgba(2, 10, 24, 0)');
  vig.addColorStop(1, 'rgba(2, 10, 24, 0.5)');
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, width, height);
}
