// Lesson: Squeeze a particle. A single slit of adjustable width: the narrower the position, the wider the momentum spread.
// Gaussian model: position spread sigma_x = w / 2 and momentum spread sigma_p = hbar / (2 sigma_x).
export default {
  id: 'uncertainty',
  title: 'Squeeze a particle',
  short: 'Uncertainty',
  track: 'physics',
  kicker: 'Uncertainty principle',
  blurb: 'Squeeze a particle through a narrower slit and watch its sideways kick grow.',
  overview: {
    text: 'A particle is a psi wave, and a wave squeezed into a small space has to bend sharply. A sharply bent wave is a mix of many wavelengths, so the momentum could be almost anything. Narrow the slit and the dots on the screen spread wider.',
    bullets: [
      { icon: 'ruler', text: 'A narrow slit pins down the position. The momentum then spreads over a wide range.' },
      { icon: 'wave', text: 'A short wave packet is a blend of many wavelengths. A long one is nearly a single wavelength.' },
      { icon: 'check', text: 'The product Δx·Δp never drops below ħ/2, whatever the slit width.' },
    ],
  },
  deeper: `
    <h4>A wave squeezed into a small space</h4>
    <p>Every electron has a psi wave. Now force that wave into a tiny patch, for instance by sending the electron through a very narrow slit. A wave that must be zero everywhere outside the patch has to climb and fall within it. It has no choice but to be sharply bent.</p>
    <h4>Sharp bends mean big kicks</h4>
    <p>How sharply the psi wave bends tells you about its energy of motion. A tightly squeezed wave therefore carries a good chance of a large momentum. Measure it a moment later and the electron may turn up far from where it started. A wave confined to a wider patch bends gently, so large momenta are unlikely and it spreads slowly.</p>
    <p>That is exactly what the screen shows. Sideways momentum turns into sideways landing position, so the width of the pattern is a picture of the momentum spread.</p>
    <h4>The principle</h4>
    <p>The more precisely you fix the position of a particle, the wider the range of momentum it may show, and the other way round. Write the two ranges as Δx and Δp. Then Δx·Δp can never be smaller than ħ/2, where ħ is Planck's constant divided by 2π. The lesson's Gaussian packet sits right on this limit, which is why the product stays at 0.5 ħ for every slit width.</p>
    <h4>Not clumsy instruments</h4>
    <p>It is tempting to read this as a problem of poor measuring, as if the electron had a sharp position and momentum that we merely fail to see. The theory says otherwise. Before a measurement the electron has neither a sharp position nor a sharp momentum. The range is a fact about the psi wave itself, and a measurement draws one value out of that range. Heisenberg first used a German word closer to inexactness than to uncertainty.</p>
    <h4>Packets and wavelengths</h4>
    <p>A long stretch of wave with a single wavelength has a precise momentum but no particular position. To pin the position you add waves of different wavelengths so that they cancel everywhere except in one small patch. The shorter the patch, the more wavelengths you need. So the uncertainty principle is no extra rule bolted onto quantum theory. It follows directly from the wave nature of the psi wave.</p>
    <p>A detector still shows one dot per electron. The wave sets the odds.</p>`,
  math: `
    <p>The uncertainty principle links the spread of position Δx and of momentum Δp:</p>
    <div class="eq">Δx · Δp ≥ ħ/2 &nbsp; with &nbsp; ħ = h/2π = 1.055 × 10<sup>−34</sup> J·s</div>
    <p>This lesson uses a Gaussian psi wave, which has the smallest possible product. If the slit gives a position spread σ<sub>x</sub> = w/2, the momentum spread is:</p>
    <div class="eq">σ<sub>p</sub> = ħ / (2σ<sub>x</sub>)</div>
    <p>A particle with forward momentum p<sub>0</sub> and sideways momentum p<sub>z</sub> is deflected by an angle given by tan θ = p<sub>z</sub>/p<sub>0</sub>. It lands a distance L tan θ from the centre of a screen at distance L, so a narrower slit gives a wider pattern.</p>
    <p>Here p<sub>0</sub> = 6 ħ/nm, which is a wavelength of 2π/6 ≈ 1.05 nm.</p>`,
  facts: {
    rows: [
      ['Slit 0.8 nm', 'Δx = 0.4 nm, Δp = 1.25 ħ/nm'],
      ['Slit 1.6 nm', 'Δx = 0.8 nm, Δp = 0.63 ħ/nm'],
      ['Slit 3.2 nm', 'Δx = 1.6 nm, Δp = 0.31 ħ/nm'],
      ['Product Δx·Δp', '0.5 ħ in all three cases'],
      ['Smallest allowed product', 'ħ/2 (a Gaussian wave reaches it)'],
    ],
    note: 'The same trade-off limits real devices: a tightly trapped ion or atom jiggles with a larger spread of momentum, and a short laser pulse is spread over many colours.',
  },
  quiz: [
    {
      q: 'You make the slit half as wide. What happens to the pattern on the screen?',
      options: ['It gets about twice as wide', 'It gets about half as wide', 'It stays the same', 'It splits into two stripes'],
      answer: 0,
      why: 'Halving the position spread doubles the momentum spread, because Δp = ħ/(2Δx). Sideways momentum becomes sideways landing position, so the pattern widens.',
    },
    {
      q: 'Why can an electron not have an exact position and an exact momentum together?',
      options: ['Our instruments are too clumsy', 'A sharply placed wave is a blend of many wavelengths', 'The electron moves too fast to see', 'Measuring always breaks the electron'],
      answer: 1,
      why: 'A psi wave confined to a small region needs many different wavelengths to cancel everywhere else. Many wavelengths means a wide range of momentum. This limit belongs to the wave itself.',
    },
    {
      q: 'Someone reports a particle with Δx·Δp = 0.1 ħ. What is your verdict?',
      options: ['Fine, any small number is possible', 'Impossible: the product is never below ħ/2', 'Only possible for heavy particles', 'Only possible if the slit is closed'],
      answer: 1,
      why: 'The product can be exactly ħ/2 for a Gaussian packet and larger for other shapes. A value of 0.1 ħ would break the principle.',
    },
  ],
  terms: [
    ['Uncertainty principle', 'The more precisely a particle’s position is fixed, the wider the range of momentum it can show, and the other way round.'],
    ['Wave packet', 'A psi wave that is large in one small region and zero outside it, built by mixing many wavelengths.'],
    ['Momentum spread', 'The range of momentum values a measurement could return. It is written Δp.'],
    ['ħ (h-bar)', 'Planck’s constant divided by 2π. It sets the size of the uncertainty limit: Δx·Δp ≥ ħ/2.'],
    ['Standard deviation', 'A measure of how widely a set of values spreads around its average. The lesson uses it for Δx and Δp.'],
  ],
  code: `
import numpy as np

hbar_units = 1.0                          # work in units of hbar and nm
w = 1.6                                   # the Slit width slider (nm)
sigma_x = w / 2                           # position spread at the slit
sigma_p = hbar_units / (2 * sigma_x)      # momentum spread: Delta-x * Delta-p = hbar/2
p0, L = 6.0, 4.8                          # forward momentum, distance to screen

pz = np.random.normal(0, sigma_p, 60)     # 60 sideways kicks
theta = np.arcsin(np.clip(pz / p0, -0.97, 0.97))
y = L * np.tan(theta)                     # landing spots on the screen

print(np.std(pz) * sigma_x)               # close to 0.5
`,

  build(ctx) {
    const { kit, C, root, THREE } = ctx;
    const BX = -1.4, SX = 3.4, L = SX - BX;
    const ZMAX = 3.2, NB = 56, ROWS = 12, TH = 0.17, BW = (2 * ZMAX) / NB;
    const S = 0.5, P0 = 6;                           // nm to scene units; forward momentum in hbar/nm
    const GUN_X = -3.9, YP = 0.62;
    const st = { w: 1.6 };
    const counts = new Array(NB).fill(0);
    let total = 0;

    // ---------- model ----------
    const sigX = () => st.w / 2;                     // nm
    const sigP = () => 1 / (2 * sigX());             // hbar/nm
    const sigTh = () => sigP() / P0;                 // rad (small angle)
    const gauss = () => Math.sqrt(-2 * Math.log(1 - Math.random())) * Math.cos(2 * Math.PI * Math.random());
    const kick = () => {
      const pz = sigP() * gauss();
      // forward momentum P0 stays fixed, so tan θ = pz / P0 and the landing point is L·pz/P0
      return { pz, y: L * pz / P0 };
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

    const gun = kit.device(1.3, 1.0, 1.2, C.paper, 'particle gun', C.blue); gun.position.set(-5.0, 0.18, 0); root.add(gun);
    const nozzle = kit.cyl(0.2, 0.5, C.dark, 24); nozzle.rotation.z = -Math.PI / 2; nozzle.position.set(-4.35, YP, 0); root.add(nozzle);
    const gunGlow = kit.glow(C.blue, 0.9, 0.6); gunGlow.position.set(-4.05, YP, 0); root.add(gunGlow);
    for (const s of [-1, 1]) { const f = kit.cyl(0.08, 0.14, C.steel); f.position.set(-5.0 + s * 0.45, 0.04, 0.5); root.add(f); }
    root.add(kit.line([new THREE.Vector3(GUN_X, YP, 0), new THREE.Vector3(BX - 0.15, YP, 0)], C.ink, { dashed: true, opacity: 0.35 }));

    // slit: two jaws that move apart
    const jawH = 1.0;
    const jaw = [0, 1].map(() => { const m = kit.box(0.3, jawH, 1, C.steel); m.position.set(BX, 0.18, 0); root.add(m); return m; });
    const caps = [0, 1].map(() => { const m = kit.box(0.32, 0.08, 1, C.blue); m.position.set(BX, 0.18 + jawH, 0); root.add(m); return m; });
    const knobs = [0, 1].map((i) => { const m = kit.cyl(0.14, 0.3, C.gold); m.rotation.x = Math.PI / 2; m.position.set(BX - 0.3, 0.55, i ? 3.0 : -3.0); root.add(m); return m; });
    void knobs;
    const layoutJaws = () => {
      const g = S * st.w, Z = 3.4;
      jaw[0].scale.z = caps[0].scale.z = Z - g / 2; jaw[0].position.z = caps[0].position.z = -(g / 2 + (Z - g / 2) / 2);
      jaw[1].scale.z = caps[1].scale.z = Z - g / 2; jaw[1].position.z = caps[1].position.z = g / 2 + (Z - g / 2) / 2;
    };

    // detection screen (tiles stack up, as in the matter-wave lesson)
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

    // momentum spread curve on the floor in front of the screen
    const CN = 241;
    const curve = kit.line(new Array(CN).fill(0).map(() => new THREE.Vector3(SX + 0.4, 0.21, 0)), C.orange, { opacity: 0.95 });
    curve.frustumCulled = false; root.add(curve);
    root.add(kit.line([new THREE.Vector3(SX + 0.4, 0.21, -ZMAX), new THREE.Vector3(SX + 0.4, 0.21, ZMAX)], C.ink, { dashed: true, opacity: 0.4 }));
    const drawCurve = () => {
      const pos = curve.geometry.attributes.position, sp = sigP();
      for (let i = 0; i < CN; i++) {
        const y = -ZMAX + (i * 2 * ZMAX) / (CN - 1);
        const pz = P0 * Math.sin(Math.atan(y / L));
        pos.setXYZ(i, SX + 0.4 + 1.3 * Math.exp(-(pz * pz) / (2 * sp * sp)), 0.21, y);
      }
      pos.needsUpdate = true;
    };

    // position spread: translucent bell above the slit; wave packet floating higher up
    const BELL_Y = 1.3, BELL_H = 0.85, PK_Y = 3.1, PK_A = 0.45, LAMC = 0.42, PN = 241;
    const bellMat = kit.flat(C.blue, 0.4); bellMat.side = THREE.DoubleSide;
    const bell = new THREE.Mesh(new THREE.BufferGeometry(), bellMat); bell.layers.set(1); bell.renderOrder = 4;
    bell.position.set(BX, BELL_Y, 0); bell.rotation.y = Math.PI / 2; root.add(bell);
    const bellLine = kit.line(new Array(61).fill(0).map(() => new THREE.Vector3()), C.blue, { opacity: 0.95 });
    bellLine.frustumCulled = false; root.add(bellLine);
    const packet = kit.line(new Array(PN).fill(0).map(() => new THREE.Vector3(BX, PK_Y, 0)), C.violet);
    packet.frustumCulled = false; root.add(packet);
    const envHi = kit.line(new Array(PN).fill(0).map(() => new THREE.Vector3(BX, PK_Y, 0)), C.ink, { dashed: true, opacity: 0.45 });
    const envLo = kit.line(new Array(PN).fill(0).map(() => new THREE.Vector3(BX, PK_Y, 0)), C.ink, { dashed: true, opacity: 0.45 });
    for (const l of [envHi, envLo]) { l.frustumCulled = false; root.add(l); }
    const sigW = () => S * sigX();                   // position spread in scene units
    const drawBell = () => {
      const s = sigW(), n = 60, pts = [], lp = [];
      for (let i = 0; i <= n; i++) {
        const z = -3 * s + (6 * s * i) / n, h = BELL_H * Math.exp(-(z * z) / (2 * s * s));
        pts.push(new THREE.Vector2(z, h)); lp.push([z, h]);
      }
      const shape = new THREE.Shape(); shape.moveTo(-3 * s, 0);
      for (const p of pts) shape.lineTo(p.x, p.y);
      shape.lineTo(3 * s, 0); shape.closePath();
      bell.geometry.dispose(); bell.geometry = new THREE.ShapeGeometry(shape);
      const pos = bellLine.geometry.attributes.position;
      lp.forEach(([z, h], i) => pos.setXYZ(i, BX, BELL_Y + h, -z));
      pos.needsUpdate = true;
      // packet envelope (the wave itself is the square root of the odds, so its width is 2 sigma)
      for (const [l, sg] of [[envHi, 1], [envLo, -1]]) {
        const p = l.geometry.attributes.position;
        for (let i = 0; i < PN; i++) { const z = -3.1 + (6.2 * i) / (PN - 1); p.setXYZ(i, BX, PK_Y + sg * PK_A * Math.exp(-(z * z) / (4 * s * s)), z); }
        p.needsUpdate = true; l.computeLineDistances();
      }
    };
    const drawPacket = (t) => {
      const s = sigW(), pos = packet.geometry.attributes.position;
      for (let i = 0; i < PN; i++) {
        const z = -3.1 + (6.2 * i) / (PN - 1);
        pos.setXYZ(i, BX, PK_Y + PK_A * Math.exp(-(z * z) / (4 * s * s)) * Math.cos((2 * Math.PI * z) / LAMC - t * 3), z);
      }
      pos.needsUpdate = true;
    };

    // momentum fan: arrows and a faint wedge on the floor
    const arrows = [-2, -1, 0, 1, 2].map((k) => { const a = kit.arrow(C.orange, 1.5, 0.045); a.position.set(BX + 0.25, YP - 0.1, 0); root.add(a); return { a, k }; });
    const wedgeGeo = new THREE.BufferGeometry();
    wedgeGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(9), 3));
    const wedgeMat = kit.flat(C.orange, 0.18); wedgeMat.side = THREE.DoubleSide;
    const wedge = new THREE.Mesh(wedgeGeo, wedgeMat); wedge.layers.set(1); wedge.frustumCulled = false; wedge.renderOrder = 2; root.add(wedge);
    const drawFan = () => {
      const th = sigTh();
      for (const { a, k } of arrows) {
        const ang = k * th;
        a.set(new THREE.Vector3(Math.cos(ang), 0, Math.sin(ang)), 1.5);
      }
      const reach = SX - 0.2 - (BX + 0.25), zz = Math.min(ZMAX, reach * Math.tan(2 * th));
      wedgeGeo.attributes.position.array.set([BX + 0.25, 0.23, 0, SX - 0.2, 0.23, zz, SX - 0.2, 0.23, -zz]);
      wedgeGeo.attributes.position.needsUpdate = true;
    };

    // landing flashes
    const flashes = [];
    for (let i = 0; i < 14; i++) { const g = kit.glow(C.yellow, 0.9, 0); g.visible = false; root.add(g); flashes.push({ g, life: 0 }); }
    let fi = 0;
    const flashAt = (c) => {
      const f = flashes[fi++ % flashes.length];
      f.g.position.set(SX + 0.12, 0.28 + (Math.max(litRows(c), 1) - 0.5) * TH, -ZMAX + (c + 0.5) * BW);
      f.life = 1; f.g.visible = true;
    };

    // ---------- actions ----------
    const flying = new Set();
    const land = (y) => {
      total++; ctx.ui.set('n', String(total));
      if (Math.abs(y) >= ZMAX) return;                 // beyond the edge of the screen
      const c = kit.clamp(Math.floor((y + ZMAX) / BW), 0, NB - 1);
      counts[c]++; redraw(); flashAt(c);
    };
    const fire = async (dur) => {
      const k = kick();
      if (dur > 0) {
        const g = kit.glow(C.yellow, 0.8, 1); g.position.set(GUN_X, YP, 0); root.add(g); flying.add(g);
        await ctx.tween(dur * 0.5, (u) => { g.position.x = kit.lerp(GUN_X, BX, u); }, 'linear');
        await ctx.tween(dur * 0.25, (u) => { g.scale.setScalar(kit.lerp(0.8, 2.4, u)); g.material.opacity = 1 - u; }, 'out');
        root.remove(g); flying.delete(g); g.material.dispose();
        await ctx.wait(dur * 0.1);
      }
      land(k.y);
      return k;
    };
    const clearScreen = () => { counts.fill(0); total = 0; redraw(); ctx.ui.set('n', '0'); };
    const show = () => {
      layoutJaws(); drawBell(); drawFan(); drawCurve();
      ctx.ui.set('dx', sigX().toFixed(2) + ' nm');
      ctx.ui.set('dp', sigP().toFixed(2) + ' ħ/nm');
      ctx.ui.set('prod', (sigX() * sigP()).toFixed(2) + ' ħ');
    };
    show(); drawPacket(0);

    return {
      view: { zoom: 0.84, target: [-0.6, 1.2, 0] },
      callouts: [
        { title: 'Wave packet', text: 'Short packet: many wavelengths mixed together.', icon: 'wave', color: C.violet, side: 'tl', at: [BX, PK_Y + 0.2, -1.6] },
        { title: 'Position spread', text: 'The blob shows where the slit pins the particle.', icon: 'ruler', color: C.blue, side: 't', at: [BX, BELL_Y + BELL_H, 0] },
        { title: 'Particle gun', text: 'Fires one particle at a time.', icon: 'zap', color: C.teal, side: 'l', at: [-5.0, 1.2, 0] },
        { title: 'Momentum fan', text: 'Narrow slit means a wide fan of sideways kicks.', icon: 'search', color: C.orange, side: 'bl', at: [0.3, 0.7, 0.4] },
        { title: 'Landing tiles', text: 'The width of the pattern shows the momentum spread.', icon: 'target', color: C.red, side: 'tr', at: [SX, 2.2, -1.8] },
        { title: 'Spread curve', text: 'Odds of each landing spot.', icon: 'hist', color: C.orange, side: 'br', at: [SX + 1.3, 0.25, 1.2] },
      ],
      controls: [
        { type: 'slider', id: 'w', label: 'Slit width', min: 0.8, max: 3.2, step: 0.1, value: 1.6, format: (v) => (+v).toFixed(1) + ' nm', onInput: (v) => { st.w = +v; clearScreen(); show(); } },
        { type: 'button', label: 'One particle', icon: 'zap', onClick: () => { fire(1.2); } },
        { type: 'button', label: 'Clear', onClick: () => { clearScreen(); ctx.clearLog(); } },
        { type: 'readout', id: 'dx', label: 'Δx', value: '0.80 nm' },
        { type: 'readout', id: 'dp', label: 'Δp', value: '0.63 ħ/nm' },
        { type: 'readout', id: 'prod', label: 'Δx·Δp', value: '0.50 ħ' },
        { type: 'readout', id: 'n', label: 'Particles', value: '0' },
      ],
      update(dt, t) {
        drawPacket(t);
        for (const f of flashes) {
          if (f.life > 0) { f.life = Math.max(0, f.life - dt * 1.8); f.g.material.opacity = f.life; f.g.scale.setScalar(0.5 + 0.9 * f.life); f.g.visible = f.life > 0; }
        }
        gunGlow.material.opacity = 0.5 + 0.15 * Math.sin(t * 4);
      },
      async run() {
        const widths = [0.8, 1.6, 3.2], N = 60;
        ctx.log('Three slit widths, 60 particles each. Predicted Δp = ħ / (2Δx).', 'dim');
        const prods = [];
        for (const w of widths) {
          st.w = w; ctx.ui.set('w', w); clearScreen(); show();
          ctx.log(`Slit ${w.toFixed(1)} nm: Δx = ${sigX().toFixed(2)} nm, so Δp should be ${sigP().toFixed(2)} ħ/nm.`, 'hi');
          const pzs = [], ys = [];
          for (let i = 0; i < N;) {
            if (i < 3) { const k = await fire(1.2); pzs.push(k.pz); ys.push(k.y); i++; }
            else {
              const n = Math.min(9, N - i);
              for (let j = 0; j < n; j++) { const k = kick(); land(k.y); pzs.push(k.pz); ys.push(k.y); }
              i += n; await ctx.wait(0.14);
            }
          }
          const rms = (a) => Math.sqrt(a.reduce((s, v) => s + v * v, 0) / a.length);
          const dpM = rms(pzs), yM = rms(ys), yP = L * Math.tan(sigTh());
          const prod = sigX() * dpM; prods.push(prod);
          ctx.log(`Screen spread ${yM.toFixed(2)} (predicted ${yP.toFixed(2)}). Measured Δp = ${dpM.toFixed(2)} ħ/nm.`, 'ok');
          ctx.log(`Δx·Δp = ${prod.toFixed(2)} ħ.`, 'ok');
          await ctx.wait(0.8);
        }
        ctx.log(`Products: ${prods.map((p) => p.toFixed(2)).join(', ')} ħ. All close to the limit of 0.5 ħ.`, 'ok');
        ctx.log('Narrower in position means wider in momentum. The product stays put.', 'dim');
      },
      stop() {
        for (const g of flying) { root.remove(g); g.material.dispose(); }
        flying.clear();
        for (const f of flashes) { f.life = 0; f.g.visible = false; }
      },
    };
  },
};
