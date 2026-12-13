import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";

// Paired phone (X-Axon-Device-Token): read the latest server-side Pi job and
// its finished answers; save class notes; restart a stopped job.
const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, X-Axon-Device-Token",
};
const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json", "Cache-Control": "no-store", ...CORS } });

async function device(request: Request) {
  const tok = request.headers.get("x-axon-device-token") ?? "";
  if (tok.length < 32 || tok.length > 128) return null;
  const d = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(tok));
  const hash = Array.from(new Uint8Array(d), (b) => b.toString(16).padStart(2, "0")).join("");
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const { data } = await supabaseAdmin.from("pi_devices").select("device_id, pi_seen_at, pi_pending").eq("token_hash", hash).maybeSingle();
  return data ? { id: data.device_id, db: supabaseAdmin, pi: { seen_at: data.pi_seen_at, pending: data.pi_pending } } : null;
}

const Post = z.discriminatedUnion("action", [
  z.object({ action: z.literal("context"), text: z.string().max(12000) }),
  z.object({ action: z.literal("nudge"), job_id: z.number().int().positive() }),
]);

export const Route = createFileRoute("/api/public/pi-job")({
  server: {
    handlers: {
      OPTIONS: async () => new Response(null, { status: 204, headers: CORS }),
      GET: async ({ request }) => {
        const dev = await device(request);
        if (!dev) return json({ error: "not paired" }, 401);
        const { data: job } = await dev.db.from("pi_jobs").select("id, status, pages, batch, photo_ids, created_at, updated_at")
          .eq("device_id", dev.id).neq("status", "pending").order("id", { ascending: false }).limit(1).maybeSingle();
        if (!job) return json({ job: null, items: [], pi: dev.pi, now: new Date().toISOString() });
        const { data: items } = await dev.db.from("pi_job_items").select("id, seq, kind, page, label, status, attempts, steps, started_at")
          .eq("job_id", job.id).order("seq");
        return json({ job, items: items ?? [], pi: dev.pi, now: new Date().toISOString() });
      },
      POST: async ({ request }) => {
        const dev = await device(request);
        if (!dev) return json({ error: "not paired" }, 401);
        const body = Post.safeParse(await request.json().catch(() => null));
        if (!body.success) return json({ error: "bad request" }, 400);
        if (body.data.action === "context") {
          await dev.db.from("pi_devices").update({ context: body.data.text }).eq("device_id", dev.id);
          return json({ ok: true });
        }
        const { nudgePiJob } = await import("@/lib/pi-job.server");
        return json({ ok: true, restarted: await nudgePiJob(dev.id, body.data.job_id) });
      },
    },
  },
});
