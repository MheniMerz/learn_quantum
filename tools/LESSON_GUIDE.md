# Writing a lesson

A lesson is one ES module in `js/lessons/<id>.js` that default-exports a plain object.
`js/lessons/qubit.js` is the reference implementation: read it first and copy its shape.
Read `js/kit.js` (all 3D helpers) and skim `js/qsim.js` (simulator) and `js/circuit.js` (diagram spec).
Do not edit any file other than your own lesson files. If a helper is missing, build it inside your lesson.

## Lesson object

```js
export default {
  id: 'bb84',                 // must equal the file name
  title: 'Share a secret key',// sentence case
  short: 'Share a key',       // <= 18 characters, shown on the lesson strip
  track: 'physics' | 'computing' | 'networking' | 'sensing',
  kicker: 'BB84 key exchange',// heading of the Overview tab
  blurb: '...',               // one sentence for the lesson grid
  overview: { text: '2-4 sentences', bullets: [{ icon, text }, x3] },
  deeper: `html`,             // "Go deeper" tab: 5-8 short paragraphs (<p>, <h4> subheads, <ul>) that teach the idea properly:
                              // the experiment, what is surprising, the principle, where it is used. 300-450 words.
  math: `html`,               // <p>, <div class="eq">formula</div>, <ul>, <code>. Unicode maths, <sup>/<sub>. 3-5 short blocks.
  facts: { rows: [['Label', 'value'], x4-6], note: 'one or two sentences about real hardware / real deployments' },
  quiz: [ { q, options: [4 strings], answer: index, why: 'one or two sentences' }, x2-3 ],  // array of questions
  terms: [['Term', 'One-sentence definition.'], x3-6],   // feeds the glossary
  code: `...`,                // Qiskit-style Python, 8-16 lines, illustrative, matches what Run does
  circuit: { wires, ops },    // optional corner diagram, see js/circuit.js header for the op format
  build(ctx) { ... return instance; },
};
```

## build(ctx)

Called synchronously, twice: once to render the thumbnail (ctx.live === false, all ctx functions are no-ops)
and once for the live lesson. It must only create three.js objects under `ctx.root` and return the instance.
No DOM access, no window/document listeners, no setTimeout/setInterval/requestAnimationFrame, no fetch.

`ctx` gives you:

- `ctx.THREE`, `ctx.kit` (js/kit.js), `ctx.C` (colour palette, hex numbers), `ctx.QSim` (simulator class), `ctx.root` (THREE.Group)
- `await ctx.tween(seconds, (k, raw) => {...}, 'inOut'|'out'|'in'|'linear'|'back')`  k goes 0 -> 1 (eased)
- `await ctx.wait(seconds)`
  Both are cancelled automatically when the user presses Stop or leaves the lesson: the promise then never
  resolves, so your async function simply stops there. Never use real timers.
- `ctx.log(text, kind)` writes a line to the Measurement log. kind: '' | 'dim' | 'ok' | 'warn' | 'hi'. `ctx.clearLog()`.
- `ctx.ui.set(id, value)` updates a control that has that `id` (readout text, slider position, toggle, select).
- `ctx.setCircuit(spec)` replaces the corner circuit diagram; `ctx.highlight(opIndex)` highlights one op (-1 clears).

Return value (the instance):

```js
return {
  view: { zoom: 1, target: [x, y, z], azimuth: 45 },   // camera. zoom 1 shows about 11 world units of height.
  thumb: { zoom, target },                              // optional different framing for the small thumbnail
  callouts: [ { title, text, icon, color: C.blue, side, at } ],
  controls: [ ... ],
  update(dt, t) {},      // every frame: idle motion (keep it subtle)
  async run() {},        // the Play button. Resolve when the experiment is finished.
  stop() {},             // user pressed Stop: put the scene back into a sensible resting state
  dispose() {},          // optional
};
```

