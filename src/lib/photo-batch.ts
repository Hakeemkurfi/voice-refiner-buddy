import { z } from "zod";

export const PHONE_VOICE_RATE = 0.9;
export const BatchQuestion = z.object({
  label: z.string().min(1),
  text: z.string().min(1).max(20000),
  pages: z.array(z.number().int().min(1)).min(1),
});
export type PhotoQuestion = z.infer<typeof BatchQuestion>;

export function validatePhotoQuestions(value: unknown, pageCount: number): PhotoQuestion[] {
  const questions = z.array(BatchQuestion).min(1).parse(value);
  if (questions.some((q) => q.pages.some((p) => p > pageCount))) {
    throw new Error("A question refers to a missing page. Please retry reading the pages.");
  }
  return questions;
}

// Solve in order. With onFail, a failed question is reported and skipped so the
// batch never stops; without it the error stops the batch (kept for retry).
export const REPLACED = "replaced by a newer photo";
export async function solvePhotoQuestions<T>(
  questions: readonly PhotoQuestion[],
  solve: (question: PhotoQuestion, index: number) => Promise<T>,
  ready: (answer: T, question: PhotoQuestion, index: number) => void,
  onFail?: (error: unknown, question: PhotoQuestion, index: number) => void,
): Promise<void> {
  for (const [index, question] of questions.entries()) {
    let answer: T;
    try { answer = await solve(question, index); } catch (e) {
      if (!onFail || String((e as Error)?.message ?? e).includes(REPLACED)) throw e;
      onFail(e, question, index);
      continue;
    }
    ready(answer, question, index);
  }
}

export function skippedPageAnnouncement(page: number, pageCount: number): string {
  return page < pageCount
    ? `Page ${page} could not be read. Please retake it. Moving to page ${page + 1}.`
    : `Page ${page} could not be read. Please retake it.`;
}
export function skippedQuestionAnnouncement(label: string, last: boolean): string {
  return `${label} could not be solved.${last ? "" : " Moving on."}`;
}

// Phone networks drop requests (iOS reports "Load failed"). Retry those
// automatically so a short signal gap never stops a batch; real answer errors
// are not retried.
export function isNetworkError(e: unknown): boolean {
  const m = String((e as Error)?.message ?? e).toLowerCase();
  return /load failed|failed to fetch|networkerror|network connection|network request failed|the internet connection|timed out|aborted/.test(m);
}
export async function withNetworkRetry<T>(
  run: () => Promise<T>,
  opts: { attempts?: number; wait?: (attempt: number) => Promise<void>; onRetry?: (attempt: number) => void } = {},
): Promise<T> {
  const attempts = opts.attempts ?? 6;
  for (let attempt = 1; ; attempt++) {
    try { return await run(); } catch (e) {
      if (!isNetworkError(e) || attempt >= attempts) throw e;
      opts.onRetry?.(attempt);
      await (opts.wait ?? ((a) => new Promise((r) => setTimeout(r, Math.min(15000, 2000 * a)))))(attempt);
    }
  }
}
// Pi camera: decide which photos the phone should solve next. Only a confirmed
// batch ("done" marker) or a single photo starts a job; the newest one wins.
export type PiPhoto = { id: number; batch: string | null; page: number; done: number | null };
export function choosePiJob(list: readonly PiPhoto[]): { pick: PiPhoto[]; seenTo: number; batch: string | null } | { waiting: number } {
  const marker = [...list].reverse().find((p) => p.done !== null);
  const singles = list.filter((p) => p.batch === null);
  const lastSingle = singles[singles.length - 1];
  if (marker && (!lastSingle || marker.id > lastSingle.id)) {
    const pick = list.filter((p) => p.batch === marker.batch && p.done === null && p.id < marker.id).sort((a, b) => a.page - b.page);
    return { pick, seenTo: marker.id, batch: marker.batch };
  }
  if (lastSingle) return { pick: [lastSingle], seenTo: lastSingle.id, batch: null };
  return { waiting: list.filter((p) => p.batch !== null && p.done === null).length };
}
export function newBatchAnnouncement(pages: number, cancelled: boolean, missing: readonly number[]): string {
  const parts = [`New batch received. ${pages} page${pages === 1 ? "" : "s"}.`];
  if (cancelled) parts.push("Previous batch cancelled.");
  for (const m of missing) parts.push(`Page ${m} could not be received. Please retake it.`);
  parts.push("Solving now.");
  return parts.join(" ");
}
