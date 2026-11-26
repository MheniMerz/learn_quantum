// Lesson: Climb the energy ladder. An electron in a box: standing psi waves, energy rungs n^2 E1, photons absorbed or emitted.
export default {
  id: 'levels',
  title: 'Climb the energy ladder',
  short: 'Energy levels',
  track: 'physics',
  kicker: 'Energy quantisation',
  blurb: 'Trap an electron in a box and its energy snaps to a ladder of rungs. Light moves it up and down.',
  overview: {
    text: 'A wave trapped between two walls must fit a whole number of half wavelengths, like a guitar string. Each fit is one allowed energy, so the energy comes in steps. An electron climbs one rung only if a photon brings exactly the right energy.',
    bullets: [
      { icon: 'wave', text: 'Only whole numbers of half waves fit in the box. That is why the energy comes in steps.' },
      { icon: 'zap', text: 'A photon is absorbed only if its energy matches a gap. Any other photon passes by.' },
      { icon: 'bulb', text: 'Falling down a rung gives out a photon whose colour matches the gap. Each atom has its own set of colours.' },
    ],
  },
  deeper: `
    <h4>Stairs, not a ramp</h4>
    <p>A free particle can have any energy, like standing anywhere on a ramp. Trap it in a small space and the picture changes. Only certain energies are allowed, like the steps of a staircase. The smaller the space, the bigger the steps.</p>
    <h4>Fitting a wave in a box</h4>
    <p>The reason is the psi wave. Between two rigid walls the wave must be zero at both walls, because the particle is never found inside them. A wave only does that if a whole number of half wavelengths fits across the box: one, two, three and so on. A wave with a quarter of a wavelength left over would meet a wall at a non-zero height, and that is forbidden.</p>
    <p>Shorter wavelengths mean sharper bends and more energy of motion. The energy therefore grows as the square of the number of half waves: E<sub>n</sub> = n²E₁. Halve the width of the box and every rung rises fourfold.</p>
    <h4>No resting at the bottom</h4>
    <p>Even the lowest rung is above zero. The lowest wave still has one bump, since a flat wave would not vanish at the walls. In plain terms, to hold an electron at one spot would give it a huge spread of momentum, and to give it zero momentum would leave its position wide open. The best compromise is the lowest rung. This is also why an electron does not spiral into the nucleus of an atom.</p>
    <h4>Light in, light out</h4>
    <p>An electron climbs only when a photon of the right energy arrives, hf = gap. A photon that is clearly too strong or too weak goes straight through. This is a resonance, like pushing a swing at the right rhythm. The energy match is not quite enough: the jump must also be allowed. In a symmetric box like this one, light can only change n by an odd number, so 1 → 2 works but 1 → 3 does not, even though 8 E₁ matches that gap. Real atoms have similar rules. While the jump is under way the electron is in a blend of two rungs, and its probability sloshes back and forth at the gap frequency. Once the photon is fully absorbed the electron sits on the higher rung, and its probability cloud is still again. Later it falls back by itself and sends out a photon with the gap energy.</p>
    <h4>No little orbits</h4>
    <p>A real atom is three-dimensional. The electron has no orbit. Its psi wave fills a cloud around the nucleus, and a wave that circles round must also fit a whole number of wavelengths. Higher energy means more oscillations and a more intricate cloud.</p>
    <p>Because each kind of atom has its own ladder, the colours it absorbs and emits form a fingerprint. That is how sodium street lamps glow orange and how astronomers read the makeup of stars.</p>`,
  math: `
    <p>An electron of mass m in a box of width L fits n half wavelengths, so λ<sub>n</sub> = 2L/n. Its momentum is p = h/λ and all its energy is energy of motion:</p>
    <div class="eq">E<sub>n</sub> = p²/2m = n² h² / (8mL²) = n² E₁</div>
    <p>For L = 1 nm the lowest rung is E₁ = 0.376 eV, and in general E₁ = 0.376 eV·nm² / L². So the energies scale as 1/L².</p>
    <p>A photon is absorbed or emitted when its energy equals a gap between rungs:</p>
    <div class="eq">hf = E<sub>m</sub> − E<sub>n</sub> = (m² − n²) E₁</div>
    <p>From n = 1 the gaps are 3, 8, 15 E₁. From n = 2 they are 5 and 12 E₁. From n = 3 the gap is 7 E₁. Light only drives jumps where n changes by an odd number, because the two waves must have opposite symmetry about the centre of the box. So 8 E₁ (1 → 3) and 12 E₁ (2 → 4) are forbidden. A photon with wavelength λ has energy 1239.84 eV·nm / λ.</p>`,
  facts: {
    rows: [
      ['Energy rungs', 'E = 1, 4, 9, 16 × E₁'],
      ['Gaps from n = 1', '3, 8, 15 E₁ (light cannot drive the 8)'],
      ['Gaps from n = 2', '5, 12 E₁ (light cannot drive the 12)'],
      ['Gap from n = 3', '7 E₁'],
      ['E₁ for a 1 nm box', '0.376 eV'],
      ['Sodium lamp', 'Gap of 2.1 eV, orange light at 589 nm'],
    ],
    note: 'Real atoms are not simple boxes, but each element has its own set of absorption and emission lines. Spectrometers use these lines to identify gases in labs, in street lamps and in distant stars.',
  },
  quiz: [
    {
      q: 'You make the box half as wide. What happens to the energy rungs?',
      options: ['They move closer together', 'They stay where they are', 'They rise to twice the energy', 'They rise to four times the energy'],
      answer: 3,
      why: 'The energies scale as 1/L². Halving the width multiplies every rung by four, and the gaps grow by the same factor.',
    },
    {
      q: 'An electron sits on rung n = 1. The rungs are at 1, 4, 9 and 16 E₁. A photon of energy 4 E₁ arrives. What happens?',
      options: ['It is absorbed and the electron goes to n = 2', 'It passes through', 'It is absorbed and the electron goes to n = 3', 'The electron escapes the box'],
      answer: 1,
      why: 'The gap from n = 1 to n = 2 is 4 − 1 = 3 E₁. A photon of 4 E₁ matches no gap, so it passes by.',
    },
    {
      q: 'Why can the electron not sit at rest with zero energy?',
      options: ['Friction keeps it moving', 'Its psi wave must vanish at the walls, so even the lowest wave has a bump and some energy', 'Photons keep pushing it', 'Zero energy is allowed but unlikely'],
      answer: 1,
      why: 'A flat wave cannot be zero at both walls. The lowest allowed wave has one bump, and that curve carries energy: the zero-point energy.',
    },
  ],
  terms: [
    ['Quantisation', 'Restriction of a quantity, here energy, to a set of separate allowed values.'],
    ['Standing wave', 'A wave pattern that stays in place, formed when two waves travelling in opposite directions overlap.'],
    ['Energy level', 'One of the allowed energies of a trapped particle. The levels are drawn as rungs of a ladder.'],
    ['Zero-point energy', 'The energy of the lowest level, which is above zero because the psi wave can never be completely flat.'],
    ['Photon', 'A single packet of light. Its energy is Planck’s constant times its frequency: E = hf.'],
    ['Spectral line', 'A colour of light that an atom absorbs or emits, matching the gap between two of its energy levels.'],
  ],
  code: `
import numpy as np

h, m_e, eV = 6.626e-34, 9.109e-31, 1.602e-19
L = 0.75e-9                                   # the Box width slider (m)

def energy(n):                                # n half wavelengths fit in the box
    return n**2 * h**2 / (8 * m_e * L**2) / eV

E1 = energy(1)
for lo, hi in [(1, 2), (2, 3)]:
    gap = energy(hi) - energy(lo)             # a photon must carry exactly this
    print(lo, '->', hi, round(gap / E1), 'E1 =', round(gap, 2), 'eV')

print('3 E1 photon:', round(1239.84 / (3 * E1)), 'nm')
`,

  build(ctx) {
    const { kit, C, root, THREE } = ctx;
    const V = (x, y, z) => new THREE.Vector3(x, y, z);
    const CX = -1.0, YW = 1.15, AMP = 0.6, LSCALE = 3.6, NOZ = -5.0;
    const SHELF_X = 4.1;
    const st = { n: 1, eps: 3, L: 0.75 };
    const wave = { n1: 1, n2: 1, k: 0 };
    let busy = false;

    const E1 = () => 0.37603 / (st.L * st.L);        // eV
    const boxW = () => LSCALE * st.L;
    const top = (n) => 0.18 + 0.3 * n * n;
    const markerY = (n) => top(n) + 0.3;
    const levelCol = [0, C.blue, C.teal, C.gold, C.orange];

    // colour of a photon from its wavelength; UV and IR get stand-in colours
    const nmColor = (nm) => {
      if (nm < 380) return C.violet;
      if (nm > 780) return 0x9a2f2f;
      let r = 0, g = 0, b = 0;
      if (nm < 440) { r = (440 - nm) / 60; b = 1; }
      else if (nm < 490) { g = (nm - 440) / 50; b = 1; }
      else if (nm < 510) { g = 1; b = (510 - nm) / 20; }
      else if (nm < 580) { r = (nm - 510) / 70; g = 1; }
      else if (nm < 645) { r = 1; g = (645 - nm) / 65; }
      else r = 1;
      let f = 1;
      if (nm < 420) f = 0.4 + (0.6 * (nm - 380)) / 40; else if (nm > 700) f = 0.4 + (0.6 * (780 - nm)) / 80;
      const c = (x) => Math.round(255 * Math.pow(Math.max(0, x * f), 0.8));
      return (c(r) << 16) | (c(g) << 8) | c(b);
    };
    const nmOf = (eV) => 1239.84 / eV;
    const colorFor = (eV) => nmColor(nmOf(eV));
    const describe = (eps) => {
      const e = eps * E1(), nm = nmOf(e);
      return `${eps.toFixed(1)} E₁ = ${e.toFixed(2)} eV, ${nm.toFixed(0)} nm${nm < 380 ? ' (ultraviolet)' : nm > 780 ? ' (infrared)' : ''}`;
    };

    // ---------- bench ----------
    root.add(kit.plate(13, 7, C.paper));

    // light source
    const src = kit.device(1.2, 1.1, 1.1, C.paper, 'light source', C.yellow); src.position.set(-5.7, 0.18, 0); root.add(src);
    const lens = kit.cyl(0.2, 0.3, C.dark, 24); lens.rotation.z = -Math.PI / 2; lens.position.set(-5.0, 1.1, 0); root.add(lens);
    const srcGlow = kit.glow(C.orange, 1.0, 0.8); srcGlow.position.set(-4.75, 1.1, 0); root.add(srcGlow);
    for (const s of [-1, 1]) { const f = kit.cyl(0.08, 0.14, C.steel); f.position.set(-5.7 + s * 0.4, 0.04, 0.5); root.add(f); }

    // the box: floor strip, two glass walls, a dashed zero line
    const floor = kit.box(1, 0.1, 2.2, C.sand); floor.position.set(CX, 0.18, 0); root.add(floor);
    const wallL = new THREE.Group(), wallR = new THREE.Group();
    for (const w of [wallL, wallR]) {
      const slab = kit.glass(new THREE.BoxGeometry(0.2, 1.8, 2.2), C.violet, 0.22, 0.9); slab.position.y = 0.18 + 0.9; w.add(slab);
      const cap = kit.box(0.32, 0.1, 2.3, C.steel); cap.position.y = 1.98; w.add(cap);
      const foot = kit.box(0.34, 0.14, 2.3, C.dark); foot.position.y = 0.18; w.add(foot);
      root.add(w);
    }
    const zeroLine = kit.line([V(0, YW, 0), V(1, YW, 0)], C.ink, { dashed: true, opacity: 0.4 });
    zeroLine.frustumCulled = false; root.add(zeroLine);

    // standing psi wave and its square on the floor
    const WN = 121;
    const waveLine = kit.line(new Array(WN).fill(0).map(() => V(CX, YW, 0)), C.blue);
    waveLine.frustumCulled = false; root.add(waveLine);
    const probLine = kit.line(new Array(WN).fill(0).map(() => V(CX, 0.25, 0.35)), C.orange, { opacity: 0.95 });
    probLine.frustumCulled = false; root.add(probLine);
    const probBase = kit.line([V(0, 0.25, 0.35), V(1, 0.25, 0.35)], C.ink, { dashed: true, opacity: 0.35 });
    probBase.frustumCulled = false; root.add(probBase);

    // psi = a·sin(n1·π·s)·e^(−iω1 t) + b·sin(n2·π·s)·e^(−iω2 t). Returns [Re ψ, |ψ|²].
    // A single rung has a still |ψ|²; only a blend of two rungs makes it slosh, at the gap frequency.
    const psi = (s, t) => {
      const om = (m) => 0.9 * m * m;
      const a = Math.sqrt(1 - wave.k), b = Math.sqrt(wave.k);
      const u1 = a * Math.sin(wave.n1 * Math.PI * s), u2 = b * Math.sin(wave.n2 * Math.PI * s);
      const re = u1 * Math.cos(om(wave.n1) * t) + u2 * Math.cos(om(wave.n2) * t);
      const im = -u1 * Math.sin(om(wave.n1) * t) - u2 * Math.sin(om(wave.n2) * t);
      return [re, re * re + im * im];
    };
    const drawWave = (t) => {
      const W = boxW(), x0 = CX - W / 2;
      const pw = waveLine.geometry.attributes.position, pp = probLine.geometry.attributes.position;
      for (let i = 0; i < WN; i++) {
        const s = i / (WN - 1), [v, d] = psi(s, t);
        pw.setXYZ(i, x0 + s * W, YW + AMP * v, 0);
        pp.setXYZ(i, x0 + s * W, 0.25, 0.35 + 0.55 * d);
      }
      pw.needsUpdate = true; pp.needsUpdate = true;
      waveLine.material.color.set(levelCol[wave.k > 0.5 ? wave.n2 : wave.n1]);
    };
    const layoutBox = () => {
      const W = boxW();
      floor.scale.x = W + 0.3; floor.position.x = CX;
      wallL.position.set(CX - W / 2 - 0.1, 0, 0); wallR.position.set(CX + W / 2 + 0.1, 0, 0);
      for (const l of [zeroLine, probBase]) {
        const p = l.geometry.attributes.position, y = l === zeroLine ? YW : 0.25, z = l === zeroLine ? 0 : 0.35;
        p.setXYZ(0, CX - W / 2, y, z); p.setXYZ(1, CX + W / 2, y, z); p.needsUpdate = true; l.computeLineDistances();
      }
    };

    // energy ladder
    for (const x of [SHELF_X - 1.25, SHELF_X + 1.25]) { const p = kit.cyl(0.07, top(4) + 0.3, C.steel, 12); p.position.set(x, 0.18, -0.65); root.add(p); }
    for (let n = 1; n <= 4; n++) {
      const s = kit.box(2.2, 0.14, 1.4, levelCol[n]); s.position.set(SHELF_X, top(n) - 0.14, 0); root.add(s);
      const l = kit.label(`n = ${n}   ${n * n} E₁`, 0.5, { bg: '#fffaf2', border: '#14213d' });
      l.position.set(SHELF_X - 2.1, top(n) + 0.05, 0.3); root.add(l);
    }
    const marker = new THREE.Group(); marker.position.set(SHELF_X, markerY(1), 0.05); root.add(marker);
    marker.add(kit.sphere(0.24, C.orange));
    const markerGlow = kit.glow(C.orange, 1.3, 0.75); marker.add(markerGlow);

    // photon flights, absorption and emission flashes
    const flying = new Set();
    const burst = kit.glow(C.yellow, 2.4, 0); burst.position.set(CX, YW, 0); root.add(burst);
    let burstLife = 0;
    const flash = (hex) => { burst.material.color.set(hex); burstLife = 1; };

    const newPhoton = (hex, x, y, z) => {
      const p = kit.photon(hex, 0.14); p.position.set(x, y, z); p.setAngle(Math.random() * Math.PI); root.add(p); flying.add(p); return p;
    };
    const dropPhoton = (p) => { root.remove(p); flying.delete(p); kit.disposeTree(p); };

    const fly = async (p, to, dur, fade) => {
      const from = p.position.clone();
      await ctx.tween(dur, (k) => {
        p.position.lerpVectors(from, to, k);
        if (fade) p.scale.setScalar(1 - Math.max(0, (k - 0.75) / 0.25));
      }, 'linear');
    };

    const show = () => {
      const e = st.n * st.n * E1();
      ctx.ui.set('lv', String(st.n));
      ctx.ui.set('en', `${st.n * st.n} E₁ = ${e.toFixed(2)} eV`);
      ctx.ui.set('e1', E1().toFixed(2) + ' eV');
      ctx.ui.set('pe', `${st.eps.toFixed(1)} E₁ = ${(st.eps * E1()).toFixed(2)} eV`);
      srcGlow.material.color.set(colorFor(st.eps * E1()));
    };
    const setLevel = (n) => {
      st.n = n; wave.n1 = n; wave.n2 = n; wave.k = 0; marker.position.y = markerY(n); show();
    };
    setLevel(1); layoutBox(); drawWave(0);

    // electron moves between rungs: the wave blends the two standing waves while the marker climbs
    const jump = async (m) => {
      const from = st.n, y0 = markerY(from), y1 = markerY(m);
      wave.n1 = from; wave.n2 = m;
      await ctx.tween(0.9, (k) => { wave.k = k; marker.position.y = kit.lerp(y0, y1, k) + Math.sin(k * Math.PI) * 0.2; }, 'inOut');
      setLevel(m);
    };

    const gapsFrom = (n) => { const g = []; for (let q = n + 1; q <= 4; q++) g.push(q * q - n * n); return g; };

    // send a photon of eps (units of E1) at the electron
    const shoot = async () => {
      const eps = st.eps, n = st.n;
      let m = 0, forbidden = 0;
      for (let q = n + 1; q <= 4; q++) if (Math.abs(eps - (q * q - n * n)) < 0.25) { if ((q - n) % 2) m = q; else forbidden = q; }
      const hex = colorFor(eps * E1());
      const p = newPhoton(hex, NOZ, YW, 0);
      if (m) {
        await fly(p, V(CX, YW, 0), 1.0, false);
        dropPhoton(p); flash(hex);
        ctx.log(`Photon ${describe(eps)}: matches the gap ${n} → ${m} (${m * m - n * n} E₁). Absorbed.`, 'ok');
        await jump(m);
      } else if (forbidden) {
        await fly(p, V(CX + boxW() / 2 + 2.2, YW, 0), 1.7, true);
        dropPhoton(p);
        ctx.log(`Photon ${describe(eps)}: matches the gap ${n} → ${forbidden}, but that jump is forbidden. In this box light can only change n by an odd number. It passes through.`, 'warn');
      } else {
        await fly(p, V(CX + boxW() / 2 + 2.2, YW, 0), 1.7, true);
        dropPhoton(p);
        const g = gapsFrom(n);
        ctx.log(`Photon ${describe(eps)}: no match. ${g.length ? 'Gaps from n = ' + n + ' are ' + g.join(', ') + ' E₁.' : 'There is no higher rung to reach.'} It passes through.`, 'warn');
      }
      return m;
    };

    // electron drops from its level to a lower one and a photon leaves
    const emit = async (to) => {
      const from = st.n, gap = from * from - to * to, hex = colorFor(gap * E1());
      await jump(to);
      flash(hex);
      const p = newPhoton(hex, CX, YW, 0);
      ctx.log(`Decay ${from} → ${to}: photon of ${gap} E₁ leaves (${describe(gap)}).`, 'hi');
      await fly(p, V(CX + (Math.random() - 0.5) * 3, YW, 3.4), 1.2, true);
      dropPhoton(p);
    };

    return {
      view: { zoom: 0.84, target: [-0.3, 2.0, 0] },
      callouts: [
        { title: 'Light source', text: 'Tunable photons. The colour follows the slider.', icon: 'bulb', color: C.yellow, side: 'tl', at: [-5.7, 1.9, 0] },
        { title: 'Standing wave', text: 'Psi must vanish at the walls: only whole half waves fit.', icon: 'wave', color: C.blue, side: 't', at: () => [CX, YW + 0.6, 0] },
        { title: 'Energy ladder', text: 'Rungs at 1, 4, 9, 16 times the lowest energy.', icon: 'layers', color: C.orange, side: 'tr', at: [SHELF_X, top(4) + 0.4, 0] },
        { title: 'Current level', text: 'The glowing marker shows the electron’s rung.', icon: 'target', color: C.red, side: 'r', at: () => marker.position.clone() },
        { title: 'Lowest rung', text: 'Even here the wave has energy. No resting at zero.', icon: 'info', color: C.teal, side: 'b', at: [SHELF_X, top(1) + 0.2, 0.5] },
        { title: 'Odds on floor', text: 'The square of psi: where the electron may be found.', icon: 'hist', color: C.violet, side: 'bl', at: () => [CX, 0.3, 0.7] },
      ],
      controls: [
        { type: 'slider', id: 'eps', label: 'Photon energy', min: 1, max: 16, step: 0.1, value: 3, format: (v) => (+v).toFixed(1) + ' E₁', onInput: (v) => { st.eps = +v; show(); } },
        { type: 'slider', id: 'L', label: 'Box width', min: 0.4, max: 1.5, step: 0.05, value: 0.75, format: (v) => (+v).toFixed(2) + ' nm', onInput: (v) => { st.L = +v; layoutBox(); show(); } },
        { type: 'button', label: 'Fire photon', icon: 'zap', onClick: async () => { if (busy) return; busy = true; await shoot(); busy = false; } },
        {
          type: 'button', label: 'Let it decay', icon: 'repeat', onClick: async () => {
            if (busy) return;
            if (st.n === 1) { ctx.log('Already on the lowest rung. Nothing lower to drop to.', 'dim'); return; }
            const down = []; for (let q = 1; q < st.n; q++) if ((st.n - q) % 2) down.push(q); // allowed drops only
            busy = true; await emit(down[Math.floor(Math.random() * down.length)]); busy = false;
          },
        },
        { type: 'readout', id: 'lv', label: 'Level n', value: '1' },
        { type: 'readout', id: 'en', label: 'Energy', value: '1 E₁' },
        { type: 'readout', id: 'e1', label: 'E₁', value: '0.67 eV' },
        { type: 'readout', id: 'pe', label: 'Photon', value: '3.0 E₁' },
      ],
      update(dt, t) {
        drawWave(t);
        markerGlow.material.opacity = 0.6 + 0.2 * Math.sin(t * 5);
        srcGlow.material.opacity = 0.65 + 0.15 * Math.sin(t * 4);
        if (burstLife > 0) { burstLife = Math.max(0, burstLife - dt * 1.5); burst.material.opacity = burstLife; burst.scale.setScalar(1.2 + 1.8 * (1 - burstLife)); }
      },
      async run() {
        busy = true;
        setLevel(1);
        ctx.log(`Electron in a box ${st.L.toFixed(2)} nm wide. Rungs at 1, 4, 9, 16 E₁, with E₁ = ${E1().toFixed(2)} eV.`);
        ctx.log('On n = 1 the gaps up are 3, 8 and 15 E₁, but light can only drive the odd jumps (3 and 15).', 'dim');
        const steps = [2, 8, 3, 5];
        for (const e of steps) {
          st.eps = e; ctx.ui.set('eps', e); show();
          await shoot();
          await ctx.wait(0.5);
        }
        ctx.log('Now the excited electron falls back down, one rung at a time.', 'dim');
        await emit(2);
        await ctx.wait(0.4);
        await emit(1);
        ctx.log('Photons came in at 3 and 5 E₁ and went out at 5 and 3 E₁: the same colours.', 'ok');
        ctx.log('Only these colours work. An atom’s set of lines is its fingerprint.', 'dim');
        busy = false;
      },
      stop() {
        for (const p of [...flying]) dropPhoton(p);
        burstLife = 0; burst.material.opacity = 0;
        setLevel(1); busy = false;
      },
    };
  },
};
