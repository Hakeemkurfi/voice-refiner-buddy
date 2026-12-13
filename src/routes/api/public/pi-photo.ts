import { createFileRoute } from "@tanstack/react-router";
import { constantTimeEqual, deviceIdSchema } from "@/lib/pi-answer";
import { completedBatchDecision, photoIdOk } from "@/lib/reliability";

// Pi camera -> phone. The Pi only captures and uploads the ORIGINAL JPEG
// (X-Axon-Pi-Key). The paired phone (X-Axon-Device-Token) downloads it and
// runs the same solve + voice flow as a phone photo.

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, X-Axon-Pi-Key, X-Axon-Device-Token, X-Axon-Photo-Id",
};
const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json", "Cache-Control": "no-store", ...CORS } });
const MAX_BYTES = 15 * 1024 * 1024;

async function sha256(s: string) {
  const d = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s));
  return Array.from(new Uint8Array(d), (b) => b.toString(16).padStart(2, "0")).join("");
}
function piKeyOk(request: Request) {
  const expected = (process.env["AXON_PI_KEY"] ?? "").trim().replace(/^AXON_PI_KEY=/, "").replace(/^["']|["']$/g, "");
  const got = (request.headers.get("x-axon-pi-key") ?? "").trim();
  return !!expected && expected.length >= 16 && constantTimeEqual(got, expected);
}
async function admin() {
  return (await import("@/integrations/supabase/client.server")).supabaseAdmin;
}

const BATCH_RE = /^[A-Za-z0-9_-]{1,40}$/;
/** Batch info is kept in the stored path: <dev>/<ts>__<batch>__<page>.jpg or <dev>/done__<batch>__<count>. */
function parseBatch(path: string): { batch: string | null; page: number; done: number | null } {
  const name = path.split("/").pop() ?? "";
  const d = /^done__([A-Za-z0-9_-]+)__(\d+)$/.exec(name);
  if (d?.[1]) return { batch: d[1], page: 0, done: Number(d[2]) };
  const m = /^\d+__([A-Za-z0-9_-]+)__(\d+)\.jpg$/.exec(name);
  return m?.[1] ? { batch: m[1], page: Number(m[2]), done: null } : { batch: null, page: 1, done: null };
}

export const Route = createFileRoute("/api/public/pi-photo")({
  server: {
    handlers: {
      OPTIONS: async () => new Response(null, { status: 204, headers: CORS }),

      // Phone: ?after=<id> -> newest photo id, or ?id=<id> -> the JPEG bytes.
      GET: async ({ request }) => {
        const tok = request.headers.get("x-axon-device-token") ?? "";
        if (tok.length < 32 || tok.length > 128) return json({ error: "not paired" }, 401);
        const db = await admin();
        const { data: dev } = await db.from("pi_devices").select("device_id").eq("token_hash", await sha256(tok)).maybeSingle();
        if (!dev) return json({ error: "not paired" }, 401);
        const url = new URL(request.url);
        const id = Number(url.searchParams.get("id") ?? "");
        if (Number.isInteger(id) && id > 0) {
          const { data: row } = await db.from("pi_photos").select("path").eq("id", id).eq("device_id", dev.device_id).maybeSingle();
          if (!row) return json({ error: "not found" }, 404);
          const { data: file, error } = await db.storage.from("pi-photos").download(row.path);
          if (error || !file) return json({ error: "download failed" }, 500);
          return new Response(file, { headers: { "Content-Type": "image/jpeg", "Cache-Control": "no-store", ...CORS } });
        }
        const { data: latest } = await db.from("pi_photos").select("id, created_at, bytes")
          .eq("device_id", dev.device_id).order("id", { ascending: false }).limit(1).maybeSingle();
        const after = Number(url.searchParams.get("after") ?? "");
        if (!Number.isInteger(after) || after < 0) return json({ latest: latest ?? null });
        const { data: rows } = await db.from("pi_photos").select("id, path").eq("device_id", dev.device_id)
          .gt("id", after).order("id", { ascending: true }).limit(40);
        return json({ latest: latest ?? null, photos: (rows ?? []).map((r) => ({ id: r.id, ...parseBatch(r.path) })) });
      },

      // Pi: raw JPEG body, ?device_id=<AXON_DEVICE_ID>. Stored byte-for-byte.
      POST: async ({ request }) => {
        if (!piKeyOk(request)) return json({ error: "unauthorized" }, 401);
        const sp = new URL(request.url).searchParams;
        const device = deviceIdSchema.safeParse(sp.get("device_id") ?? "");
        if (!device.success) return json({ error: "device_id missing or invalid" }, 400);
        const batch = sp.get("batch");
        if (batch !== null && !BATCH_RE.test(batch)) return json({ error: "batch must be 1-40 letters, digits, - or _" }, 400);
        const page = Number(sp.get("page") ?? "1");
        const done = sp.get("done");
        if (batch) {
          const db = await admin();
          const { data: markers, error } = await db.from("pi_photos").select("path")
            .eq("device_id", device.data).like("path", `${device.data}/done__${batch}__%`);
          if (error) return json({ error: "batch check failed; retry" }, 503);
          // Filter exactly: underscores in LIKE patterns are wildcards.
          const marker = markers?.map((row) => parseBatch(row.path)).find((row) => row.batch === batch && row.done !== null);
          const decision = completedBatchDecision(marker?.done ?? null, done === null ? null : Number(done));
          if (decision === "duplicate") return json({ ok: true, batch, pages: marker?.done, duplicate: true });
          if (decision === "reject") return json({ error: "batch already sent; use a new unique batch name" }, 409);
        }
        if (batch && done !== null) {
          // "Send" press: all pages of this batch are uploaded.
          const n = Number(done);
          if (!Number.isInteger(n) || n < 1 || n > 20) return json({ error: "done must be the page count 1-20" }, 400);
          const db0 = await admin();
          const { data: row, error } = await db0.from("pi_photos")
            .insert({ device_id: device.data, path: `${device.data}/done__${batch}__${n}`, bytes: 0 }).select("id").single();
          if (error || !row) return json({ error: "save failed" }, 500);
          // Start solving on the server right away; the phone only plays finished answers.
          const { data: pageRows } = await db0.from("pi_photos").select("id, path")
            .eq("device_id", device.data).like("path", `${device.data}/%__${batch}__%.jpg`).lt("id", row.id).order("id");
          const photos = (pageRows ?? []).map((r) => ({ id: r.id, ...parseBatch(r.path) }))
            .filter((p) => p.batch === batch && p.done === null && p.page >= 1 && p.page <= n);
          try {
            const { createPiJob } = await import("@/lib/pi-job.server");
            await createPiJob({ deviceId: device.data, batch, photos, expectedPages: n, baseUrl: new URL(request.url).origin });
          } catch (e) {
            console.error("pi job start failed:", (e as Error).message);
          }
          return json({ ok: true, batch, pages: n });
        }
        if (batch && (!Number.isInteger(page) || page < 1 || page > 20)) return json({ error: "page must be 1-20" }, 400);
        const photoId = request.headers.get("x-axon-photo-id");
        if (photoId !== null && !photoIdOk(photoId)) return json({ error: "X-Axon-Photo-Id must be 8-64 letters, digits, - or _" }, 400);
        if (photoId) {
          const { data: seen } = await (await admin()).from("pi_photos").select("id").eq("device_id", device.data).eq("client_id", photoId).maybeSingle();
          if (seen) return json({ ok: true, photo_id: seen.id, client_id: photoId, duplicate: true });
        }
        const bytes = new Uint8Array(await request.arrayBuffer());
        if (bytes.length < 1000 || bytes.length > MAX_BYTES) return json({ error: "photo empty or larger than 15 MB" }, 400);
        if (bytes[0] !== 0xff || bytes[1] !== 0xd8) return json({ error: "not a JPEG" }, 400);
        const db = await admin();
        const path = batch ? `${device.data}/${Date.now()}__${batch}__${page}.jpg` : `${device.data}/${Date.now()}.jpg`;
        const up = await db.storage.from("pi-photos").upload(path, bytes, { contentType: "image/jpeg", upsert: false });
        if (up.error) return json({ error: "upload failed" }, 500);
        const { data: row, error } = await db.from("pi_photos").insert({ device_id: device.data, path, bytes: bytes.length, client_id: photoId || null }).select("id").single();
        if (error?.code === "23505" && photoId) {
          await db.storage.from("pi-photos").remove([path]);
          const { data: seen } = await db.from("pi_photos").select("id").eq("device_id", device.data).eq("client_id", photoId).maybeSingle();
          return json({ ok: true, photo_id: seen?.id ?? null, client_id: photoId, duplicate: true });
        }
        void db.from("pi_devices").update({ pi_seen_at: new Date().toISOString() }).eq("device_id", device.data).then(() => undefined);
        if (error || !row) return json({ error: "save failed" }, 500);
        // Keep only the last 40 photos per device.
        const { data: old } = await db.from("pi_photos").select("id, path").eq("device_id", device.data).order("id", { ascending: false }).range(40, 200);
        if (old?.length) {
          await db.storage.from("pi-photos").remove(old.map((o) => o.path));
          await db.from("pi_photos").delete().in("id", old.map((o) => o.id));
        }
        if (!batch) {
          try {
            const { createPiJob } = await import("@/lib/pi-job.server");
            await createPiJob({ deviceId: device.data, batch: null, photos: [{ id: row.id, page: 1 }], expectedPages: 1, baseUrl: new URL(request.url).origin });
          } catch (e) {
            console.error("pi job start failed:", (e as Error).message);
          }
        }
        return json({ ok: true, photo_id: row.id, client_id: photoId || null, bytes: bytes.length });
      },
    },
  },
});
