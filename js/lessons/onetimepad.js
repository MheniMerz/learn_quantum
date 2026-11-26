// Lock a message with a key. Rows of bit tiles (blue = 0, orange = 1): message, key, XOR gate, ciphertext (what Eve sees),
// then Bob's key, XOR gate and decoded message. Reusing a key lets Eve XOR two ciphertexts and cancel the key.
export default {
  id: 'onetimepad',
  title: 'Lock a message with a key',
  short: 'One-time pad',
  track: 'networking',
  kicker: 'The one-time pad',
  blurb: 'Turn a word into bits, flip them with a random key, and see why the key must never be used twice.',
  overview: {
    text: 'A message turns into a row of bits. A secret key of random bits flips some of them, and the result looks like pure noise to anyone without the key. Bob flips the same bits back. This lock cannot be broken, as long as the key is random, as long as the message, and used once.',
    bullets: [
      { icon: 'lock', text: 'Key bit 0 leaves a message bit alone. Key bit 1 flips it. Flipping twice undoes it.' },
      { icon: 'spy', text: 'Eve sees only the cipher row. With a random key it tells her nothing.' },
      { icon: 'key', text: 'Use the same key twice and the key cancels out, leaking how the two messages differ.' },
    ],
  },
  deeper: `
    <h4>Locking a message</h4>
    <p>Secret writing usually swaps each letter for another by a fixed rule. In the Caesar cipher every letter moves a set number of places along the alphabet, and that number is the key. Whoever knows it can shift back. Whoever does not can try all 26 keys and see which one gives readable text.</p>
    <p>Cleverer rules were invented again and again, and each was eventually broken with cleverer mathematics. The Enigma machine is the famous case. With a fixed rule, you can never be sure that nobody has found the shortcut.</p>
    <h4>The lock nobody can pick</h4>
    <p>Now shift every letter by a different amount, and let only Alice and Bob know the list of shifts. Eve is stuck: the hidden text could be anything of that length, and every choice fits the cipher equally well. This is the one-time pad. It has three rules: the key is random, it is as long as the message, and it is used once and then thrown away.</p>
    <h4>Text as bits</h4>
    <p>Computers write letters as numbers in binary. ASCII gives each letter a 7-bit code, usually stored in an 8-bit byte, so H is 01001000 and I is 01001001. There is nothing secret about the table.</p>
    <h4>Locking with XOR</h4>
    <p>With bits, the rule is simple. Where the key bit is 0, keep the message bit. Where it is 1, flip it. For example 11110000 locked with 10101010 gives 01011010. Bob applies the same key the same way, and every flipped bit flips back. If the key is random, each cipher bit is 0 or 1 with equal odds, whatever the message said.</p>
    <h4>Why a key must not be reused</h4>
    <p>Suppose two messages are locked with the same key and Eve keeps both ciphertexts. She combines them bit by bit. The key flips both, so it cancels, and what is left shows where the two messages differ. Where the messages share a letter, that stretch comes out as all zeros. Guess a few words of one message and you reveal the matching words of the other.</p>
    <h4>The hard part</h4>
    <p>The pad is perfect, but Alice and Bob must share a long random key beforehand, and must keep getting fresh ones. Diplomats carried them in locked bags. Any ordinary way of sending the key could be copied by Eve. Quantum key distribution solves exactly this problem by using photons, and that is the next lesson, BB84.</p>`,
  math: `
    <p>XOR (⊕) adds two bits and drops any carry:</p>
    <div class="eq">0⊕0 = 0 &nbsp; 0⊕1 = 1 &nbsp; 1⊕0 = 1 &nbsp; 1⊕1 = 0</div>
    <p>Alice locks with the key k, and Bob unlocks with the same key, because k ⊕ k = 0:</p>
    <div class="eq">c = m ⊕ k &nbsp;&nbsp; c ⊕ k = m ⊕ k ⊕ k = m</div>
    <p>A random key makes every n-bit cipher equally likely for every message, so c carries no information about m:</p>
    <div class="eq">P(c | m) = 1/2<sup>n</sup> for every m</div>
    <p>Reusing a key k for two messages lets Eve cancel it:</p>
    <div class="eq">c₁ ⊕ c₂ = (m₁ ⊕ k) ⊕ (m₂ ⊕ k) = m₁ ⊕ m₂</div>`,
  facts: {
    rows: [
      ['One letter', '8 bits (a 7-bit ASCII code in a byte)'],
      ['"HI" in bits', '01001000 01001001'],
      ['XOR rule', 'Key 0 keeps a bit, key 1 flips it'],
      ['Key needs to be', 'Random, as long as the message, used once'],
      ['Key used twice', 'Leaks message 1 ⊕ message 2'],
    ],
    note: 'The one-time pad was proved perfectly secret in the 1940s. It has been used for diplomatic and military traffic, and the weak point is always delivering the key.',
  },
  quiz: [
    {
      q: 'A message bit is 1 and the key bit is 1. What is the cipher bit?',
      options: ['0', '1', '2', 'It depends on Eve'],
      answer: 0,
      why: 'The key bit 1 flips the message bit, so 1 becomes 0. In XOR, 1 ⊕ 1 = 0.',
    },
    {
      q: 'Why can Eve learn nothing from a ciphertext made with a random one-time key?',
      options: ['She cannot see the cipher', 'The cipher is too long to read', 'Some key would turn the cipher into any message of that length', 'The key is written in a secret alphabet'],
      answer: 2,
      why: 'For any message of the right length, there is a key that gives exactly this cipher. So the cipher adds nothing to what Eve already guessed: any message she thought likely beforehand stays exactly as likely.',
    },
    {
      q: 'Alice locks two different messages with the same key. Eve XORs the two ciphertexts. What does she get?',
      options: ['The key', 'Message 1 XOR message 2', 'Pure random noise', 'Nothing, the bits cancel to zero'],
      answer: 1,
      why: 'The key appears in both ciphertexts and cancels. What remains is m₁ ⊕ m₂, which exposes patterns in the messages.',
    },
  ],
  terms: [
    ['Encryption key', 'The secret used to lock and unlock a message. Here it is a list of random bits.'],
    ['One-time pad', 'Locking with a random key as long as the message, used once. It cannot be broken.'],
    ['Bit', 'A binary digit, 0 or 1. A letter is stored as 8 bits.'],
    ['ASCII', 'The standard table that gives every letter a 7-bit number, usually stored as 8 bits.'],
    ['XOR (⊕)', 'Bitwise rule: the result is 1 when the two bits differ, 0 when they match. Applying it twice with one key restores the original.'],
    ['Ciphertext', 'The locked message. It travels in the open and looks like random bits.'],
    ['Key distribution', 'Getting the same secret key to both Alice and Bob without Eve learning it.'],
  ],
  code: `
import secrets

word = "HI"
bits = [int(b) for ch in word for b in format(ord(ch), "08b")]

key = [secrets.randbelow(2) for _ in bits]          # fresh, random, used once
cipher = [m ^ k for m, k in zip(bits, key)]         # Alice: flip where key is 1
plain = [c ^ k for c, k in zip(cipher, key)]        # Bob: flip again

text = "".join(chr(int("".join(map(str, plain[i:i + 8])), 2))
               for i in range(0, len(plain), 8))
print(text)                                         # HI
`,

  build(ctx) {
    const { kit, C, root, THREE } = ctx;
    const NB = 16, PX = 0.36, TILE = 0.31, BASE = 0.18, TH = 0.14;
    const MSGS = ['HI', 'HO', 'OK', 'NO', 'GO'];
    const PRESET = [1, 0, 1, 1, 0, 0, 1, 0, 0, 1, 1, 0, 1, 0, 0, 1];
    const toBits = (s) => [...s].flatMap((ch) => { const c = ch.charCodeAt(0); return [7, 6, 5, 4, 3, 2, 1, 0].map((b) => (c >> b) & 1); });
    const xor = (a, b) => a.map((v, i) => v ^ b[i]);
    const bstr = (bits) => `${bits.slice(0, 8).join('')} ${bits.slice(8).join('')}`;
    const hex = (bits) => [bits.slice(0, 8), bits.slice(8)].map((b) => parseInt(b.join(''), 2).toString(16).toUpperCase().padStart(2, '0')).join(' ');
    const letters = (bits) => [bits.slice(0, 8), bits.slice(8)].map((b) => String.fromCharCode(parseInt(b.join(''), 2))).join('');
    const same = (a, b) => a.every((v, i) => v === b[i]);
    const colX = (i) => (i - (NB - 1) / 2) * PX + (i >= 8 ? 0.15 : -0.15);

    const st = { msg: 0, reuse: false, key: PRESET.slice(), keyId: 1, preset: true, keyUsed: false, enc: 0, dec: 0, prev: null, busy: false };

    root.add(kit.plate(12.4, 8.8, C.paper));

    // digit textures borrowed from two label sprites
    const dTex = [0, 1].map((d) => kit.label(String(d), 0.3, { color: '#ffffff' }).material.map);
    const digitMat = dTex.map((t) => new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false }));
    const aspect = (t) => (t.image ? t.image.width / t.image.height : 0.6);

    const makeTile = (parent) => {
      const t = kit.box(TILE, TH, TILE, 0xdfe3ea);
      const d = new THREE.Mesh(new THREE.PlaneGeometry(0.25 * aspect(dTex[0]) * 1.4, 0.25), digitMat[0]);
      d.rotation.x = -Math.PI / 2; d.position.y = TH + 0.006; d.layers.set(1); d.renderOrder = 7; d.visible = false;
      t.add(d); t.userData.digit = d;
      parent.add(t);
      return t;
    };
    const paintTile = (t, b) => {
      if (b < 0) { t.material.color.set(0xdfe3ea); t.userData.digit.visible = false; return; }
      t.material.color.set(b ? C.orange : C.blue);
      t.userData.digit.material = digitMat[b]; t.userData.digit.visible = true;
    };

    const mkRow = (z, show = true) => {
      const g = new THREE.Group(); g.position.set(0, BASE, z); g.visible = show; root.add(g);
      const tiles = [], bits = new Array(NB).fill(-1);
      for (let i = 0; i < NB; i++) { const t = makeTile(g); t.position.x = colX(i); tiles.push(t); }
      return { g, z, tiles, bits };
    };
    const setBit = (row, i, b) => { row.bits[i] = b; paintTile(row.tiles[i], b); };
    const setRow = (row, bits) => { for (let i = 0; i < NB; i++) setBit(row, i, bits ? bits[i] : -1); };

    const ZM = -3.7, ZK = -3.0, ZGA = -2.4, ZC = -1.75, ZK2 = -1.05, ZGB = -0.45, ZD = 0.2, ZN1 = 1.65, ZN2 = 2.4;
    const rM = mkRow(ZM), rK = mkRow(ZK), rC = mkRow(ZC), rK2 = mkRow(ZK2), rD = mkRow(ZD), rN1 = mkRow(ZN1, false), rN2 = mkRow(ZN2, false);

    // XOR gate bars with a peg above every column
    const flashes = { A: new Float32Array(NB), B: new Float32Array(NB) };
    const pegs = { A: [], B: [] };
    const mkGate = (z, key) => {
      const bar = kit.rbox(6.1, 0.2, 0.42, C.dark, 0.1); bar.position.set(0, BASE, z); root.add(bar);
      const cap = kit.rbox(6.14, 0.05, 0.3, C.gold, 0.08); cap.position.set(0, BASE + 0.2, z); root.add(cap);
      for (let i = 0; i < NB; i++) {
        const p = kit.cyl(0.09, 0.07, C.steel, 14); p.position.set(colX(i), BASE + 0.25, z); root.add(p); pegs[key].push(p);
      }
      const l = kit.label('XOR', 0.3, { bg: '#fffaf2', border: '#14213d' }); l.position.set(3.75, 0.75, z); root.add(l);
    };
    mkGate(ZGA, 'A'); mkGate(ZGB, 'B');

    // row names on the left
    const name = (t, z) => { const l = kit.label(t, 0.26, { color: '#4a5167', weight: 600 }); l.position.set(-3.85, 0.55, z); root.add(l); return l; };
    name('message', ZM); name('key', ZK); name('cipher', ZC); name('key', ZK2); name('decoded', ZD);
    const nameN1 = name('old cipher', ZN1), nameN2 = name('old xor new', ZN2);
    nameN1.visible = nameN2.visible = false;

    // text tags on the right of each row
    const tags = {};
    const setTag = (id, z, text, border = '#14213d') => {
      const old = tags[id];
      if (old && old.text === text && old.border === border) return;
      if (old) { root.remove(old.s); kit.disposeTree(old.s); }
      if (!text) { tags[id] = null; return; }
      const s = kit.label(text, 0.3, { bg: '#fffaf2', border }); s.position.set(4.0, 0.55, z); root.add(s);
      tags[id] = { s, text, border };
    };

    // people
    const person = (txt, col, x, z) => { const d = kit.device(1.2, 0.9, 1.0, C.paper, txt, col); d.position.set(x, BASE, z); root.add(d); return d; };
    person('ALICE', C.blue, -5.35, ZK - 0.35);
    const eve = person('EVE', C.red, 5.35, ZC);
    person('BOB', C.teal, 5.35, ZD + 0.05);
    const eveLamp = kit.sphere(0.14, C.steel); eveLamp.position.set(0, 1.1, 0); eve.add(eveLamp);
    const eveGlow = kit.glow(C.red, 1.2, 0); eveGlow.position.copy(eveLamp.position); eve.add(eveGlow);
    root.add(kit.line([[4.7, 0.5, ZC], [3.2, 0.35, ZC]], C.red, { dashed: true, opacity: 0.8 }));

    // moving tiles
    const temps = [0, 1, 2].map(() => { const t = makeTile(root); t.visible = false; return t; });
    const showTemp = (t, b, x, y, z) => { paintTile(t, b); t.position.set(x, y, z); t.visible = true; };

    let eveFlash = 0;
    const kpop = { rows: [rK, rK2], v: 0 };

    const refreshTags = () => {
      setTag('m', ZM, letters(rM.bits[0] < 0 ? toBits(MSGS[st.msg]) : rM.bits));
      setTag('k', ZK, hex(st.key));
      setTag('k2', ZK2, hex(st.key));
      setTag('c', ZC, rC.bits.every((b) => b >= 0) ? hex(rC.bits) : '', '#e5484d');
      setTag('d', ZD, rD.bits.every((b) => b >= 0) ? letters(rD.bits) : '', '#1fa98a');
    };
    const clearOut = () => {
      setRow(rC, null); setRow(rD, null);
      st.enc = 0; st.dec = 0;
      rN1.g.visible = rN2.g.visible = false; nameN1.visible = nameN2.visible = false;
      setTag('n1', ZN1, ''); setTag('n2', ZN2, '');
      ctx.ui.set('stage', 'ready');
      refreshTags();
    };
    const loadIn = () => { setRow(rM, toBits(MSGS[st.msg])); setRow(rK, st.key); setRow(rK2, st.key); refreshTags(); };
    loadIn();

    const newKey = () => {
      st.key = Array.from({ length: NB }, () => (Math.random() < 0.5 ? 1 : 0));
      st.keyId++; st.keyUsed = false; st.preset = false;
      setRow(rK, st.key); setRow(rK2, st.key);
      kpop.v = 1;
      clearOut();
    };

    const showStage = () => {
      ctx.ui.set('stage', st.enc < NB ? `lock ${st.enc}/${NB}` : st.dec < NB ? `unlock ${st.dec}/${NB}` : 'done');
    };

    // run one bit through a gate: two tiles slide in, one comes out
    const bitStep = async (gate, rowA, rowB, rowOut, i, outBit, dur) => {
      const [tA, tB, tO] = temps, x = colX(i), gz = gate === 'A' ? ZGA : ZGB, y0 = BASE + 0.02;
      const bA = rowA.bits[i], bB = rowB.bits[i];
      showTemp(tA, bA, x, y0, rowA.z); showTemp(tB, bB, x, y0, rowB.z);
      rowA.tiles[i].visible = false; rowB.tiles[i].visible = false;
      await ctx.tween(dur * 0.45, (k) => {
        tA.position.set(x, y0 + Math.sin(Math.PI * k) * 0.55, kit.lerp(rowA.z, gz - 0.12, k));
        tB.position.set(x, y0 + Math.sin(Math.PI * k) * 0.3, kit.lerp(rowB.z, gz + 0.12, k));
      }, 'inOut');
      rowA.tiles[i].visible = true; rowB.tiles[i].visible = true;
      tA.visible = false; tB.visible = false;
      flashes[gate][i] = 1;
      showTemp(tO, outBit, x, y0 + 0.3, gz);
      await ctx.tween(dur * 0.55, (k) => {
        tO.position.set(x, y0 + 0.3 * (1 - k) + Math.sin(Math.PI * k) * 0.25, kit.lerp(gz, rowOut.z, k));
      }, 'inOut');
      tO.visible = false;
      setBit(rowOut, i, outBit);
    };

    const encStep = async (i, dur) => {
      await bitStep('A', rM, rK, rC, i, rM.bits[i] ^ rK.bits[i], dur);
      st.enc = i + 1; showStage();
    };
    const decStep = async (i, dur) => {
      await bitStep('B', rC, rK2, rD, i, rC.bits[i] ^ rK2.bits[i], dur);
      st.dec = i + 1; showStage();
    };

    // before the first bit of a message: fresh key unless the key is being reused
    const beginEnc = (verbose) => {
      if (!st.reuse && (st.keyUsed || st.preset)) newKey();
      if (st.reuse && (!st.prev || st.prev.keyId !== st.keyId)) {
        const other = MSGS[(st.msg + 1) % MSGS.length], ob = toBits(other);
        st.prev = { text: other, m: ob, c: xor(ob, st.key), keyId: st.keyId };
        if (verbose) ctx.log(`Earlier, Alice sent "${other}" with this same key. Eve kept the ciphertext.`, 'warn');
      }
      st.preset = false;
    };

    // when all bits are locked: Eve's notebook compares with the previous ciphertext
    const finishEnc = () => {
      st.keyUsed = true;
      refreshTags();
      eveFlash = 1;
      const c2 = rC.bits.slice(), m2 = rM.bits.slice();
      let info = null;
      if (st.prev) {
        const d = xor(st.prev.c, c2), mm = xor(st.prev.m, m2), leak = same(d, mm);
        setRow(rN1, st.prev.c); setRow(rN2, d);
        rN1.g.visible = rN2.g.visible = true; nameN1.visible = nameN2.visible = true;
        setTag('n1', ZN1, hex(st.prev.c), '#e5484d');
        setTag('n2', ZN2, leak ? '= old xor new' : 'no pattern', leak ? '#e5484d' : '#1fa98a');
        info = { prev: st.prev, d, mm, leak };
      }
      st.prev = { text: letters(m2), m: m2, c: c2, keyId: st.keyId };
      return info;
    };

    const logLeak = (info) => {
      ctx.log(`Eve XORs the old ciphertext with the new one:`, 'dim');
      ctx.log(`  c1 xor c2 = ${bstr(info.d)}`);
      ctx.log(`  m1 xor m2 = ${bstr(info.mm)}   (old "${info.prev.text}", new "${MSGS[st.msg]}")`);
      if (info.leak) {
        ctx.log('Identical: the key cancelled out. Eve now knows how the two messages differ.', 'warn');
        if (info.d.slice(0, 8).every((b) => b === 0)) ctx.log('The first byte is all zeros, so both messages start with the same letter.', 'warn');
      } else {
        ctx.log('Different keys, so the key did not cancel. The result is noise to Eve.', 'ok');
      }
    };

    const show = () => { ctx.ui.set('stage', 'ready'); };
    show();

    return {
      view: { zoom: 1.15, target: [0.4, 0.3, -0.7] },
      callouts: [
        { title: 'Message bits', text: 'Each letter is 8 bits. Blue is 0, orange is 1.', icon: 'doc', color: C.blue, side: 'tl', at: [-2.7, 0.5, ZM] },
        { title: 'Secret key', text: 'Random bits as long as the message, used once.', icon: 'key', color: C.gold, side: 'l', at: [-2.7, 0.5, ZK] },
        { title: 'XOR gate', text: 'Key bit 1 flips the message bit, 0 leaves it.', icon: 'gate', color: C.violet, side: 't', at: [0.5, 0.65, ZGA] },
        { title: 'Eve sees this', text: 'The cipher row looks like random bits.', icon: 'spy', color: C.red, side: 'tr', at: [2.7, 0.5, ZC] },
        { title: 'Bob unlocks', text: 'The same key flips the bits back.', icon: 'lock', color: C.teal, side: 'br', at: [5.35, 1.2, ZD] },
        { title: 'Same key twice', text: 'Eve XORs two ciphers and the key cancels.', icon: 'x', color: C.orange, side: 'bl', at: [-2.7, 0.5, ZN2] },
      ],
      controls: [
        { type: 'select', id: 'msg', label: 'Message', options: MSGS.map((m, i) => [String(i), m]), value: '0', onChange: (v) => {
          if (st.busy) { ctx.ui.set('msg', String(st.msg)); return; }
          st.msg = +v; setRow(rM, toBits(MSGS[st.msg])); clearOut();
        } },
        { type: 'button', label: 'New random key', icon: 'dice', onClick: () => { if (!st.busy) newKey(); } },
        { type: 'toggle', id: 'reuse', label: 'Reuse the key', value: false, onChange: (on) => { st.reuse = !!on; } },
        { type: 'button', label: 'Step', icon: 'chevr', primary: true, onClick: async () => {
          if (st.busy) return;
          st.busy = true;
          if (st.enc >= NB && st.dec >= NB) clearOut();
          if (st.enc === 0) beginEnc(true);
          if (st.enc < NB) {
            const i = st.enc;
            await encStep(i, 0.5);
            if (st.enc === NB) {
              const info = finishEnc();
              ctx.log(`Locked: ${bstr(rC.bits)}  (Eve sees this)`, 'hi');
              if (info) logLeak(info);
            }
          } else {
            const i = st.dec;
            await decStep(i, 0.5);
            if (st.dec === NB) ctx.log(`Bob reads "${letters(rD.bits)}".`, 'ok');
          }
          st.busy = false;
        } },
        { type: 'readout', id: 'stage', label: 'Stage', value: 'ready' },
      ],
      update(dt) {
        eveFlash = Math.max(0, eveFlash - dt * 1.2);
        eveLamp.material.color.set(eveFlash > 0.05 ? C.red : C.steel);
        eveGlow.material.opacity = eveFlash;
        for (const g of ['A', 'B']) for (let i = 0; i < NB; i++) {
          flashes[g][i] = Math.max(0, flashes[g][i] - dt * 2.5);
          pegs[g][i].material.color.set(flashes[g][i] > 0.05 ? C.yellow : C.steel);
        }
        if (kpop.v > 0) {
          kpop.v = Math.max(0, kpop.v - dt * 3);
          const s = 1 + 0.9 * Math.sin(Math.PI * (1 - kpop.v));
          for (const r of kpop.rows) for (const t of r.tiles) t.scale.y = s;
        }
      },
      async run() {
        st.busy = true;
        if (st.enc > 0 || st.dec > 0) clearOut();
        beginEnc(true);
        const word = MSGS[st.msg], mb = toBits(word);
        ctx.log(`Alice's message "${word}" as bits: ${bstr(mb)}`);
        ctx.log(`Shared key:               ${bstr(st.key)}`);
        ctx.log('Alice flips every message bit where the key bit is 1.', 'dim');
        for (let i = 0; i < NB; i++) await encStep(i, 0.4);
        const info = finishEnc();
        ctx.log(`Cipher sent in the open:  ${bstr(rC.bits)}`, 'hi');
        await ctx.wait(0.9);
        // Eve's view
        const other = MSGS[(st.msg + 1) % MSGS.length], ob = toBits(other);
        ctx.log(`Eve sees only the cipher. With another key it could just as well be "${other}" (key ${bstr(xor(rC.bits, ob))}).`, 'warn');
        ctx.log('She cannot tell which key is real, so the cipher tells her nothing she did not already know.', 'dim');
        if (info) { await ctx.wait(0.4); logLeak(info); }
        ctx.log('Bob applies the same key to the cipher.', 'dim');
        for (let i = 0; i < NB; i++) await decStep(i, 0.4);
        ctx.log(`Bob's bits:  ${bstr(rD.bits)}`);
        ctx.log(`Bob reads "${letters(rD.bits)}". ${same(rD.bits, mb) ? 'It matches the message.' : 'Mismatch!'}`, 'ok');
        ctx.log('The hard part is getting the key to Bob safely. That is what BB84 solves, in the next lesson.', 'dim');
        st.busy = false;
      },
      stop() {
        st.busy = false;
        for (const t of temps) t.visible = false;
        for (const r of [rM, rK, rC, rK2, rD, rN1, rN2]) for (const t of r.tiles) t.visible = true;
        // keep the row contents consistent with the counters
        st.enc = rC.bits.filter((b) => b >= 0).length === NB ? NB : rC.bits.findIndex((b) => b < 0);
        st.dec = rD.bits.filter((b) => b >= 0).length === NB ? NB : rD.bits.findIndex((b) => b < 0);
        if (st.enc < 0) st.enc = 0; if (st.dec < 0) st.dec = 0;
        showStage();
      },
    };
  },
};
