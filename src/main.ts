// Deep Court: a debate tournament between philosophers. They say something "deep"; you press them with your own
// philosopher's method and then pick the reply that refutes it.
import '@fontsource/press-start-2p';
import '@fontsource/vt323';
import './style.css';
import { ABILITY_TEXT, BOSS, OWL_WRONG, PHILOSOPHERS, type Philosopher, type Statement } from './data';
import { CROWD, MORE, MORE_OWL_WRONG } from './more';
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

/** `#shot` freezes the game on a fight, for the preview picture. `#shot-press`, `#shot-boss`, `#shot-select` and `#shot-bracket` do the same for those screens. */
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

/** Everything that could otherwise be said twice in one tournament is dealt from these, once. */
interface Decks {
  press: string[];
  pose: string[];
  owl: string[];
  crowd: string[];
}

function newDecks(me: Philosopher): Decks {
  return {
    press: shuffle([...me.press, ...MORE[me.id].press]),
    pose: shuffle([...me.pose, ...MORE[me.id].pose]),
    owl: shuffle([...OWL_WRONG, ...MORE_OWL_WRONG]),
    crowd: shuffle(CROWD),
  };
}

/** The next unused line. The decks are sized for the longest possible tournament, so they do not run out. */
function draw(deck: string[]): string {
  return deck.shift() ?? '...';
}

function pick<T>(items: readonly T[]): T {
  return items[Math.floor(Math.random() * items.length)]!;
}

