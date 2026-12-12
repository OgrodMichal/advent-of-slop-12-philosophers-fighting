// The pixel stage: an agora at dusk, two debaters behind marble podiums, and an owl who judges.
import type { PhilosopherId } from './data';

export const W = 320;
export const H = 156;
/** Extra sky above the scene, where the statement is shown while the player picks a reply. */
const SKY = 16;
const CELL = 3; // one sprite pixel is 3 canvas pixels

export type Side = 'left' | 'right';
export type Speaker = Side | 'owl' | null;

export interface StageState {
  left: PhilosopherId | null;
  right: PhilosopherId | null;
  talking: Speaker;
  hitAt: Record<Side, number>;
  cheerAt: Record<Side, number>;
  flashAt: number;
}

export function newStage(): StageState {
  return { left: null, right: null, talking: null, hitAt: { left: -1e9, right: -1e9 }, cheerAt: { left: -1e9, right: -1e9 }, flashAt: -1e9 };
}

interface Look {
  skin: string;
  hair: string;
  robe: string;
  lip: string;
}

const LOOKS: Record<PhilosopherId, Look> = {
  socrates: { skin: '#e8b890', hair: '#f1efe8', robe: '#efe9d8', lip: '#9a5a48' },
  plato: { skin: '#e0b088', hair: '#4a4038', robe: '#3d5f8a', lip: '#8a4e40' },
  diogenes: { skin: '#c98f62', hair: '#6b6257', robe: '#7a5a3a', lip: '#7a4636' },
  descartes: { skin: '#edc9a8', hair: '#2b2018', robe: '#1c1c24', lip: '#a35f52' },
  kant: { skin: '#f0d2b8', hair: '#e9e6e0', robe: '#5a3d2e', lip: '#a8655a' },
  nietzsche: { skin: '#e6c4a4', hair: '#2a211c', robe: '#2b2b33', lip: '#8f5347' },
  camus: { skin: '#e2bd9b', hair: '#1e1a17', robe: '#b79c6e', lip: '#94574a' },
  beauvoir: { skin: '#eecdb2', hair: '#3a2418', robe: '#2f3f5a', lip: '#c0303a' },
  teen: { skin: '#f0d6c2', hair: '#14121a', robe: '#17171c', lip: '#a0605a' },
};

const STARS: Array<[number, number, number]> = [];
for (let i = 0; i < 46; i++) {
  // A fixed pseudo-random scatter, so the sky is the same on every load.
  const x = (i * 97 + 13) % W;
  const y = ((i * 53 + 7) % 66) - SKY;
  STARS.push([x, y, i % 5]);
}

function drawBackground(ctx: CanvasRenderingContext2D, t: number): void {
  ctx.fillStyle = '#1b1338';
  ctx.fillRect(0, -SKY, W, SKY);
  const bands = ['#1b1338', '#241a4a', '#33205c', '#4a2a6a', '#6a3570', '#8f4470', '#b8586a', '#dd7a5e', '#f0a060'];
  const bandH = 9;
  bands.forEach((c, i) => {
    ctx.fillStyle = c;
    ctx.fillRect(0, i * bandH, W, bandH);
  });
  ctx.fillStyle = '#f0a060';
  ctx.fillRect(0, bands.length * bandH, W, H);

  for (const [x, y, k] of STARS) {
    const tw = Math.sin(t / 600 + k * 1.7) > 0.2;
    ctx.fillStyle = tw ? '#fff6d8' : '#a895c8';
    ctx.fillRect(x, y, 1, 1);
  }
  // Moon
  ctx.fillStyle = '#fff3c4';
  ctx.fillRect(196, 16, 10, 10);
  ctx.fillRect(194, 18, 14, 6);
  ctx.fillRect(198, 14, 6, 14);
  ctx.fillStyle = '#33205c';
  ctx.fillRect(200, 15, 7, 8);

  // Far hill with a temple
  ctx.fillStyle = '#5a2f58';
  for (let x = 0; x < W; x += 2) {
    const h = 14 + Math.round(10 * Math.sin(x / 50) + 5 * Math.sin(x / 17 + 1));
    ctx.fillRect(x, 84 - h, 2, h + 10);
  }
  ctx.fillStyle = '#7a4268';
  ctx.fillRect(132, 52, 56, 3);
  ctx.fillRect(136, 48, 48, 4);
  ctx.fillRect(146, 44, 28, 4);
  ctx.fillRect(154, 41, 12, 3);
  for (let i = 0; i < 7; i++) ctx.fillRect(135 + i * 8, 55, 3, 14);
  ctx.fillRect(130, 69, 60, 3);

  // Framing columns
  for (const cx of [4, W - 22]) {
    ctx.fillStyle = '#d9d0c0';
    ctx.fillRect(cx, -SKY, 18, H);
    ctx.fillStyle = '#b9ae9c';
    for (let i = 0; i < 4; i++) ctx.fillRect(cx + 2 + i * 4, 6 - SKY, 1, H);
    ctx.fillStyle = '#efe8da';
    ctx.fillRect(cx - 3, -SKY, 24, 6);
    ctx.fillStyle = '#a89c88';
    ctx.fillRect(cx - 3, 6 - SKY, 24, 1);
  }

  // Floor
  ctx.fillStyle = '#cfc4b0';
  ctx.fillRect(0, 96, W, H - 96);
  ctx.fillStyle = '#b5a892';
  ctx.fillRect(0, 96, W, 2);
  ctx.fillStyle = '#c2b6a0';
  for (let y = 104; y < H; y += 10) ctx.fillRect(0, y, W, 1);
  for (let x = 0; x < W; x += 28) ctx.fillRect(x + (x % 56 === 0 ? 0 : 6), 98, 1, H);
}

