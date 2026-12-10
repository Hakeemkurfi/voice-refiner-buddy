/** Browser-safe rules for spoken answer names and Previous/Next buttons. */

/** Every answer starts with its question name spoken once ("Question 1b."). */
export function withSpokenLabel(label: string, steps: readonly string[]): string[] {
  const name = label.trim().replace(/[.:]+$/, "");
  if (!name || !steps.length) return [...steps];
  const first = (steps[0] ?? "").trim().toLowerCase();
  if (first.startsWith(name.toLowerCase())) return [...steps];
  return [`${name}.`, ...steps];
}

const NOTICE_TITLES = new Set(["Solving", "Connection", "Pi camera", "Service warning", "Finished"]);

/** Status lines (connection, solving, "page one is finished") are not answers to jump to. */
export function isAnswerItem(item: { title: string; steps: readonly string[] }): boolean {
  if (NOTICE_TITLES.has(item.title)) return false;
  return !(item.steps.length === 1 && /is finished\. Next, page/i.test(item.steps[0] ?? ""));
}

/** Within this long after an answer starts, Previous goes to the earlier answer. */
export const PREVIOUS_RESTART_MS = 3_000;

type NavItem = { title: string; steps: readonly string[] };

/** Previous: restart the current answer, or go to the earlier one if it just started. */
export function previousAnswer(items: readonly NavItem[], current: number, msIntoAnswer: number): number {
  const answers = items.map((it, i) => (isAnswerItem(it) ? i : -1)).filter((i) => i >= 0);
  if (!answers.length) return Math.max(0, Math.min(current, items.length - 1));
  let own = -1;
  for (const i of answers) if (i <= current) own = i;
  if (own < 0) return answers[0]!;
  if (own === current && msIntoAnswer > PREVIOUS_RESTART_MS) return own;
  if (own !== current) return own; // on a status line: go to the answer before it
  const before = answers.filter((i) => i < own);
  return before.length ? before[before.length - 1]! : own;
}

/** Next: the following answer; after the last one, replay the last answer. */
export function nextAnswer(items: readonly NavItem[], current: number): number {
  const answers = items.map((it, i) => (isAnswerItem(it) ? i : -1)).filter((i) => i >= 0);
  const after = answers.find((i) => i > current);
  if (after !== undefined) return after;
  return answers.length ? answers[answers.length - 1]! : Math.max(0, current);
}
