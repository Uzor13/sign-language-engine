# Sign Language Engine

Type English. The engine translates it into sign language gloss using written
grammar rules, then plays the gloss as signs.

**It runs entirely in your browser.** No account, no backend, no API keys, and
no network calls. Translation is rule-based: every step is a rule you can read
and a test you can run.

| Route | What it does |
|---|---|
| `/text` | Type English, see the gloss, the rules that produced it, and the signs |
| `/signs` | What the app can sign, what it spells, and how to add more |

```bash
npm install
npm run dev
```

Other scripts: `npm run test:run`, `npm run typecheck`, `npm run build`,
`npm run manifest`.

## Adding a sign clip

This is the thing you are most likely to want to do, so it takes one file and
one line of JSON — no rebuild and no code change.

1. Put a short, silent clip in `public/signs/clips/`, for example `father.mp4`.
2. Add an entry to `public/signs/manifest.json`:

```json
{
  "gloss": "FATHER",
  "file": "clips/father.mp4",
  "aliases": ["dad", "papa"],
  "durationMs": 1400
}
```

3. Reload. The manifest is read at runtime.

`gloss` is the uppercase sign name the translator produces; `aliases` are
English words that should also resolve to this clip. With more than a handful
of clips, `npm run manifest -- --write` generates the entries from whatever is
in the folder, preserving aliases you have already written.

Letter images are optional. Put `a.png` … `z.png` in `public/signs/letters/` and
list them under `letters.available`; they replace the drawn handshape cards
automatically.

**The app works with no assets at all.** With an empty manifest every word is
fingerspelled, and the handshape for each letter is *drawn* as an SVG diagram
(`src/components/signs/handshapes.ts` configures one parametric hand for all 26
letters). So it shows you the sign rather than only naming it, with nothing in
the repository. That is a working state, not a broken one — every clip you add
is an upgrade, never a prerequisite.

Those drawings are schematics, not photographs. They are good enough to see the
shape and tell most letters apart, but the closed-fist letters — A, E, M, N, S
and T — differ only in thumb position and are genuinely hard to distinguish at
small sizes. For teaching the alphabet properly, add real letter images; they
take precedence automatically.

## How it works

**Translation** (`src/lib/gloss`) — normalize → split clauses → tokenize → tag →
expand numbers → apply ordered grammar rules → gloss. ASL is not word-for-word
English: articles and the copula are dropped, verbs are uninflected with tense
carried by a separate sign, negation moves relative to the verb, wh-words go
last, and names are fingerspelled.

```
I am going to the store tomorrow  ->  TOMORROW ME GO STORE
My father is not here             ->  MY FATHER HERE NOT
Where are you going?              ->  YOU GO WHERE WH-Q
She has 25 cats                   ->  SHE HAVE NUMBER-25 CAT
My name is Peter                  ->  MY NAME fs:P-E-T-E-R
```

That table lives in `src/lib/gloss/translate.test.ts` and is the acceptance
criteria for the grammar. Rules never delete words — they mark them dropped and
record which rule did it, which is what lets the UI explain *why* the gloss
looks the way it does.

The engine is dialect-agnostic. Everything language-specific — rule order, the
lexicon, the fingerspelling alphabet — sits behind the `Dialect` interface, with
ASL shipped. See `src/lib/gloss/dialects/bsl/README.md` for what adding British
Sign Language needs (chiefly: its alphabet is two-handed, so the handshape
descriptions cannot be reused).

**Signs** (`src/lib/signs`) — a gloss resolves through: names are always spelled
→ exact gloss → alias → whole-number clip → digit by digit → spell the word.
Pure and synchronous, so sign order is guaranteed rather than depending on
network timing. The last step is the floor: a word without a clip is spelled,
never silently skipped.

## Stack

TypeScript · React 19 · React Router 7 · Vite · Vitest · Tailwind CSS v4 ·
`compromise` (part-of-speech tagging, loaded as a lazy chunk).

## History

This project began in 2021 as a speech-to-sign-language app. This repository is
a clean restart of it that keeps the translation engine and the sign player and
leaves out speech input, so that it runs fully offline with no services and no
credentials.

## Licence

MIT. See `LICENSE`.
