// Light arrives in clicks. A lamp or a single-photon source, a beam splitter, a pixel screen and a second detector.
// Each pulse holds N photons (exactly 1, or Poisson for a lamp). Every photon picks an exit at random; a detector
// "clicks" when at least one photon reaches it. A single photon can never click both.
export default {
  id: 'clicks',
  title: 'Light arrives in clicks',
  short: 'Light in clicks',
  track: 'physics',
  kicker: 'Photons',
  blurb: 'Turn a lamp down until its steady glow breaks into random clicks, then meet a source that never clicks twice.',
  overview: {
    text: 'Bright light looks smooth, but a detector can only take energy from it in whole lumps called photons. Dim the lamp and the smooth glow turns into a few random clicks. Use a true single-photon source and a beam splitter, and only one of the two detectors ever clicks for each photon.',
    bullets: [
      { icon: 'bulb', text: 'Turn the brightness down and the pixel screen goes from an even glow to scattered dots.' },
      { icon: 'split', text: 'One photon at a beam splitter gives one click, at A or at B, never both.' },
      { icon: 'dice', text: 'A dim lamp sometimes sends two photons at once, so coincidences can happen.' },
    ],
  },
  deeper: `
    <h4>Smooth light, lumpy detection</h4>
    <p>Take a photo in a dim room and brighten it afterwards. The picture turns grainy: scattered bright dots on black. You might blame uneven lighting. But aim a perfectly even laser beam at a camera sensor and you get the same thing. Every pixel is offered the same light, yet when the beam is weak only a few pixels fire, and which ones changes every time.</p>
    <p>Classical physics expects a steady trickle of energy into each pixel, so below some power none should fire at all. What happens is that the light spreads out evenly, but a detector can only take energy from it in whole lumps. One lump is a quantum of light, now called a photon: the least energy a beam of that colour can hand over.</p>
    <h4>One lump, one place</h4>
    <p>Can you make exactly one photon? Yes. One way is to trap a single atom, hit it with a short pulse of laser light, and wait for it to re-emit what it absorbed as one flash. Send that flash onto a beam splitter with a detector at each exit. A bright beam would split in half. A single photon gives a single click, at one detector or the other. Both never fire together.</p>
    <p>That sounds like a tiny bullet choosing a side, but other experiments show the light also behaves like a wave that reaches both exits. The careful statement is that the light carries one photon's worth of energy, and that energy can only be collected whole, in one place. A photon is not a little ball. It is light that is counted in lumps.</p>
    <h4>Why a lamp is different</h4>
    <p>A weak lamp or laser pulse is not a single-photon source. Its photon number changes at random from pulse to pulse, following a Poisson pattern: often none, sometimes one, now and then two or more. Two photons can part at the splitter and set off both detectors together. That makes coincidences the test. With ideal detectors and no background light, a source that never produces them is delivering photons one at a time. Real sources are judged by how rare their coincidences are compared with a laser of the same brightness.</p>
    <h4>How the idea arrived</h4>
    <ul>
      <li>1900: glowing hot objects gave the wrong colours in the classical calculation. Planck fixed it by letting the object swap energy with light only in steps, each proportional to the light's frequency.</li>
      <li>Einstein then proposed that light itself comes in indivisible quanta, and used the idea to explain how atoms absorb and emit light.</li>
      <li>By 1925 the sharp colours of glowing gases pointed to electrons behaving like waves with fixed energy patterns.</li>
      <li>Later, quantum field theory made the photon the smallest lump of the electromagnetic field.</li>
    </ul>`,
  math: `
    <p>A photon of frequency f carries a fixed energy, set by Planck's constant h:</p>
    <div class="eq">E = h f &nbsp;&nbsp; h = 6.63 × 10<sup>−34</sup> J·s</div>
    <p>Green light (f ≈ 5.6 × 10<sup>14</sup> Hz) gives E ≈ 3.7 × 10<sup>−19</sup> J per photon. A lamp pulse with mean photon number μ contains n photons with Poisson odds:</p>
    <div class="eq">P(n) = e<sup>−μ</sup> μ<sup>n</sup> / n!</div>
    <p>Each photon leaves the splitter by exit A or B with probability ½, so each detector sees a Poisson number with mean μ/2:</p>
    <div class="eq">P(click at A) = 1 − e<sup>−μ/2</sup> &nbsp;&nbsp; P(both) = (1 − e<sup>−μ/2</sup>)²</div>
    <p>At μ = 1 that is 39% per detector and 15% coincidences. For exactly one photon, P(A) = P(B) = ½ and P(both) = 0.</p>`,
  facts: {
    rows: [
      ['Photon energy, green light', 'about 3.7 × 10⁻¹⁹ J'],
      ['One photon at a splitter', 'One click, 50% at each detector'],
      ['Lamp, mean 1 photon per pulse', 'Empty pulses 37%, coincidences 15%'],
      ['True single-photon source', 'Coincidences: always 0'],
      ['Brighter lamp (mean 10)', 'Both detectors click almost every pulse'],
    ],
    note: 'Real experiments use avalanche photodiodes or superconducting nanowires to register single photons, and sources such as a single atom, a quantum dot or a defect in diamond.',
  },
  quiz: [
    {
      q: 'A perfectly even laser beam is dimmed until it is very weak and shines on a pixel camera. What do you see?',
      options: ['A uniformly dim picture', 'A few pixels firing at random while the rest stay dark', 'Nothing at all, whatever the dimming', 'Pixels firing in a regular pattern'],
      answer: 1,
      why: 'The light is spread evenly, but energy is taken from it in whole photons. Each photon fires one pixel, so a weak beam gives a scatter of dots.',
    },
    {
      q: 'One photon from a single-photon source meets a 50:50 beam splitter with a detector at each exit. What happens?',
      options: ['Both detectors click', 'Each detector registers half a photon', 'Exactly one detector clicks, A or B with equal odds', 'Neither detector clicks'],
      answer: 2,
      why: 'A photon is detected whole. The energy ends up at one detector, and over many photons each detector gets about half.',
    },
    {
      q: 'With a very dim lamp, both detectors sometimes click on the same pulse. Why?',
      options: ['A photon can split in two', 'The pulse sometimes holds two or more photons', 'The detectors are faulty', 'The splitter is not 50:50'],
      answer: 1,
      why: 'A lamp pulse has a random number of photons. When it holds two or more, they can leave by different exits and click both detectors.',
    },
  ],
  terms: [
    ['Photon', 'The smallest lump of energy a light beam of a given colour can deliver. It is detected whole, at one place.'],
    ['Quantum', 'A discrete lump. The name of quantum physics comes from the lumpy way light and other energy are exchanged.'],
    ['Single-photon source', 'A device that emits exactly one photon per trigger, such as a single atom or quantum dot.'],
    ['Beam splitter', 'A half-silvered piece of glass that sends half of a bright beam each way. One photon leaves by one exit only.'],
    ['Coincidence', 'Both detectors clicking on the same pulse. A true single-photon source never produces one.'],
    ['Poisson statistics', 'The random spread of photon numbers in lamp light: the mean is fixed, but each pulse differs.'],
  ],
  code: `
import numpy as np
from qiskit import QuantumCircuit

# one photon at the beam splitter: a Hadamard on the "which exit" qubit
qc = QuantumCircuit(1, 1)
qc.h(0)
qc.measure(0, 0)               # 0 = detector A, 1 = detector B

# a dim lamp pulse holds a random (Poisson) number of photons
rng = np.random.default_rng()
n = rng.poisson(1.0, size=40)  # photons in each of 40 pulses
at_b = rng.binomial(n, 0.5)    # each photon picks an exit
at_a = n - at_b
both = np.sum((at_a > 0) & (at_b > 0))
`,
  circuit: { wires: ['q0', 'c:c0'], ops: [{ g: '|0⟩', w: 0, cls: 'blue' }, { g: 'H', w: 0 }, { g: 'M', w: 0, to: 1 }] },

  build(ctx) {
    const { kit, C, root, THREE } = ctx;
    const Y = 0.95;
    const V = (x, y, z) => new THREE.Vector3(x, y, z);
    const st = { bright: 50, single: false };
    const tally = { pulses: 0, a: 0, b: 0, both: 0 };
    const mean = () => 0.05 * Math.pow(400, st.bright / 100);   // 0.05 .. 20 photons per pulse

    const poisson = (mu) => {
      const L = Math.exp(-mu); let k = 0, p = 1;
      do { k++; p *= Math.random(); } while (p > L);
      return k - 1;
    };

    root.add(kit.plate(12, 8.2, C.paper));

    const X0 = -0.8;
    const S = V(X0, Y, 3.0), P = V(X0, Y, 0.4), PB = V(3.7, Y, 0.4);
    const ZP = -3.3;                                  // front face of the pixel screen

    // beams (faint, brighter for a brighter lamp)
    const beam = (a, b, r = 0.045) => {
      const dir = b.clone().sub(a), len = dir.length();
      const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, 8), kit.flat(C.yellow, 0.3));
      m.position.copy(a).add(b).multiplyScalar(0.5);
      m.quaternion.setFromUnitVectors(V(0, 1, 0), dir.normalize());
      m.layers.set(1); m.renderOrder = 4;
      root.add(m);
      return m;
    };
    const beams = [beam(S, P), beam(P, V(X0, Y, ZP)), beam(P, PB)];

    // optics post
    const post = (x, z) => {
      const base = kit.cyl(0.34, 0.07, C.dark); base.position.set(x, 0.18, z); root.add(base);
      const p = kit.cyl(0.09, 0.32, C.steel); p.position.set(x, 0.25, z); root.add(p);
      const holder = kit.box(0.95, 0.05, 0.95, C.steel); holder.position.set(x, 0.5, z); root.add(holder);
    };
    post(P.x, P.z);
    {
      const cube = kit.glass(new THREE.BoxGeometry(0.75, 0.75, 0.75), C.sky, 0.12, 0.9); cube.position.set(P.x, Y, P.z); root.add(cube);
      const diag = kit.glass(new THREE.BoxGeometry(1.06, 0.75, 0.03), C.white, 0.5, 0.9); diag.position.set(P.x, Y, P.z); diag.rotation.y = Math.PI / 4; root.add(diag);
    }

    // source: box with a brightness dial and a mode lamp
    const src = kit.rbox(1.6, 1.2, 1.1, C.paper, 0.15); src.position.set(X0, 0.18, 3.55); root.add(src);
    {
      const stripe = kit.rbox(1.64, 0.1, 1.14, C.yellow, 0.15); stripe.position.set(X0, 1.0, 3.55); root.add(stripe);
      const lens = kit.mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.3, 24), C.dark); lens.rotation.x = Math.PI / 2; lens.position.set(X0, Y, 3.0); root.add(lens);
      for (const sx of [-0.65, 0.65]) { const f = kit.cyl(0.12, 0.1, C.dark); f.position.set(X0 + sx, 0.08, 3.9); root.add(f); }
    }
    const dial = kit.cyl(0.3, 0.2, C.gold); dial.position.set(X0 + 0.45, 1.38, 3.55); root.add(dial);
    const dialPtr = kit.box(0.06, 0.06, 0.28, C.ink); dialPtr.position.set(0, 0.2, -0.12); dial.add(dialPtr);
    const modeLamp = kit.sphere(0.15, C.yellow); modeLamp.position.set(X0 - 0.5, 1.5, 3.55); root.add(modeLamp);
    const srcGlow = kit.glow(C.yellow, 1.3, 0); srcGlow.position.set(X0, Y, 2.9); root.add(srcGlow);
    let srcLabel = null, srcLabelText = '';
    const setSrcLabel = (t) => {
      if (t === srcLabelText) return;
      if (srcLabel) { root.remove(srcLabel); kit.disposeTree(srcLabel); }
      srcLabelText = t;
      srcLabel = kit.label(t, 0.36, { bg: '#fffaf2', border: '#14213d' }); srcLabel.position.set(X0, 2.3, 3.55); root.add(srcLabel);
    };

    // detector A: a 6x6 pixel screen on a stand, facing the camera side
    const NP = 6, PITCH = 0.36;
    const scr = new THREE.Group(); scr.position.set(X0, 0, ZP - 0.16); root.add(scr);
    {
      const base = kit.cyl(0.6, 0.1, C.dark); base.position.set(0, 0.18, 0); scr.add(base);
      const pole = kit.cyl(0.1, 0.45, C.steel); pole.position.set(0, 0.28, 0); scr.add(pole);
      const back = kit.rbox(2.4, 2.4, 0.22, C.dark, 0.12); back.position.set(0, 0.62, 0); scr.add(back);
      const rim = kit.rbox(2.5, 0.1, 0.26, C.red, 0.1); rim.position.set(0, 3.02, 0); scr.add(rim);
    }
    const pix = [], lit = new Float32Array(NP * NP);
    const offCol = new THREE.Color(0x6a7390), onCol = new THREE.Color(C.yellow), tmpCol = new THREE.Color();
    for (let r = 0; r < NP; r++) for (let c = 0; c < NP; c++) {
      const t = kit.box(0.29, 0.29, 0.05, 0x6a7390);
      t.position.set((c - (NP - 1) / 2) * PITCH, 0.62 + 1.2 - 0.145 + ((NP - 1) / 2 - r) * PITCH, 0.11);
      scr.add(t); pix.push(t);
    }
    const pixPos = (i) => { const c = i % NP, r = (i / NP) | 0; return V(X0 + (c - (NP - 1) / 2) * PITCH, 0.62 + 1.2 + ((NP - 1) / 2 - r) * PITCH, ZP + 0.02); };
    {
      const l = kit.label('A', 0.5, { bg: '#fffaf2', border: '#2f6fde' }); l.position.set(0, 3.75, 0); scr.add(l);
    }

    // detector B: a box with a slit
    const detB = new THREE.Group(); detB.position.set(4.25, 0.18, 0.4); root.add(detB);
    const lampB = kit.sphere(0.16, C.steel), glowB = kit.glow(C.orange, 1.4, 0);
    {
      const body = kit.rbox(1.0, 1.2, 1.2, C.paper, 0.14); detB.add(body);
      const stripe = kit.rbox(1.04, 0.1, 1.24, C.orange, 0.14); stripe.position.y = 1.2; detB.add(stripe);
      const slit = kit.box(0.04, 0.4, 0.4, C.dark); slit.position.set(-0.51, Y - 0.18, 0); detB.add(slit);
      lampB.position.set(0, 1.42, 0); detB.add(lampB);
      glowB.position.copy(lampB.position); detB.add(glowB);
      const l = kit.label('B', 0.5, { bg: '#fffaf2', border: '#f26a1b' }); l.position.set(0, 2.3, 0); detB.add(l);
    }
    // cables to a counter box
    const cbox = kit.rbox(0.9, 0.5, 0.7, C.dark, 0.1); cbox.position.set(4.9, 0.18, 2.6); root.add(cbox);
    root.add(kit.tube([[4.4, 0.3, 1.1], [4.7, 0.22, 1.8], [4.9, 0.4, 2.4]], C.dark, 0.04));
    root.add(kit.tube([[X0 + 1.25, 0.3, -3.5], [3.2, 0.2, -2.6], [4.4, 0.22, 0.4], [4.9, 0.4, 2.4]], C.dark, 0.04));

    // photon glows (pool)
    const POOL = 14;
    const pool = [];
    for (let i = 0; i < POOL; i++) { const g = kit.glow(C.yellow, 0.62, 0.95); g.visible = false; root.add(g); pool.push({ g, busy: false }); }

    const pathOf = (pts) => {
      const L = [0]; for (let i = 1; i < pts.length; i++) L.push(L[i - 1] + pts[i].distanceTo(pts[i - 1]));
      const tot = L[L.length - 1], out = new THREE.Vector3();
      return (k) => {
        const d = kit.clamp(k) * tot; let i = 1; while (i < L.length - 1 && d > L[i]) i++;
        return out.lerpVectors(pts[i - 1], pts[i], (d - L[i - 1]) / (L[i] - L[i - 1] || 1));
      };
    };

    let flashB = 0, srcFlash = 0;
    const show = () => {
      dial.rotation.y = -(st.bright / 100) * 4.2 + 2.1;
      const b01 = st.bright / 100;
      const op = st.single ? 0 : 0.05 + 0.4 * Math.pow(b01, 1.4);
      for (const b of beams) { b.material.opacity = op; b.visible = op > 0.01; }
      modeLamp.material.color.set(st.single ? C.teal : C.yellow);
      setSrcLabel(st.single ? 'SINGLE PHOTONS' : 'LAMP');
      const mu = mean();
      ctx.ui.set('mean', st.single ? 'exactly 1' : mu.toFixed(2));
    };
    const showTally = () => {
      ctx.ui.set('ca', `${tally.a}`);
      ctx.ui.set('cb', `${tally.b}`);
      ctx.ui.set('cc', `${tally.both}`);
    };
    show();

    // send one pulse. dur = seconds of flight
    const pulse = async (dur) => {
      const n = st.single ? 1 : poisson(mean());
      const toA = [], pixel = [];
      let nA = 0, nB = 0;
      for (let j = 0; j < n; j++) {
        const a = Math.random() < 0.5;
        toA.push(a);
        if (a) { nA++; pixel.push((Math.random() * NP * NP) | 0); } else { nB++; pixel.push(-1); }
      }
      srcFlash = 1;
      const vis = Math.min(n, 12);
      const items = [];
      for (let j = 0; j < vis; j++) {
        const slot = pool.find((p) => !p.busy);
        if (!slot) break;
        slot.busy = true; slot.g.visible = true;
        const dest = toA[j] ? pixPos(pixel[j]) : PB.clone().setX(PB.x + 0.4);
        items.push({ slot, path: pathOf([S, P, dest]), start: (0.25 * dur * j) / Math.max(vis, 1), done: false, toA: toA[j], pix: pixel[j] });
      }
      const arrive = (it) => { it.done = true; it.slot.g.visible = false; if (it.toA) lit[it.pix] = 1; else flashB = 1; };
      await ctx.tween(dur * 1.25, (k) => {
        const t = k * dur * 1.25;
        for (const it of items) {
          if (it.done) continue;
          const u = (t - it.start) / (dur * 0.9);
          if (u < 0) { it.slot.g.visible = false; continue; }
          it.slot.g.visible = true;
          if (u >= 1) { arrive(it); continue; }
          it.slot.g.position.copy(it.path(u));
        }
      }, 'linear');
      for (const it of items) { if (!it.done) arrive(it); it.slot.busy = false; it.slot.g.visible = false; }
      // photons beyond the drawn ones still hit the screen
      for (let j = vis; j < n; j++) { if (toA[j]) lit[pixel[j]] = 1; else flashB = 1; }
      tally.pulses++;
      if (nA > 0) tally.a++;
      if (nB > 0) tally.b++;
      if (nA > 0 && nB > 0) tally.both++;
      showTally();
      return { n, nA, nB };
    };

    const stopAll = () => {
      for (const p of pool) { p.busy = false; p.g.visible = false; }
      lit.fill(0); flashB = 0; srcFlash = 0;
    };
    const clear = () => { tally.pulses = tally.a = tally.b = tally.both = 0; showTally(); };

    return {
      view: { zoom: 0.95, target: [1.0, 1.2, -0.1] },
      callouts: [
        { title: 'Light source', text: 'A lamp with a dimmer, or one photon at a time.', icon: 'bulb', color: C.yellow, side: 'l', at: [X0, 1.5, 3.55] },
        { title: 'Click counter', text: 'Tallies clicks at A, at B and together.', icon: 'list', color: C.gold, side: 'bl', at: [4.9, 0.8, 2.6] },
        { title: 'Beam splitter', text: 'Sends half of a bright beam each way.', icon: 'split', color: C.blue, side: 't', at: [P.x, 1.4, P.z] },
        { title: 'Pixel screen A', text: 'Each photon fires one pixel, never a few.', icon: 'layers', color: C.red, side: 'tr', at: [X0, 3.0, ZP] },
        { title: 'Detector B', text: 'With one photon, A and B never click together.', icon: 'target', color: C.orange, side: 'br', at: [4.25, 1.8, 0.4] },
      ],
      controls: [
        { type: 'slider', id: 'bright', label: 'Brightness', min: 0, max: 100, step: 1, value: 50, format: (v) => `${(0.05 * Math.pow(400, v / 100)).toFixed(2)} photons`, onInput: (v) => { st.bright = v; show(); } },
        { type: 'toggle', id: 'single', label: 'Single-photon source', value: false, onChange: (on) => { st.single = !!on; show(); } },
        { type: 'button', label: 'One pulse', icon: 'zap', primary: true, onClick: () => { pulse(0.9); } },
        { type: 'button', label: 'Clear', onClick: () => { clear(); ctx.clearLog(); } },
        { type: 'break' },
        { type: 'readout', id: 'mean', label: 'Photons per pulse', value: '1.00' },
        { type: 'readout', id: 'ca', label: 'Clicks at A', value: '0' },
        { type: 'readout', id: 'cb', label: 'Clicks at B', value: '0' },
        { type: 'readout', id: 'cc', label: 'Coincidences', value: '0' },
      ],
      update(dt, t) {
        flashB = Math.max(0, flashB - dt * 1.8);
        srcFlash = Math.max(0, srcFlash - dt * 3);
        for (let i = 0; i < lit.length; i++) {
          if (lit[i] > 0) lit[i] = Math.max(0, lit[i] - dt * 0.9);
          pix[i].material.color.copy(tmpCol.copy(offCol).lerp(onCol, Math.min(1, lit[i] * 1.6)));
        }
        lampB.material.color.set(flashB > 0.05 ? C.orange : C.steel);
        glowB.material.opacity = flashB;
        srcGlow.material.opacity = srcFlash * 0.8;
      },
      async run() {
        clear();
        const N = 40, mu = mean();
        ctx.log(st.single
          ? 'Single-photon source: exactly one photon per pulse, 40 pulses.'
          : `Lamp with a mean of ${mu.toFixed(2)} photons per pulse, 40 pulses.`);
        let empty = 0, multi = 0;
        for (let i = 0; i < N; i++) {
          const r = await pulse(i < 3 ? 1.1 : 0.32);
          if (r.n === 0) empty++;
          if (r.n >= 2) multi++;
          if (i < 3) ctx.log(`Pulse ${i + 1}: ${r.n} photon${r.n === 1 ? '' : 's'}, ${r.nA} to A and ${r.nB} to B.`, 'dim');
          if ((i + 1) % 10 === 0) ctx.log(`After ${i + 1} pulses:  A ${tally.a},  B ${tally.b},  both ${tally.both}`, 'hi');
        }
        ctx.log(`Clicks at A: ${tally.a}/${N}, at B: ${tally.b}/${N}, coincidences: ${tally.both}.`, 'ok');
        if (st.single) {
          ctx.log('Each photon was detected whole, at A or at B. Coincidences stay at 0.', 'dim');
        } else {
          const exp = N * (1 - Math.exp(-mu / 2)) ** 2;
          ctx.log(`${empty} pulses were empty and ${multi} held two or more photons. Expected coincidences: about ${exp.toFixed(1)}.`);
          ctx.log('Switch on the single-photon source and run again: coincidences vanish.', 'dim');
        }
      },
      stop() { stopAll(); },
    };
  },
};
