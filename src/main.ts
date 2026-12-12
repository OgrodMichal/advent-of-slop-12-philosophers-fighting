// Deep Court: a debate brawl between philosophers. They say something "deep"; you pick the reply that refutes it.
import '@fontsource/press-start-2p';
import '@fontsource/vt323';
import './style.css';
import { OWL_WRONG, PHILOSOPHERS, SHALLOW, type Philosopher, type Statement } from './data';
import { isMuted, setMuted, sfx, unlockAudio } from './audio';
import { H, W, drawPortrait, drawStage, newStage, type Side, type Speaker } from './stage';

const app = document.querySelector<HTMLElement>('#app');
if (app === null) throw new Error('Missing #app in index.html');

app.innerHTML = `
<div class="game">
  <div class="stage">
    <canvas width="${W}" height="${H}" aria-label="Two pixel philosophers debating in front of an owl"></canvas>
    <div class="plate left" hidden><span class="pname"></span><span class="pips"></span></div>
    <div class="plate right" hidden><span class="pname"></span><span class="pips"></span></div>
    <div class="recall" hidden></div>
    <div class="shout" hidden></div>
    <button class="mute" type="button" aria-label="Sound on or off">♪ on</button>
  </div>
  <div class="panel">
    <div class="nametag"></div>
    <div class="text" aria-live="polite"></div>
    <div class="choices" hidden></div>
    <div class="more" hidden>▼</div>
  </div>
  <div class="overlay" hidden></div>
</div>`;

function el<T extends HTMLElement>(selector: string): T {
  const found = app!.querySelector<T>(selector);
  if (found === null) throw new Error(`Missing ${selector}`);
  return found;
}

const canvas = el<HTMLCanvasElement>('.stage canvas');
const ctx = canvas.getContext('2d')!;
const panel = el('.panel');
const nametag = el('.nametag');
const textEl = el('.text');
const choicesEl = el('.choices');
const moreEl = el('.more');
const recallEl = el('.recall');
const shoutEl = el('.shout');
const overlay = el('.overlay');
const muteBtn = el<HTMLButtonElement>('.mute');
const plates: Record<Side, HTMLElement> = { left: el('.plate.left'), right: el('.plate.right') };

/** `#shot` freezes the game on a fight, for the preview picture. */
const SHOT = location.hash.startsWith('#shot');

const stage = newStage();
const portraits: Array<{ canvas: HTMLCanvasElement; id: Philosopher['id'] }> = [];

function frame(t: number): void {
  drawStage(ctx, stage, t);
  for (const p of portraits) drawPortrait(p.canvas, p.id, t);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

const sleep = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, SHOT ? 0 : ms));

function shuffle<T>(items: readonly T[]): T[] {
  const a = [...items];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j]!, a[i]!];
  }
  return a;
}

function pick<T>(items: readonly T[]): T {
  return items[Math.floor(Math.random() * items.length)]!;
}

// One thing at a time waits for "next": a click on the dialogue, Space or Enter.
let onAdvance: (() => void) | null = null;
function advance(): void {
  unlockAudio();
  onAdvance?.();
}
panel.addEventListener('click', (e) => {
  if ((e.target as HTMLElement).closest('button') === null) advance();
});
el('.stage').addEventListener('click', (e) => {
  if ((e.target as HTMLElement).closest('button') === null) advance();
});
let onKeyChoice: ((n: number) => void) | null = null;
window.addEventListener('keydown', (e) => {
  if (e.key === ' ' || e.key === 'Enter') {
    if (document.activeElement instanceof HTMLButtonElement) return;
    e.preventDefault();
    advance();
  } else if (/^[1-9]$/.test(e.key)) {
    unlockAudio();
    onKeyChoice?.(Number(e.key));
  }
});

muteBtn.addEventListener('click', () => {
  unlockAudio();
  setMuted(!isMuted());
  muteBtn.textContent = isMuted() ? '♪ off' : '♪ on';
});

const OWL = 'Owl of Minerva';
const PITCH: Record<Exclude<Speaker, null>, number> = { left: 520, right: 330, owl: 760 };

interface Match {
  me: Philosopher;
  opp: Philosopher;
  pips: Record<Side, number>;
  max: Record<Side, number>;
}
let match: Match | null = null;

function renderPlates(): void {
  for (const side of ['left', 'right'] as const) {
    const plate = plates[side];
    if (match === null) {
      plate.hidden = true;
      continue;
    }
    plate.hidden = false;
    const who = side === 'left' ? match.me : match.opp;
    plate.querySelector('.pname')!.textContent = who.name;
    const pips = plate.querySelector('.pips')!;
    pips.replaceChildren();
    for (let i = 0; i < match.max[side]; i++) {
      const pip = document.createElement('span');
      pip.className = i < match.pips[side] ? 'pip on' : 'pip';
      pips.append(pip);
    }
    pips.setAttribute('aria-label', `Credibility ${match.pips[side]} of ${match.max[side]}`);
  }
}