### Callouts
4 to 6 per lesson. `title` <= 16 characters, `text` <= 60 characters, plain sentence.
`side` picks the card slot: `tl t tr l r bl b br`. Use each slot once. `br` sits above the circuit inset.
Pick the slot nearest to where the anchor appears on screen so leader lines do not cross the model.
`at` is a world position: `[x, y, z]`, a `THREE.Vector3`, or a function returning one (for moving parts).
`icon` is a name from js/icons.js: home book atom doc gear play stop copy expand rotl rotr plus minus circuit info
check chevl chevr x chip wave link key lock globe dice target zap thermo eye shuffle satellite layers ruler clock
search send sphere gate split snow shield repeat spy bulb hist list.

### Controls (rendered above the code, in the "Try it yourself" card)
```js
{ type: 'button', label: 'H', icon: 'gate', primary: false, onClick() {} }
{ type: 'slider', id, label: 'Phase φ', min, max, step, value, unit: '°', format: (v) => string, onInput(v) {} }
{ type: 'toggle', id, label: 'Eve listens', value: false, onChange(on) {} }
{ type: 'select', id, label: 'State', options: [['v', 'Text']], value: 'v', onChange(v) {} }
{ type: 'readout', id, label: 'P(1)', value: '50%' }
{ type: 'break' }          // force a new row
```
Keep it to at most about 8 controls. Labels are short (they render in small caps).
Controls must work at any time, including while nothing is running. If a control is pressed during `run()`,
keep the scene consistent (simplest: controls change variables that `run()` reads at the next step).

## Scene rules

- Y is up, ground is y = 0. Start with a base: `kit.plate(w, d, C.paper)` (top surface at y = 0.18).
- Keep everything inside x in [-6.5, 6.5], z in [-4, 4], y <= 6.5. The camera looks from +x +z (isometric).
  Wide scenes should run along the x axis. Tall things go at the back (negative z) so they do not hide small things.
- Solids come from kit: `box rbox cyl sphere cone torus tube device plate arrow`. They are toon shaded and get an ink outline automatically.
  Glass, glows, lines, waves and labels get no outline. Use `kit.label()` sparingly (3D text); callouts do most of the labelling.
- Palette: `C.blue` means |0⟩ / Alice, `C.orange` means |1⟩ / the active thing, `C.teal` Bob, `C.red` Eve / errors, `C.violet` entanglement,
  `C.yellow` photons / light, neutral equipment in `C.paper`, `C.steel`, `C.dark`, `C.gold`, `C.copper`, `C.wood`.
- Aim for 20-60 meshes: a recognisable, slightly detailed model (like a product illustration), not three grey boxes.
  Add small details: feet, knobs, lenses, screws, cables, status lamps, stripes.
- To change a colour later: `mesh.material.color.set(C.orange)`. To light something up: swap colour and add a `kit.glow()`.
- Everything must be deterministic at build time except inside run()/controls (thumbnail and live scene should match).
- Physics must be right. Use `ctx.QSim` for anything with amplitudes instead of hard-coding outcomes, and use `Math.random()` only through the simulator or for genuinely random choices (bases, bits, photon loss).

## run()

8 to 25 seconds of animation. Log what happens in short lines, end with a one-line takeaway (kind 'dim').
Use `ctx.highlight(i)` to follow along in the circuit diagram when there is one.
Leave the scene in a valid state when it ends.

## Writing style

British spelling (polarisation, fibre, colour). Plain, short, friendly sentences for a curious beginner, like:
"A qubit can be 0, 1, or a blend of both called a superposition."
No em-dash asides, no "not X but Y" constructions, no hype words, no emoji. Kets as |0⟩, |1⟩, |+⟩ (use the ⟩ character).
Every number and formula must be correct.

## Testing (required before you report back)

```bash
node tools/shot.js <id>                    # loads the lesson, saves tools/shots/<id>.png, prints console errors
node tools/shot.js <id> --run --wait=40    # also presses Run, waits, saves tools/shots/<id>-run.png and prints the log
```
The headless browser renders in software at a few frames per second, so animations run about 4x slower than real time;
use a long --wait. "Could not load lesson ..." errors for lessons other than yours are expected while they are being written.
Look at your screenshots with the Read tool and fix: console errors, parts that overlap or float, a model that is cut off
or tiny (adjust `view`), callout lines that cross the whole scene, unreadable 3D labels, a log that makes no sense.
Check that pressing every control cannot throw (read your handlers carefully).