/** Puts the statement's key words into a philosopher's line. */
function fill(template: string, statement: Statement): string {
  return template.replaceAll('{k}', statement.key);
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

/** What the player can still strike out with their ability, if it is that kind. */
interface Eliminate {
  name: string;
  available: () => boolean;
  use: () => void;
}

/** Shows the opponent's last line above the stage, and the replies to pick from. */
function choose(heard: string, label: string, options: Choice[], eliminate: Eliminate | null): Promise<Choice> {
  recallEl.textContent = `"${heard}"`;
  recallEl.hidden = false;
  nametag.textContent = label;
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
    if (eliminate !== null && eliminate.available()) {
      const think = document.createElement('button');
      think.type = 'button';
      think.className = 'think';
      think.textContent = `${eliminate.name}: strike one out`;
      think.addEventListener('click', () => {
        unlockAudio();
        const i = options.findIndex((c, k) => !c.right && !buttons[k]!.classList.contains('gone'));
        if (i >= 0) buttons[i]!.classList.add('gone');
        think.classList.add('gone');
        sfx.blip(900);
        eliminate.use();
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

function hit(side: Side, pips = 1): void {
  if (match === null) return;
  match.pips[side] = Math.max(0, match.pips[side] - pips);
  stage.hitAt[side] = performance.now();
  stage.cheerAt[side === 'left' ? 'right' : 'left'] = performance.now();
  renderPlates();
}

const ROUNDS = ['Quarterfinal', 'Semifinal', 'Final'] as const;
const ROUND_RULES = [
  'Four points each, said once. Pick the reply that actually refutes it. A slip costs you credibility; a rebuttal that lands wins one back.',
  'They will not fold at once any more. Press them with your own method first, then refute.',
  'A finalist wriggles twice. Press, press again, and only then refute.',
] as const;

/**
 * One debate. `round` is 0 for the quarterfinal: every later round adds one exchange of pressing and dodging before
 * the rebuttal. Resolves to true if the player wins.
 */
async function debate(me: Philosopher, opp: Philosopher, round: number, decks: Decks): Promise<boolean> {
  match = { me, opp, pips: { left: 3, right: 3 }, max: { left: 3, right: 3 } };
  stage.left = me.id;
  stage.right = opp.id;
  renderPlates();
  let abilityLeft = true;
  const ability = me.ability;
  const eliminate: Eliminate | null =
    ability.kind === 'eliminate'
      ? {
          name: ability.name,
          available: () => abilityLeft,
          use: () => {
            abilityLeft = false;
          },
        }
      : null;

  const dodges = shuffle([...opp.dodge, ...MORE[opp.id].dodge]);
  const gloats = [opp.gloat, ...shuffle(MORE[opp.id].gloat)];

  /** A wrong reply: the owl sighs, the opponent out-deeps the player. True if the player is out. */
  const slip = async (): Promise<boolean> => {
    sfx.wrong();
    await say('owl', draw(decks.owl));
    await shout('right', 'SO DEEP!');
    if (ability.kind === 'shrug' && abilityLeft) {
      abilityLeft = false;
      await say('owl', `${me.name} does not even blink at ${opp.name}. ${ability.name}: the first slip costs nothing.`);
      return false;
    }
    sfx.hit();
    hit('left');
    await say('right', draw(gloats));
    if (match!.pips.left > 0) return false;
    sfx.lose();
    await say('owl', `${me.name} is out of credibility. ${opp.name} wins by sounding deeper.`);
    return true;
  };

  if (opp.id === BOSS.id) await say('owl', 'A change to the programme. The other finalist read his posts and withdrew. Taking the podium: Kai, who is 14 and has read half a Wikipedia page.');
  await say('owl', `${ROUNDS[round]}: ${me.name} against ${opp.name}. ${ROUND_RULES[round]} Hoo.`);
  await say('right', opp.intro);

  // Every statement is said once, whether the player refutes it or slips on it.
  for (const statement of shuffle(opp.statements)) {
    await say('right', statement.deep);
    let heard = statement.deep;
    let dropped = false;

    // Pressing: the player's own method against the opponent's dodges.
    for (let step = 0; step < round && !dropped; step++) {
      const options = shuffle<Choice>([
        { text: fill(draw(decks.press), statement), right: true },
        { text: fill(draw(decks.pose), statement), right: false },
        { text: fill(draw(decks.pose), statement), right: false },
      ]);
      const choice = await choose(heard, `Press them (${step + 1} of ${round})`, options, eliminate);
      await shout('left', 'HOLD ON!');
      await say('left', choice.text);
      if (choice.right) {
        stage.hitAt.right = performance.now();
        sfx.blip(240);
        heard = fill(draw(dodges), statement);
        await say('right', heard);
      } else {
        if (await slip()) return false;
        dropped = true;
      }
    }
    if (dropped) continue;

    const options = shuffle<Choice>([
      { text: statement.replies[me.id] ?? statement.rebuttal, right: true },
      ...statement.shallow.map((text) => ({ text, right: false })),
    ]);
    const choice = await choose(heard, 'Your rebuttal', options, eliminate);
    await shout('left', 'ACTUALLY!');
    await say('left', choice.text);
    if (choice.right) {
      const twice = ability.kind === 'double' && abilityLeft;
      if (twice) abilityLeft = false;
      sfx.hit();
      hit('right', twice ? 2 : 1);
      // A rebuttal that lands wins the crowd back.
      const regained = match.pips.left < match.max.left;
      if (regained) {
        match.pips.left++;
        renderPlates();
      }
      const points = twice ? `That one counts twice against ${opp.name}: ${ability.name}. ` : '';
      await say('owl', `${points}${statement.fact}${regained ? ` ${draw(decks.crowd)}` : ''}`);
      if (match.pips.right === 0) {
        sfx.win();
        await say('right', opp.defeat);
        return true;
      }
    } else if (await slip()) return false;
  }

  // Nothing left to say: the owl counts what is left of each side's credibility. Level goes to the player, who
  // still has replies.
  const { left, right } = match.pips;
  if (left >= right) {
    sfx.win();
    await say('owl', `${opp.name} has run out of deep things to say. On credibility it is ${left} to ${right}: ${me.name} goes through.`);
    await say('right', opp.defeat);
    return true;
  }
  sfx.lose();
  await say('owl', `${opp.name} has run out of deep things to say, and is still ahead on credibility, ${right} to ${left}. ${opp.name} wins.`);
  return false;
}

/** However the final went, Kai ends it his way. */
async function drama(me: Philosopher, won: boolean): Promise<void> {
  await shout('right', 'WHATEVER!');
  await say('right', won ? "This whole tournament is cringe. You're all NPCs. I'm the main character." : "See? I knew I'd win. Winning is meaningless anyway. Trophies are for sheep.");
  await say('right', "...Nobody clapped. Nobody EVER claps. I'm deleting my account.");
  stage.hitAt.right = performance.now();
  await say('right', "I DIDN'T ASK TO BE BORN!");
  stage.right = null;
  plates.right.hidden = true;
  stage.flashAt = performance.now();
  sfx.hit();
  await say('owl', 'He has left the agora, and the group chat. Sophocles wrote: "Not to be born is, beyond all estimation, best." He was about ninety at the time.');
  await say('owl', won ? `The title goes to ${me.name}. Hoo.` : `He won, technically. He also left, so the title goes to ${me.name} anyway. Hoo.`);
}

interface Tie {
  a: Philosopher;
  b: Philosopher;
  winner: Philosopher | null;
}

function showOverlay(build: (root: HTMLElement) => void): void {
  portraits.length = 0;
  nametag.textContent = '';
  textEl.textContent = '';
  moreEl.hidden = true;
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

/** Draws the three rounds side by side; rounds not drawn yet show question marks. */
function renderBracket(root: HTMLElement, rounds: Tie[][], me: Philosopher): void {
  const bracket = document.createElement('div');
  bracket.className = 'bracket';
  ROUNDS.forEach((title, r) => {
    const col = document.createElement('div');
    col.className = 'col';
    add(col, 'span', title, 'rt');
    const ties = document.createElement('div');
    ties.className = 'ties';
    const count = 4 >> r;
    for (let i = 0; i < count; i++) {
      const tie = rounds[r]?.[i];
      const box = document.createElement('div');
      box.className = 'tie';
      for (const who of tie === undefined ? [null, null] : [tie.a, tie.b]) {
        const row = add(box, 'span', who === null ? '?' : who.name);
        if (who !== null && who.id === me.id) row.classList.add('me');
        if (who !== null && tie !== undefined && tie.winner !== null) row.classList.add(tie.winner.id === who.id ? 'won' : 'lost');
      }
      ties.append(box);
    }
    col.append(ties);
    bracket.append(col);
  });
  root.append(bracket);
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
      add(root, 'p', "Eight great minds have discovered inspirational quotes. Out-argue three of them, in your own philosopher's way, before they out-deep you.");
      const start = button('Enter the agora');
      start.addEventListener('click', () => {
        unlockAudio();
        sfx.select();
        resolve();
      });
      root.append(start);
      add(root, 'p', 'Click or press Space to read on. Pick replies with 1, 2, 3. Every rebuttal that lands wins back one credibility. Nobody says the same thing twice.', 'small');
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
        add(b, 'span', `${p.ability.name}: ${ABILITY_TEXT[p.ability.kind]}`, 'a');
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

function bracketScreen(rounds: Tie[][], me: Philosopher, opp: Philosopher, round: number): Promise<void> {
  return new Promise((resolve) => {
    showOverlay((root) => {
      add(root, 'h2', round === 0 ? 'The draw' : `Through to the ${ROUNDS[round]!.toLowerCase()}`);
      renderBracket(root, rounds, me);
      if (opp.id === BOSS.id) add(root, 'p', 'Your fellow finalist has withdrawn. Someone called Kai has taken the place.', 'small');
      const rule = round === 0 ? 'One reply per point.' : round === 1 ? 'One press, then the rebuttal.' : 'Two presses, then the rebuttal.';
      add(root, 'p', `${ROUNDS[round]}: ${me.name} against ${opp.name}. ${rule}`, 'small');
      const go = button('Debate');
      go.addEventListener('click', () => {
        unlockAudio();
        sfx.select();
        resolve();
      });
      root.append(go);
      go.focus();
    });
  });
}

function endScreen(rounds: Tie[][], me: Philosopher, wins: number, walkover: boolean): Promise<void> {
  return new Promise((resolve) => {
    showOverlay((root) => {
      const all = wins === ROUNDS.length || walkover;
      add(root, 'h1', walkover ? 'KING BY DRAMA' : all ? 'PHILOSOPHER KING' : 'OUT-DEEPED', 'sm');
      add(
        root,
        'h2',
        walkover ? `${me.name} lost the final and got the title anyway` : all ? `${me.name} wins the tournament` : `${me.name} went out in the ${ROUNDS[wins]!.toLowerCase()}`,
      );
      renderBracket(root, rounds, me);
      add(
        root,
        'p',
        all
          ? '"The owl of Minerva spreads its wings only at dusk." Hegel wrote that. He was not invited: nobody could refute a sentence they could not finish reading.'
          : "Somewhere, a sunset photo with your opponent's quote on it is getting a lot of likes.",
        'small',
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

function pairUp(players: Philosopher[]): Tie[] {
  const ties: Tie[] = [];
  for (let i = 0; i < players.length; i += 2) ties.push({ a: players[i]!, b: players[i + 1]!, winner: null });
  return ties;
}

async function tournament(me: Philosopher): Promise<void> {
  let alive = shuffle(PHILOSOPHERS);
  const rounds: Tie[][] = [];
  let wins = 0;
  let walkover = false;
  const decks = newDecks(me);
  for (let round = 0; round < ROUNDS.length; round++) {
    // The final is never the one the bracket promised.
    const last = round === ROUNDS.length - 1;
    const ties = last ? [{ a: me, b: BOSS, winner: null }] : pairUp(alive);
    rounds.push(ties);
    const mine = ties.find((t) => t.a.id === me.id || t.b.id === me.id)!;
    const opp = mine.a.id === me.id ? mine.b : mine.a;
    await bracketScreen(rounds, me, opp, round);
    overlay.hidden = true;
    const won = await debate(me, opp, round, decks);
    mine.winner = won ? me : opp;
    // The other debates happen off stage.
    for (const t of ties) t.winner ??= pick([t.a, t.b]);
    if (last) {
      await drama(me, won);
      walkover = !won;
      // He left, so the title is the player's either way.
      mine.winner = me;
    }
    if (!won) break;
    wins++;
    alive = ties.map((t) => t.winner!);
  }
  await endScreen(rounds, me, wins, walkover);
}

async function run(): Promise<void> {
  const by = (id: Philosopher['id']) => PHILOSOPHERS.find((p) => p.id === id)!;
  if (location.hash === '#shot-select') {
    void selectScreen();
    return;
  }
  if (location.hash === '#shot-bracket') {
    const rounds = [pairUp(PHILOSOPHERS)];
    for (const t of rounds[0]!) t.winner = t.a;
    rounds.push(pairUp(rounds[0]!.map((t) => t.winner!)));
    void bracketScreen(rounds, by('socrates'), by('descartes'), 1);
    return;
  }
  if (SHOT) {
    if (location.hash === '#shot-boss') await debate(by('socrates'), BOSS, 2, newDecks(by('socrates')));
    else await debate(by('socrates'), by('nietzsche'), location.hash === '#shot-press' ? 1 : 0, newDecks(by('socrates')));
    return;
  }
  for (;;) {
    await titleScreen();
    const me = await selectScreen();
    portraits.length = 0;
    await tournament(me);
  }
}

void run();
