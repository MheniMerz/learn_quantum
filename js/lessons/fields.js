// Quantum fields: a grid of spheres on springs is a field. A localised ripple is one quantum (a particle).
// The detector plate absorbs each quantum whole, at one random cell chosen by the ripple's spread.
export default {
  id: 'fields',
  title: 'Ripples in a quantum field',
  short: 'Quantum fields',
  track: 'physics',
  kicker: 'Quantum fields',
  blurb: 'A grid of springs stands in for a field. Pluck it and a single ripple, one particle, crosses the grid.',
  overview: {
    text: 'Think of a field as a grid of tiny springy things, one for each point of space. Disturb the grid and a ripple runs across it. In quantum physics the ripples come in whole units. One unit of the electromagnetic field is a photon. One unit of the electron field is an electron.',
    bullets: [
      { icon: 'wave', text: 'A particle is a lump of ripple in a field, not a tiny stone.' },
      { icon: 'target', text: 'A ripple spreads out, yet a detector takes all of it at one spot, with one click.' },
      { icon: 'layers', text: 'Even with no ripples, the quantum field never rests completely still.' },
    ],
  },
  deeper: `
    <h4>Particles and fields</h4>
    <p>Old physics had two kinds of ingredient: particles, which have mass and charge, and fields, which carry forces across empty space. Fields earned their place because they hold energy and momentum while a disturbance is on its way. If the Earth shifted, the Moon would feel it only after about 1.3 seconds. In between, the news travels as a ripple in the gravitational field.</p>
    <h4>A grid of springs</h4>
    <p>Picture a huge grid of little masses, each joined to its neighbours by springs. Pluck the middle one and a wave spreads out. A field is like that, with a value at every point. Now make the grid quantum, and pluck gently. Sensors around the edge do not all twitch a little. Only a few fire, with full strength, and a different few each time. As the pluck gets weaker, fewer fire, never weaker ones. The energy comes in identical lumps called quanta.</p>
    <h4>What a photon is</h4>
    <p>For one colour of light, each quantum carries E = hf, where f is the frequency and h is Planck’s constant. A photon is one quantum of excitation of the electromagnetic field. It is not a tiny bullet. It can be a tight clump or a broad ripple, depending on how it was made. What makes it a particle is that it is indivisible. A classical ripple would give a little energy to every detector in reach. A quantum ripple gives all of it to one detector, picked at random with the odds set by the ripple’s shape.</p>
    <h4>Electrons are ripples too</h4>
    <p>The same idea covers matter. There is an electron field filling space, and an electron is one excitation of it. Every kind of elementary particle has its own field, shared with its antiparticle. Fields can swap energy: a high-energy photon passing close to an atomic nucleus can vanish while an electron and a positron appear. A lone photon in empty space cannot do this, because energy and momentum could not both be conserved. It needs very high energies, which is why pencils do not pop in and out of existence.</p>
    <h4>The quantum vacuum</h4>
    <p>Remove every quantum and the field is in its lowest-energy state, the vacuum. It still jitters. A field with a value of exactly zero and a rate of change of exactly zero would break the uncertainty principle. Measurements of hydrogen’s energy levels match theory only when this jitter is included.</p>
    <h4>Where mass comes from</h4>
    <p>The Higgs field fills all of space, almost entirely in its vacuum state. An electron moving through it meets resistance to being accelerated, and that resistance is its mass. The Higgs particle seen in 2012 is a rare ripple of that field.</p>`,
  math: `
    <p>The energy of one quantum of a field oscillating at frequency f:</p>
    <div class="eq">E = hf &nbsp;&nbsp; h = 6.626 × 10<sup>−34</sup> J·s</div>
    <p>A mode of the light field, or of any field whose quanta can pile up, holding n quanta has energy:</p>
    <div class="eq">E<sub>n</sub> = (n + ½) hf</div>
    <p>Setting n = 0 leaves the vacuum energy ½hf. That leftover is the jitter. A detector can absorb energy only in steps of hf, so a mode of 5 GHz gives up 3.3 × 10<sup>−24</sup> J per click, never half of that. Electron fields follow a different rule: one mode holds at most one electron.</p>
    <p>When a photon turns into an electron and a positron, one quantum leaves the light field and two enter the electron field: an electron and its antiparticle. A nearby nucleus takes up some momentum. Energy is conserved, with E = mc² setting the price of the pair.</p>`,
  facts: {
    rows: [
      ['One quantum of light', 'E = hf, a photon'],
      ['One quantum of the electron field', 'An electron'],
      ['Empty field', 'The quantum vacuum, never fully still'],
      ['Planck’s constant', 'h = 6.626 × 10⁻³⁴ J·s'],
      ['Higgs particle', 'Detected at CERN in 2012'],
      ['Photon at 5 GHz', 'E = 3.3 × 10⁻²⁴ J'],
    ],
    note: 'Superconducting quantum chips use microwave resonators that hold zero, one or a few photons of field energy. They are kept very cold so that heat does not fill them with stray photons. Cooling removes this thermal noise, but the vacuum jitter remains even at absolute zero.',
  },
  quiz: [
    {
      q: 'You pluck a quantum grid more and more gently. What do the edge sensors show?',
      options: [
        'Every sensor twitches, more weakly each time',
        'Fewer sensors fire, each as strongly as before',
        'No sensor ever fires',
        'All sensors fire together',
      ],
      answer: 1,
      why: 'Energy arrives in whole quanta. A weaker pluck makes fewer quanta, not weaker ones.',
    },
    {
      q: 'A photon is best described as:',
      options: [
        'A tiny solid ball of light',
        'One indivisible quantum of excitation of the electromagnetic field',
        'A wave that gives a little energy to every detector',
        'A hole in the vacuum',
      ],
      answer: 1,
      why: 'The ripple can be spread out, but a detector takes all of it at once. Nothing smaller than one quantum exists.',
    },
    {
      q: 'The quantum vacuum is:',
      options: [
        'Truly nothing',
        'The lowest-energy state of the fields, which still jitters',
        'Full of ordinary particles',
        'An old name for the ether',
      ],
      answer: 1,
      why: 'A field cannot sit perfectly still, because zero value and zero rate of change together break the uncertainty principle.',
    },
  ],
  terms: [
    ['Field', 'A quantity defined at every point of space, such as the electromagnetic field, that can carry energy and momentum as ripples.'],
    ['Quantum', 'The smallest unit of excitation of a field at a given frequency. Energy is exchanged in whole quanta.'],
    ['Photon', 'One quantum of excitation of the electromagnetic field, with energy E = hf.'],
    ['Quantum vacuum', 'The lowest-energy state of the fields. It holds no quanta but still jitters.'],
    ['Vacuum fluctuations', 'Random small changes in a field that remain even when it holds no quanta.'],
    ['Higgs field', 'A field filling space whose vacuum gives elementary particles their resistance to acceleration, which is their mass.'],
  ],
  code: `
import random
from math import exp

h, f = 6.626e-34, 5e9           # Planck constant, a 5 GHz mode

def pluck(rows=10, spread=2.0):
    """One quantum crosses the grid as a broad ripple.
    A detector takes all of it at one cell, chosen by the ripple's shape."""
    w = [exp(-((i - 4.5) / spread) ** 2) for i in range(rows)]
    return random.choices(range(rows), weights=w)[0]

clicks = [pluck() for _ in range(3)]      # three quanta in
energy = len(clicks) * h * f              # whole units of hf only
print(clicks, energy)
`,

  build(ctx) {
    const { kit, C, root, THREE } = ctx;
    const N = 10, SP = 0.68, Y0 = 0.95, R = 0.17;
    const XD = 3.85;                       // where the detector plate absorbs
    const X0 = -3.8;                      // where a quantum is launched
    const gx = (j) => (j - (N - 1) / 2) * SP, gz = (i) => (i - (N - 1) / 2) * SP;
    const FIELD = {
      light: { col: C.yellow, speed: 3.0, name: 'light' },
      electron: { col: C.blue, speed: 1.9, name: 'electron' },
    };
    const st = { field: 'light', freq: 1.5, jitter: true, logClicks: false };
    const packets = [];                   // { xc, v, f, fade, state, field }
    const kicks = [];                     // { row, age }
    const flash = new Array(N).fill(0);
    let clicks = 0, swing = 0, jGain = 1;

    root.add(kit.plate(10.4, 7.4, C.paper));
    const mat0 = kit.rbox(7.4, 0.05, 7.2, C.cream, 0.2); mat0.position.set(0, 0.18, 0); root.add(mat0);

    // the grid of spheres
    const hash = (a, b, c) => { const v = Math.sin(a * 127.1 + b * 311.7 + c * 74.7) * 43758.5453; return v - Math.floor(v); };
    const cells = [];
    for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) {
      const s = kit.sphere(R, C.steel); s.position.set(gx(j), Y0, gz(i)); root.add(s);
      cells.push({ i, j, s, p1: hash(i, j, 1) * 6.283, p2: hash(i, j, 2) * 6.283, w1: 2.2 + 2.4 * hash(i, j, 3), w2: 3.1 + 2.6 * hash(i, j, 4) });
    }
    const at = (i, j) => cells[i * N + j];
    // springs and stalks as one line set, rewritten each frame
    const segs = [];
    for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) {
      segs.push([i, j, -1, -1]);                // stalk to the floor
      if (j < N - 1) segs.push([i, j, i, j + 1]);
      if (i < N - 1) segs.push([i, j, i + 1, j]);
    }
    const lineGeo = new THREE.BufferGeometry();
    const linePos = new Float32Array(segs.length * 6);
    lineGeo.setAttribute('position', new THREE.BufferAttribute(linePos, 3));
    const lines = new THREE.LineSegments(lineGeo, new THREE.LineBasicMaterial({ color: C.ink, transparent: true, opacity: 0.45 }));
    lines.layers.set(1); lines.frustumCulled = false; root.add(lines);

    // plucker on the left
    const pBase = kit.device(1.0, 0.7, 1.4, C.paper, null, C.orange); pBase.position.set(-4.4, 0.18, 0); root.add(pBase);
    const hammer = new THREE.Group(); hammer.position.set(-4.4, 1.0, 0); root.add(hammer);
    const rod = kit.cyl(0.06, 0.8, C.steel); rod.position.y = 0; hammer.add(rod);
    const head = kit.sphere(0.17, C.orange); head.position.y = 0.85; hammer.add(head);
    const pivot = kit.sphere(0.1, C.dark); pivot.position.set(-4.4, 1.0, 0); root.add(pivot);

    // detector plate on the right, with ten lamps
    const plate = kit.rbox(0.55, 0.45, 7.2, C.paper, 0.1); plate.position.set(4.4, 0.18, 0); root.add(plate);
    const stripe = kit.rbox(0.59, 0.06, 7.24, C.red, 0.1); stripe.position.set(4.4, 0.63, 0); root.add(stripe);
    const lamps = [];
    for (let i = 0; i < N; i++) {
      const l = kit.sphere(0.14, C.steel); l.position.set(4.4, 0.82, gz(i)); root.add(l);
      const g = kit.glow(C.red, 1.2, 0); g.position.copy(l.position); root.add(g);
      lamps.push({ l, g });
    }

    // labels that swap with the chosen field
    const lab = (t, x, y, z, col) => { const l = kit.label(t, 0.5, { bg: '#fffaf2', border: col }); l.position.set(x, y, z); l.visible = false; root.add(l); return l; };
    const fieldLab = { light: lab('ELECTROMAGNETIC FIELD', -0.6, 1.9, -3.6, '#f5b83d'), electron: lab('ELECTRON FIELD', -0.6, 1.9, -3.6, '#2f6fde') };
    const detLab = { light: lab('PHOTODETECTORS', 2.4, 1.4, -3.6, '#e5484d'), electron: lab('ELECTRON DETECTORS', 2.4, 1.4, -3.6, '#e5484d') };
    const showLabels = () => { for (const k of ['light', 'electron']) { fieldLab[k].visible = detLab[k].visible = st.field === k; } };
    showLabels();

    const accent = new THREE.Color(C.yellow), base = new THREE.Color(C.steel), tmp = new THREE.Color();
    const sigz = (xc) => 0.9 + 0.3 * Math.max(0, xc - X0);

    const alive = () => packets.filter((p) => p.state === 'fly').length;
    const showCounts = () => {
      const fly = packets.filter((p) => p.state === 'fly');
      ctx.ui.set('quanta', String(fly.length));
      ctx.ui.set('clicks', String(clicks));
      ctx.ui.set('energy', fly.length ? fly.reduce((a, p) => a + p.f, 0).toFixed(1) + ' hf₀' : '0');
    };
    const addQuantum = () => {
      if (alive() >= 8) return false;
      const F = FIELD[st.field];
      packets.push({ xc: X0, v: F.speed, f: st.freq, fade: 1, state: 'fly', field: st.field });
      swing = 1;
      showCounts();
      return true;
    };
    const absorb = (p) => {
      const sz = sigz(p.xc);
      const w = []; let tot = 0;
      for (let i = 0; i < N; i++) { const v = Math.exp(-((gz(i)) ** 2) / (sz * sz)); w.push(v); tot += v; }
      let r = Math.random() * tot, row = 0;
      while (row < N - 1 && r >= w[row]) { r -= w[row]; row++; }
      p.state = 'gone'; p.row = row;
      flash[row] = 1; kicks.push({ row, age: 0 }); clicks++;
      showCounts();
      if (st.logClicks) ctx.log(`Click ${clicks - baseClicks}: cell ${row + 1} of ${N} took the whole quantum.`, 'hi');
    };
    let baseClicks = 0;

    // value of the packet part of the field at a cell
    const packetU = (x, z) => {
      let u = 0;
      for (const p of packets) {
        const dx = x - p.xc, sz = sigz(p.xc);
        if (Math.abs(dx) > 3.2) continue;
        const k = 1.8 * p.f;
        u += 0.5 * p.fade * Math.sqrt(0.9 / sz) * Math.exp(-(dx * dx) / (2 * 0.9 * 0.9)) * Math.exp(-(z * z) / (2 * sz * sz)) * Math.cos(k * dx);
      }
      return u;
    };

    const refresh = (t) => {
      accent.set(FIELD[st.field].col);
      for (const c of cells) {
        const x = gx(c.j), z = gz(c.i);
        let up = packetU(x, z);
        for (const k of kicks) if (k.row === c.i && c.j >= N - 2) up += (c.j === N - 1 ? 0.5 : 0.22) * Math.exp(-k.age * 3.5) * Math.cos(k.age * 16);
        const uj = jGain * 0.07 * (Math.sin(c.w1 * t + c.p1) + Math.sin(c.w2 * t + c.p2)) * 0.5;
        const u = up + uj;
        c.u = u;
        c.s.position.y = Y0 + u;
        tmp.copy(base).lerp(accent, Math.min(1, Math.abs(up) * 2.4));
        c.s.material.color.copy(tmp);
      }
      let k = 0;
      const put = (x, y, z) => { linePos[k++] = x; linePos[k++] = y; linePos[k++] = z; };
      for (const [i, j, i2, j2] of segs) {
        const a = at(i, j);
        put(gx(j), Y0 + a.u, gz(i));
        if (i2 < 0) put(gx(j), 0.2, gz(i));
        else { const b = at(i2, j2); put(gx(j2), Y0 + b.u, gz(i2)); }
      }
      lineGeo.attributes.position.needsUpdate = true;
    };
    refresh(0);

    const firstQuantum = () => { const p = packets.find((q) => q.state === 'fly'); return p ? new THREE.Vector3(p.xc, Y0 + 0.4, 0) : new THREE.Vector3(-1.5, Y0 + 0.4, 0); };

    return {
      view: { zoom: 0.92, target: [0.3, 0.8, 0] },
      callouts: [
        { title: 'The field', text: 'One springy value at every point of space.', icon: 'layers', color: C.blue, side: 'tl', at: [gx(1), Y0 + 0.2, gz(1)] },
        { title: 'Vacuum jitter', text: 'Even with no quanta, the field never sits quite still.', icon: 'wave', color: C.violet, side: 't', at: [gx(5), Y0 + 0.1, gz(0)] },
        { title: 'One quantum', text: 'A lump of ripple. This is what a particle is.', icon: 'atom', color: C.orange, side: 'l', at: firstQuantum },
        { title: 'Plucker', text: 'Adds one quantum of energy to the field.', icon: 'zap', color: C.orange, side: 'bl', at: [-4.4, 1.5, 0] },
        { title: 'Detector plate', text: 'Takes a whole quantum at one cell, with one click.', icon: 'target', color: C.red, side: 'r', at: [4.4, 0.9, 1.5] },
        { title: 'E = hf', text: 'Energy comes in whole units. No half quanta.', icon: 'ruler', color: C.teal, side: 'br', at: [gx(7), Y0, gz(9)] },
      ],
      controls: [
        { type: 'select', id: 'field', label: 'Field', options: [['light', 'Light'], ['electron', 'Electron']], value: 'light', onChange: (v) => { st.field = FIELD[v] ? v : 'light'; showLabels(); } },
        { type: 'slider', id: 'freq', label: 'Frequency f', min: 1, max: 2, step: 0.1, value: 1.5, unit: ' f₀', format: (v) => (+v).toFixed(1), onInput: (v) => { st.freq = +v; } },
        { type: 'toggle', id: 'jitter', label: 'Show vacuum jitter', value: true, onChange: (on) => { st.jitter = !!on; } },
        { type: 'button', label: 'Add one quantum', icon: 'plus', primary: true, onClick: () => { addQuantum(); } },
        { type: 'button', label: 'Clear', onClick: () => { packets.length = 0; clicks = 0; baseClicks = 0; showCounts(); ctx.clearLog(); } },
        { type: 'break' },
        { type: 'readout', id: 'quanta', label: 'Quanta in field', value: '0' },
        { type: 'readout', id: 'clicks', label: 'Clicks', value: '0' },
        { type: 'readout', id: 'energy', label: 'Energy in field', value: '0' },
      ],
      update(dt, t) {
        jGain += ((st.jitter ? 1 : 0) - jGain) * Math.min(1, dt * 5);
        for (const p of packets) {
          if (p.state === 'fly') { p.xc += p.v * dt; if (p.xc >= XD) absorb(p); }
          else p.fade = Math.max(0, p.fade - dt / 0.25);
        }
        for (let i = packets.length - 1; i >= 0; i--) if (packets[i].state === 'gone' && packets[i].fade <= 0) packets.splice(i, 1);
        for (let i = kicks.length - 1; i >= 0; i--) { kicks[i].age += dt; if (kicks[i].age > 2) kicks.splice(i, 1); }
        for (let i = 0; i < N; i++) {
          flash[i] = Math.max(0, flash[i] - dt * 1.4);
          lamps[i].l.material.color.set(flash[i] > 0.05 ? C.red : C.steel);
          lamps[i].g.material.opacity = flash[i];
        }
        swing = Math.max(0, swing - dt * 3);
        hammer.rotation.z = -Math.sin(swing * Math.PI) * 0.9;
        refresh(t);
      },
      async run() {
        packets.length = 0; kicks.length = 0; showCounts();
        baseClicks = clicks; st.logClicks = true;
        const F = FIELD[st.field];
        ctx.log(`${st.field === 'light' ? 'Electromagnetic' : 'Electron'} field, no quanta yet.${st.jitter ? ' The grid jitters a little: that is the vacuum.' : ''}`);
        for (let k = 1; k <= 3; k++) {
          addQuantum();
          ctx.log(`Quantum ${k} added: one lump of energy, E = hf = ${st.freq.toFixed(1)} hf₀.`, 'dim');
          await ctx.wait(1.4);
        }
        let guard = 0;
        while (clicks - baseClicks < 3 && guard++ < 400) await ctx.wait(0.1);
        st.logClicks = false;
        await ctx.wait(0.6);
        ctx.log(`Three quanta in, three clicks out, ${(3 * st.freq).toFixed(1)} hf₀ delivered in whole units.`, 'ok');
        ctx.log(`Each ripple spread over many cells, yet one cell took all of it. ${F.name === 'light' ? 'A photon' : 'An electron'} is a quantum of its field, not a tiny ball.`, 'dim');
      },
      stop() {
        st.logClicks = false;
        packets.length = 0; kicks.length = 0; flash.fill(0); swing = 0;
        showCounts();
      },
    };
  },
};
