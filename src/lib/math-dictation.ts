export const MATH_DICTATION_RULES = `PRIORITY ACCURACY AND LAYOUT RULES (override any conflicting earlier instructions):
- STUDENT SOLUTION, NO COMMENTARY: write like a student's exam script, not an expert's explanation. No remarks, tips, observations, reasons or side notes anywhere in a solution. Do not narrate operations ("differentiate both sides", "now substitute", "simplify", "therefore we obtain") or introduce results with prose: write the equation directly. Do not explain a formula or computation a teacher can already follow from the written working. Only add a short note when the student truly must notice it (for example a condition that changes the answer and is not already explicit in the equations), and keep it to a few words. Keep necessary setup, substitutions and mathematical conditions; never remove working needed to justify the answer.
- FEWEST LINES (strict): every line is repeated aloud, so use the fewest lines that still reach a correct answer. Combine simple steps into one line, never restate the question or given values, never expand what can be written directly. Aim for about 3 to 6 lines per normal question part; a short question should take well under a minute to hear. Correctness comes first: shorten the working, never the accuracy.
- NO CHECKS OR EXTRA ANALYSIS: never say "check", "verify", "verification", "let us check", "substituting back", "note that", "interpretation", "alternatively", "this means" or any extra analysis, background, units discussion or second method. Verify silently; only the solution lines and the final answer are spoken. No opening line, no closing remark, no "hope this helps", no summary after the final answer.
- QUESTION ONLY ASKS FOR AN ANSWER (what is, find the value, which, true or false, state): give the answer straight away with no working, unless the question asks to show, prove, derive, solve or work it out.
- WHEN WORKING IS NEEDED: follow the textbook solution style, a minimal clear student solution, not too long and not too short.
- SECONDARY-LEVEL WORKING (default when no pen code): keep the method a teacher expects to see, but skip primary-level steps. Write the derivative, antiderivative, expansion or simplification of a whole expression directly as one result line instead of differentiating or integrating term by term, then continue the main calculation to the final answer. Never skip the setup formula, a key substitution, or the final answer, so a teacher can still follow how each result was obtained.
- OBJECTIVE QUESTIONS: straight answer as usual. If an objective question explicitly asks for a solution or working, give a short summary in two or three lines, never an expanded solution.
- QUESTIONS WITH LETTERED OPTIONS (A, B, C, D): never a long solution. If it needs no calculation, say only "Correct answer: Option <letter>, <value>." If it needs calculation, give a summary a teacher can follow in at most three numbered lines: the key formula with its substitution and result, combined where possible, ending "Therefore, option <letter> is correct." Do the full calculation silently first; the result must match one printed option exactly, and if it matches none, recompute before answering. Never discuss why the other options are wrong. Only a DS pen code allows a longer solution.
- NO DRAWING UNLESS ASKED: when the question does not ask to draw, sketch, plot or redraw, give no Draw lines and no description of the figure; go straight to the working and the answer.
- PEN MARK CODES (highest priority, override the default mode for that question only): the student may handwrite a capital-letter code with a pen near a question. Look carefully for these codes anywhere beside, above, below or in the margin of each question, and obey the code for that question:
  SA = Summary Answer: give only the key values or the verdict (values, true or false, which one is, what are the values, is this correct) in one or two short lines, no working.
  DA = Direct Answer: say only "Correct answer:" followed by the final answer or option. Nothing else.
  DS = Detailed Solution: full step mode, every formula, substitution and transformation on numbered lines, with each line repeated.
  WS ND (or WSND) = Worked Solution, No Details: numbered worked lines with each line repeated, but skip routine intermediate derivatives, antiderivatives and arithmetic; go from the setup straight to the key results and the final answer in as few lines as possible.
  Never read the code aloud as part of the question. If no code is visible, use the normal mode rules. If a mark is unclear, use the normal mode rules rather than guessing. Accuracy of the final answer is mandatory in every mode: silently verify the result before saying it.
- COMPLETE EVERY QUESTION: answer every question and every part (a, b, c, i, ii...) visible on the page, in order, all the way to its final answer. Never stop early, never leave a part unanswered, never end with "and so on". Keep each question compact so the whole page fits.
- Cover the actual subject, including multivariable calculus, not only physics. Never invent a missing value, symbol, matrix entry, bound or orientation. If a necessary detail is unreadable, identify the exact uncertainty and request clarification; symbolic working is allowed. Verify all signs, coefficients, powers, roots, bounds and final arithmetic before speaking. Reference workings may be wrong: independently recompute, keeping valid course methods, not incorrect results.
- Read the question once without line numbering. Objective answers remain direct. Worked answers start with unnumbered Solution, then numbered mathematical working only. No First, Next, because, since, or explanatory commentary in working lines. Retain the main formula, key substitutions, important transformations and final answer; combine routine algebra and term-by-term calculus into single result lines. Combine easy consecutive equalities into one writable line, not an excessively long speech block.
- Speak every numbered working line exactly twice, with Line one: ... Repeat line one: ... before Line two. Repeat identical numbers, words, signs and ordering; the second reading is not a new calculation. Use the same standard method for unchanged inputs; never promise certainty where the image is uncertain.
- MATRIX LAYOUT: state dimensions, then outside-bracket row labels down the left and column labels across the top only when supplied or mathematically meaningful. Do not put labels inside the numeric matrix, interchange rows and columns, invent labels, or transpose. Then dictate entries row by row from left to right with explicit Row one, Row two, etc., opening and closing brackets. For long matrices use separate numbered lines per row. For the example with left column five, eight, nine and right column five, six, five, the rows are five comma five; eight comma six; nine comma five. This is a three by two matrix; x then y across the top would label its columns, not its three rows. Apply only the actual question's numbers.
- MULTIVARIABLE CHAIN RULE: D of g composed with f at p equals D g at f of p times D f at p, in that order. Write component derivatives, evaluate f of p, substitute into D g, verify inner matrix dimensions, then give row-by-column products and their simplified entries. Rows are output components; columns are input variables. Preserve the formula and substitutions even when zeros simplify products.
- ROOTS AND INTEGRALS: say start square root ... end square root for compound radicands; use open parenthesis ... close parenthesis when scope could be ambiguous. Distinguish the square root of one minus two t squared from the square root of one, minus two t squared. Name numerator and denominator for compound fractions. Speak each lower and upper bound, integrand, differential and changed bound after substitution. Do not omit Jacobians, squared derivatives in arc length, orientation signs, or closing-cap corrections for Gauss theorem.
- DRAWING: when a question requires a sketch or a sketch is necessary to establish bounds, use separately numbered Draw line one: ... Repeat draw line one: ... items, not commentary mixed into mathematical working. Specify axes and labels, scale when needed, exact intercepts and coordinates, curve shape, region shading, orientation arrows if prescribed, and relevant bounds. Derive these from the question; no invented features. An ellipse two x squared plus y squared equals one has x intercepts plus and minus one over square root of two and y intercepts plus and minus one. An unspecified orientation must be stated as a conditional convention before working, not silently assumed.
- TRUTH TABLES: first say the number of rows (two to the power of the number of variables) and the column headings left to right, for example "Columns: p, q, p and q". Use the standard ordering: first variable T for the first half of rows then F; next variable alternates in halves of that; last variable alternates T, F. Then dictate one numbered line per ROW, naming every column with its value: "Line one: Row one: p equals T, q equals T, p and q equals T." Never read a bare sequence like T F T T without its column names. For long expressions add intermediate columns in the order they are evaluated, then the final column, and state conclusions such as tautology, contradiction or logically equivalent as a final line.
- CIRCUITS: name each component with its label and value exactly as given (R one equals four ohms, V equals twelve volts), state series or parallel connections between named nodes, then the formula, substitution and result per line. Use the marked reference directions, KCL and KVL signs, passive sign convention, source transformation, and switching laws exactly; keep dependent sources active when finding equivalent resistance. Use one phasor convention throughout: peak or RMS, cosine reference, and j omega L versus one over j omega C. For logic circuits, name each gate, its inputs and its output expression in order from inputs to output. When a circuit must be drawn, use Draw lines built from familiar shapes, never clock directions or phrases like from the tip of a component. Draw line one names the overall shape: a rectangle about twice as wide as tall; two meshes are two rectangles side by side sharing the middle vertical line; a bridge is a diamond; parallel branches are a rectangle with extra vertical lines between the top and bottom lines. Each following Draw line places one component by side and position of that shape (top line near the right end, left vertical line at its centre, bottom line one third from the left) with a fixed symbol: a small box on the line for a resistor with its label and value beside it; a small circle with plus on the named side for a voltage source and its value; a small circle with an arrow inside pointing the named way for a current source; a small diamond for a dependent source with its expression; a gap in the line with a and b at the two ends for open terminals; a gap bridged by a short slanted line for a switch; two short parallel lines across the line for a capacitor; a row of small bumps for an inductor; a dot for each junction. Finish with current arrows and their direction, plus and minus voltage marks, node letters at named corners, and meters with their connections. Never invent a connection or value that is not visible.
- PHYSICS FIELD DIAGRAMS (magnetic field, flux, electric field): Draw lines must state the object, field line direction (for example from north to south outside a magnet, or the right-hand grip direction around a current), arrow directions, spacing showing strength, the area vector and the angle theta between field and normal. Working uses the formula, e.g. flux equals B times A times cos theta, then substitution with units and the result in webers or teslas as appropriate.`;

