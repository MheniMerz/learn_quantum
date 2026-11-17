# Learn Quantum

Twenty-five interactive 3D lessons in four tracks: quantum physics, quantum computing, quantum networking and quantum sensing. Static site, no build step:
vanilla ES modules, three.js (vendored in `vendor/`), fonts in `fonts/`.

## Run it

Any static file server works (ES modules need http, not file://):

```bash
python3 -m http.server 8080
```

Then open http://localhost:8080.

## Layout

- `index.html`, `css/style.css` – the page shell
- `js/app.js` – UI, lesson loading, progress
- `js/stage.js` – isometric three.js stage with ink-outline post pass
- `js/kit.js` – toon-shaded building blocks for scenes (Bloch sphere, photons, cables, labels)
- `js/qsim.js` – small state-vector simulator used by the lessons
- `js/circuit.js` – SVG circuit diagrams
- `js/lessons/*.js` – one module per lesson; order in `js/lessons/index.js`
- `tools/LESSON_GUIDE.md` – how to write a lesson; `tools/shot.js` – headless screenshot test
