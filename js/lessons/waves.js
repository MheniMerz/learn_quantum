// Lesson: Matter makes waves. Electrons, one at a time, through two slits onto a tiled detection screen.
// Probabilities come from the real two-slit formula with the de Broglie wavelength lambda = h / (m v).
export default {
  id: 'waves',
  title: 'Matter makes waves',
  short: 'Matter waves',
  track: 'physics',
  kicker: 'Psi waves',
  blurb: 'Fire electrons one at a time at two slits. Each lands as a dot, and the dots build into stripes.',
  overview: {
    text: 'Every electron or atom comes with a psi wave, a wave of possibility that spreads through both slits at once. Each particle still lands as one dot. Where the psi wave is big, dots are likely. Where it cancels, dots never land. Fire enough of them and the stripes appear.',
    bullets: [
      { icon: 'wave', text: 'The psi wave is not made of anything. Its size at a spot sets the odds of a dot landing there.' },
      { icon: 'ruler', text: 'The wavelength is set by momentum: λ = h/p. A faster particle has a shorter wavelength and finer stripes.' },
      { icon: 'target', text: 'Close one slit and the stripes vanish, because there is nothing left to interfere with.' },
    ],
  },
  deeper: `
    <h4>Ripples from a lone electron</h4>
    <p>Fire electrons one at a time at a wall with two narrow slits. Each electron ends as a single dot on a detecting screen. After hundreds of dots a pattern shows up: bands where dots pile up and bands where almost none arrive. Ripples on a pond make the same picture. Waves spread from each slit and overlap. Where crest meets crest the water heaves, and where crest meets trough it stays flat. This is interference.</p>
    <h4>What is waving?</h4>
    <p>Not water, and not the electron itself. The thing that ripples is called the psi wave, written ψ. It is a wave of possibility. It leaves both slits at once and has a value at every point of the screen. Where the two ripples add up, ψ is large. Where they cancel, ψ is zero.</p>
    <p>The psi wave can be spread out, but a detector always finds the electron at one point. What ψ controls is the odds: the chance of a dot at a spot is the square of ψ there. A spot where ψ is zero is a spot where no dot ever lands, even though dots land on both sides of it.</p>
    <h4>How long is the wave?</h4>
    <p>The wavelength is the distance from one crest to the next. For matter it is fixed by momentum, which is mass times speed: λ = h/p, where h is Planck's constant, an extremely small number. More speed means more momentum and a shorter wavelength. An electron at a million metres per second has a wavelength of about 0.7 nanometres, close to the spacing between atoms. A thrown ball has a wavelength far too small to show any stripes, which is why everyday objects look like plain particles.</p>
    <h4>Reading the stripes</h4>
    <p>The stripes are spaced by roughly the wavelength times the distance to the screen, divided by the slit spacing. A shorter wavelength or wider slit spacing gives finer stripes. Close one slit and only one set of ripples is left, so the two-slit stripes disappear. What remains is the diffraction of a single slit: a broad central peak with faint side fringes.</p>
    <p>Notice what is not being claimed. The electron is not a wave one moment and a particle the next. One psi wave carries all the possibilities, and the detector turns them into a single dot.</p>`,
  math: `
    <p>The wavelength of any particle follows from its momentum p = mv (de Broglie):</p>
    <div class="eq">λ = h / p = h / (m v) &nbsp; with &nbsp; h = 6.63 × 10<sup>−34</sup> J·s</div>
    <p>For an electron (m = 9.11 × 10<sup>−31</sup> kg) at v = 10<sup>6</sup> m/s this gives λ ≈ 0.73 nm. Two slits a distance d apart, with screen distance L, give the odds of a landing at position x:</p>
    <div class="eq">P(x) ∝ cos²(π d x / λL) × sinc²(π a x / λL)</div>
    <p>The cosine factor makes stripes spaced by λL/d. The sinc factor is the single-slit envelope of width a. This is the Born rule: P = |ψ|², where ψ adds the contributions of both slits first.</p>
    <p>With one slit closed there is only the envelope term, centred behind the open slit.</p>`,
  facts: {
    rows: [
      ['Electron at 10⁶ m/s', 'λ ≈ 0.73 nm'],
      ['Electron at 4 × 10⁶ m/s', 'λ ≈ 0.18 nm'],
      ['Thrown ball (0.15 kg, 40 m/s)', 'λ ≈ 10⁻³⁴ m, far too small to see'],
      ['Stripe spacing', 'λL / d'],
      ['One slit closed', 'No two-slit stripes; one broad diffraction peak with faint side fringes'],
    ],
    note: 'Two-slit interference has been seen with electrons, neutrons, atoms and even large molecules of hundreds of atoms. The scene here stretches the sizes so the stripes are easy to see.',
  },
  quiz: [
    {
      q: 'You speed the electrons up and keep the slits the same. What happens to the stripes?',
      options: ['They get wider apart', 'They get closer together', 'They stay exactly the same', 'They disappear'],
      answer: 1,
      why: 'More speed means more momentum, so λ = h/p gets shorter. The stripe spacing λL/d shrinks with it.',
    },
    {
      q: 'What does the psi wave tell you about one electron?',
      options: ['Exactly where it will land', 'How big the electron is', 'The odds of finding it at each spot', 'Which slit it went through'],
      answer: 2,
      why: 'The square of ψ at a spot is the chance of detecting the electron there. One electron still lands at one point.',
    },
    {
      q: 'You close one slit. Why do the stripes disappear?',
      options: ['Half the electrons are lost', 'Only one set of ripples is left, so the two slits cannot interfere', 'The electrons slow down', 'The wavelength becomes zero'],
      answer: 1,
      why: 'The stripes come from the psi waves of both slits adding and cancelling. With one slit open only that slit’s own diffraction remains: a broad peak with faint side fringes.',
    },
  ],
  terms: [
    ['Psi wave', 'The wave of possibility attached to a particle. Its squared size at a place gives the chance of detecting the particle there.'],
    ['Wavelength', 'The distance between one crest of a wave and the next.'],
    ['Interference', 'Two waves overlapping so that they reinforce each other in some places and cancel in others.'],
    ['de Broglie wavelength', 'The wavelength of a particle, equal to Planck’s constant divided by its momentum.'],
    ['Momentum', 'Mass times velocity: the quantity that keeps an object moving in a straight line.'],
  ],
  code: `
import numpy as np

h, m_e = 6.626e-34, 9.109e-31
v = 2e6                                   # the Speed slider (m/s)
lam = 0.18 * (h / (m_e * v)) * 1e9        # de Broglie wavelength, stretched to scene size
d, a, L = 1.0, 0.18, 5.4                  # slit spacing, slit width, distance to screen

y = np.linspace(-3.2, 3.2, 2000)          # positions on the screen
fringes  = np.cos(np.pi * d * y / (lam * L)) ** 2
envelope = np.sinc(a * y / (lam * L)) ** 2
P = fringes * envelope
P /= P.sum()

hits = np.random.choice(y, size=300, p=P) # 300 electrons, one dot each
counts, _ = np.histogram(hits, bins=56)
`,

  build(ctx) {
    const { kit, C, root, THREE } = ctx;
    const BX = -1.8, SX = 3.6, L = SX - BX;          // barrier and screen x, distance between them
    const ZMAX = 3.2, NB = 56, ROWS = 12, TH = 0.17, BW = (2 * ZMAX) / NB;
    const A_SLIT = 0.18, K_SCALE = 0.18;             // slit width; scene stretch of the wavelength
    const GUN_X = -4.6, YP = 0.75;
    const st = { v: 2, d: 1.0, closed: false };
    const counts = new Array(NB).fill(0);
    let total = 0;

    // ---------- physics ----------
    const lamNm = () => 0.7274 / st.v;               // de Broglie wavelength of an electron, v in 10^6 m/s
    const lamL = () => K_SCALE * lamNm() * L;        // lambda * L in scene units
    const y0 = () => -st.d / 2;                      // the open slit when one is closed
    const sinc2 = (x) => (Math.abs(x) < 1e-6 ? 1 : (Math.sin(x) / x) ** 2);
    const cos2 = (y) => Math.cos((Math.PI * st.d * y) / lamL()) ** 2;
    const prob = (y) => {
      const ll = lamL();
      if (st.closed) return sinc2((Math.PI * A_SLIT * (y - y0())) / ll);
      return cos2(y) * sinc2((Math.PI * A_SLIT * y) / ll);
    };
    const sample = () => {
      for (let i = 0; i < 6000; i++) {
        const y = (Math.random() * 2 - 1) * ZMAX;
        if (Math.random() < prob(y)) return y;
      }
      return 0;
    };
    const bandZone = () => Math.min(ZMAX, lamL() / A_SLIT);   // central lobe of the envelope
    const isBright = (y) => cos2(y) >= 0.5;
    // predicted share of dots in the bright bands (inside the central lobe), or in the central lobe when one slit is closed
    const predicted = () => {
      let a = 0, t = 0;
      if (st.closed) {
        const half = lamL() / A_SLIT, c = y0();
        for (let i = 0; i < 1600; i++) {
          const y = -ZMAX + ((i + 0.5) * 2 * ZMAX) / 1600, p = prob(y);
          t += p; if (Math.abs(y - c) < half) a += p;
        }
        return a / t;
      }
      const zr = bandZone();
      for (let i = 0; i < 1600; i++) {
        const y = -zr + ((i + 0.5) * 2 * zr) / 1600, p = prob(y);
        t += p; if (isBright(y)) a += p;
      }
      return a / t;
    };

    // ---------- bench ----------
    root.add(kit.plate(13, 8, C.paper));
    {
      const pts = [];
      for (let x = -6; x <= 6.01; x += 0.5) for (let z = -3.5; z <= 3.51; z += 0.5) pts.push(x, 0.19, z);
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
      const dots = new THREE.Points(g, new THREE.PointsMaterial({ color: 0x8d97a6, size: 0.06, sizeAttenuation: true }));
      dots.layers.set(1); root.add(dots);
    }

    // electron gun
    const gun = kit.device(1.3, 1.0, 1.2, C.paper, 'e⁻ gun', C.blue); gun.position.set(-5.5, 0.18, 0); root.add(gun);
    const nozzle = kit.cyl(0.2, 0.5, C.dark, 24); nozzle.rotation.z = -Math.PI / 2; nozzle.position.set(-4.85, YP, 0); root.add(nozzle);
    const gunGlow = kit.glow(C.blue, 0.9, 0.6); gunGlow.position.set(-4.55, YP, 0); root.add(gunGlow);
    for (const s of [-1, 1]) { const f = kit.cyl(0.08, 0.14, C.steel); f.position.set(-5.5 + s * 0.45, 0.04, 0.5); root.add(f); }

    // barrier with two slits: three jaws and a plug that closes the front slit
    const jaw = [0, 1, 2].map(() => { const m = kit.box(0.3, 1.5, 1, C.steel); m.position.set(BX, 0.18, 0); root.add(m); return m; });
    const plug = kit.box(0.34, 1.5, A_SLIT, C.red); plug.position.set(BX, 0.18, 0); plug.visible = false; root.add(plug);
    const stripe = kit.box(0.32, 0.08, 6.8, C.blue); stripe.position.set(BX, 1.68, 0); root.add(stripe);
    const layoutBarrier = () => {
      const d = st.d, a = A_SLIT, Z = 3.4;
      const seg = (m, z1, z2) => { m.scale.z = Math.max(z2 - z1, 0.001); m.position.z = (z1 + z2) / 2; };
      seg(jaw[0], -Z, -d / 2 - a / 2); seg(jaw[1], -d / 2 + a / 2, d / 2 - a / 2); seg(jaw[2], d / 2 + a / 2, Z);
      plug.position.z = d / 2; plug.visible = st.closed;
    };

    // detection screen: a grid of tiles, one column per bin; landings stack up from the bottom
    const wall = kit.box(0.2, ROWS * TH + 0.25, 2 * ZMAX + 0.3, C.dark); wall.position.set(SX - 0.15, 0.18, 0); root.add(wall);
    const tiles = new THREE.InstancedMesh(new THREE.BoxGeometry(BW * 0.86, TH * 0.84, 0.06), new THREE.MeshBasicMaterial({ color: 0xffffff }), NB * ROWS);
    tiles.frustumCulled = false; tiles.layers.set(1); root.add(tiles);
    {
      const M = new THREE.Matrix4();
      for (let c = 0; c < NB; c++) for (let r = 0; r < ROWS; r++) {
        M.setPosition(SX + 0.02, 0.28 + (r + 0.5) * TH, -ZMAX + (c + 0.5) * BW); tiles.setMatrixAt(c * ROWS + r, M);
      }
    }
    const cOff = new THREE.Color(0xc2c9d6), cOn = new THREE.Color(C.orange), cTop = new THREE.Color(C.yellow);
    let tileScale = 1;
    const litRows = (c) => (counts[c] ? Math.min(ROWS, Math.ceil(counts[c] / tileScale)) : 0);
    const redraw = () => {
      let mx = 0; for (const c of counts) mx = Math.max(mx, c);
      tileScale = Math.max(1, Math.ceil(mx / ROWS));
      for (let c = 0; c < NB; c++) {
        const lit = litRows(c);
        for (let r = 0; r < ROWS; r++) tiles.setColorAt(c * ROWS + r, r < lit ? (r === lit - 1 ? cTop : cOn) : cOff);
      }
      tiles.instanceColor.needsUpdate = true;
    };
    redraw();
    for (const s of [-1, 1]) { const f = kit.box(0.3, ROWS * TH + 0.55, 0.22, C.steel); f.position.set(SX - 0.15, 0.18, s * (ZMAX + 0.2)); root.add(f); }
    const sl = kit.label('screen', 0.36, { bg: '#fffaf2', border: '#14213d' }); sl.position.set(SX, ROWS * TH + 0.9, 0); root.add(sl);

    // probability curve lying on the floor in front of the screen
    const CN = 241;
    const curve = kit.line(new Array(CN).fill(0).map(() => V(SX + 0.4, 0.21, 0)), C.violet, { opacity: 0.95 });
    curve.frustumCulled = false; root.add(curve);
    root.add(kit.line([V(SX + 0.4, 0.21, -ZMAX), V(SX + 0.4, 0.21, ZMAX)], C.ink, { dashed: true, opacity: 0.4 }));
    function V(x, y, z) { return new THREE.Vector3(x, y, z); }
    const drawCurve = () => {
      const pos = curve.geometry.attributes.position;
      for (let i = 0; i < CN; i++) {
        const y = -ZMAX + (i * 2 * ZMAX) / (CN - 1);
        pos.setXYZ(i, SX + 0.4 + prob(y) * 1.3, 0.21, y);
      }
      pos.needsUpdate = true;
    };

    // psi wave: incoming plane fronts and ripples from each open slit (drawn on the floor)
    const NARC = 40, NSEG = 48, ANG = 1.4, NFR = 16;
    const mkLines = (n, color, opacity) => {
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 6), 3));
      const l = new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color, transparent: true, opacity }));
      l.layers.set(1); l.frustumCulled = false; l.renderOrder = 3; root.add(l); return l;
    };
    const rip = [mkLines(NARC * NSEG, C.teal, 0.95), mkLines(NARC * NSEG, C.blue, 0.95)];
    const fronts = mkLines(NFR, C.blue, 0.9);
    const cs = [], sn = [];
    for (let j = 0; j <= NSEG; j++) { const th = -ANG + (2 * ANG * j) / NSEG; cs.push(Math.cos(th)); sn.push(Math.sin(th)); }
    const WAVE_Y = 0.32;
    const updateWaves = (t) => {
      const sp = Math.max(0.12, 6 * K_SCALE * lamNm());
      const phase = (t * 0.9) % sp;
      // incoming fronts
      {
        const arr = fronts.geometry.attributes.position.array, x0 = GUN_X + 0.3, span = BX - 0.2 - x0;
        const K = Math.min(NFR, Math.ceil(span / sp) + 1); let i = 0;
        for (let k = 0; k < K; k++) {
          const x = x0 + ((phase + k * sp) % (K * sp));
          if (x > x0 + span) continue;
          arr[i++] = x; arr[i++] = WAVE_Y; arr[i++] = -1.5; arr[i++] = x; arr[i++] = WAVE_Y; arr[i++] = 1.5;
        }
        while (i < arr.length) arr[i++] = 0;
        fronts.geometry.attributes.position.needsUpdate = true;
      }
      // ripples
      const Rmax = 7, K = Math.min(NARC, Math.ceil(Rmax / sp) + 1);
      for (let s = 0; s < 2; s++) {
        const arr = rip[s].geometry.attributes.position.array;
        const visible = !(st.closed && s === 1);
        rip[s].visible = visible;
        if (!visible) continue;
        const sx = BX + 0.18, sz = s === 1 ? st.d / 2 : -st.d / 2;
        let i = 0;
        for (let k = 0; k < K; k++) {
          const r = phase + k * sp;
          if (r < 0.06) continue;
          let px = 0, pz = 0, pok = false;
          for (let j = 0; j <= NSEG; j++) {
            const x = sx + r * cs[j], z = sz + r * sn[j];
            const ok = x <= SX - 0.12 && Math.abs(z) <= ZMAX + 0.15;
            if (j > 0) {
              if (ok && pok) { arr[i++] = px; arr[i++] = WAVE_Y; arr[i++] = pz; arr[i++] = x; arr[i++] = WAVE_Y; arr[i++] = z; }
            }
            px = x; pz = z; pok = ok;
          }
        }
        while (i < arr.length) arr[i++] = 0;
        rip[s].geometry.attributes.position.needsUpdate = true;
      }
    };

    // landing flashes
    const flashes = [];
    for (let i = 0; i < 14; i++) { const g = kit.glow(C.yellow, 0.9, 0); g.visible = false; root.add(g); flashes.push({ g, life: 0 }); }
    let fi = 0;
    const flashAt = (c) => {
      const f = flashes[fi++ % flashes.length];
      const lit = litRows(c);
      f.g.position.set(SX + 0.12, 0.28 + (Math.max(lit, 1) - 0.5) * TH, -ZMAX + (c + 0.5) * BW);
      f.life = 1; f.g.visible = true;
    };

    // ---------- actions ----------
    const flying = new Set();
    const land = (y) => {
      const c = kit.clamp(Math.floor((y + ZMAX) / BW), 0, NB - 1, );
      counts[c]++; total++; redraw(); flashAt(c);
      ctx.ui.set('n', String(total));
    };
    const fire = async (dur) => {
      const y = sample();
      if (dur <= 0) { land(y); return y; }
      const g = kit.glow(C.yellow, 0.8, 1); g.position.set(GUN_X, YP, 0); root.add(g); flying.add(g);
      await ctx.tween(dur * 0.55, (k) => { g.position.x = kit.lerp(GUN_X, BX - 0.1, k); }, 'linear');
      await ctx.tween(dur * 0.2, (k) => { g.scale.setScalar(kit.lerp(0.8, 2.6, k)); g.material.opacity = 1 - k; }, 'out');
      root.remove(g); flying.delete(g); g.material.dispose();
      await ctx.wait(dur * 0.1);
      land(y);
      return y;
    };
    const clearScreen = () => { counts.fill(0); total = 0; redraw(); ctx.ui.set('n', '0'); };

    const show = () => {
      layoutBarrier(); drawCurve();
      ctx.ui.set('lam', lamNm().toFixed(2) + ' nm');
    };
    const changed = () => { clearScreen(); show(); };
    show();
    updateWaves(0);

    const pct = (a, b) => (b ? Math.round((100 * a) / b) : 0);

    return {
      view: { zoom: 0.84, target: [-0.3, 0.9, 0] },
      callouts: [
        { title: 'Electron gun', text: 'Fires one particle at a time, all at one speed.', icon: 'zap', color: C.blue, side: 'tl', at: [-5.5, 1.2, 0] },
        { title: 'Two slits', text: 'The psi wave goes through both at once.', icon: 'split', color: C.steel, side: 't', at: [BX, 1.75, 0] },
        { title: 'Psi wave', text: 'Ripples of possibility, drawn on the floor.', icon: 'wave', color: C.teal, side: 'l', at: [0.3, 0.35, -1.6] },
        { title: 'Tiles', text: 'Each dot lights a tile and stacks on the last.', icon: 'target', color: C.orange, side: 'tr', at: [SX, 2.2, -1.8] },
        { title: 'Odds curve', text: 'Square of psi: the chance at each spot.', icon: 'hist', color: C.violet, side: 'br', at: [SX + 1.3, 0.25, 1.2] },
        { title: 'Wavelength', text: 'λ = h/p. Faster means shorter and finer stripes.', icon: 'ruler', color: C.red, side: 'bl', at: [-3.2, 0.3, 0.9] },
      ],
      controls: [
        { type: 'slider', id: 'v', label: 'Speed', min: 1, max: 4, step: 0.1, value: 2, format: (v) => (+v).toFixed(1) + ' ×10⁶ m/s', onInput: (v) => { st.v = +v; changed(); } },
        { type: 'slider', id: 'd', label: 'Slit spacing', min: 0.7, max: 1.3, step: 0.05, value: 1.0, format: (v) => (+v).toFixed(2), onInput: (v) => { st.d = +v; changed(); } },
        { type: 'toggle', id: 'closed', label: 'Close one slit', value: false, onChange: (on) => { st.closed = !!on; changed(); } },
        { type: 'button', label: 'One particle', icon: 'zap', onClick: () => { fire(1.3); } },
        { type: 'button', label: 'Clear', onClick: () => { clearScreen(); ctx.clearLog(); } },
        { type: 'readout', id: 'lam', label: 'Wavelength λ', value: '0.36 nm' },
        { type: 'readout', id: 'n', label: 'Particles', value: '0' },
      ],
      update(dt, t) {
        updateWaves(t);
        for (const f of flashes) {
          if (f.life > 0) { f.life = Math.max(0, f.life - dt * 1.8); f.g.material.opacity = f.life; f.g.scale.setScalar(0.5 + 0.9 * f.life); f.g.visible = f.life > 0; }
        }
        gunGlow.material.opacity = 0.5 + 0.15 * Math.sin(t * 4);
      },
      async run() {
        clearScreen();
        const N = 300;
        ctx.log(`Speed ${st.v.toFixed(1)} ×10⁶ m/s gives λ = ${lamNm().toFixed(2)} nm. ${st.closed ? 'One slit is closed.' : 'Both slits are open.'}`);
        ctx.log('Firing 300 particles, one at a time.', 'dim');
        let bright = 0, dark = 0, inZone = 0, lobe = 0;
        const tally = (y) => {
          if (st.closed) { if (Math.abs(y - y0()) < lamL() / A_SLIT) lobe++; return; }
          if (Math.abs(y) < bandZone()) { inZone++; if (isBright(y)) bright++; else dark++; }
        };
        for (let i = 0; i < N;) {
          let y;
          if (i < 4) { y = await fire(1.4); tally(y); i++; if (i === 3) ctx.log('The first few land at scattered spots. No stripes yet.', 'dim'); }
          else if (i < 12) { y = await fire(0.4); tally(y); i++; }
          else {
            const n = Math.min(12, N - i);
            for (let j = 0; j < n; j++) { y = sample(); land(y); tally(y); }
            i += n; await ctx.wait(0.12);
          }
          if (i === 12) ctx.log('After 12 dots: still looks random.', 'hi');
          if (i === 60) ctx.log('After 60 dots: bands begin to show.', 'hi');
          if (i === 150) ctx.log('After 150 dots: the stripes are clear.', 'hi');
        }
        const pr = Math.round(100 * predicted());
        if (st.closed) {
          ctx.log(`One slit: ${lobe} of ${N} dots (${pct(lobe, N)}%) in the central peak. Predicted ${pr}%.`, 'ok');
          ctx.log('The two-slit stripes are gone. What is left is the wide diffraction pattern of one slit.', 'dim');
        } else {
          ctx.log(`Bright bands: ${bright} dots (${pct(bright, inZone)}%).  Dark bands: ${dark} dots (${pct(dark, inZone)}%).`, 'ok');
          ctx.log(`Predicted from the wave: about ${pr}% in the bright bands.`, 'ok');
          ctx.log('Each dot was random. The psi wave set the odds.', 'dim');
        }
        ctx.log('Matter has a wavelength λ = h/p, and its wave decides where it lands.', 'dim');
      },
      stop() {
        for (const g of flying) { root.remove(g); g.material.dispose(); }
        flying.clear();
        for (const f of flashes) { f.life = 0; f.g.visible = false; }
      },
    };
  },
};
