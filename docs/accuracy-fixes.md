# Accuracy review: fixes and ignored findings

This is the response to the scientific accuracy review of revision
[`48a2ee1`](https://github.com/MheniMerz/learn_quantum/tree/48a2ee13dff0074cc4f50fa32a876f71942e2fb3).
Findings judged to be real inaccuracies were fixed, one commit each, in
[`48a2ee1..328e6a5`](https://github.com/MheniMerz/learn_quantum/compare/48a2ee1...328e6a5).
Findings that were minor, interpretive, or not actually inaccurate were left as they were.

**Summary:** 24 fixes across 23 lessons and the reference sheet. Three of them change code
(energy ladder, quantum internet, uncertainty); the rest change text only.

## Fixed

| Commit | Lesson | What changed |
|---|---|---|
| [`9695186`](https://github.com/MheniMerz/learn_quantum/commit/9695186) | Share a secret key | The public channel must be authenticated. The 25% error rate applies to an Eve who measures every photon, and 11% is the idealised threshold. The run no longer says "Key is safe to use": it says the raw bits still need error correction and privacy amplification, and warns how often a full attack escapes a short check. |
| [`b8da7f1`](https://github.com/MheniMerz/learn_quantum/commit/b8da7f1) | Turn the qubit | H and CNOT alone are not universal. One-qubit rotations plus CNOT are, and H, T and CNOT approximate any computation. |
| [`5bcb09f`](https://github.com/MheniMerz/learn_quantum/commit/5bcb09f) | Flip a quantum coin | Quantum theory sets no size limit on superposition; large objects just lose visible interference to their surroundings. The 0/1 tally alone cannot prove a real blend. |
| [`224474d`](https://github.com/MheniMerz/learn_quantum/commit/224474d) | Climb the energy ladder | **Code.** A single rung's probability curve no longer pulses to zero; only a blend of two rungs sloshes, at the gap frequency. Light can only change n by an odd number, so 1→3 and 2→4 are refused and decays pick allowed rungs. The text no longer says the electron stays in a blend after absorbing. |
| [`929a5ab`](https://github.com/MheniMerz/learn_quantum/commit/929a5ab) | Teleport a qubit | The identity uses Bell-basis kets for Alice. The entangling step no longer claims all three qubits are always entangled. The cost is one pair and two bits per qubit, not per atom. The 2017 satellite teleportation reached about 1,400 km, not 1,200. Bob's qubit is described as random to him, not "empty". |
| [`e9d24cc`](https://github.com/MheniMerz/learn_quantum/commit/e9d24cc) | Build a quantum internet | **Code.** Each link carries its Pauli frame into later swaps, so the "always agree / differ" message is right with 3 repeaters. Space links still lose light to beam spreading and air. The attempt count assumes perfect memories and swaps and is not a time. |
| [`9fa1dd1`](https://github.com/MheniMerz/learn_quantum/commit/9fa1dd1) | Squeeze a particle | **Code.** With p₀ the fixed forward momentum, the deflection uses tan θ = p_z/p₀, in both the text and the simulation. |
| [`1758a3f`](https://github.com/MheniMerz/learn_quantum/commit/1758a3f) | Weigh the Earth with atoms | Real instrument sizes: arcs about 1 mm apart at T = 0.1 s and 6 mm at 0.5 s, with atoms travelling up to about a metre. The atom interferometer's phase comes from the laser pulses imprinting their phase at the atom's position, not from de Broglie "rulers" stretching. The neutron explanation is unchanged. |
| [`406eaf0`](https://github.com/MheniMerz/learn_quantum/commit/406eaf0) | Matter makes waves | Closing a slit removes the two-slit stripes but leaves single-slit diffraction: a broad peak with faint side fringes. Dropped "the electron is never smeared out". |
| [`d9c60d9`](https://github.com/MheniMerz/learn_quantum/commit/d9c60d9) | Ripples in a quantum field | Cooling removes thermal photons, not vacuum fluctuations. A lone photon cannot make an electron–positron pair in empty space. Electrons and positrons share one field. The (n + ½)hf ladder applies to light-like modes; an electron mode holds at most one electron. |
| [`6f00ac3`](https://github.com/MheniMerz/learn_quantum/commit/6f00ac3) | Why the cat is never both | Decoherence hides interference by spreading the superposition into the surroundings; whether it explains a single outcome is debated. Instant collapse cannot signal, so it does not break relativity outright. The invented timescale readout is labelled "Toy T₂ (illustrative)". |
| [`caad038`](https://github.com/MheniMerz/learn_quantum/commit/caad038) | From bits to qubits | "22 nm" names Intel's 2012 process; its transistor gates were about 30 nm long, and the quiz uses that. AND and XOR need a constant 1 to build every circuit. Chips keep no useful blend of 0 and 1, rather than none at all. |
| [`f1066f7`](https://github.com/MheniMerz/learn_quantum/commit/f1066f7) | Meet the quantum computer | Error correction tolerates rare physical slips, so not every qubit has to stay perfect. The 2⁵⁰⁰ quiz no longer promises that 500 qubits can simulate any 500-electron molecule. |
| [`cb14087`](https://github.com/MheniMerz/learn_quantum/commit/cb14087) | Meet the qubit | The sphere's surface holds pure states; mixed states sit inside. Relative phase is invisible to 0-or-1 measurements but other measurements detect it. |
| [`fac44c9`](https://github.com/MheniMerz/learn_quantum/commit/fac44c9) | Link two qubits | The Bell table states the 0-or-1 basis. Fair coins and zero-length arrows are tied to Bell pairs. The glossary definition of entanglement also covers mixed states. |
| [`49ddb64`](https://github.com/MheniMerz/learn_quantum/commit/49ddb64) | Build a circuit | Three qubits hold 0 to 7, not 0 to 15. The no-measurement rule applies to this simple circuit; general programs can include planned mid-circuit measurements. |
| [`f258371`](https://github.com/MheniMerz/learn_quantum/commit/f258371) | Break a number apart | With most register sizes some probability lands between the peaks (as in the N = 21 example). The 4 qubits shown are only the input register. |
| [`97ad156`](https://github.com/MheniMerz/learn_quantum/commit/97ad156) | Lock a message with a key | ASCII uses 7-bit codes stored in bytes. Perfect secrecy leaves Eve's prior odds unchanged; it does not make every message equally likely. |
| [`c4bae34`](https://github.com/MheniMerz/learn_quantum/commit/c4bae34) | Photons as qubits | The lesson states it covers linear polarisation only; circular light needs an extra plate for a sure answer. |
| [`7db90aa`](https://github.com/MheniMerz/learn_quantum/commit/7db90aa) | Test local realism | A two-standard-error excess is reported as strong evidence, not proof that no local script exists. |
| [`b42f076`](https://github.com/MheniMerz/learn_quantum/commit/b42f076) | Make paths interfere | A clear path record destroys interference even unread; a partial one only weakens it. The quiz describes a clear record. |
| [`e3ddd3b`](https://github.com/MheniMerz/learn_quantum/commit/e3ddd3b) | Keep time with an atom | The fixed frequency belongs to undisturbed atoms; real clocks shield and correct for shifts from fields, temperature, motion and gravity. |
| [`52ade05`](https://github.com/MheniMerz/learn_quantum/commit/52ade05) | Light arrives in clicks | Zero coincidences certify a single-photon source only with ideal detectors and no background. |
| [`328e6a5`](https://github.com/MheniMerz/learn_quantum/commit/328e6a5) | Reference sheet | The BB84 error rate is qualified to a full intercept-resend attack, the public channel must be authenticated, and the amplification note now says a qubit cannot be boosted like an ordinary signal. |

## Ignored

### Not really inaccurate

| Lesson | Review finding | Why it was left |
|---|---|---|
| Light arrives in clicks | Lamp light is not Poissonian | For a real lamp counted over nanosecond windows (far longer than its coherence time, across many modes) Poisson statistics are an excellent approximation. The review itself notes this. |
| You cannot copy a qubit | State estimation and the 5/6 cloning bound need their scope | The restricted 0–90° range is part of the lesson's stated setup, and 5/6 is the correct bound for copying unknown qubit states. |
| Test local realism | Bell locality and no-signalling are conflated | The lesson already states them separately. |
| Search with Grover | — | The review found no inaccuracies. |
| Photons as qubits | The 25% three-filter result assumes a vertical source | The lesson's facts already say the source emits vertical photons. |
| Teleport a qubit | Operator ordering XZ versus ZX | The two differ only by an irrelevant global sign. |
| Weigh the Earth with atoms | 1/(√N·k·T²) is not a bound for every protocol | The lesson models independent atoms, for which it is the right limit. |

### Minor wording, idealisation or interpretation

| Lesson | Review finding | Why it was left |
|---|---|---|
| Squeeze a particle | A hard slit does not prepare a Gaussian | The lesson already uses an explicit Gaussian model. |
| Why the cat is never both | Rename the lesson | Stylistic. The text now separates losing interference from picking an outcome. |
| Why the cat is never both | Poisson versus regular hits (about 4%) | The lesson's formula describes the single run shown on screen; the review's describes an average over runs. Too small to matter. |
| From bits to qubits | "Superposition survives only through unitary processes" in a quiz explanation | A fair simplification for an introductory lesson. |
| Meet the quantum computer | "500 electrons ≈ 10¹⁵⁰ combinations" in the text | Kept as an illustration; only the quiz's resource promise was corrected. |
| Make paths interfere | "Neither one path nor both" stated too firmly | Interpretive phrasing, not a factual error. |
| Build a circuit | "Almost exponentially" for classical factoring | A fair plain-language description; the lesson already says "best known methods". |
| Break a number apart | Websites relying on factoring | True for RSA certificates, which are widely used. |
| Break a number apart | Label the demo as a classical simulation; the snippet hardcodes r = 4 | Obvious from context, and the snippet is commented as illustrative. |
| Lock a message with a key | Add a note that a one-time pad gives no integrity | An extra point, not an accuracy fix. |
| Keep time with an atom | Rabi versus Ramsey; a narrower line is not automatically a better clock | Too fine a point for the lesson's level. |
| Keep time with an atom | Pendulum-clock figure not verified | Unverified, but not shown to be wrong. |

## Effect on the animations

- **Climb the energy ladder:** visibly changed. The probability curve stays still on a single rung and only sloshes during a jump. An 8 E₁ photon from the bottom rung now passes through, decays only go to allowed rungs, and the Run fires one extra photon to show a refused jump.
- **Squeeze a particle:** wide kicks at the narrowest slit land slightly closer to the centre. The difference is hard to see.
- **Build a quantum internet** and **Share a secret key:** animations unchanged; only their log messages changed.

## Verification

- All 25 lessons load, and every control and tab was exercised in headless Chromium with no console errors.
- The repeater frame tracking matched a full eight-qubit simulation of the 3-repeater chain in 3,000 of 3,000 runs.
- A single rung's probability density no longer changes over time; a two-rung blend still oscillates.
- The changed lessons were not checked by screenshot after the fixes.
