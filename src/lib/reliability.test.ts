import { describe, expect, it } from "bun:test";
import { completedBatchDecision, connectionMonitor, creditError, primaryAiSignal, PRIMARY_AI_TIMEOUT_MS } from "./reliability";

describe("reliability rules", () => {
  it("warns once after 20 seconds of failure and announces recovery once", () => {
    const monitor = connectionMonitor();
    expect(monitor.failed(1000)).toBe(false);
    expect(monitor.failed(20999)).toBe(false);
    expect(monitor.failed(21000)).toBe(true);
    expect(monitor.failed(30000)).toBe(false);
    expect(monitor.connected()).toBe(true);
    expect(monitor.connected()).toBe(false);
    expect(monitor.failed(40000)).toBe(false);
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