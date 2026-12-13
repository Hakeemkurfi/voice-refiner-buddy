# Corrections to the supplied circuit answers

These notes are separate from exam-ready working. Follow the circuit drawing and its actual data when a printed answer disagrees. No error-free score is guaranteed.

### Original pages 2–3 — Resistor and source power

**Source assessment:** Correct. “\(-10\,\mathrm W\), supplied” is signed absorbed power; the positive supplied-power magnitude is \(10\,\mathrm W\).

### Original page 5 — Branch voltages

**Source assessment:** All four answers are correct.

### Original page 7 — Power of every component

**Source assessment:** No numerical answer is printed.

### Original page 8 — Load resistance for greatest voltage

**Source assessment:** Correct for positive \(U_s\), or for maximizing voltage magnitude. This is an open-circuit limit, not a finite-resistance maximum. Maximum power would instead require \(R_L=2\,\Omega\).

### Original page 11(b) — Equivalent resistance; incorrect source answer

**Source error:** The image labels the first pair \(4\,\Omega\) and \(2\,\Omega\), but the printed solution substitutes \(4\parallel12\). The printed \(9\,\Omega\) is incorrect for the drawn circuit. It would be correct if the \(2\,\Omega\) label were \(12\,\Omega\).

### Original page 14 — Equivalent source and load current

**Source errors/ambiguities:**
- The lower-right intermediate drawing labels the combined \(0.5\,\mathrm A\) source upward. It must point downward: \(2\,\mathrm A\) downward minus \(1.5\,\mathrm A\) upward equals \(0.5\,\mathrm A\) downward.
- Final \(i=0.2\,\mathrm A\) is correct.
- \(R_{ab}\) is ambiguous unless the load is excluded. Source-network resistance is \(3\,\Omega\); including the load after source deactivation gives \(3\parallel2=1.2\,\Omega\).

### Original page 15 — Parallel and series ideal sources

**Source assessment:** Both stated port relations are correct. A literal isolated open circuit on the series combination is incompatible with its enforced nonzero current; interpret the drawing as a port representation for connection to an external circuit.

### Original page 18 — Active one-port equivalent

**Source assessment:** Correct. This is a separate active one-port problem from page 19.

### Original page 19 — Resistance of a dependent-source one-port

**Source assessment:** Correct. The dependent source remains active during resistance calculation.

### Original page 23 — Branch-current method

**Source assessment:** Printed equations and four current answers are correct. The slide does not finish the marked voltage \(U\).

### Original page 24 — Unknown voltage, currents, and supplying components

**Source assessment:** All numerical answers are correct. Its \(5i_3=20\,\mathrm W\) is a supplied-power magnitude; passive-sign absorbed power is \(-20\,\mathrm W\).

### Pages 26–27 — Branch currents by nodal analysis

**Source correct to displayed precision.**

### Pages 28–29 — Node conductance and nodal equations

**Source error:** page 29 omits −iS2 from the first equation; no condition iS2 = 0 is stated.

### Page 30 — Nodal equations with a voltage-source branch

**Source error:** the printed second equation is not KCL at c; it incorrectly includes R2 and R3 and omits Uc/R1.

### Page 31 — Nodal equations with dependent sources

**Source errors:** in the final second equation the U_n1 coefficient must be −1/R3 + β/R2, not −(1/R3 + β/R2); the βμ term must have denominator R2, not R4. Dependent sources remain constrained by their control relations and are not independent sources.

### Page 32 — Equations with a dependent voltage source

**Source equations correct for the shown reference node.**

### Page 36 — Equivalent resistance with a dependent source

**Source correct.** The coefficient 2 in 2i1 has units Ω.

### Pages 37–39 — Superposition with a dependent voltage source

**Source numerical answers correct. The diamond is a dependent voltage source.**

### Page 40 — Reversing independent sources

**Source correct.**

### Pages 42–43 — Thévenin equivalent

**Source correct.**

### Pages 48–49 — Load current and required load resistance

**Source error:** the diagram gives Uoc = 12 V, i = 0.8 A and R = 7 Ω, not 13.6 V, 0.9 A and 8.6 Ω. The printed open-circuit voltage is incorrect. Equivalent drawing: a downward through 5 Ω then a 12 V source positive above to ground; R in a separate a-to-ground branch.

### Pages 50–51 — Maximum load power

**Source correct to rounding. Retain 30/7 Ω rather than 4.29 Ω in exact calculations.**

### Page 52 — Changed load with a dependent current source

**Source correct.**

### Page 53 — Thévenin equivalent and maximum power with a dependent source

**Source answers correct.**


### ORIGINAL pages 56 and 59 — Current phasors and their diagram

**Source answers:** correct; retain peak, not RMS, magnitudes.

