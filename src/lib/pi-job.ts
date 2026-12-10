import { withSpokenLabel } from "./answer-nav";
// Server-side Pi batch jobs: the server reads one page, solves its questions,
// then reads the next page. The phone only collects finished answers in order.
// Browser-safe and shared by the server steps, the phone and the tests.

export const PAGE_SEQ = 1000;
/** A step that has not finished in this time is treated as lost and redone. */
export const STALE_STEP_MS = 240_000;
/** A question is tried this many times before it is announced as skipped. */
export const MAX_QUESTION_ATTEMPTS = 2;

export type JobItemStatus = "pending" | "running" | "done" | "failed";
export type JobItem = {
  id: number;
  seq: number;
  kind: "page" | "question";
  page: number;
  label: string;
  status: JobItemStatus;
  attempts: number;
  steps: string[];
  started_at: string | null;
};

export const pageSeq = (page: number) => page * PAGE_SEQ;
export const questionSeq = (page: number, index: number) => page * PAGE_SEQ + index + 1;

const bySeq = <T extends { seq: number }>(items: readonly T[]) => [...items].sort((a, b) => a.seq - b.seq);
const finished = (s: JobItemStatus) => s === "done" || s === "failed";

/** The next step to run, or null while another step is still working (or all are finished). */
export function pickNextItem(items: readonly JobItem[], now: number): JobItem | null {
  const sorted = bySeq(items);
  const live = sorted.find((i) => i.status === "running" && i.started_at && now - Date.parse(i.started_at) < STALE_STEP_MS);
  if (live) return null;
  return sorted.find((i) => i.status === "pending" || i.status === "running") ?? null;
}

export function jobIsFinished(items: readonly JobItem[]): boolean {
  return items.length > 0 && items.every((i) => finished(i.status));
}

/** Finished items the phone can speak now: strictly in order, never skipping an unfinished one. */
export function deliverableItems(items: readonly JobItem[], delivered: ReadonlySet<number>): JobItem[] {
  const out: JobItem[] = [];
  for (const item of bySeq(items)) {
    if (!finished(item.status)) break;
    if (!delivered.has(item.seq)) out.push(item);
  }
  return out;
}

/** What the phone says for a finished item (null = nothing to say). */
export function itemSpeech(item: JobItem, pageCount: number): { title: string; steps: string[] } | null {
  if (item.kind === "page") {
    if (item.status === "failed") return { title: `Page ${item.page}`, steps: item.steps };
    if (item.page === 1) return null;
    return { title: `Page ${item.page}`, steps: [`Page ${item.page - 1} is finished. Next, page ${item.page} of ${pageCount}.`] };
  }
  return item.steps.length ? { title: item.label, steps: withSpokenLabel(item.label, item.steps) } : null;
}

export function skippedNames(items: readonly JobItem[]): string[] {
  return bySeq(items).filter((i) => i.status === "failed").map((i) => (i.kind === "page" ? `page ${i.page}` : i.label));
}

export function questionLabel(label: string, page: number, pageCount: number): string {
  return pageCount > 1 ? `Page ${page}, ${label}` : label;
}

/**
 * A page with no separate numbered question (notes, a derivation, working) or a
 * page whose question list could not be read is never skipped: the whole page
 * becomes one task, solved or dictated like any other question.
 */
export const WHOLE_PAGE_TASK =
  "No separate numbered question was found on this page. Treat everything written on this page as the task, in reading order. " +
  "If it contains a problem, solve it completely. If it is notes, a derivation or working, dictate that content line by line exactly as written, " +
  "correcting any mathematical error you find. Follow the usual dictation rules and any handwritten mode codes. No introduction and no closing remarks.";
export function wholePageLabel(page: number, pageCount: number): string {
  return pageCount > 1 ? `Page ${page}` : "This page";
}

export function jobStartAnnouncement(pageCount: number): string {
  return pageCount > 1 ? `${pageCount} pages received. Solving page 1 first.` : "Photo received. Solving now.";
}
