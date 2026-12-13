# Deep Court: philosophers fighting

Day 12 of [Advent of AI Slop](https://advent-of-slop.quesma.com/day/12/): "Create a pixel fighter game between
philosophers."

A pixel debate tournament. Eight philosophers (Socrates, Plato, Diogenes, Descartes, Kant, Nietzsche, Camus and de
Beauvoir) have discovered inspirational quotes. You pick one and are drawn into a bracket of quarterfinal, semifinal
and final; the other debates happen off stage. The final is never against the philosopher the bracket promised:
Kai, who is 14 and has read half a Wikipedia page, takes the podium, and ends it with a scene whether he wins or
loses.

- Each opponent says something "deep". Out of three replies about the same thing, one actually refutes it, and the Owl
  of Minerva then tells you what the philosopher really wrote.
- From the semifinal on, opponents do not fold at once: you first have to press them (once in the semifinal, twice in
  the final) and they dodge. The pressing replies are your own philosopher's: one is their real method as a question,
  the other two are their catchphrases turned into captions.
- Who you play also decides your once-per-debate ability: strike out a wrong reply, shrug off your first slip, or make
  your first rebuttal count twice.
- The rebuttal itself is written separately for every philosopher you can play: the same point, made their way.
- You and your opponent have three credibility each. A wrong reply costs you one; a rebuttal that lands takes one from
  the opponent and wins one of yours back.
- Nothing is said twice in one playthrough. An opponent has four statements and says each once; if they run out, the
  owl decides on the credibility left, and level goes to you. Presses, wrong replies, dodges, gloats and the owl's
  remarks are dealt from decks sized for the longest possible tournament.

Play it: https://ogrodmichal.github.io/advent-of-slop-12-philosophers-fighting/

## Sources

- Fonts: [Press Start 2P](https://fonts.google.com/specimen/Press+Start+2P) and
  [VT323](https://fonts.google.com/specimen/VT323), both under the SIL Open Font License, bundled through
  [Fontsource](https://fontsource.org).
- The pixel art is drawn in code (`src/stage.ts`) and the sounds are synthesized in the browser (`src/audio.ts`).
  No pictures or sound files are loaded.
- The "deep" statements are parody. The facts the owl gives refer to the philosophers' own works and to the usual
  sources about them: Plato's "Apology", "Republic", "Parmenides" and "Symposium", Diogenes Laertius' "Lives of the Eminent Philosophers", Plutarch's "Life of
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