### ORIGINAL page 57 — Multiple choice: sine-to-phasor conversion

**Source answer:** correct. Choice B is approximately the RMS phasor, not the requested peak phasor.

### ORIGINAL page 58 — Phasor-to-sinusoid conversion

**Source errors/ambiguities:**

- The second conversion incorrectly labels \(\dot U_{2m}\) and \(u_2\) as \(\dot U_{1m}\) and \(u_1\).
- \(\arctan(4/-3)\) alone does not give the second-quadrant angle; use \(\operatorname{atan2}(4,-3)\).
- The third phasor has no \(m\) subscript; the source treats it as RMS. If peak magnitude were intended instead, \(u_3=4\cos(\omega t+90^\circ)\ \mathrm V\).

### ORIGINAL page 60 — Sinusoidal KCL

**Source answer:** correct to its stated precision.

### ORIGINAL page 61 — Phasor construction for \(L\) in series with \(R\parallel C\)

**Source qualification:** the illustrated first-quadrant \(\dot U\) requires \(1-\omega^2LC>0\); its quadrant is not fixed without component values.

### ORIGINAL page 63 — Equivalent complex impedance

**Source answer:** \(25.9+j18.6\ \Omega\), correct rounding.

### ORIGINAL pages 64–65 — All currents in \((R_1\parallel C)+(R_2+L)\)

**Source numerical discrepancies:** \(Z_p=92.20-j289.3\ \Omega\) and \(Z=102.2-j132.3\ \Omega\) are not the correctly rounded results from the stated inputs. Consequently, \(0.598\) and \(0.570\ \mathrm A\) are slightly low; correct three-decimal magnitudes are \(0.599\) and \(0.571\ \mathrm A\).

### ORIGINAL pages 66–67 — Determine an unknown series impedance from voltage magnitudes

**Source errors/ambiguities:**

- **Both signs are valid:** the voltage magnitudes alone do not distinguish inductive from capacitive \(Z_2\).
- \(20\pm j40\ \Omega\) are rounded, not exact, solutions.
- The statement “in sinusoidal steady state, the absolute argument of impedance is less than \(90^\circ\)” is not general. For passive impedances with nonnegative real part,
  \[
  -90^\circ\le\arg Z\le90^\circ,
  \]
  including ideal reactive endpoints. Both solutions here have positive real part.

### ORIGINAL pages 68–69 — Unity input power factor with equal branch currents

**Source answer:** correct. The continuation’s resistor label \(R_2\) denotes the same \(R\).

### ORIGINAL page 72 — Input voltmeter and ammeter readings

**Source error:** the chosen current \(\dot I_2=10\angle0^\circ\) is printed with unit \(\mathrm V\); the correct unit is \(\mathrm A\). Final meter readings are correct.


### Pages 73 and 77 — AC branch currents

**Source errors:** Page 77 swaps the evaluated numerical answers for İ1 and İ2; its current-divider formulas are correct. Page 73 has minor rounding errors, including 14.39 instead of 14.4.

### Page 74 — R and XL from voltmeter readings

**Source assessment:** XL = 34.15 Ω is correct to two decimals. The source’s R = 59.14 Ω uses premature rounding; the supplied readings give 59.15 Ω.

### Page 75 — Series RL load measured by ideal instruments

**Source assessment:** Correct to the stated precision.

### Page 76 — Two series RL sections

**Source errors:** XL2 = 20 Ω is approximate. The supplied data give XL1 = 25.85 Ω, not 25.84 Ω. The total-load power-factor equation is mislabeled cos φ2; it should be cos φ1.

### Pages 78–79 — Initial capacitor current

**Source issue:** The green-highlighted C on page 79 is incorrect if interpreted as the answer. Page 78’s worked answer is correct. The 40 kΩ resistor is in series with the switch, not parallel with it.

### Pages 80–81 — Initial values in an RLC circuit

**Source assessment:** All five answers are correct.

### Pages 82–84 — Switched RC response; output location changes

**Source assessment:** Correct. Page 84 relocates the output voltage; its answer is not page 83’s 1 V.

### Pages 85–86 — Capacitor voltage and resistor current after closing

**Source assessment:** Correct. The 30 Ω resistor is parallel with the 2 A source, not series.

### Pages 87–88 — RL response with two voltage sources

**Source ambiguity:** Page 88’s repeated circuit reverses the printed US2 polarity relative to page 87. The preceding answer is correct for page 87’s polarity. If the reversed polarity were used throughout:
\[
i_L(0^-)=\frac{38+12}{26}=\frac{25}{13}\ \mathrm A,
\qquad i_L(\infty)=\frac{7.6+12}{10}=1.96\ \mathrm A,
\]
\[
\boxed{i_L(t)=1.96-\frac{12}{325}e^{-50t}\ \mathrm A}.
\]