function drawOwl(ctx: CanvasRenderingContext2D, t: number, talking: boolean): void {
  const cx = W / 2;
  // Pedestal
  ctx.fillStyle = '#e6dece';
  ctx.fillRect(cx - 9, 64, 18, 36);
  ctx.fillStyle = '#f4eee2';
  ctx.fillRect(cx - 13, 60, 26, 5);
  ctx.fillStyle = '#b9ae9c';
  ctx.fillRect(cx - 13, 65, 26, 1);
  ctx.fillRect(cx - 4, 68, 1, 30);
  ctx.fillRect(cx + 3, 68, 1, 30);
  ctx.fillStyle = '#f4eee2';
  ctx.fillRect(cx - 14, 98, 28, 5);

  const bob = talking ? Math.round(Math.sin(t / 70)) : 0;
  const y = 34 + bob;
  const p = (x: number, yy: number, w: number, h: number, c: string) => {
    ctx.fillStyle = c;
    ctx.fillRect(cx + x * 2, y + yy * 2, w * 2, h * 2);
  };
  p(-5, 2, 10, 11, '#7a5230');
  p(-6, 4, 12, 7, '#7a5230');
  p(-5, 0, 2, 2, '#7a5230');
  p(3, 0, 2, 2, '#7a5230');
  p(-3, 7, 6, 6, '#c9a573');
  p(-2, 8, 1, 1, '#7a5230');
  p(1, 9, 1, 1, '#7a5230');
  p(-1, 11, 1, 1, '#7a5230');
  const blink = Math.floor(t / 150) % 23 === 0;
  p(-5, 2, 4, 4, '#f6e7b0');
  p(1, 2, 4, 4, '#f6e7b0');
  if (blink) {
    p(-5, 4, 4, 1, '#3a2614');
    p(1, 4, 4, 1, '#3a2614');
  } else {
    p(-4, 3, 2, 2, '#1c120a');
    p(2, 3, 2, 2, '#1c120a');
  }
  p(-1, 5, 2, talking && Math.floor(t / 110) % 2 === 0 ? 3 : 2, '#e0902a');
  if (talking) {
    p(-8, 5 - (Math.floor(t / 140) % 2), 2, 5, '#5e3d22');
    p(6, 5 - (Math.floor(t / 140) % 2), 2, 5, '#5e3d22');
  }
  p(-3, 13, 2, 1, '#e0902a');
  p(1, 13, 2, 1, '#e0902a');
}

function drawPodium(ctx: CanvasRenderingContext2D, x: number): void {
  ctx.fillStyle = '#f4eee2';
  ctx.fillRect(x - 4, 94, 104, 6);
  ctx.fillStyle = '#b9ae9c';
  ctx.fillRect(x - 4, 100, 104, 1);
  ctx.fillStyle = '#e6dece';
  ctx.fillRect(x, 101, 96, 39);
  ctx.fillStyle = '#d2c8b4';
  ctx.fillRect(x, 101, 3, 39);
  ctx.fillRect(x + 93, 101, 3, 39);
  ctx.fillStyle = '#c4b8a2';
  ctx.fillRect(x + 8, 106, 80, 1);
  ctx.fillRect(x + 8, 134, 80, 1);
}

