import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { constantTimeEqual } from "@/lib/pi-answer";

// Called by the database (pi_jobs trigger) to run ONE step of a Pi batch.
// Only the database knows the step key, so outside callers are refused.
const Body = z.object({ job_id: z.number().int().positive(), cursor: z.number().int().min(0) });

export const Route = createFileRoute("/api/public/pi-job-step")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const got = request.headers.get("x-axon-step-key") ?? "";
        const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
        const { data: key } = await supabaseAdmin.from("pi_step_key").select("secret").eq("id", 1).maybeSingle();
        if (!key?.secret || got.length !== key.secret.length || !constantTimeEqual(got, key.secret)) {
          return new Response("unauthorized", { status: 401 });
        }
        const body = Body.safeParse(await request.json().catch(() => null));
        if (!body.success) return new Response("bad request", { status: 400 });
        const { runPiJobStep } = await import("@/lib/pi-job.server");
        const result = await runPiJobStep(body.data.job_id, body.data.cursor);
        return Response.json({ ok: true, result });
      },
    },
  },
});
