import { describe, expect, it } from "bun:test";
import { choosePiJob, newBatchAnnouncement } from "./photo-batch";

describe("latest Pi batch wins", () => {
  it("a newer confirmed 2-page batch replaces an older 4-page batch", () => {
    const list = [
      ...[1, 2, 3, 4].map((n) => ({ id: n, batch: "A", page: n, done: null })),
      { id: 5, batch: "A", page: 0, done: 4 },
      { id: 6, batch: "B", page: 1, done: null }, { id: 7, batch: "B", page: 2, done: null },
      { id: 8, batch: "B", page: 0, done: 2 },
    ];
    const job = choosePiJob(list);
    expect("pick" in job && job.batch).toBe("B");
    expect("pick" in job && job.pick.map((p) => p.page)).toEqual([1, 2]);
  });
  it("pages still uploading do not start or interrupt a job", () => {
    const job = choosePiJob([{ id: 9, batch: "C", page: 1, done: null }, { id: 10, batch: "C", page: 2, done: null }]);
    expect(job).toEqual({ waiting: 2 });
  });
  it("says the old batch was cancelled and names a missing page", () => {
    expect(newBatchAnnouncement(2, true, [3])).toBe("New batch received. 2 pages. Previous batch cancelled. Page 3 could not be received. Please retake it. Solving now.");
  });
});
