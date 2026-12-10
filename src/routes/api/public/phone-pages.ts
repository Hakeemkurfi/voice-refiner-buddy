import { createFileRoute } from "@tanstack/react-router";

// Paired phone (X-Axon-Device-Token) sends its batch pages (the resized AI copy)
// so the server solves them page by page exactly like a Pi batch.
//   POST ?batch=<id>&page=<n>   JPEG body  -> stores one page
//   POST ?batch=<id>&done=<n>              -> starts the server job
const BATCH_RE = /^[A-Za-z0-9_-]{1,40}$/;
const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json", "Cache-Control": "no-store" } });

export const Route = createFileRoute("/api/public/phone-pages")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const tok = request.headers.get("x-axon-device-token") ?? "";
        if (tok.length < 32 || tok.length > 128) return json({ error: "not paired" }, 401);
        const d = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(tok));
        const hash = Array.from(new Uint8Array(d), (b) => b.toString(16).padStart(2, "0")).join("");
        const { supabaseAdmin: db } = await import("@/integrations/supabase/client.server");
        const { data: dev } = await db.from("pi_devices").select("device_id").eq("token_hash", hash).maybeSingle();
        if (!dev) return json({ error: "not paired" }, 401);
        const sp = new URL(request.url).searchParams;
        const batch = sp.get("batch") ?? "";
        if (!BATCH_RE.test(batch)) return json({ error: "bad batch" }, 400);
        const prefix = `${dev.device_id}/phone__${batch}__`;
        const done = sp.get("done");
        if (done !== null) {
          const n = Number(done);
          if (!Number.isInteger(n) || n < 1 || n > 20) return json({ error: "done must be 1-20" }, 400);
          const { data: rows } = await db.from("pi_photos").select("id, path").eq("device_id", dev.device_id).like("path", `${prefix}%`).order("id");
          const photos = (rows ?? []).flatMap((r) => {
            const m = /__(\d+)\.jpg$/.exec(r.path);
            return r.path.startsWith(prefix) && m ? [{ id: r.id, page: Number(m[1]) }] : [];
          }).filter((p) => p.page >= 1 && p.page <= n);
          const { createPiJob } = await import("@/lib/pi-job.server");
          const jobId = await createPiJob({ deviceId: dev.device_id, batch, photos, expectedPages: n, baseUrl: new URL(request.url).origin });
          return json({ ok: true, job_id: jobId });
        }
        const page = Number(sp.get("page") ?? "");
        if (!Number.isInteger(page) || page < 1 || page > 20) return json({ error: "page must be 1-20" }, 400);
        const bytes = new Uint8Array(await request.arrayBuffer());
        if (bytes.length < 1000 || bytes.length > 8 * 1024 * 1024 || bytes[0] !== 0xff || bytes[1] !== 0xd8) return json({ error: "not a JPEG" }, 400);
        const path = `${prefix}${page}.jpg`;
        const up = await db.storage.from("pi-photos").upload(path, bytes, { contentType: "image/jpeg", upsert: true });
        if (up.error) return json({ error: "upload failed" }, 500);
        const { data: row, error } = await db.from("pi_photos").insert({ device_id: dev.device_id, path, bytes: bytes.length }).select("id").single();
        if (error || !row) return json({ error: "save failed" }, 500);
        // Short-lived copies only: keep the last 40 per device.
        const { data: old } = await db.from("pi_photos").select("id, path").eq("device_id", dev.device_id).order("id", { ascending: false }).range(40, 200);
        if (old?.length) {
          await db.storage.from("pi-photos").remove(old.map((o) => o.path).filter((p) => !p.includes("/done__")));
          await db.from("pi_photos").delete().in("id", old.map((o) => o.id));
        }
        return json({ ok: true, photo_id: row.id });
      },
    },
  },
});
