import { describe, expect, it } from "bun:test";
import { deliverableItems, itemSpeech, jobIsFinished, pickNextItem, skippedNames, STALE_STEP_MS, type JobItem } from "./pi-job";

const item = (seq: number, status: JobItem["status"], extra: Partial<JobItem> = {}): JobItem => ({
  id: seq, seq, kind: seq % 1000 === 0 ? "page" : "question", page: Math.floor(seq / 1000), label: `Q${seq}`,
  status, attempts: 0, steps: status === "done" ? ["answer"] : [], started_at: null, ...extra,
});

describe("server solves pages one at a time", () => {
  it("reads page 2 only after page 1's questions are finished", () => {
    const items = [item(1000, "done"), item(1001, "pending"), item(2000, "pending")];
    expect(pickNextItem(items, Date.now())?.seq).toBe(1001);
  });
  it("waits while a step is still working", () => {
    const now = Date.now();
    const items = [item(1000, "running", { started_at: new Date(now - 10_000).toISOString() }), item(2000, "pending")];
    expect(pickNextItem(items, now)).toBeNull();
  });
  it("redoes a step that was lost for longer than 4 minutes", () => {
    const now = Date.now();
    const items = [item(1000, "running", { started_at: new Date(now - STALE_STEP_MS - 1).toISOString() })];
    expect(pickNextItem(items, now)?.seq).toBe(1000);
  });
  it("a failed page never stops the batch: page 3 still runs", () => {
    const items = [item(1000, "done"), item(1001, "done"), item(2000, "failed"), item(3000, "pending")];
    expect(pickNextItem(items, Date.now())?.seq).toBe(3000);
  });
});

describe("phone plays answers in order as soon as each is ready", () => {
  it("plays page 1's answer before page 2 is read", () => {
    const items = [item(1000, "done"), item(1001, "done"), item(2000, "running")];
    expect(deliverableItems(items, new Set()).map((i) => i.seq)).toEqual([1000, 1001]);
  });
  it("never jumps over an unfinished answer", () => {
    const items = [item(1000, "done"), item(1001, "pending"), item(1002, "done")];
    expect(deliverableItems(items, new Set([1000])).map((i) => i.seq)).toEqual([]);
  });
  it("announces the next page and the skipped page", () => {
    expect(itemSpeech(item(2000, "done"), 4)?.steps).toEqual(["Page 1 is finished. Next, page 2 of 4."]);
    expect(itemSpeech(item(1000, "done"), 4)).toBeNull();
    expect(skippedNames([item(2000, "failed"), item(3001, "failed", { label: "Page 3, Question 1" })])).toEqual(["page 2", "Page 3, Question 1"]);
  });
  it("is finished only when every step is done or skipped", () => {
    expect(jobIsFinished([item(1000, "done"), item(2000, "failed")])).toBe(true);
    expect(jobIsFinished([item(1000, "done"), item(2000, "pending")])).toBe(false);
  });
});

import { lineWatchdogMs } from "@/hooks/use-tts-queue";
describe("a frozen voice line never stops the answer", () => {
  it("moves on 8 seconds after a 10-second line should have ended at 0.6x speed", () => {
    expect(lineWatchdogMs(10, 0.6)).toBe(Math.round((10 / 0.6) * 1000) + 8000);
  });
});
