# Artificer's Cave

A lightweight atmospheric exploration site inspired by old internet mystery pages, Myst-like scene movement, and environmental storytelling.

Open the local preview at:

```text
http://127.0.0.1:4174/
```

Run the local server with:

```text
node server.mjs
```

## Editing Scenes

Most content lives in `scenes.js`.

To add a new place, copy one scene block and change:

- `title`: the place name for your notes.
- `image`: the background image path.
- `mood`: the ambient text shown when arriving.
- `view`: the visual crop style. Current options are `overlook`, `forest`, `wall`, `bench`, `bridge`, `mountain`, and `peddler`.
- `exits`: where each arrow leads.
- `secrets`: hidden hotspot text.
- `events`: ambient effects that may appear at random.

Keep scene writing short and specific. The site works best when the visitor feels like they found something instead of being told everything.

## Current Ambient Events

- `ravens`
- `glowMotes`
- `distantChime`
- `hiddenEyes`
- `glowMushrooms`
- `leaves`
- `runePulse`
- `torchFlicker`
- `stoneDust`
- `toolGlimmer`
- `scrollRustle`
- `waterGleam`

## Project Shape

- `index.html`: the exploration screen.
- `styles.css`: the full-screen atmosphere, arrows, notes, and effects.
- `script.js`: scene switching, hidden interactions, and random events.
- `scenes.js`: editable scene content.
- `assets/scenes/basin-overlook.png`: generated painted scene art.
- `assets/scenes/mountain-foot-peddler.png`: generated peddler and mountain-foot scene art.
