import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { constantTimeEqual, deviceIdSchema } from "@/lib/pi-answer";

// Pi -> Axon every ~20 s: "I'm alive, N photos still waiting to upload".
const CORS = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Methods": "POST, OPTIONS", "Access-Control-Allow-Headers": "Content-Type, X-Axon-Pi-Key" };
const json = (b: unknown, status = 200) => new Response(JSON.stringify(b), { status, headers: { "Content-Type": "application/json", "Cache-Control": "no-store", ...CORS } });
const Body = z.object({ pending: z.number().int().min(0).max(1000) });

export const Route = createFileRoute("/api/public/pi-heartbeat")({
  server: {
    handlers: {
      OPTIONS: async () => new Response(null, { status: 204, headers: CORS }),
      POST: async ({ request }) => {
        const expected = (process.env["AXON_PI_KEY"] ?? "").trim().replace(/^AXON_PI_KEY=/, "").replace(/^["']|["']$/g, "");
        const got = (request.headers.get("x-axon-pi-key") ?? "").trim();
        if (!expected || expected.length < 16 || !constantTimeEqual(got, expected)) return json({ error: "unauthorized" }, 401);
        const dev = deviceIdSchema.safeParse(new URL(request.url).searchParams.get("device_id"));
        const body = Body.safeParse(await request.json().catch(() => null));
        if (!dev.success || !body.success) return json({ error: "bad request" }, 400);
        const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
        const { data } = await supabaseAdmin.from("pi_devices").update({ pi_seen_at: new Date().toISOString(), pi_pending: body.data.pending }).eq("device_id", dev.data).select("device_id");
        if (!data?.length) return json({ error: "unknown device" }, 404);
        return json({ ok: true });
      },
    },
  },
});