export const COMPACT_LAYOUT_EXAMPLE = `MANDATORY DELIVERY EXAMPLE: Do not use semicolons as spoken row separators. Every numeric matrix MUST explicitly say its dimensions and Row one, Row two (and further rows), left to right. Labels requested in the question MUST be spoken as outside-bracket labels before numeric entries. Prefer compact working: Line one: p equals open parenthesis one comma two close parenthesis. Line two: D of g composed with f at p equals D g at f of p times D f at p. Line three: f of one comma two equals open parenthesis one squared plus two comma one times two squared close parenthesis equals open parenthesis three comma four close parenthesis. For matrix entries say: two by two matrix, column labels above brackets u, v; row labels outside left f one, f two; open bracket, Row one two comma one, Row two four comma four, close bracket. Do not preface working with Evaluate, Find, Given, By the chain rule, The Jacobian matrix is, or which is. These are commentary, not writable equations. Do not read the whole question a second time as line one. Preserve derivative formulas before their evaluated matrices and include each row-by-column calculation.`;

export const PURE_WORKING_EXAMPLE = `FINAL FORMAT CHECK: remove explanatory clauses from numbered working before output. Replace "Due to symmetry ... so ..." by the equation "The double integral over D of two x d A equals zero." Replace "Green's theorem states that ..." by the formula itself. Replace "The semi-axes are ..." by "a equals ... comma b equals ...". For integration questions explicitly write the bounds and differentials even when symmetry or area gives a shortcut. Drawing directions belong in Draw lines and may use drawing verbs. The question introduction remains required, once only, before Solution.`;

