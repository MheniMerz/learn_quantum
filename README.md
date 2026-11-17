# Learn Quantum

[![Stars](https://img.shields.io/github/stars/MheniMerz/learn_quantum?style=flat&color=f26a1b)](https://github.com/MheniMerz/learn_quantum/stargazers)
[![Last commit](https://img.shields.io/github/last-commit/MheniMerz/learn_quantum?color=14213d)](https://github.com/MheniMerz/learn_quantum/commits/main)
![No build step](https://img.shields.io/badge/build-none-1a8f75)
![three.js](https://img.shields.io/badge/three.js-r160-2f6fde)

An interactive 3D course on quantum physics, quantum computing, quantum networking and quantum sensing,
for curious beginners. Twenty-five lessons, each one a small experiment you can run in the browser:
steer a qubit, catch an eavesdropper, break a Bell inequality, weigh the ground with falling atoms.

![Meet the quantum computer: a dilution refrigerator with callouts](docs/screenshots/machine.jpg)

## What a lesson looks like

Every lesson has the same parts:

- **A 3D workbench** with a toon-shaded model, callout cards that point at its parts, and a corner circuit diagram.
  Drag or `WASD` to pan, `Q` / `E` to rotate, scroll or pinch to zoom.
- **Try it yourself**: sliders, toggles and buttons that change the experiment, a short Qiskit-style code listing,
  a Run button and a measurement log.
- **Five tabs**: Overview, Go deeper (about 400 words that teach the idea properly), Math, Facts and a
  three-question Quiz. Answering the quiz ticks the lesson off.

Around the lessons there is a lesson grid, a searchable glossary built from every lesson's terms, a reference
sheet (notation, gates, Bell states, protocols, a timeline of milestones) and settings. Progress is stored in
the browser's local storage; there are no accounts and no server.

| | |
|---|---|
| ![Bell test](docs/screenshots/bell.jpg) | ![Atom gravity sensor](docs/screenshots/gravity.jpg) |
| ![BB84 key exchange](docs/screenshots/bb84.jpg) | ![Shor's algorithm](docs/screenshots/factoring.jpg) |
| ![Two-slit experiment with electrons](docs/screenshots/waves.jpg) | ![Lesson grid](docs/screenshots/lessons.jpg) |

## Lessons

### Quantum physics

| # | Lesson | What you do |
|---|---|---|
| 1 | Light arrives in clicks | Turn a lamp down until its glow breaks into random clicks, then meet a source that never clicks twice. |
| 2 | Matter makes waves | Fire electrons one at a time at two slits and watch the dots build into stripes. |
| 3 | Squeeze a particle | Narrow a slit and watch the particle's sideways kick grow (the uncertainty principle). |
| 4 | Climb the energy ladder | Trap an electron in a box; light of the right energy moves it between rungs. |
| 5 | You cannot copy a qubit | Try to find out, or clone, a secret polarisation from a single photon. |
| 6 | Test local realism | Run a Bell test and compare entangled photons with a pre-agreed script. |
| 7 | Ripples in a quantum field | Pluck a grid of springs: one ripple is one particle. |
| 8 | Why the cat is never both | Watch the surroundings leak away a superposition (decoherence). |

### Quantum computing

| # | Lesson | What you do |
|---|---|---|
| 9 | From bits to qubits | Build a half adder from logic gates, then see why quantum gates must be reversible. |
| 10 | Meet the quantum computer | Cool a dilution refrigerator to 15 mK and send a pulse to the chip. |
| 11 | Meet the qubit | Steer the arrow on a Bloch sphere, then measure it. |
| 12 | Flip a quantum coin | Send qubits through a Hadamard gate and count the results. |
| 13 | Turn the qubit | Press X, Y, Z, H, S and T and watch the true rotation. |
| 14 | Make paths interfere | Send one photon down two paths of a Mach-Zehnder interferometer. |
| 15 | Link two qubits | Make a Bell pair and watch each qubit lose a state of its own. |
| 16 | Build a circuit | Drop gates on three qubit rails and see the odds of every result. |
| 17 | Search with Grover | Find one item among eight by amplitude amplification. |
| 18 | Break a number apart | Factor 15 with the period-finding trick behind Shor's algorithm. |

### Quantum networking

| # | Lesson | What you do |
|---|---|---|
| 19 | Photons as qubits | Send single photons through polarisers; every filter is a measurement. |
| 20 | Lock a message with a key | Encrypt a word with a one-time pad and see why a key is never reused. |
| 21 | Share a secret key | Run BB84 between Alice and Bob, and catch Eve when she listens. |
| 22 | Teleport a qubit | Move a qubit state with one entangled pair and two classical bits. |
| 23 | Build a quantum internet | Stitch short entangled links into a long one with repeaters. |

### Quantum sensing

| # | Lesson | What you do |
|---|---|---|
| 24 | Weigh the Earth with atoms | Split falling atoms onto two paths and read out local gravity. |
| 25 | Keep time with an atom | Tune an oscillator to a beam of atoms and lock a clock to it. |

## Run it locally

There is nothing to install or build. The site is static files, but ES modules need to be served over
http rather than opened from disk:

```bash
python3 -m http.server 8080
```

Then open http://localhost:8080. Any other static server works too.

To put it online, serve the repository root from any static host. On GitHub Pages: Settings → Pages →
Deploy from a branch → `main`, folder `/`.

Requirements: a browser with WebGL 2 (current Chrome, Firefox, Safari or Edge). On slow devices the
3D view drops to a lower resolution on its own.

## How it is built

Plain ES modules, no framework and no bundler. three.js and the fonts are vendored, so the site makes no
third-party requests.

```
index.html            page shell
css/style.css         all styles (desktop grid, stacked phone layout)
js/app.js             UI: lesson loading, tabs, controls, run/stop, progress, glossary, settings
js/stage.js           three.js stage: isometric camera, lighting, shadows, ink-outline post pass
js/kit.js             building blocks for scenes: toon solids, glass, labels, cables, photons, Bloch sphere
js/qsim.js            state-vector simulator (gates, measurement, sampling, Bloch vectors)
js/circuit.js         SVG circuit diagrams
js/icons.js           line icons
js/reference.js       the reference sheet
js/lessons/index.js   lesson order and tracks
js/lessons/<id>.js    one module per lesson
vendor/               three.js r160
fonts/                Barlow, Barlow Semi Condensed, JetBrains Mono
tools/                lesson guide and headless test scripts
```

A few details worth knowing:

- **Rendering.** Scenes use an orthographic camera at a fixed isometric tilt and toon materials. Outlines are
  drawn in a post pass that detects edges in the depth and normal buffers, so lesson authors get them for free.
- **Simulation.** Outcomes are not scripted. Lessons with qubits run on `js/qsim.js`; the others sample from
  the real formula (Malus's law, two-slit intensity, Poisson photon counts, fibre loss, the Rabi line shape).
- **Thumbnails.** The lesson thumbnails are rendered from the live 3D scenes when the page loads.

## Add a lesson

A lesson is one file that default-exports an object: text for the tabs, a code listing, an optional circuit,
and a `build(ctx)` function that creates the 3D scene and returns its callouts, controls and `run()`.

1. Read [`tools/LESSON_GUIDE.md`](tools/LESSON_GUIDE.md) and use [`js/lessons/qubit.js`](js/lessons/qubit.js) as the model.
2. Create `js/lessons/<id>.js`.
3. Add `'<id>'` to the list in `js/lessons/index.js`.

## Test

The scripts use Playwright with headless Chromium (`npm i playwright` if it is not already available).

```bash
node tools/shot.js bb84 --run --wait=60   # open one lesson, press Run, save screenshots, print console errors
node tools/check-all.js                   # open every lesson, press every control, report errors
node tools/screenshots.js                 # regenerate the README screenshots
```

Headless Chromium renders in software, so animations run many times slower than in a real browser.

## Star history

[![Star history chart](https://api.star-history.com/svg?repos=MheniMerz/learn_quantum&type=Date)](https://star-history.com/#MheniMerz/learn_quantum&Date)

## Credits

- The look and layout follow the interactive primers by [Dilum Sanjaya](https://dilum.dev/primers), such as Learn ESP32.
- Several lessons and the "Go deeper" sections follow the line of argument in Michael G. Raymer,
  *Quantum Physics: What Everyone Needs to Know* (Oxford University Press, 2017), rewritten in the course's own words.
- Built with [three.js](https://threejs.org). Fonts: Barlow and JetBrains Mono.
