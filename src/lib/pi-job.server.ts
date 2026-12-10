// Server-side Pi batch solving. Each call runs ONE step (read one page, or
// solve one question) and then advances the job cursor; the database trigger
// on pi_jobs calls /api/public/pi-job-step again for the next step. No phone
// request has to stay open while the AI works.
import { supabaseAdmin as db } from "@/integrations/supabase/client.server";
import { CREDIT_WARNING, creditError } from "./reliability";
import { skippedQuestionAnnouncement } from "./photo-batch";
import { jobIsFinished, MAX_QUESTION_ATTEMPTS, pageSeq, pickNextItem, questionLabel, questionSeq, STALE_STEP_MS, WHOLE_PAGE_TASK, wholePageLabel, type JobItem } from "./pi-job";

function toBase64(bytes: Uint8Array): string {
  let s = "";
  for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return btoa(s);
}

/** AI copy of a page: resized by storage when possible, original bytes otherwise. */
async function pageImage(photoId: number): Promise<string> {
  const { data: row } = await db.from("pi_photos").select("path").eq("id", photoId).maybeSingle();
  if (!row) throw new Error("page photo missing");
  const small = await db.storage.from("pi-photos").download(row.path, { transform: { width: 1600, height: 1600, resize: "contain", quality: 85 } });
  let blob = small.data;
  if (small.error || !blob || blob.size < 1000) {
    const full = await db.storage.from("pi-photos").download(row.path);
    if (full.error || !full.data) throw new Error("page photo download failed");
    blob = full.data;
  }
  const bytes = new Uint8Array(await blob.arrayBuffer());
  console.log(`[pi-job] photo ${photoId}: ${bytes.length} bytes (${small.error ? "original" : "resized"})`);
  return toBase64(bytes);
}

export async function createPiJob(opts: { deviceId: string; batch: string | null; photos: { id: number; page: number }[]; expectedPages: number; baseUrl: string }) {
  const { data: device } = await db.from("pi_devices").select("context").eq("device_id", opts.deviceId).maybeSingle();
  // Latest batch wins: older jobs stop at their next step.
  await db.from("pi_jobs").update({ status: "replaced", updated_at: new Date().toISOString() })
    .eq("device_id", opts.deviceId).in("status", ["pending", "running"]);
  const byPage = new Map<number, number>();
  for (const p of opts.photos) byPage.set(p.page, p.id);
  const pages = Math.max(opts.expectedPages, ...byPage.keys());
  const photoIds = Array.from({ length: pages }, (_, i) => byPage.get(i + 1) ?? 0);
  const { data: job, error } = await db.from("pi_jobs").insert({
    device_id: opts.deviceId, batch: opts.batch, pages, photo_ids: photoIds, status: "pending",
    base_url: opts.baseUrl, context: device?.context ?? "",
  }).select("id").single();
  if (error || !job) throw new Error("job save failed");
  const items = photoIds.map((id, i) => ({
    job_id: job.id, seq: pageSeq(i + 1), kind: "page", page: i + 1, label: `Page ${i + 1}`, pages: [i + 1],
    ...(id ? {} : { status: "failed", steps: [`Page ${i + 1} was not received. Please take it again.`] }),
  }));
  const { error: itemError } = await db.from("pi_job_items").insert(items);
  if (itemError) throw new Error("job pages save failed");
  // Switching to running fires the database trigger that starts step 1.
  await db.from("pi_jobs").update({ status: "running", updated_at: new Date().toISOString() }).eq("id", job.id);
  return job.id;
}

type Job = { id: number; device_id: string; pages: number; photo_ids: number[]; status: string; cursor: number; context: string };

async function loadItems(jobId: number): Promise<(JobItem & { question: string; pages: number[] })[]> {
  const { data } = await db.from("pi_job_items").select("id, seq, kind, page, label, status, attempts, steps, started_at, question, pages").eq("job_id", jobId).order("seq");
  return (data ?? []) as unknown as (JobItem & { question: string; pages: number[] })[];
}

async function advance(job: Job) {
  const items = await loadItems(job.id);
  const done = jobIsFinished(items);
  await db.from("pi_jobs").update({ cursor: job.cursor + 1, updated_at: new Date().toISOString(), ...(done ? { status: "done" } : {}) })
    .eq("id", job.id).eq("cursor", job.cursor).eq("status", "running");
}

