/** Shared timing rules; keep browser warnings and server deadlines testable. */
export const PRIMARY_AI_TIMEOUT_MS = 45_000;
/** Spoken "connection lost" only after this long AND several failed checks in a row. */
export const CONNECTION_WARNING_MS = 60_000;
export const CONNECTION_WARNING_FAILS = 3;
/** One check may take this long before it counts as failed (slow phone networks, waking from lock). */
export const CHECK_TIMEOUT_MS = 15_000;
export const CREDIT_WARNING = "Axon credits are empty. Check your AI or voice account balance.";

export function primaryAiSignal(): AbortSignal {
  return AbortSignal.timeout(PRIMARY_AI_TIMEOUT_MS);
}

export function creditError(value: unknown): boolean {
  const text = value instanceof Error ? value.message : String(value);
  return /\b402\b|out of credits|no credit|insufficient.*(?:balance|quota)|credits are empty/i.test(text);
}

// One slow or dropped check (a locked phone pauses its requests) is not an outage.
export function connectionMonitor() {
  let failedAt: number | null = null;
  let fails = 0;
  let warned = false;
  return {
    failed(now: number): boolean {
      failedAt ??= now;
      fails++;
      if (warned || fails < CONNECTION_WARNING_FAILS || now - failedAt < CONNECTION_WARNING_MS) return false;
      warned = true;
      return true;
    },
    /** Show "trying again" on screen only after two failed checks in a row. */
    showProblem(): boolean {
      return fails >= 2;
    },
    connected(): boolean {
      const recovered = warned;
      failedAt = null;
      fails = 0;
      warned = false;
      return recovered;
    },
  };
}

export function completedBatchDecision(existingPages: number | null, done: number | null): "allow" | "duplicate" | "reject" {
  if (existingPages === null) return "allow";
  return done === existingPages ? "duplicate" : "reject";
}
/** A check that took far longer than its own timeout was paused by a locked phone, not lost. */
export function checkWasPaused(startedAt: number, endedAt: number): boolean {
  return endedAt - startedAt > CHECK_TIMEOUT_MS + 10_000;
}

export type CheckFailure = "offline" | "weak" | "server";
/** Why a check failed: phone offline, request dropped/timed out (weak signal), or Axon's server error. */
export function classifyFailure(online: boolean, status: number | null): CheckFailure {
  if (!online) return "offline";
  if (status !== null && status >= 500) return "server";
  return "weak";
}
export function failureMessage(kind: CheckFailure): string {
  if (kind === "offline") return "Your phone is offline. Answers continue when it reconnects.";
  if (kind === "server") return "Axon's server had a problem. Trying again…";
  return "Weak signal on your phone, still trying…";
}

/** Pi counts as offline when it has not checked in for this long. */
export const PI_OFFLINE_MS = 60_000;
/** What the phone shows about the Pi; null when the Pi never sent a heartbeat. */
export function piStatusLine(seenAt: string | null, pending: number, now: number): string | null {
  if (!seenAt) return null;
  const seen = Date.parse(seenAt);
  const time = new Date(seen).toLocaleTimeString();
  if (now - seen > PI_OFFLINE_MS) return `Pi offline since ${time}${pending ? `, ${pending} photo${pending > 1 ? "s" : ""} waiting to send` : ""}. Check the Pi's Wi-Fi.`;
  return pending ? `Pi online, ${pending} photo${pending > 1 ? "s" : ""} waiting to send.` : "Pi online, 0 photos waiting.";
}

/** Pi-chosen unique photo ID: resending the same ID is acknowledged as a duplicate, never stored twice. */
export const PHOTO_ID_RE = /^[A-Za-z0-9_-]{8,64}$/;
export function photoIdOk(id: string): boolean {
  return PHOTO_ID_RE.test(id);
}