function nameOf(speaker: Exclude<Speaker, null>): string {
  if (speaker === 'owl' || match === null) return OWL;
  return speaker === 'left' ? match.me.name : match.opp.name;
}

/** Types a line into the dialogue box and waits for "next". */
async function say(speaker: Exclude<Speaker, null>, line: string): Promise<void> {
  choicesEl.hidden = true;
  recallEl.hidden = true;
  textEl.hidden = false;
  nametag.textContent = nameOf(speaker);
  nametag.className = `nametag ${speaker}`;
  textEl.className = `text ${speaker}`;
  textEl.textContent = '';
  moreEl.hidden = true;
  if (SHOT) {
    textEl.textContent = line;
    return;
  }
  stage.talking = speaker;
  let skip = false;
  onAdvance = () => {
    skip = true;
  };
  for (let i = 0; i < line.length && !skip; i++) {
    const ch = line[i]!;
    textEl.textContent = line.slice(0, i + 1);
    if (ch !== ' ' && i % 2 === 0) sfx.blip(PITCH[speaker]);
    await sleep(/[.,!?]/.test(ch) ? 150 : 24);
  }
  textEl.textContent = line;
  stage.talking = null;
  moreEl.hidden = false;
  await new Promise<void>((resolve) => {
    onAdvance = resolve;
  });
  onAdvance = null;
  moreEl.hidden = true;
}

async function shout(side: Side, word: string): Promise<void> {
  shoutEl.textContent = word;
  shoutEl.className = `shout ${side}`;
  shoutEl.hidden = false;
  // Restart the animation
  shoutEl.style.animation = 'none';
  void shoutEl.offsetWidth;
  shoutEl.style.animation = '';
  stage.flashAt = performance.now();
  sfx.shout();
  await sleep(780);
  shoutEl.hidden = true;
}

interface Choice {
  text: string;
  right: boolean;
}

/** Shows the statement again above the stage, and the replies to pick from. */
function choose(statement: Statement, canThink: boolean, onThink: () => void): Promise<Choice> {
  const wrong = shuffle(SHALLOW).slice(0, 2);
  const options: Choice[] = shuffle([
    { text: statement.rebuttal, right: true },
    ...wrong.map((text) => ({ text, right: false })),
  ]);
  recallEl.textContent = `"${statement.deep}"`;
  recallEl.hidden = false;
  nametag.textContent = 'Your reply';
  nametag.className = 'nametag left';
  textEl.hidden = true;
  moreEl.hidden = true;
  choicesEl.replaceChildren();
  choicesEl.hidden = false;

  return new Promise<Choice>((resolve) => {
    const buttons: HTMLButtonElement[] = [];
    let picked = false;
    const done = (c: Choice) => {
      if (picked) return;
      picked = true;
      onKeyChoice = null;
      choicesEl.hidden = true;
      nametag.textContent = '';
      recallEl.hidden = true;
      sfx.select();
      resolve(c);
    };
    options.forEach((c, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      const key = document.createElement('b');
      key.textContent = String(i + 1);
      b.append(key, c.text);
      b.addEventListener('click', () => {
        unlockAudio();
        done(c);
      });
      buttons.push(b);
      choicesEl.append(b);
    });
    if (canThink) {
      const think = document.createElement('button');
      think.type = 'button';
      think.className = 'think';
      think.textContent = 'Think for a second (once per debate)';
      think.addEventListener('click', () => {
        unlockAudio();
        const i = options.findIndex((c, k) => !c.right && !buttons[k]!.classList.contains('gone'));
        if (i >= 0) buttons[i]!.classList.add('gone');
        think.classList.add('gone');
        sfx.blip(900);
        onThink();
      });
      choicesEl.append(think);
    }
    onKeyChoice = (n) => {
      const c = options[n - 1];
      const b = buttons[n - 1];
      if (c !== undefined && b !== undefined && !b.classList.contains('gone')) done(c);
    };
  });
}

function hit(side: Side): void {
  if (match === null) return;
  match.pips[side] = Math.max(0, match.pips[side] - 1);
  stage.hitAt[side] = performance.now();
  stage.cheerAt[side === 'left' ? 'right' : 'left'] = performance.now();
  renderPlates();
}

