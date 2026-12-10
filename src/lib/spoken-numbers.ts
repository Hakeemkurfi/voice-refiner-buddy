// The DeepSeek voice reads digits in Chinese ("Page 1" is heard as "Page yi").
// Every number is written out in English words before it is voiced, so the
// listener hears "Page one", "x equals two point five".
const ONES = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen"];
const TENS = ["", "", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety"];
const SCALES = ["", " thousand", " million", " billion", " trillion"];
const ORDINAL: Record<string, string> = { one: "first", two: "second", three: "third", five: "fifth", eight: "eighth", nine: "ninth", twelve: "twelfth" };

function underThousand(n: number): string {
  const parts: string[] = [];
  if (n >= 100) { parts.push(`${ONES[Math.floor(n / 100)]} hundred`); n %= 100; }
  if (n >= 20) parts.push(TENS[Math.floor(n / 10)]! + (n % 10 ? `-${ONES[n % 10]}` : ""));
  else if (n > 0 || !parts.length) parts.push(ONES[n]!);
  return parts.join(" and ");
}

/** Whole number (digits only) in English words; very long digit strings are read digit by digit. */
export function integerWords(digits: string): string {
  const clean = digits.replace(/^0+(?=\d)/, "");
  if (clean.length > 15) return digitWords(clean);
  let n = Number(clean);
  if (n === 0) return "zero";
  const groups: string[] = [];
  for (let i = 0; n > 0; i++, n = Math.floor(n / 1000)) {
    const g = n % 1000;
    if (g) groups.unshift(underThousand(g) + SCALES[i]);
  }
  return groups.join(" ");
}

export function digitWords(digits: string): string {
  return digits.split("").map((d) => ONES[Number(d)]).join(" ");
}

function ordinalWords(digits: string): string {
  const words = integerWords(digits);
  const last = /([a-z]+)$/.exec(words)?.[1] ?? "";
  const head = words.slice(0, words.length - last.length);
  if (ORDINAL[last]) return head + ORDINAL[last];
  if (last.endsWith("y")) return head + last.slice(0, -1) + "ieth";
  return words + "th";
}

/** Replace every number in a voice line with English words. */
export function spellNumbers(text: string): string {
  return text.replace(/\d{1,3}(?:,\d{3})+(?!\d)|\d+(?:\.\d+)?(?:st|nd|rd|th)?/g, (m, offset: number, whole: string) => {
    const ord = /^(\d+)(st|nd|rd|th)$/.exec(m);
    if (ord) return ordinalWords(ord[1]!);
    const [int, frac] = m.replace(/,/g, "").split(".");
    let out = integerWords(int!);
    if (frac) out += ` point ${digitWords(frac)}`;
    // Keep words apart from letters glued to the number ("2x" -> "two x").
    const after = whole[offset + m.length];
    const before = offset > 0 ? whole[offset - 1] : "";
    if (after && /[A-Za-z]/.test(after)) out += " ";
    if (before && /[A-Za-z]/.test(before)) out = " " + out;
    return out;
  });
}