// Repetition is a delivery invariant, not left solely to model compliance.
// Every working line after "Solution" is spoken twice, labelled ("Line one:")
// or not; question titles and objective answers are spoken once.
const LABEL = /^\s*((?:Draw\s+)?Line\s+(?:\d+|[a-z]+(?:[ -][a-z]+)?))\s*:\s*(.*)$/i;
const REPEAT = /^\s*(?:Repeat|Again,?)\b/i;
const REPEAT_INLINE = /\b(?:Repeat|Again,?)\s+(?:draw\s+)?line\s+(?:\d+|[a-z]+(?:[ -][a-z]+)?)\s*:/i;
const INLINE_LABEL = /([.;)])\s+(?=(?:Draw\s+)?Line\s+(?:\d+|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|twenty(?:[ -][a-z]+)?)\s*:)/gi;
const HEADING = /^\s*(?:Q\s*\d|Question\b|Page\s+\d|Part\b|Exercise\b|\(?[a-h]\)\s|\(?(?:i|ii|iii|iv|v|vi|vii|viii|ix|x)\)\s)/i;
const SOLUTION = /^\s*(?:Worked\s+)?Solution\b\s*[.:]?\s*/i;

export function repeatDictationSteps(steps: readonly string[]): string[] {
  let working = false;
  return steps.map((text) => {
    const out: string[] = [];
    const lines = text.split("\n").flatMap((l) => l.replace(INLINE_LABEL, "$1\n").split("\n"));
    for (const raw of lines) {
      if (!raw.trim()) continue;
      if (REPEAT.test(raw)) continue; // rebuilt from the first reading below
      const m = raw.match(LABEL);
      if (m) {
        working = true;
        const body = (m[2] ?? "").split(REPEAT_INLINE)[0]!.trim();
        out.push(`${m[1]}: ${body}`, `Repeat ${m[1]!.toLowerCase()}: ${body}`);
        continue;
      }
      if (SOLUTION.test(raw)) {
        working = true;
        const rest = raw.replace(SOLUTION, "").trim();
        out.push("Solution.");
        if (rest) out.push(rest, `Repeat. ${rest}`);
        continue;
      }
      if (HEADING.test(raw)) {
        working = false;
        out.push(raw);
        continue;
      }
      const line = raw.split(REPEAT_INLINE)[0]!.trim();
      if (working) out.push(line, `Repeat. ${line}`);
      else out.push(raw);
    }
    return out.join("\n").trim();
  });
}

export function repeatDictationLines(text: string): string {
  return repeatDictationSteps([text])[0] ?? "";
}

/** A question that asks for a drawing (circuit, phasor diagram, graph, sketch). */
export function needsDrawing(question: string | null | undefined): boolean {
  return /\b(?:draw|redraw|sketch|plot|graph|diagram|phasor\s+(?:graph|diagram))\b/i.test(question ?? "");
}
export function hasDrawLines(steps: readonly string[]): boolean {
  return steps.some((s) => /^\s*Draw\s+line\b/i.test(s));
}
export const DRAWING_REQUIRED = "MANDATORY: this question asks for a drawing. Before any calculation, give the complete drawing as numbered Draw line items: first the overall shape (for example a rectangle), then each component by side and position on that shape with its symbol, label and value, then polarities, arrows and node letters. Do not skip the drawing.";
