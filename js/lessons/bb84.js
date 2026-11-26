// Lesson 10: BB84 key exchange. Alice sends polarised photons down a fibre, Eve may tap it, Bob measures.
export default {
  id: 'bb84',
  title: 'Share a secret key',
  short: 'Share a key',
  track: 'networking',
  kicker: 'BB84 key exchange',
  blurb: 'Alice and Bob build a shared secret from single photons, and catch Eve when she listens in.',
  overview: {
    text: 'Alice sends single photons to Bob. For each one she picks a random bit and a random basis (+ or ×). Bob picks a basis at random too. Afterwards they announce their bases, not their bits, and keep the bits where the bases matched. If Eve listens in, she guesses the basis wrong half the time and leaves errors behind.',
    bullets: [
      { icon: 'dice', text: 'Random bits and random bases. Only matching bases make the key.' },
      { icon: 'spy', text: 'Eve must measure to learn a bit, and a wrong-basis measurement disturbs the photon.' },
      { icon: 'shield', text: 'No Eve: 0% errors. Eve measuring every photon: about 25%. Too many errors and they abort.' },
    ],
  },
  deeper: `
    <p>Encryption scrambles a message with a key. Schemes built on a fixed replacement rule have always been broken in the end, because a clever opponent can find a shortcut that the designers missed. One method is provably unbreakable, the one-time pad. Each message bit is flipped wherever the matching key bit is 1. The key must be random, as long as the message, and never reused. The hard part is delivering such a key without anyone copying it on the way.</p>
    <h4>Photons as a courier</h4>
    <p>Alice sends one photon for each key bit. For each photon she picks a random bit and one of two schemes: vertical and horizontal, or the two diagonals. Within a scheme the two polarisations stand for 0 and 1. Bob does not know her scheme, so he picks one at random for every photon. If his choice matches hers, he reads her bit with certainty. If not, his result is a coin toss.</p>
    <h4>Sifting</h4>
    <p>When all the photons have arrived, they announce their schemes over an ordinary public channel and keep the bit values secret. That channel need not be secret, but it must be authenticated, so each side knows the messages really come from the other. Without that, Eve could pose as Bob to Alice and as Alice to Bob. Cases with different schemes are dropped, about half of them. The rest agree perfectly. For a key of 5000 bits, Alice needs to send roughly 10,000 photons.</p>
    <h4>Why Eve is caught</h4>
    <p>Eve does not know the scheme either. She guesses, measures, and sends a fresh photon on to Bob. When her guess is right, nothing shows. When it is wrong, the photon she forwards is prepared in the wrong scheme, and if Bob then uses Alice’s scheme he gets the wrong bit half the time. If she does this to every photon, about a quarter of the sifted bits disagree. She cannot copy each photon and measure only the copy, because an unknown quantum state cannot be copied. Alice and Bob compare a random sample of the sifted bits in public. Those revealed bits are thrown away. If they all agree, they keep the rest. If many differ, they throw the whole key away and try again.</p>
    <h4>Real links</h4>
    <p>Real hardware is noisy, and Eve might tap only a few photons to stay hidden. Two steps from probability theory handle this. Error correction removes the disagreements. Privacy amplification combines groups of bits into a shorter key, so that whatever Eve learned about the originals tells her almost nothing about the new one. The price is that Alice sends many more photons than the final key has bits.</p>
    <h4>Where it stands</h4>
    <p>The security rests on the physics of single photons rather than on a guess about how clever an opponent is. Demonstrations include about a million secret bits per second over 20 km of fibre and keys sent over about 300 km of fibre, and satellites have carried keys too. Companies sell systems, and banks have run trials.</p>`,
  math: `
    <p>Each photon carries one of four states. Bit 0 and bit 1 are sent in one of two bases:</p>
    <div class="eq">+ basis: 0° = 0, 90° = 1 &nbsp;&nbsp; × basis: 45° = 0, 135° = 1</div>
    <p>Alice and Bob choose bases independently, so they match half the time. Those bits are the sifted key:</p>
    <div class="eq">P(bases match) = ½</div>
    <p>A measurement in the wrong basis gives a random bit. If Eve picks the wrong basis (½) and Bob then reads the wrong bit (½) on a matching-basis photon:</p>
    <div class="eq">QBER = ½ × ½ = 25%</div>
    <p>Alice and Bob compare a sample of n sifted bits in public. Each one exposes Eve with probability ¼, so she stays hidden with probability:</p>
    <div class="eq">(¾)<sup>n</sup> &nbsp; → &nbsp; 0.3% for n = 20, about 1 in 1.8 million for n = 50</div>`,
  facts: {
    rows: [
      ['Bases', '+ (0°, 90°) and × (45°, 135°)'],
      ['Chance bases match', '1/2, so about half the photons are kept'],
      ['QBER without Eve', '0% in this ideal model'],
      ['QBER with Eve', 'about 25% if she measures every photon'],
      ['Abort threshold', 'about 11% in the idealised theory; real systems set their limit from their noise and key length'],
      ['Eve stays hidden', '(3/4)ⁿ over n checked bits'],
    ],
    note: 'Fibre QKD links work over hundreds of kilometres, and the Micius satellite shared keys across 1200 km in 2017. The key is then used with a one-time pad or to seed an encryption scheme such as AES.',
  },
  quiz: [{
    q: 'Why can Eve not simply copy each photon, keep the copy and forward the original?',
    options: ['Copies need too much energy', 'The no-cloning theorem: an unknown quantum state cannot be copied perfectly', 'Photons travel too fast to copy', 'Optical fibre blocks any tap'],
    answer: 1,
    why: 'No device can make a perfect copy of an unknown quantum state. Eve has to measure the photon itself, and measuring in the wrong basis changes it.',
  }, {
    q: 'Alice sends 1000 photons, and Alice and Bob each choose their basis at random. With no eavesdropper, about how many bits are left after sifting?',
    options: ['250', '500', '750', '1000'],
    answer: 1,
    why: 'Their bases match with probability ½, so about half of the photons are kept. Those bits agree, and the other half are dropped.',
  }, {
    q: 'Alice and Bob announce their bases in public. Why does this not give the key away?',
    options: ['Eve cannot hear public messages', 'They announce the bases after the photons have been measured, and a basis says nothing about the bit value', 'The announcement is encrypted', 'Eve already knows the bases'],
    answer: 1,
    why: 'A basis is not a bit. Eve could only learn a bit by measuring the photon itself, and she had to guess the basis before it was announced. The bases only tell everyone which photons to keep.',
  }],
  terms: [
    ['BB84', 'The first quantum key distribution protocol, proposed by Bennett and Brassard in 1984.'],
    ['Basis', 'A pair of perpendicular polarisation directions used to encode or read a bit. BB84 uses + and ×.'],
    ['Sifting', 'Keeping only the bits where Alice and Bob used the same basis, and dropping the rest.'],
    ['QBER', 'Quantum bit error rate: the share of sifted bits where Alice and Bob disagree.'],
    ['No-cloning theorem', 'A law of quantum mechanics: an unknown quantum state cannot be copied exactly.'],
    ['One-time pad', 'Encryption with a random key as long as the message, used once. It is unbreakable if the key stays secret.'],
    ['Key distribution', 'Sharing a secret key between two people over a channel that others may be able to listen to.'],
    ['Privacy amplification', 'Combining groups of key bits into a shorter key, so that anything Eve learned about the old bits tells her almost nothing about the new ones.'],
  ],
  code: `
from qiskit import QuantumCircuit
import random

bit, a_basis, b_basis = (random.randint(0, 1) for _ in range(3))

qc = QuantumCircuit(1, 1)
if bit: qc.x(0)           # Alice encodes her bit
if a_basis: qc.h(0)       # basis x instead of +
# an eavesdropper would measure and resend here
if b_basis: qc.h(0)       # Bob picks his own basis
qc.measure(0, 0)

# keep the result only if a_basis == b_basis
`,

  build(ctx) {
    const { kit, C, root, THREE } = ctx;
    const AX = 1.7;
    const XA = -5.1, XB = 5.1;
    const rad = (d) => d * Math.PI / 180;
    const SYM = ['+', '×'];
    const angleOf = (basis, bit) => (basis === 0 ? (bit ? 90 : 0) : (bit ? 135 : 45));
    let eveOn = false, nPhotons = 24, busy = false;
    let sifted = 0, errors = 0, tiles = [];
    let eveY = 1;           // 0 = raised, 1 = lowered (animated)
    let lampA = 0, lampB = 0, lampE = 0;

    root.add(kit.plate(13, 6.4, C.paper));

    const setLabel = (holder, text, size, opts) => {
      if (holder.sprite) { holder.remove(holder.sprite); holder.sprite.material.map.dispose(); holder.sprite.material.dispose(); }
      holder.sprite = kit.label(text, size, opts); holder.add(holder.sprite);
    };
    const pill = (border) => ({ bg: '#fffaf2', border });

    // fibre (sags gently, symmetric about the middle)
    const pts = [[-3.7, AX, 0], [-2.0, AX - 0.35, 0.3], [0, AX - 0.1, 0], [2.0, AX - 0.35, -0.3], [3.7, AX, 0]];
    const fibre = kit.tube(pts, C.dark, 0.07); root.add(fibre);
    const curve = fibre.userData.curve;
    for (const u of [0.18, 0.82]) { const c = kit.cyl(0.11, 0.18, C.steel); c.rotation.z = Math.PI / 2; c.position.copy(curve.getPointAt(u)).x -= 0.09; root.add(c); }
    for (const sx of [-3.7, 3.7]) { const c = kit.cyl(0.14, 0.24, C.steel); c.rotation.z = Math.PI / 2; c.position.set(sx - 0.12, AX, 0); root.add(c); }
    // fibre supports
    for (const u of [0.25, 0.75]) {
      const p = curve.getPointAt(u);
      const st = kit.cyl(0.05, p.y - 0.18, C.steel); st.position.set(p.x, 0.18, p.z); root.add(st);
    }

    // polariser wheel (about the x axis)
    const makeWheel = (x, accent) => {
      const g = new THREE.Group(); g.position.set(x, AX, 0);
      const rg = new THREE.TorusGeometry(0.62, 0.09, 12, 40); rg.rotateY(Math.PI / 2);
      g.add(kit.mesh(rg, accent));
      const dg = new THREE.CylinderGeometry(0.62, 0.62, 0.05, 40); dg.rotateZ(Math.PI / 2);
      g.add(kit.glass(dg, C.sky, 0.2, 0.2));
      const bars = new THREE.Group(); g.add(bars);
      const bar = new THREE.Mesh(new THREE.BoxGeometry(0.07, 1.2, 0.08), kit.flat(C.ink)); bar.layers.set(1); bars.add(bar);
      for (const z of [-0.3, 0.3]) {
        const m = new THREE.Mesh(new THREE.BoxGeometry(0.04, 2 * Math.sqrt(0.62 * 0.62 - z * z) * 0.95, 0.03), kit.flat(C.ink, 0.8)); m.position.z = z; m.layers.set(1); bars.add(m);
      }
      for (const a of [0, 45, 90, 135]) { // faint tick marks around the ring
        const tk = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.14, 0.04), kit.flat(C.steel)); tk.layers.set(1);
        const t = new THREE.Group(); t.rotation.x = rad(a); tk.position.y = 0.78; t.add(tk); g.add(t);
        const t2 = new THREE.Group(); t2.rotation.x = rad(a + 180); const tk2 = tk.clone(); t2.add(tk2); g.add(t2);
      }
      g.bars = bars;
      g.setAngle = (deg) => { bars.rotation.x = rad(deg); };
      return g;
    };
    const wheelA = makeWheel(-3.95, C.blue); wheelA.setAngle(0); root.add(wheelA);
    const wheelB = makeWheel(3.95, C.teal); wheelB.setAngle(0); root.add(wheelB);
    // the wheel stands on a short post
    for (const x of [-3.95, 3.95]) { const p = kit.cyl(0.1, AX - 0.62 - 0.18, C.steel); p.position.set(x, 0.18, 0); root.add(p); }

    // Alice
    const BH = 2.1;
    const alice = kit.rbox(1.7, BH, 1.5, C.paper, 0.16); alice.position.set(XA, 0.18, 0); root.add(alice);
    const aCap = kit.rbox(1.64, 0.06, 1.44, C.blue, 0.14); aCap.position.set(XA, 0.18 + BH, 0); root.add(aCap);
    const aNoz = kit.cyl(0.2, 0.35, C.steel); aNoz.rotation.z = -Math.PI / 2; aNoz.position.set(XA + 0.85, AX, 0); root.add(aNoz);
    const aLamp = kit.sphere(0.2, C.steel); aLamp.position.set(XA, 0.18 + BH + 0.2, 0.3); root.add(aLamp);
    const aGlow = kit.glow(C.blue, 1.1, 0); aGlow.position.copy(aLamp.position); root.add(aGlow);
    for (const dz of [-0.35, 0, 0.35]) { const s = kit.box(0.04, 0.5, 0.18, C.steel); s.position.set(XA + 0.86, 0.5, dz + 0.0); root.add(s); }
    const aTag = new THREE.Group(); aTag.position.set(XA, 0.18 + BH + 0.75, 0); root.add(aTag);
    const aName = kit.label('ALICE', 0.4, { bg: '#2f6fde', color: '#ffffff' }); aName.position.set(XA - 0.2, 0.7, 0.85); root.add(aName);

    // Bob
    const bob = kit.rbox(1.7, BH, 1.5, C.paper, 0.16); bob.position.set(XB, 0.18, 0); root.add(bob);
    const bCap = kit.rbox(1.64, 0.06, 1.44, C.teal, 0.14); bCap.position.set(XB, 0.18 + BH, 0); root.add(bCap);
    const bNoz = kit.cyl(0.2, 0.35, C.steel); bNoz.rotation.z = Math.PI / 2; bNoz.position.set(XB - 0.85, AX, 0); root.add(bNoz);
    const bLamps = [0, 1].map((b) => {
      const l = kit.sphere(0.2, C.steel); l.position.set(XB + (b ? 0.4 : -0.4), 0.18 + BH + 0.2, 0.3); root.add(l);
      const lab = kit.label(String(b), 0.34); lab.position.set(l.position.x, l.position.y + 0.42, 0.3); root.add(lab);
      const gl = kit.glow(b ? C.orange : C.blue, 1.1, 0); gl.position.copy(l.position); root.add(gl);
      return { l, gl };
    });
    const bTag = new THREE.Group(); bTag.position.set(XB - 0.4, 0.18 + BH + 0.9, -1.4); root.add(bTag);
    const bName = kit.label('BOB', 0.4, { bg: '#1fa98a', color: '#ffffff' }); bName.position.set(XB + 0.2, 0.7, 0.85); root.add(bName);

    // Eve: gantry with a box that lowers onto the fibre
    const mid = curve.getPointAt(0.5);
    const EX = mid.x, EY0 = mid.y;       // fibre height at the middle
    const BEAM = EY0 + 3.5;
    for (const dz of [-1.0, 1.0]) { const p = kit.cyl(0.09, BEAM - 0.18, C.steel); p.position.set(EX, 0.18, dz); root.add(p); }
    const beam = kit.box(0.2, 0.2, 2.2, C.steel); beam.position.set(EX, BEAM, 0); root.add(beam);
    const eve = new THREE.Group(); root.add(eve);
    const eBody = kit.rbox(1.2, 0.8, 1.0, C.red, 0.14); eve.add(eBody);
    const eCap = kit.rbox(1.1, 0.06, 0.9, C.dark, 0.12); eCap.position.y = 0.8; eve.add(eCap);
    const eLamp = kit.sphere(0.13, C.steel); eLamp.position.set(0.3, 0.98, 0); eve.add(eLamp);
    const eRod = kit.cyl(0.05, 1, C.steel); eve.add(eRod);
    // little clamp feet that touch the fibre
    for (const dz of [-0.28, 0.28]) { const f = kit.box(0.5, 0.12, 0.1, C.dark); f.position.set(0, -0.1, dz); eve.add(f); }
    // Eve's analyser wheel on the front face (turns about z)
    const eWheel = new THREE.Group(); eWheel.position.set(0, 0.4, 0.52); eve.add(eWheel);
    const ew = kit.mesh(new THREE.TorusGeometry(0.27, 0.05, 10, 32), C.paper); eWheel.add(ew);
    const eBars = new THREE.Group(); eWheel.add(eBars);
    const eBar = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.5, 0.04), kit.flat(C.ink)); eBar.layers.set(1); eBar.position.z = 0.03; eBars.add(eBar);
    const eTag = new THREE.Group(); root.add(eTag);
    const eName = kit.label('EVE', 0.36, { bg: '#e5484d', color: '#ffffff' }); eve.add(eName); eName.position.set(0, 1.4, 0);
    const eveBottom = (k) => kit.lerp(EY0 + 2.0, EY0 + 0.1, k);
    const placeEve = () => {
      const y = eveBottom(eveY);
      eve.position.set(EX, y, 0);
      const top = y + 0.86, len = Math.max(BEAM - top, 0.01);
      eRod.position.set(0, 0.86, 0); eRod.scale.y = len;
      const on = eveY > 0.5;
      eBody.material.color.set(on ? C.red : C.steel);
      eCap.material.color.set(on ? C.dark : C.steel);
      eTag.visible = on;
    };
    const eveToggle = async (on) => {
      const from = eveY, to = on ? 1 : 0;
      await ctx.tween(0.7, (k) => { eveY = kit.lerp(from, to, k); placeEve(); }, 'inOut');
    };
    placeEve();
    const eveSnap = () => { eveY = eveOn ? 1 : 0; placeEve(); };
    eveSnap();

    // key tiles in front of Alice and Bob: 3 rows x 13
    const tilePos = (i, x0) => new THREE.Vector3(x0 + (i % 13) * 0.27, 0.22, 1.7 + Math.floor(i / 13) * 0.33);
    const addTile = (aBit, bBit, err) => {
      const i = sifted - 1; if (i >= 39) return;
      const a = kit.box(0.21, 0.07, 0.24, aBit ? C.orange : C.blue); a.position.copy(tilePos(i, -6.2)); root.add(a);
      const base = kit.box(0.27, 0.04, 0.3, err ? C.red : C.cream); base.position.copy(tilePos(i, 2.7)); root.add(base);
      const b = kit.box(0.21, 0.07, 0.24, bBit ? C.orange : C.blue); b.position.copy(tilePos(i, 2.7)); b.position.y += 0.04; root.add(b);
      tiles.push(a, base, b);
    };

    // the photon
    const ph = kit.photon(C.yellow, 0.16); ph.visible = false; root.add(ph);

    const readouts = () => {
      ctx.ui.set('sift', String(sifted));
      ctx.ui.set('qber', sifted ? (100 * errors / sifted).toFixed(0) + '%' : '–');
    };
    const clear = () => {
      for (const t of tiles) { root.remove(t); t.geometry.dispose(); }
      tiles = []; sifted = 0; errors = 0; ph.visible = false;
      setLabel(aTag, 'bit –  basis –', 0.46, pill('#2f6fde')); setLabel(bTag, 'basis –  bit –', 0.46, pill('#1fa98a')); setLabel(eTag, '', 0.1);
      wheelA.setAngle(0); wheelB.setAngle(0);
      readouts();
    };
    clear();

    const measure = (state, basis) => (state.basis === basis ? state.bit : (Math.random() < 0.5 ? 1 : 0));

    // One photon from Alice to Bob. T = total flight time in seconds, detail = verbose log line.
    const sendPhoton = async (T, detail, index) => {
      const fast = T < 0.5, w = fast ? 0.07 : 0.28;
      const aBit = Math.random() < 0.5 ? 1 : 0, aBas = Math.random() < 0.5 ? 1 : 0;
      let state = { basis: aBas, bit: aBit };
      // Alice prepares
      setLabel(aTag, `bit ${aBit}  basis ${SYM[aBas]}`, 0.46, pill('#2f6fde'));
      setLabel(bTag, 'basis –  bit –', 0.46, pill('#1fa98a'));
      setLabel(eTag, '', 0.1);
      const a0 = wheelA.bars.rotation.x, a1 = rad(angleOf(aBas, aBit));
      await ctx.tween(w, (k) => { wheelA.bars.rotation.x = kit.lerp(a0, a1, k); });
      lampA = 1; aLamp.material.color.set(aBit ? C.orange : C.blue); aGlow.material.color.set(aBit ? C.orange : C.blue);
      ph.visible = true; ph.scale.setScalar(1); ph.setAngle(a1); ph.position.copy(curve.getPointAt(0));
      if (detail) ctx.log(`Alice picks bit ${aBit} and basis ${SYM[aBas]}. She sets her polariser to ${angleOf(aBas, aBit)}° and sends a photon.`);
      const fly = (u0, u1, dur) => ctx.tween(dur, (k) => ph.position.copy(curve.getPointAt(kit.lerp(u0, u1, k))), 'linear');
      let eInfo = '';
      if (eveOn) {
        await fly(0, 0.5, T / 2);
        // Eve measures in a random basis and resends in that basis
        const eBas = Math.random() < 0.5 ? 1 : 0;
        const eBit = measure(state, eBas);
        const ok = eBas === state.basis;
        const e0 = eBars.rotation.z, e1 = -rad(angleOf(eBas, 0));
        setLabel(eTag, `Eve: ${SYM[eBas]}  ${eBit}`, 0.42, pill('#e5484d'));
        eTag.position.set(EX, eve.position.y + 2.0, 0);
        await ctx.tween(w, (k) => { eBars.rotation.z = kit.lerp(e0, e1, k); });
        lampE = 1;
        if (detail) ctx.log(`Eve measures in basis ${SYM[eBas]}. ${ok ? 'Same basis as Alice, she reads the true bit.' : 'Wrong basis, so her result is random.'} She resends a photon at ${angleOf(eBas, eBit)}°.`, 'warn');
        state = { basis: eBas, bit: eBit };
        const pa = rad(angleOf(eBas, eBit));
        await ctx.tween(w, (k) => ph.setAngle(kit.lerp(a1, pa, k)));
        ph.setAngle(pa);
        eInfo = `E:${SYM[eBas]} → `;
        await fly(0.5, 1, T / 2);
      } else {
        await fly(0, 1, T);
      }
      // Bob measures
      const bBas = Math.random() < 0.5 ? 1 : 0;
      const bBit = measure(state, bBas);
      const b0 = wheelB.bars.rotation.x, b1 = rad(bBas === 0 ? 0 : 45);
      await ctx.tween(w, (k) => { wheelB.bars.rotation.x = kit.lerp(b0, b1, k); });
      ph.visible = false; lampB = 1;
      bLamps.forEach((o, b) => o.l.material.color.set(b === bBit ? (b ? C.orange : C.blue) : C.steel));
      setLabel(bTag, `basis ${SYM[bBas]}  bit ${bBit}`, 0.46, pill('#1fa98a'));
      const match = bBas === aBas;
      const err = match && bBit !== aBit;
      if (match) { sifted++; if (err) errors++; addTile(aBit, bBit, err); readouts(); }
      const head = `A:${aBit}${SYM[aBas]} → ${eInfo}B:${SYM[bBas]}`;
      if (detail) {
        ctx.log(`Bob picks basis ${SYM[bBas]} and reads ${bBit}.`);
        if (!match) ctx.log('Bases differ. They announce the bases, agree to drop this photon.', 'dim');
        else if (err) ctx.log(`Bases match, so Bob keeps ${bBit}. But Alice sent ${aBit}: an error that Eve caused.`, 'warn');
        else ctx.log(`Bases match, so both keep bit ${aBit}.`, 'ok');
      } else if (!match) ctx.log(`${head} ✗ dropped`, 'dim');
      else if (err) ctx.log(`${head} ✓ keep ${bBit} (error, Alice had ${aBit})`, 'warn');
      else ctx.log(`${head} ✓ keep ${bBit}`, 'ok');
      await ctx.wait(fast ? 0.04 : 0.5);
      bLamps.forEach((o) => o.l.material.color.set(C.steel));
    };
    const guard = (fn) => async () => { if (busy) return; busy = true; await fn(); busy = false; };

    return {
      view: { zoom: 0.92, target: [-0.2, 1.0, 0.4] },
      callouts: [
        { title: 'Alice', text: 'Random bit, random basis, one photon at a time.', icon: 'send', color: C.blue, side: 'tl', at: [XA, 1.8, 0.75] },
        { title: 'Optical fibre', text: 'The public quantum channel.', icon: 'link', color: C.steel, side: 'tr', at: () => curve.getPointAt(0.72) },
        { title: 'Eve’s tap', text: 'Lowered onto the fibre when she listens.', icon: 'spy', color: C.red, side: 't', at: () => new THREE.Vector3(EX, eve.position.y + 0.6, 0) },
        { title: 'Bob', text: 'Picks a basis, reads the photon on a 0 or 1 detector.', icon: 'eye', color: C.teal, side: 'br', at: [XB, 1.8, 0.75] },
        { title: 'Key tiles', text: 'Sifted bits. Red base means a mismatch.', icon: 'key', color: C.violet, side: 'bl', at: [-5.0, 0.3, 2.0] },
      ],
      controls: [
        { type: 'toggle', id: 'eve', label: 'Eve listens', value: false, onChange: (on) => { eveOn = on; eveToggle(on); } },
        { type: 'slider', id: 'n', label: 'Photons', min: 8, max: 64, step: 1, value: nPhotons, onInput: (v) => { nPhotons = v; } },
        { type: 'button', label: 'One photon', icon: 'zap', onClick: guard(() => sendPhoton(2.6, true)) },
        { type: 'button', label: 'Clear', icon: 'repeat', onClick: () => { if (!busy) clear(); } },
        { type: 'break' },
        { type: 'readout', id: 'sift', label: 'Sifted bits', value: '0' },
        { type: 'readout', id: 'qber', label: 'Errors (QBER)', value: '–' },
      ],
      update(dt, t) {
        lampA = Math.max(0, lampA - dt * 1.5); lampB = Math.max(0, lampB - dt * 1.5); lampE = Math.max(0, lampE - dt * 1.5);
        aGlow.material.opacity = 0.9 * lampA; aGlow.scale.setScalar(0.5 + lampA * 0.8);
        if (lampA < 0.05) aLamp.material.color.set(C.steel);
        for (const o of bLamps) {
          const lit = o.l.material.color.getHex() !== C.steel;
          o.gl.material.opacity = lit ? 0.9 * Math.min(1, lampB * 1.5 + 0.2) : 0; o.gl.scale.setScalar(0.5 + lampB * 0.8);
        }
        eLamp.material.color.set(lampE > 0.05 ? C.yellow : (eveY > 0.5 ? C.red : C.steel));
        if (eveY > 0.5) eve.position.y = eveBottom(eveY) + 0.015 * Math.sin(t * 3);
        eTag.position.y = eve.position.y + 2.0;
      },
      async run() {
        busy = true;
        clear();
        ctx.log(`Sending ${nPhotons} photons. Eve is ${eveOn ? 'listening' : 'not listening'}.`);
        ctx.log('Format: A:bit+basis → [E:basis →] B:basis, then keep or drop.', 'dim');
        for (let k = 0; k < nPhotons; k++) {
          await sendPhoton(k < 2 ? 1.6 : k < 6 ? 0.8 : 0.3, false, k);
        }
        await ctx.wait(0.4);
        const q = sifted ? 100 * errors / sifted : 0;
        ctx.log(`Sifted key: ${sifted} bits out of ${nPhotons}. Errors: ${errors} (QBER ${q.toFixed(0)}%).`, 'hi');
        if (!sifted) ctx.log('No bases matched. Send more photons.', 'warn');
        else if (q > 11) ctx.log('Too many errors: abort and discard these bits. Eve, or a noisy line, disturbed the photons.', 'warn');
        else {
          ctx.log('Error rate low enough to continue. These raw bits still need error correction and privacy amplification before they become a usable key.', 'ok');
          if (sifted < 30) ctx.log(`With only ${sifted} sifted bits, an Eve measuring every photon would still go unnoticed ${(100 * 0.75 ** sifted).toFixed(sifted < 12 ? 0 : 2)}% of the time. Real links check far more bits.`, 'dim');
        }
        ctx.log('Measuring a photon in the wrong basis disturbs it, so listening leaves fingerprints.', 'dim');
        busy = false;
      },
      stop() { busy = false; ph.visible = false; bLamps.forEach((o) => o.l.material.color.set(C.steel)); eveSnap(); },
    };
  },
};
