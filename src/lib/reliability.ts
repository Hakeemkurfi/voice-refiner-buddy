/** Shared timing rules; keep browser warnings and server deadlines testable. */
export const PRIMARY_AI_TIMEOUT_MS = 45_000;
export const CONNECTION_WARNING_MS = 20_000;
export const CREDIT_WARNING = "Axon credits are empty. Check your AI or voice account balance.";

export function primaryAiSignal(): AbortSignal {
  return AbortSignal.timeout(PRIMARY_AI_TIMEOUT_MS);
}

export function creditError(value: unknown): boolean {
  const text = value instanceof Error ? value.message : String(value);
  return /\b402\b|out of credits|no credit|insufficient.*(?:balance|quota)|credits are empty/i.test(text);
}

export function connectionMonitor() {
  let failedAt: number | null = null;
  let warned = false;
  return {
    failed(now: number): boolean {
      failedAt ??= now;
      if (warned || now - failedAt < CONNECTION_WARNING_MS) return false;
      warned = true;
      return true;
    },
    connected(): boolean {
      const recovered = warned;
      failedAt = null;
      warned = false;
      return recovered;
    },
  };
}

export function completedBatchDecision(existingPages: number | null, done: number | null): "allow" | "duplicate" | "reject" {
  if (existingPages === null) return "allow";
  return done === existingPages ? "duplicate" : "reject";
}