interface Pose {
  talking: boolean;
  hit: boolean;
  cheer: boolean;
}

function drawPhilosopher(ctx: CanvasRenderingContext2D, id: PhilosopherId, side: Side, t: number, pose: Pose): void {
  const look = LOOKS[id];
  const mirrored = side === 'right';
  const baseX = side === 'left' ? 39 : W - 39 - 26 * CELL;
  const shake = pose.hit ? Math.round(Math.sin(t / 22) * 3) : 0;
  const bob = pose.hit ? 2 : pose.cheer ? -Math.abs(Math.round(Math.sin(t / 90) * 3)) : Math.round(Math.sin(t / 420 + (mirrored ? 2 : 0)));
  const ox = baseX + shake;
  const oy = 10 + bob;
  // r() takes cells on a 26 by 30 grid, drawn facing right and mirrored for the right-hand debater.
  const r = (x: number, y: number, w: number, h: number, c: string) => {
    ctx.fillStyle = c;
    const gx = mirrored ? 26 - x - w : x;
    ctx.fillRect(ox + gx * CELL, oy + y * CELL, w * CELL, h * CELL);
  };
  const shade = 'rgba(0,0,0,0.18)';
  const mouthOpen = pose.hit || pose.cheer || (pose.talking && Math.floor(t / 95) % 2 === 0);
  const blink = !pose.hit && Math.floor(t / 130 + (mirrored ? 9 : 0)) % 29 === 0;

  // Body
  r(9, 17, 8, 1, look.robe);
  r(5, 18, 16, 1, look.robe);
  r(3, 19, 20, 11, look.robe);
  r(3, 19, 2, 11, shade);
  // Neck and head
  r(11, 15, 4, 3, look.skin);
  r(11, 16, 4, 1, shade);
  r(9, 5, 8, 11, look.skin);
  r(8, 6, 10, 9, look.skin);
  // Ear at the back, nose to the front
  r(8, 10, 1, 2, shade);
  r(15, 10, 1, 2, shade);
  // Eyes
  if (pose.hit) {
    r(10, 9, 3, 1, '#1c120a');
    r(14, 9, 3, 1, '#1c120a');
  } else if (blink) {
    r(11, 10, 2, 1, shade);
    r(15, 10, 2, 1, shade);
  } else {
    r(11, 9, 1, 2, '#1c120a');
    r(15, 9, 1, 2, '#1c120a');
  }
  const mouth = () => {
    if (mouthOpen) r(12, 13, 4, 2, '#3a1414');
    else r(12, 13, 4, 1, look.lip);
  };

  switch (id) {
    case 'socrates': {
      r(7, 7, 1, 5, look.hair);
      r(8, 5, 1, 3, look.hair);
      r(17, 6, 1, 3, look.hair);
      r(10, 8, 2, 1, look.hair);
      r(14, 8, 2, 1, look.hair);
      r(8, 12, 10, 5, look.hair);
      r(9, 17, 8, 2, look.hair);
      r(10, 19, 6, 1, look.hair);
      r(9, 15, 1, 3, '#d6d2c6');
      r(13, 16, 1, 3, '#d6d2c6');
      r(16, 15, 1, 2, '#d6d2c6');
      mouth();
      r(17, 18, 6, 4, look.skin); // bare shoulder
      r(6, 19, 1, 11, '#cfc7b0');
      r(10, 21, 1, 9, '#cfc7b0');
      r(14, 22, 1, 8, '#cfc7b0');
      break;
    }
    case 'plato': {
      r(7, 3, 12, 3, look.hair);
      r(7, 5, 2, 6, look.hair);
      r(17, 5, 2, 3, look.hair);
      r(8, 2, 2, 1, look.hair);
      r(12, 2, 2, 1, look.hair);
      r(16, 2, 1, 1, look.hair);
      r(7, 5, 12, 1, '#f4f4f4'); // fillet
      r(10, 8, 2, 1, look.hair);
      r(14, 8, 3, 1, look.hair);
      r(8, 12, 10, 4, look.hair);
      r(9, 16, 8, 2, look.hair);
      r(10, 18, 6, 1, look.hair);
      r(11, 15, 1, 3, '#63574c');
      r(15, 14, 1, 3, '#63574c');
      mouth();
      r(7, 20, 1, 10, '#2c4668');
      r(11, 22, 1, 8, '#2c4668');
      r(16, 21, 1, 9, '#2c4668');
      r(19, 19, 2, 2, '#e8c040');
      break;
    }
    case 'diogenes': {
      r(7, 3, 12, 3, look.hair);
      r(6, 5, 2, 7, look.hair);
      r(18, 5, 1, 4, look.hair);
      r(8, 2, 1, 1, look.hair);
      r(12, 2, 2, 1, look.hair);
      r(16, 2, 2, 1, look.hair);
      r(5, 8, 1, 2, look.hair);
      r(10, 6, 2, 1, look.hair);
      r(15, 6, 1, 1, look.hair);
      r(8, 12, 10, 4, look.hair);
      r(9, 16, 3, 1, look.hair);
      r(13, 16, 4, 1, look.hair);
      r(11, 17, 2, 1, look.hair);
      mouth();
      r(14, 18, 9, 5, look.skin); // rag over one shoulder only
      r(8, 20, 1, 10, '#5e452c');
      r(12, 23, 1, 7, '#5e452c');
      // Lantern
      const glow = Math.floor(t / 160) % 3 === 0 ? '#ffe9a0' : '#ffd24a';
      r(23, 9, 1, 3, '#3a2c20');
      r(22, 12, 3, 1, '#3a2c20');
      r(22, 13, 3, 3, glow);
      r(22, 16, 3, 1, '#3a2c20');
      r(21, 17, 3, 3, look.skin);
      break;
    }
    case 'descartes': {
      r(7, 3, 12, 3, look.hair);
      r(6, 5, 2, 15, look.hair);
      r(18, 5, 2, 14, look.hair);
      r(8, 6, 1, 2, look.hair);
      r(5, 12, 1, 6, look.hair);
      r(20, 11, 1, 6, look.hair);
      r(10, 8, 2, 1, look.hair);
      r(14, 8, 3, 1, look.hair);
      mouth();
      r(11, 12, 6, 1, look.hair);
      r(13, 15, 2, 1, look.hair);
      r(7, 17, 12, 2, '#f4f4f4');
      r(8, 19, 10, 1, '#f4f4f4');
      r(12, 17, 1, 3, '#cfcfd6');
      break;
    }
    case 'kant': {
      r(8, 3, 10, 2, look.hair);
      r(7, 4, 2, 3, look.hair);
      r(17, 4, 1, 2, look.hair);
      r(6, 6, 2, 3, look.hair);
      r(6, 10, 2, 2, look.hair);
      r(5, 13, 2, 2, look.hair);
      r(6, 9, 2, 1, '#c9c5bd');
      r(6, 12, 2, 1, '#c9c5bd');
      r(4, 15, 2, 1, '#1c1c24'); // ribbon
      r(10, 8, 2, 1, '#b7a99a');
      r(14, 8, 3, 1, '#b7a99a');
      mouth();
      r(11, 17, 4, 4, '#f4f4f4');
      r(12, 19, 2, 1, '#cfcfd6');
      r(9, 19, 1, 11, '#3f2a1f');
      r(16, 19, 1, 11, '#3f2a1f');
      r(12, 23, 1, 1, '#d9b34a');
      r(12, 26, 1, 1, '#d9b34a');
      break;
    }
    case 'nietzsche': {
      r(8, 3, 10, 3, look.hair);
      r(7, 4, 2, 5, look.hair);
      r(13, 2, 6, 2, look.hair);
      r(17, 4, 2, 2, look.hair);
      r(10, 8, 3, 1, look.hair);
      r(14, 8, 4, 1, look.hair);
      const drop = mouthOpen ? 1 : 0;
      if (mouthOpen) r(12, 13, 4, 2, '#3a1414');
      r(9, 12 + drop, 10, 2, look.hair);
      r(10, 14 + drop, 9, 1, look.hair);
      r(9, 14 + drop, 2, 2, look.hair);
      r(17, 14 + drop, 3, 2, look.hair);
      r(11, 17, 4, 3, '#f4f4f4');
      r(12, 18, 2, 5, '#6a2a2a');
      r(9, 18, 2, 6, '#3c3c46');
      r(15, 18, 2, 6, '#3c3c46');
      break;
    }
    case 'camus': {
      r(8, 3, 10, 3, look.hair);
      r(7, 4, 2, 4, look.hair);
      r(9, 6, 3, 1, look.hair);
      r(17, 4, 1, 2, look.hair);
      r(10, 8, 2, 1, look.hair);
      r(14, 8, 3, 1, look.hair);
      mouth();
      // Trench coat, collar up
      r(6, 14, 3, 5, look.robe);
      r(16, 15, 4, 4, look.robe);
      r(6, 14, 1, 5, '#8f7850');
      r(12, 18, 1, 12, '#8f7850');
      r(10, 22, 1, 1, '#4a3c24');
      r(14, 22, 1, 1, '#4a3c24');
      r(10, 26, 1, 1, '#4a3c24');
      r(14, 26, 1, 1, '#4a3c24');
      // Cigarette and smoke
      r(16, 13, 3, 1, '#f4f4f4');
      r(19, 13, 1, 1, Math.floor(t / 300) % 2 === 0 ? '#ff7a2a' : '#c9441a');
      const s = Math.floor(t / 220) % 6;
      r(20, 11 - s, 1, 1, 'rgba(255,255,255,0.55)');
      r(21 - (s % 2), 8 - s, 1, 1, 'rgba(255,255,255,0.3)');
      break;
    }
    case 'teen': {
      mouth();
      // Fringe over one eye, hood up, headphones round the neck
      r(6, 3, 14, 1, '#2a2a33');
      r(5, 4, 2, 13, '#2a2a33');
      r(19, 4, 1, 4, '#2a2a33');
      r(7, 3, 12, 3, look.hair);
      r(7, 5, 2, 8, look.hair);
      r(13, 6, 5, 2, look.hair);
      r(14, 8, 4, 2, look.hair);
      r(15, 10, 3, 1, look.hair);
      r(10, 8, 2, 1, look.hair);
      r(9, 16, 2, 3, '#c0303a');
      r(15, 16, 2, 3, '#c0303a');
      r(11, 19, 1, 5, '#e9e6e0');
      r(14, 19, 1, 5, '#e9e6e0');
      r(8, 24, 10, 1, '#2a2a33');
      // Phone
      r(20, 16, 3, 5, '#3a3a46');
      r(21, 17, 1, 3, Math.floor(t / 400) % 2 === 0 ? '#9fd8ff' : '#c9ecff');
      break;
    }
    case 'beauvoir': {
      r(7, 4, 12, 4, look.hair);
      r(7, 8, 1, 5, look.hair);
      r(18, 8, 1, 3, look.hair);
      r(7, 2, 12, 3, '#a33a3a'); // turban
      r(8, 1, 10, 1, '#a33a3a');
      r(11, 0, 4, 2, '#c24a4a');
      r(9, 3, 8, 1, '#8a2e2e');
      r(10, 8, 2, 1, look.hair);
      r(14, 8, 3, 1, look.hair);
      mouth();
      r(8, 12, 1, 2, '#e8c040'); // earring
      r(10, 17, 6, 2, look.skin);
      r(11, 19, 4, 1, look.skin);
      r(10, 18, 1, 1, '#e8c040');
      r(12, 19, 2, 1, '#e8c040');
      r(15, 18, 1, 1, '#e8c040');
      break;
    }
  }

  if (pose.hit) {
    // Sweat
    const d = Math.floor(t / 120) % 3;
    r(18, 6 + d, 1, 2, '#9fd8ff');
    r(6, 4 + d, 1, 2, '#9fd8ff');
  }
}