export async function runPiJobStep(jobId: number, cursor: number): Promise<string> {
  const { data: job } = await db.from("pi_jobs").select("id, device_id, pages, photo_ids, status, cursor, context").eq("id", jobId).maybeSingle();
  if (!job || job.status !== "running" || job.cursor !== cursor) return "skip";
  const items = await loadItems(job.id);
  const picked = pickNextItem(items, Date.now());
  const next = picked ? items.find((i) => i.id === picked.id) ?? null : null;
  if (!next) {
    if (jobIsFinished(items)) await db.from("pi_jobs").update({ status: "done", updated_at: new Date().toISOString() }).eq("id", job.id);
    return "wait";
  }
  const { data: claimed } = await db.from("pi_job_items")
    .update({ status: "running", started_at: new Date().toISOString(), attempts: next.attempts + 1, updated_at: new Date().toISOString() })
    .eq("id", next.id).eq("status", next.status).eq("attempts", next.attempts).select("id");
  if (!claimed?.length) return "taken";
  await db.from("pi_jobs").update({ updated_at: new Date().toISOString() }).eq("id", job.id);
  const finish = (fields: Record<string, unknown>) => db.from("pi_job_items").update({ ...fields, updated_at: new Date().toISOString() }).eq("id", next.id);
  const { inventoryCore, analyzeCore } = await import("./analyze.functions");
  const stillMine = async () => (await db.from("pi_jobs").select("status").eq("id", job.id).maybeSingle()).data?.status === "running";

  if (next.kind === "page") {
    // No question list (notes/working) or an unreadable list: solve the whole page as one task.
    const wholePage = async (warning?: string | null) => {
      await db.from("pi_job_items").upsert([{ job_id: job.id, seq: questionSeq(next.page, 0), kind: "question", page: next.page,
        label: wholePageLabel(next.page, job.pages), question: WHOLE_PAGE_TASK, pages: [next.page] }], { onConflict: "job_id,seq", ignoreDuplicates: true });
      await finish({ status: "done", steps: warning ? [warning] : [] });
    };
    try {
      const photoId = job.photo_ids[next.page - 1] ?? 0;
      const result = await inventoryCore({ images_b64: [await pageImage(photoId)] });
      if (result.questions.length) {
        const rows = result.questions.map((q, i) => ({
          job_id: job.id, seq: questionSeq(next.page, i), kind: "question", page: next.page,
          label: questionLabel(q.label, next.page, job.pages), question: q.text, pages: [next.page],
        }));
        await db.from("pi_job_items").upsert(rows, { onConflict: "job_id,seq", ignoreDuplicates: true });
        await finish({ status: "done", steps: [] });
      } else {
        if (result.failed) console.error(`[pi-job ${job.id}] page ${next.page}: question list unreadable; solving the whole page`);
        await wholePage(result.creditWarning);
      }
    } catch (e) {
      console.error(`[pi-job ${job.id}] page ${next.page} failed:`, (e as Error).message);
      if (next.attempts + 1 < MAX_QUESTION_ATTEMPTS) await finish({ status: "pending" });
      else await wholePage();
    }
  } else {
    try {
      const images = await Promise.all(next.pages.map((p: number) => pageImage(job.photo_ids[p - 1] ?? 0)));
      // A whole-page task must read the photo itself; a listed question already has its text.
      const out = await analyzeCore(next.question === WHOLE_PAGE_TASK
        ? { images_b64: images, question: WHOLE_PAGE_TASK, contextText: job.context, model: "deepseek" }
        : { images_b64: images, batchQuestion: next.question, contextText: job.context, model: "deepseek" });
      if (!out.steps.length) throw new Error("no answer returned");
      await finish({ status: "done", steps: out.steps });
    } catch (e) {
      console.error(`[pi-job ${job.id}] ${next.label} failed:`, (e as Error).message);
      if (next.attempts + 1 < MAX_QUESTION_ATTEMPTS && !creditError(e)) await finish({ status: "pending" });
      else {
        const say = skippedQuestionAnnouncement(next.label, false);
        await finish({ status: "failed", steps: creditError(e) ? [CREDIT_WARNING, say] : [say], error: (e as Error).message.slice(0, 300) });
      }
    }
  }
  if (await stillMine()) await advance(job);
  return "ran";
}

/** Phone watchdog: restart a job whose step chain stopped (no progress for 4 minutes). */
export async function nudgePiJob(deviceId: string, jobId: number): Promise<boolean> {
  const { data: job } = await db.from("pi_jobs").select("id, status, cursor, updated_at").eq("id", jobId).eq("device_id", deviceId).maybeSingle();
  if (!job || job.status !== "running") return false;
  if (Date.now() - Date.parse(job.updated_at) < STALE_STEP_MS) return false;
  const { data } = await db.from("pi_jobs").update({ cursor: job.cursor + 1, updated_at: new Date().toISOString() })
    .eq("id", job.id).eq("cursor", job.cursor).select("id");
  return Boolean(data?.length);
}
