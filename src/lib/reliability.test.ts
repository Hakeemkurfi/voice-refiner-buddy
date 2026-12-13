import { describe, expect, it } from "bun:test";
import { completedBatchDecision, connectionMonitor, creditError, primaryAiSignal, PRIMARY_AI_TIMEOUT_MS } from "./reliability";

describe("reliability rules", () => {
  it("warns once only after 60 seconds and 3 failed checks in a row, and announces recovery once", () => {
    const monitor = connectionMonitor();
    expect(monitor.failed(1000)).toBe(false);
    expect(monitor.showProblem()).toBe(false);
    expect(monitor.failed(60999)).toBe(false);
    expect(monitor.showProblem()).toBe(true);
    expect(monitor.failed(61000)).toBe(true);
    expect(monitor.failed(70000)).toBe(false);
    expect(monitor.connected()).toBe(true);
    expect(monitor.connected()).toBe(false);
    expect(monitor.failed(80000)).toBe(false);
  });
  it("never warns for two failed checks, however long apart (phone locked)", () => {
    const monitor = connectionMonitor();
    expect(monitor.failed(0)).toBe(false);
    expect(monitor.failed(300_000)).toBe(false);
    monitor.connected();
    expect(monitor.failed(400_000)).toBe(false);
  });
  it("uses a 45 second abort deadline for the primary AI", () => {
    const original = AbortSignal.timeout;
    let supplied = 0;
    AbortSignal.timeout = (ms) => { supplied = ms; return new AbortController().signal; };
    try { expect(primaryAiSignal().aborted).toBe(false); expect(supplied).toBe(45_000); }
    finally { AbortSignal.timeout = original; }
    expect(PRIMARY_AI_TIMEOUT_MS).toBe(45_000);
  });
  it("rejects pages for a completed batch without rejecting identical send retries", () => {
    expect(completedBatchDecision(4, null)).toBe("reject");
    expect(completedBatchDecision(4, 2)).toBe("reject");
    expect(completedBatchDecision(4, 4)).toBe("duplicate");
    expect(completedBatchDecision(null, null)).toBe("allow");
  });
  it("recognizes exhausted credits without calling a network failure empty credits", () => {
    expect(creditError(new Error("Gateway HTTP 402"))).toBe(true);
    expect(creditError("DeepSeek account out of credits")).toBe(true);
    expect(creditError("Load failed")).toBe(false);
  });
});
import { checkWasPaused as paused } from "./reliability";
describe("locked phone checks", () => {
  it("a check frozen by a locked phone is not a connection failure", () => {
    expect(paused(0, 60_000)).toBe(true);
  });
  it("a normal timed-out check still counts", () => {
    expect(paused(0, 15_500)).toBe(false);
  });
});

import { classifyFailure } from "./reliability";
it("offline phone is reported as offline", () => { expect(classifyFailure(false, null)).toBe("offline"); });
it("dropped request on an online phone is weak signal", () => { expect(classifyFailure(true, null)).toBe("weak"); });
it("server 500 is Axon's problem", () => { expect(classifyFailure(true, 503)).toBe("server"); });
import { piStatusLine } from "./reliability";
it("Pi silent for over a minute is offline with its waiting photos", () => {
  expect(piStatusLine(new Date(0).toISOString(), 2, 120_000)).toMatch(/^Pi offline since .*2 photos waiting/);
});
it("Pi online with nothing waiting", () => { expect(piStatusLine(new Date(0).toISOString(), 0, 5_000)).toBe("Pi online, 0 photos waiting."); });

import { photoIdOk } from "./reliability";
import { test } from "bun:test";
test("Pi photo IDs: UUIDs accepted, short or unsafe IDs rejected", () => {
  expect(photoIdOk("3f2b1c9e-8a7d-4e6f-9b0a-1c2d3e4f5a6b")).toBe(true);
  expect(photoIdOk("abc")).toBe(false);
  expect(photoIdOk("bad id/../x")).toBe(false);
});