/** One debate. Resolves to true if the player wins it. */
async function debate(me: Philosopher, opp: Philosopher, round: number): Promise<boolean> {
  match = { me, opp, pips: { left: 2, right: 3 }, max: { left: 2, right: 3 } };
  stage.left = me.id;
  stage.right = opp.id;
  renderPlates();
  let canThink = true;

  await say('owl', `Debate ${round}. ${me.name} against ${opp.name}. They will say something deep. Pick the reply that actually refutes it. Hoo.`);
  await say('right', opp.intro);

  for (const statement of shuffle(opp.statements)) {
    await say('right', statement.deep);
    const choice = await choose(statement, canThink, () => {
      canThink = false;
    });
    await shout('left', 'ACTUALLY!');
    await say('left', choice.text);
    if (choice.right) {
      sfx.hit();
      hit('right');
      await say('owl', `Point to ${me.name}. ${statement.fact}`);
      if (match.pips.right === 0) {
        sfx.win();
        await say('right', opp.defeat);
        return true;
      }
    } else {
      sfx.wrong();
      await say('owl', pick(OWL_WRONG));
      await shout('right', 'SO DEEP!');
      sfx.hit();
      hit('left');
      await say('right', opp.gloat);
      if (match.pips.left === 0) {
        sfx.lose();
        await say('owl', `${me.name} is out of credibility. ${opp.name} wins by sounding deeper.`);
        return false;
      }
    }
  }
  // Not reachable with 2 against 3 over four statements, but the types do not know that.
  return match.pips.right === 0;
}

function showOverlay(build: (root: HTMLElement) => void): void {
  portraits.length = 0;
  overlay.replaceChildren();
  build(overlay);
  overlay.hidden = false;
}

function button(label: string): HTMLButtonElement {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'btn';
  b.textContent = label;
  return b;
}

function add(root: HTMLElement, tag: string, text: string, className = ''): HTMLElement {
  const node = document.createElement(tag);
  node.textContent = text;
  if (className !== '') node.className = className;
  root.append(node);
  return node;
}

function titleScreen(): Promise<void> {
  const [a, b] = shuffle(PHILOSOPHERS);
  match = null;
  renderPlates();
  stage.left = a!.id;
  stage.right = b!.id;
  nametag.textContent = '';
  textEl.textContent = '';
  choicesEl.hidden = true;
  recallEl.hidden = true;
  return new Promise((resolve) => {
    showOverlay((root) => {
      add(root, 'h1', 'DEEP COURT');
      add(root, 'h2', 'Philosophers fighting');
      add(root, 'p', 'Seven great minds have discovered inspirational quotes. Out-argue them before they out-deep you.');
      const start = button('Enter the agora');
      start.addEventListener('click', () => {
        unlockAudio();
        sfx.select();
        resolve();
      });
      root.append(start);
      add(root, 'p', 'Click or press Space to read on. Pick replies with 1, 2, 3.', 'small');
      start.focus();
    });
  });
}

function selectScreen(): Promise<Philosopher> {
  return new Promise((resolve) => {
    showOverlay((root) => {
      add(root, 'h2', 'Who are you today?');
      const grid = document.createElement('div');
      grid.className = 'roster';
      for (const p of PHILOSOPHERS) {
        const b = document.createElement('button');
        b.type = 'button';
        const c = document.createElement('canvas');
        c.width = 96;
        c.height = 66;
        portraits.push({ canvas: c, id: p.id });
        b.append(c);
        add(b, 'span', p.name, 'n');
        add(b, 'span', p.tagline, 't');
        b.addEventListener('click', () => {
          unlockAudio();
          sfx.select();
          resolve(p);
        });
        grid.append(b);
      }
      root.append(grid);
    });
  });
}

function endScreen(me: Philosopher, wins: number, total: number): Promise<void> {
  return new Promise((resolve) => {
    showOverlay((root) => {
      const all = wins === total;
      add(root, 'h1', all ? 'PHILOSOPHER KING' : 'OUT-DEEPED');
      add(root, 'h2', `${me.name} won ${wins} of ${total} debates`);
      add(
        root,
        'p',
        all
          ? '"The owl of Minerva spreads its wings only at dusk." Hegel wrote that. He was not invited, because nobody could refute a sentence they could not finish reading.'
          : wins === 0
            ? 'The crowd nods slowly at your opponent and shares the quote over a sunset photo.'
            : 'A decent run. Somewhere, a sunset photo with your opponent\'s quote on it is getting a lot of likes.',
      );
      const again = button('Debate again');
      again.addEventListener('click', () => {
        unlockAudio();
        sfx.select();
        resolve();
      });
      root.append(again);
      again.focus();
    });
  });
}

async function run(): Promise<void> {
  if (location.hash === '#shot-select') {
    void selectScreen();
    return;
  }
  if (SHOT) {
    const me = PHILOSOPHERS.find((p) => p.id === 'socrates')!;
    const opp = PHILOSOPHERS.find((p) => p.id === 'nietzsche')!;
    await debate(me, opp, 1);
    return;
  }
  for (;;) {
    await titleScreen();
    const me = await selectScreen();
    overlay.hidden = true;
    portraits.length = 0;
    const opponents = shuffle(PHILOSOPHERS.filter((p) => p.id !== me.id));
    let wins = 0;
    for (const opp of opponents) {
      const won = await debate(me, opp, wins + 1);
      if (!won) break;
      wins++;
    }
    await endScreen(me, wins, opponents.length);
  }
}

void run();
