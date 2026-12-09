import { describe, expect, it } from "bun:test";
import { PHONE_VOICE_RATE, solvePhotoQuestions, validatePhotoQuestions } from "./photo-batch";

describe("multi-page question queue", () => {
  it("uses a slightly slower phone pace than the previous 1x", () => {
    expect(PHONE_VOICE_RATE).toBe(0.9);
    expect(PHONE_VOICE_RATE).toBeLessThan(1);
  });
  it("solves more than ten questions from three pages sequentially and delivers each immediately", async () => {
    const questions = validatePhotoQuestions(Array.from({ length: 12 }, (_, i) => ({
      label: `Question ${i + 1}`, text: `Solve ${i + 1}`, pages: [Math.floor(i / 4) + 1],
    })), 3);
    const events: string[] = [];
    let active = 0;
    let maxActive = 0;
    await solvePhotoQuestions(questions, async (q) => {
      active++;
      maxActive = Math.max(maxActive, active);
      events.push(`solve ${q.label}`);
      await Promise.resolve();
      active--;
      return q.text;
    }, (_, q) => { events.push(`ready ${q.label}`); });
    expect(maxActive).toBe(1);
    expect(events.length).toBe(24);
    expect(events.slice(0, 4)).toEqual(["solve Question 1", "ready Question 1", "solve Question 2", "ready Question 2"]);
    expect(events.at(-1)).toBe("ready Question 12");
  });
  it("retains cross-page questions and rejects missing page references", () => {
    expect(validatePhotoQuestions([{ label: "1", text: "a and b", pages: [1, 2] }], 3)[0]?.pages).toEqual([1, 2]);
    expect(() => validatePhotoQuestions([{ label: "1", text: "a", pages: [4] }], 3)).toThrow();
  });
  it("stops at an unsuccessful question instead of silently skipping it", async () => {
    const questions = validatePhotoQuestions([1, 2, 3].map((n) => ({ label: `${n}`, text: `${n}`, pages: [1] })), 1);
    const delivered: string[] = [];
    await expect(solvePhotoQuestions(questions, async (q) => {
      if (q.label === "2") throw new Error("network unavailable");
      return q.label;
    }, (answer) => { delivered.push(answer); })).rejects.toThrow("network unavailable");
    expect(delivered).toEqual(["1"]);
  });
});
import { withNetworkRetry } from "./photo-batch";
describe("network drops during solving", () => {
  it("retries a dropped phone request until it reaches Axon", async () => {
    let calls = 0;
    const out = await withNetworkRetry(async () => { if (++calls < 3) throw new TypeError("Load failed"); return "ok"; }, { wait: async () => {} });
    expect(out).toBe("ok");
    expect(calls).toBe(3);
  });
  it("does not retry a real answer error", async () => {
    let calls = 0;
    await expect(withNetworkRetry(async () => { calls++; throw new Error("did not return an answer"); }, { wait: async () => {} })).rejects.toThrow();
    expect(calls).toBe(1);
  });
});

import { REPLACED, skippedPageAnnouncement } from "./photo-batch";
describe("a failed question never stops the batch", () => {
  it("pages 1, 3 and 4 are solved when page 2's question fails", async () => {
    const qs = [1, 2, 3, 4].map((p) => ({ label: `Page ${p}, Question 1`, text: "q", pages: [p] }));
    const solved: string[] = []; const skipped: string[] = [];
    await solvePhotoQuestions(qs, async (q) => { if (q.pages[0] === 2) throw new Error("bad reply"); return q.label; },
      (a) => solved.push(a), (_e, q) => skipped.push(q.label));
    expect(solved).toEqual(["Page 1, Question 1", "Page 3, Question 1", "Page 4, Question 1"]);
    expect(skipped).toEqual(["Page 2, Question 1"]);
  });
  it("a newer photo still stops the old batch", async () => {
    const qs = [{ label: "Q1", text: "q", pages: [1] }];
    await expect(solvePhotoQuestions(qs, async () => { throw new Error(REPLACED); }, () => {}, () => {})).rejects.toThrow(REPLACED);
  });
  it("an unreadable page announces moving to the next page", () => {
    expect(skippedPageAnnouncement(2, 4)).toBe("Page 2 could not be read. Please retake it. Moving to page 3.");
  });
});