export function drawStage(ctx: CanvasRenderingContext2D, s: StageState, t: number): void {
  ctx.imageSmoothingEnabled = false;
  ctx.save();
  ctx.translate(0, SKY);
  drawBackground(ctx, t);
  drawOwl(ctx, t, s.talking === 'owl');
  for (const side of ['left', 'right'] as const) {
    const id = s[side];
    if (id === null) continue;
    drawPhilosopher(ctx, id, side, t, {
      talking: s.talking === side,
      hit: t - s.hitAt[side] < 700,
      cheer: t - s.cheerAt[side] < 900,
    });
    drawPodium(ctx, side === 'left' ? 30 : W - 30 - 96);
  }
  ctx.restore();
  const f = t - s.flashAt;
  if (f < 160) {
    ctx.fillStyle = `rgba(255,255,255,${0.75 * (1 - f / 160)})`;
    ctx.fillRect(0, 0, W, H);
  }
}

/** A portrait for the character select screen. */
export function drawPortrait(canvas: HTMLCanvasElement, id: PhilosopherId, t: number): void {
  const ctx = canvas.getContext('2d');
  if (ctx === null) return;
  ctx.imageSmoothingEnabled = false;
  ctx.fillStyle = '#33205c';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.save();
  ctx.translate(-39 + (canvas.width - 26 * CELL) / 2, -10 + 2);
  drawPhilosopher(ctx, id, 'left', t, { talking: false, hit: false, cheer: false });
  ctx.restore();
}
