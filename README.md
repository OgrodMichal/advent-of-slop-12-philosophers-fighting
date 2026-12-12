# Deep Court: philosophers fighting

Day 12 of [Advent of AI Slop](https://advent-of-slop.quesma.com/day/12/): "Create a pixel fighter game between
philosophers."

A pixel debate game. Seven philosophers (Socrates, Diogenes, Descartes, Kant, Nietzsche, Camus and de Beauvoir) have
discovered inspirational quotes. Each one says something "deep"; you pick the one reply out of three that actually
refutes it (the other two are about the same thing and only sound deep), and the Owl of Minerva tells you what the philosopher really wrote. Two wrong replies and you are out of
credibility; three right ones and you move on to the next opponent.

Play it: https://ogrodmichal.github.io/advent-of-slop-12-philosophers-fighting/

## Sources

- Fonts: [Press Start 2P](https://fonts.google.com/specimen/Press+Start+2P) and
  [VT323](https://fonts.google.com/specimen/VT323), both under the SIL Open Font License, bundled through
  [Fontsource](https://fontsource.org).
- The pixel art is drawn in code (`src/stage.ts`) and the sounds are synthesized in the browser (`src/audio.ts`).
  No pictures or sound files are loaded.
- The "deep" statements are parody. The facts the owl gives refer to the philosophers' own works and to the usual
  sources about them: Plato's "Apology", Diogenes Laertius' "Lives of the Eminent Philosophers", Plutarch's "Life of
  Alexander", Descartes' "Discourse on the Method" and "Meditations", Kant's "Groundwork", "Critique of Pure
  Reason" and "On a Supposed Right to Lie", Nietzsche's "The Gay Science", "Twilight of the Idols", "Beyond Good and
  Evil" and "Thus Spoke Zarathustra", Camus' "The Myth of Sisyphus" and "Return to Tipasa", and de Beauvoir's "The
  Second Sex" and "The Ethics of Ambiguity".

## How it was made

- Model: Claude Fable 5.2.
- Agent: Claude Code.
- Tokens: not measured.

## Commands

```sh
pnpm install
pnpm dev      # http://localhost:5173/
pnpm build
```
