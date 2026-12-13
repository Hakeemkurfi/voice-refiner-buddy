import React from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useCallback, useEffect, useRef, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { analyzeImage, inventoryPhotoQuestions } from "@/lib/analyze.functions";
import { REPLACED, skippedQuestionAnnouncement, solvePhotoQuestions, withNetworkRetry, type PhotoQuestion } from "@/lib/photo-batch";
import { useTtsQueue } from "@/hooks/use-tts-queue";
import { PiPhonePlayer } from "@/components/pi-phone-player";
import { InstantCamera } from "@/components/instant-camera";
import { RecentPhotos } from "@/components/recent-photos";
import { AxonReadiness } from "@/components/axon-readiness";
import { CHECK_TIMEOUT_MS, checkWasPaused, classifyFailure, failureMessage, piStatusLine, connectionMonitor, creditError, CREDIT_WARNING } from "@/lib/reliability";
import { withSpokenLabel } from "@/lib/answer-nav";
import { deliverableItems, itemSpeech, jobStartAnnouncement, skippedNames, STALE_STEP_MS, WHOLE_PAGE_TASK, wholePageLabel, type JobItem } from "@/lib/pi-job";

type PiJobRow = { id: number; status: string; pages: number; batch: string | null; photo_ids: number[]; created_at: string; updated_at: string };
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { StudyPack } from "@/components/study-pack";
import {
  Camera,
  SkipBack,
  SkipForward,
  RotateCcw,
  Square,
  Loader2,
  Wifi,
  WifiOff,
  Volume2,
  RefreshCw,
  FileText,
  Layers,
  Power,
  PowerOff,
  RotateCw,
  FlipHorizontal,
} from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Axon Dynamics — Neurotechnology Research & Innovation" },
      {
        name: "description",
        content:
          "Axon Dynamics is a research and innovation company advancing neurotechnology — building intelligent systems that bridge brain-computer interfaces, AI vision, and real-time neural decoding for science and assistive applications.",
      },
      { property: "og:title", content: "Axon AI Reader — Spoken Academic Solutions" },
      { property: "og:description", content: "Read academic questions and hear accurate, repeatable mathematical working with course references." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

type EventRow = {
  id: string;
  type: "capture" | "next" | "prev" | "replay" | "stop" | "trigger";
  image_b64: string | null;
  image_chars?: number;
  device_id: string | null;
  created_at: string;
};

function solvingAnnouncement(pages: number): string {
  return pages === 1 ? "Photo received. Solving in progress." : `${pages} pages received. Solving in progress. Page 1 first.`;
}

function Index() {
  const [phoneOutput, setPhoneOutput] = useState(false);
  useEffect(() => {
    setPhoneOutput(localStorage.getItem("axon-phone-output") === "1");
  }, []);
  const tts = useTtsQueue({ mediaSession: !phoneOutput });
  const {
    addItem,
    speakNow,
    next: playNext,
    prev: playPrev,
    replay: replayTts,
    stop: stopTts,
    pauseResume: pauseResumeTts,
    unlockAudio: unlockTtsAudio,
  } = tts;
  const analyze = useServerFn(analyzeImage);
  const inventoryQuestions = useServerFn(inventoryPhotoQuestions);
  const [realtimeOnline, setRealtimeOnline] = useState(false);
  const [serverReachable, setServerReachable] = useState(false);
  const [busy, setBusy] = useState(false);
  const [batchBusy, setBatchBusy] = useState(false);
  const [lastImage, setLastImage] = useState<string | null>(null);
  const [recentPhotos, setRecentPhotos] = useState<File[]>([]);
  const [sendToPi, setSendToPi] = useState(false);
  const sendToPiRef = useRef(false);
  useEffect(() => {
    const v = localStorage.getItem("axon-send-to-pi") === "1";
    setSendToPi(v);
    sendToPiRef.current = v;
  }, []);
  const [extracted, setExtracted] = useState<string>("");
  const [usedModel, setUsedModel] = useState<string>("");
  const [error, setError] = useState<string | null>(null);
  const [audioUnlocked, setAudioUnlocked] = useState(false);
  const [status, setStatus] = useState("Checking the bridge between ESP32 and the app...");
  const [contextText, setContextText] = useState("");
  const [log, setLog] = useState<
    { t: string; type: string; id: string; device: string; imageChars: number; source: string }[]
  >([]);
  const seenRef = useRef<Set<string>>(new Set());
  const contextRef = useRef("");
  const hasPriorResultRef = useRef(false);
  const appStartedAtRef = useRef(Date.now());
  const busyRef = useRef(false);
  const [nextInCountdown, setNextInCountdown] = useState(0);

  // ── Camera ON/OFF controls ─────────────────────────────────────────────────
  const [esp32Ip, setEsp32Ip] = useState(() =>
    typeof window === "undefined" ? "" : localStorage.getItem("esp32ip") ?? "",
  );
  const [cameraOn, setCameraOn] = useState<boolean | null>(null); // null = unknown
  const [cameraToggling, setCameraToggling] = useState(false);
  // Image display rotation (for correcting sideways captures)
  const [imgRotation, setImgRotation] = useState(0); // 0, 90, 180, 270
  const [imgMirror, setImgMirror] = useState(false);

  const saveEsp32Ip = (ip: string) => {
    setEsp32Ip(ip);
    if (typeof window !== "undefined") localStorage.setItem("esp32ip", ip);
  };

  const toggleCameraOnEsp32 = useCallback(async () => {
    if (!esp32Ip) {
      setError("Enter your ESP32 IP address first (shown in Serial Monitor after boot).");
      return;
    }
    setCameraToggling(true);
    try {
      const res = await fetch(`http://${esp32Ip}/cam`, {
        method: "GET",
        signal: AbortSignal.timeout(6000),
        mode: "no-cors", // ESP32 local server doesn't send CORS headers
      });
      // no-cors → response is opaque, assume success if no network error
      setCameraOn((prev) => (prev === null ? true : !prev));
      setStatus(`Camera toggled via ESP32 at ${esp32Ip}.`);
    } catch (e) {
      // If CORS blocks it, the toggle was still sent to the ESP32 and works.
      // We just can't read the response. Flip state optimistically.
      setCameraOn((prev) => (prev === null ? true : !prev));
      setStatus(`Camera toggle sent to ${esp32Ip} (response blocked by CORS — that's OK).`);
    } finally {
      setCameraToggling(false);
    }
  }, [esp32Ip]);

  // ──────────────────────────────────────────────────────────────────────────

  useEffect(() => {
    contextRef.current = contextText;
  }, [contextText]);

  useEffect(() => {
    busyRef.current = busy || batchBusy;
  }, [busy, batchBusy]);

  const sayStatus = useCallback(
    (message: string) => {
      setStatus(message);
      if (audioUnlocked) speakNow(message);
    },
    [audioUnlocked, speakNow],
  );

  const handleCapture = useCallback(async (
    arg: { image_b64?: string; burst_id?: string },
    model: "flash" | "pro" | "auto" | "deepseek" = "deepseek",
    fromPhone = false,
  ) => {
    const toPi = fromPhone && sendToPiRef.current;
    setBusy(true);
    setError(null);
    setLastImage(arg.image_b64 ?? null);
    setExtracted("");
    setUsedModel("");
    sayStatus(
      arg.burst_id
        ? "Burst received. Reading the sharpest frames now."
          : model === "pro"
          ? "Re-analyzing with the stronger model."
            : "Picture received. I am reading and solving it now.",
    );
    try {
      const out = await analyze({
        data: {
          image_b64: arg.image_b64,
          burst_id: arg.burst_id,
          contextText: contextRef.current,
          model,
        },
      });

      if (toPi) {
        const r = await fetch("/api/public/pi-say", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ text: out.steps.join("\n") }),
        });
        addItem({ id: crypto.randomUUID(), title: out.title, steps: out.steps }, false);
        setStatus(r.ok ? "Answer sent to your Pi. Listen in your earbuds." : "Could not send to the Pi. Try again.");
        return;
      }

      if (hasPriorResultRef.current) {
        stopTts();
        sayStatus("New problem ready. Starting in 5 seconds.");
        for (let s = 5; s >= 1; s--) {
          setNextInCountdown(s);
          await new Promise((r) => setTimeout(r, 1000));
        }
        setNextInCountdown(0);
      }

      addItem({ id: crypto.randomUUID(), title: out.title, steps: out.steps }, true);
      hasPriorResultRef.current = true;
      setExtracted(out.extractedText ?? "");
      setUsedModel(
        out.framesUsed > 1
          ? `${out.modelUsed} • ${out.framesUsed} frames`
          : out.modelUsed ?? "",
      );
      setStatus("Answer ready. Starting the voice now.");
    } catch (e) {
      const message = (e as Error).message;
      setError(message);
      addItem(
        {
          id: crypto.randomUUID(),
          title: "Image received, analysis failed",
          steps: [
            "I received the picture from the ESP32, so the camera bridge is working.",
            `The AI analysis failed with this message: ${message}`,
            "Try another capture with stronger light, then watch the event log for the new image size.",
          ],
        },
        true,
      );
    } finally {
      setBusy(false);
    }
  }, [addItem, analyze, sayStatus, stopTts]);

  const processEvent = useCallback(
    (row: EventRow, source: string) => {
      if (seenRef.current.has(row.id)) return;
      const eventTime = new Date(row.created_at).getTime();
      if (source === "poll" && Number.isFinite(eventTime) && eventTime < appStartedAtRef.current - 10000) {
        seenRef.current.add(row.id);
        return;
      }
      if (source === "poll" && busyRef.current) {
        seenRef.current.add(row.id);
        return;
      }
      seenRef.current.add(row.id);
      const imageChars = row.image_b64?.length ?? row.image_chars ?? 0;
      setLog((l) =>
        [
          {
            t: new Date(row.created_at).toLocaleTimeString(),
            type: row.type,
            id: row.id.slice(0, 8),
            device: row.device_id ?? "unknown",
            imageChars,
            source,
          },
          ...l,
        ].slice(0, 30),
      );
      if (row.type === "capture") {
        const burstMatch = row.device_id?.match(/^burst:([0-9a-f-]{36})/i);
        if (burstMatch) {
          handleCapture({ burst_id: burstMatch[1], image_b64: row.image_b64 ?? undefined });
        } else if (row.image_b64) {
          handleCapture({ image_b64: row.image_b64 });
        } else {
          sayStatus("Capture message received, but there was no JPEG image attached.");
        }
      } else if (row.type === "next") {
        setStatus("Next command received from ESP32.");
        playNext();
      } else if (row.type === "prev") {
        setStatus("Previous command received from ESP32.");
        playPrev();
      } else if (row.type === "replay") {
        setStatus("Replay command received from ESP32.");
        replayTts();
      } else if (row.type === "stop") {
        setStatus("Stop/continue toggle from ESP32.");
        pauseResumeTts();
      }
    },
    [handleCapture, playNext, playPrev, replayTts, sayStatus, stopTts, pauseResumeTts],
  );

  const checkServer = useCallback(async () => {
    try {
      const res = await fetch("/api/public/event", { cache: "no-store" });
      const json = (await res.json()) as { ok?: boolean; recent?: EventRow[]; error?: string };
      if (!res.ok || json.error) throw new Error(json.error ?? `HTTP ${res.status}`);
      setServerReachable(true);
      const recent = json.recent ?? [];
      if (recent.length === 0) {
        setStatus("Server is reachable, but no ESP32 message has arrived yet.");
        return;
      }
      setStatus(`Server is reachable. Last event is ${recent[0].type} from ${recent[0].device_id ?? "unknown device"}.`);
      recent.slice().reverse().forEach((row) => processEvent(row, "poll"));
    } catch (e) {
      setServerReachable(false);
      setStatus(`Server check failed: ${(e as Error).message}`);
    }
  }, [processEvent]);

  useEffect(() => {
    checkServer();
    const timer = window.setInterval(checkServer, 3000);
    return () => window.clearInterval(timer);
  }, [checkServer]);

  // ── Ring keyboard listener ─────────────────────────────────────────────────
  const triggerEspCapture = useCallback(async () => {
    setStatus("Ring → asking ESP32 to take a fresh capture…");
    try {
      const res = await fetch("/api/public/trigger", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ device_id: "ring-remote" }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      sayStatus("Capture requested. Hold the camera steady on the page.");
    } catch (e) {
      setError(`Trigger failed: ${(e as Error).message}`);
    }
  }, [sayStatus]);

  const toggleStopResume = useCallback(() => {
    if (tts.speaking) {
      setStatus("Ring → stop speech.");
      stopTts();
    } else {
      setStatus("Ring → resume / replay.");
      replayTts();
    }
  }, [tts.speaking, stopTts, replayTts]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || (e.target as HTMLElement | null)?.isContentEditable) return;

      const k = e.key;
      let handled = true;
      switch (k) {
        case " ":
        case "Spacebar":
        case "MediaPlayPause":
          toggleStopResume();
          break;
        case "ArrowUp":
        case "PageUp":
        case "AudioVolumeUp":
          setStatus("Ring ▲ → Replay last answer.");
          replayTts();
          break;
        case "ArrowDown":
        case "PageDown":
        case "AudioVolumeDown":
          if (lastImage) {
            setStatus("Ring ▼ → Re-analyzing with Pro model.");
            handleCapture({ image_b64: lastImage }, "pro");
          } else {
            setStatus("Ring ▼ pressed, but no image to re-analyze yet.");
          }
          break;
        case "ArrowLeft":
        case "MediaTrackPrevious":
          setStatus("Ring ◀ → Previous.");
          playPrev();
          break;
        case "ArrowRight":
        case "MediaTrackNext":
          setStatus("Ring ▶ → Next.");
          playNext();
          break;
        case "Enter":
        case "m":
        case "M":
          setStatus("Ring M → Trigger capture on ESP32.");
          triggerEspCapture();
          break;
        default:
          handled = false;
      }
      if (handled) {
        e.preventDefault();
        e.stopPropagation();
      }
    };
    window.addEventListener("keydown", onKey, { capture: true });
    return () => window.removeEventListener("keydown", onKey, { capture: true } as EventListenerOptions);
  }, [toggleStopResume, replayTts, lastImage, handleCapture, playPrev, playNext, triggerEspCapture]);

  useEffect(() => {
    if (typeof navigator === "undefined" || !("mediaSession" in navigator)) return;
    const ms = navigator.mediaSession;
    try {
      ms.setActionHandler("play", toggleStopResume);
      ms.setActionHandler("pause", toggleStopResume);
      ms.setActionHandler("nexttrack", () => { setStatus("Ring ▶ → Next."); playNext(); });
      ms.setActionHandler("previoustrack", () => { setStatus("Ring ◀ → Previous."); playPrev(); });
      ms.setActionHandler("seekforward", () => { setStatus("Ring ▼ → Re-analyze with Pro."); if (lastImage) handleCapture({ image_b64: lastImage }, "pro"); });
      ms.setActionHandler("seekbackward", () => { setStatus("Ring ▲ → Replay."); replayTts(); });
    } catch { /* ignore */ }
    return () => {
      try {
        ms.setActionHandler("play", null);
        ms.setActionHandler("pause", null);
        ms.setActionHandler("nexttrack", null);
        ms.setActionHandler("previoustrack", null);
        ms.setActionHandler("seekforward", null);
        ms.setActionHandler("seekbackward", null);
      } catch { /* ignore */ }
    };
  }, [toggleStopResume, playNext, playPrev, lastImage, handleCapture, replayTts]);

  const prepareAudio = useCallback(async () => {
    const ready = await unlockTtsAudio();
    if (ready) setAudioUnlocked(true);
    return ready;
  }, [unlockTtsAudio]);

  const unlockAudio = async () => {
    const ready = await prepareAudio();
    if (!ready) {
      setStatus("Your phone blocked the voice. Tap Enable once more, then use Play answer if needed.");
      return;
    }
    tts.speakNow("Audio is ready. I will speak when a picture arrives.");
    setStatus("Audio is enabled. Photo answers will start speaking automatically while Safari remains active. Locked-phone delivery is not guaranteed.");
  };

  useEffect(() => {
    if (tts.playbackBlocked) {
      setStatus("Your answer is ready. Tap Play answer below to start the voice.");
    }
  }, [tts.playbackBlocked]);

  const loadGuideFile = async (file: File | null) => {
    if (!file) return;
    const text = await file.text();
    setContextText(text.slice(0, 12000));
    setStatus("Class guide loaded. The next picture will use this material.");
  };

  const fileToBase64 = async (file: File, maxEdge = 1600, quality = 0.85): Promise<string> => {
    const dataUrl: string = await new Promise((resolve, reject) => {
      const r = new FileReader();
      r.onload = () => resolve(r.result as string);
      r.onerror = reject;
      r.readAsDataURL(file);
    });
    const img: HTMLImageElement = await new Promise((resolve, reject) => {
      const i = new Image();
      i.onload = () => resolve(i);
      i.onerror = reject;
      i.src = dataUrl;
    });
    const scale = Math.min(1, maxEdge / Math.max(img.width, img.height));
    const w = Math.round(img.width * scale);
    const h = Math.round(img.height * scale);
    const canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("canvas 2d unsupported");
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, w, h);
    ctx.drawImage(img, 0, 0, w, h);
    const jpeg = canvas.toDataURL("image/jpeg", quality);
    return jpeg.split(",")[1] ?? "";
  };

  const [cameraOpen, setCameraOpen] = useState(false);
  const [batchCamera, setBatchCamera] = useState(false);
  const [batchProgress, setBatchProgress] = useState<{ done: number; total: number; pages: number } | null>(null);
  const batchWorkRef = useRef<{ images: string[]; questions: PhotoQuestion[]; pagesRead: number; next: number; context: string; toPi: boolean; speech: string[]; announced?: boolean; skipped: string[] } | null>(null);
  const [batchFailed, setBatchFailed] = useState(false);
  const pickTokenRef = useRef(0);
  // Warm the first voice lines while the camera is open, so the announcement
  // plays the instant the shutter is tapped.
  const warmVoice = () => {
    void prepareAudio();
    if (!sendToPiRef.current) tts.prefetch([solvingAnnouncement(1), "Still solving the next part."]);
  };
  // Runs synchronously inside the shutter / send tap (an iPhone allows sound only there).
  const startVoiceInTap = () => { if (!sendToPiRef.current) tts.beginJob(); };

  // Pages are read ONE AT A TIME and each page's questions are solved before the
  // next page is read, so a second page can never be dropped by an all-pages read
  // and the voice keeps flowing from page to page.
  const runPhotoBatch = async () => {
    const work = batchWorkRef.current;
    if (!work) return;
    setBatchBusy(true);
    setBatchFailed(false);
    const pageCount = work.images.length;
    // A newer photo replaces this job: stop quietly without touching the new one.
    let finished = false;
    const stale = () => !finished && batchWorkRef.current !== work;
    const onRetry = (a: number) => { if (!stale()) setStatus(`Connection dropped. Reconnecting to Axon (try ${a + 1})…`); };
    if (!work.toPi) tts.setHold(true);
    if (!work.toPi && work.next === 0 && work.pagesRead === 0 && !work.announced) tts.enqueueItem({ id: crypto.randomUUID(), title: "Solving", steps: [`Solving in progress. ${pageCount} page${pageCount === 1 ? "" : "s"} received. Page 1 first.`] });
    setError(null);
    const deliver = (item: { id: string; title: string; steps: string[] }) => {
      if (stale()) return;
      if (work.toPi) { addItem(item, false); work.speech.push(item.steps.join("\n")); }
      else tts.enqueueItem(item);
    };
    try {
      while (work.next < work.questions.length || work.pagesRead < pageCount) {
        if (stale()) return;
        if (work.next >= work.questions.length) {
          const page = work.pagesRead + 1;
          const image = work.images[page - 1];
          if (page > 1) deliver({ id: crypto.randomUUID(), title: `Page ${page}`, steps: [`Page ${page - 1} is finished. Next, page ${page} of ${pageCount}. Solving now.`] });
          setStatus(`Reading page ${page} of ${pageCount}…`);
          // A page that cannot be read is announced and skipped; the batch never stops on it.
          let result: { questions: PhotoQuestion[]; failed?: boolean; creditWarning?: string | null } = { questions: [], failed: true };
          try {
            if (image) result = await withNetworkRetry(() => inventoryQuestions({ data: { images_b64: [image] } }), { onRetry });
          } catch (e) {
            console.error(`page ${page} read failed`, e);
          }
          if (stale()) return;
          const found = result.questions.map((q) => ({ ...q, label: pageCount > 1 ? `Page ${page}, ${q.label}` : q.label, pages: [page] }));
          work.pagesRead = page;
          if (!found.length) {
            if (result.creditWarning) deliver({ id: crypto.randomUUID(), title: "Service warning", steps: [result.creditWarning] });
            // Notes/working with no numbered question, or an unreadable list: solve the whole page.
            found.push({ label: wholePageLabel(page, pageCount), text: WHOLE_PAGE_TASK, pages: [page] });
          }
          work.questions.push(...found);
        }
        const questions = work.questions;
        setBatchProgress({ done: work.next, total: questions.length, pages: pageCount });
        const offset = work.next;
        await solvePhotoQuestions(questions.slice(offset), async (question, index) => {
          if (stale()) throw new Error(REPLACED);
          setStatus(`Solving ${question.label} (${offset + index + 1} of ${questions.length} so far)…`);
          if (!work.toPi && offset === 0 && index === 0) tts.announce("Still solving. The first answer is almost ready.");
          const images = question.pages.flatMap((p) => { const img = work.images[p - 1]; return img ? [img] : []; });
          const result = await withNetworkRetry(() => analyze({ data: {
            images_b64: images,
            ...(question.text === WHOLE_PAGE_TASK ? { question: WHOLE_PAGE_TASK } : { batchQuestion: question.text }),
            contextText: work.context,
            model: "deepseek",
          } }), { onRetry });
          if (stale()) throw new Error(REPLACED);
          if (!result.steps.length) throw new Error(`${question.label} did not return an answer.`);
          return result;
        }, (out, question, index) => {
          if (stale()) return;
          deliver({ id: crypto.randomUUID(), title: question.label, steps: withSpokenLabel(question.label, out.steps) });
          work.next = offset + index + 1;
          hasPriorResultRef.current = true;
          setExtracted(out.extractedText ?? "");
          setUsedModel(out.modelUsed);
          setBatchProgress({ done: work.next, total: questions.length, pages: pageCount });
        }, (e, question, index) => {
          if (stale()) return;
          console.error(`${question.label} failed`, e);
          if (creditError(e)) deliver({ id: crypto.randomUUID(), title: "Service warning", steps: [CREDIT_WARNING] });
          work.next = offset + index + 1;
          work.skipped.push(question.label);
          const last = work.next >= questions.length && work.pagesRead >= pageCount;
          deliver({ id: crypto.randomUUID(), title: question.label, steps: [skippedQuestionAnnouncement(question.label, last)] });
          setBatchProgress({ done: work.next, total: questions.length, pages: pageCount });
        });
      }
      if (work.toPi) {
        const response = await withNetworkRetry(() => fetch("/api/public/pi-say", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ text: work.speech.join("\n\n") }),
        }));
        if (!response.ok) throw new Error("Answers are ready but could not be sent to the Pi.");
      }
      const skippedNote = work.skipped.length ? ` Not solved, please retake: ${work.skipped.join(", ")}.` : "";
      if (work.skipped.length && !work.toPi) deliver({ id: crypto.randomUUID(), title: "Finished", steps: [`All pages done. Please retake: ${work.skipped.join(", ")}.`] });
      setStatus((work.toPi ? "All answers sent to your Pi." : `All ${work.questions.length} answers from ${pageCount} pages are ready. Listening in question order.`) + skippedNote);
      finished = true;
      batchWorkRef.current = null;
    } catch (e) {
      if (stale()) return;
      setBatchFailed(true);
      setError(`Pages kept for retry. ${(e as Error).message}`);
    } finally {
      if (finished || !stale()) { if (piCameraRef.current) tts.setHold(true, false); else tts.setHold(false); setBatchBusy(false); }
    }
  };

  const onPickPhotos = async (files: File[], announcement?: string) => {
    if (!files.length) return;
    setRecentPhotos(files);
    // A new photo always replaces the job in progress: old answers and old voice stop.
    const myPick = ++pickTokenRef.current;
    batchWorkRef.current = null;
    // Start the voice in the same tap that sends the pages (before any slow work),
    // so the phone keeps audio alive when the screen is locked straight away.
    const announced = !sendToPiRef.current;
    if (announced) {
      tts.beginJob();
      tts.enqueueItem({ id: crypto.randomUUID(), title: "Solving", steps: [announcement ?? solvingAnnouncement(files.length)] });
    }
    setBatchBusy(true);
    setBatchProgress(null);
    setBatchFailed(false);
    setError(null);
    try {
      setStatus(`Preparing ${files.length} pages…`);
      // Convert sequentially to avoid several full-resolution canvases in memory.
      const images: string[] = [];
      for (const file of files) images.push(await fileToBase64(file));
      if (myPick !== pickTokenRef.current) return;
      // Paired phone: the server solves page by page, so locking the phone is safe.
      const token = localStorage.getItem("axon-phone-token");
      if (token) {
        try {
          setStatus(`Sending ${images.length} page${images.length === 1 ? "" : "s"} to Axon…`);
          const batch = `ph${Date.now()}`;
          for (const [i, b64] of images.entries()) {
            const bytes = Uint8Array.from(atob(b64), (c) => c.charCodeAt(0));
            const r = await withNetworkRetry(() => fetch(`/api/public/phone-pages?batch=${batch}&page=${i + 1}`, { method: "POST", headers: { "Content-Type": "image/jpeg", "X-Axon-Device-Token": token }, body: bytes, signal: AbortSignal.timeout(30000) }));
            if (!r.ok) throw new Error(`page ${i + 1} not accepted`);
            if (myPick !== pickTokenRef.current) return;
          }
          const r = await withNetworkRetry(() => fetch(`/api/public/phone-pages?batch=${batch}&done=${images.length}`, { method: "POST", headers: { "X-Axon-Device-Token": token }, signal: AbortSignal.timeout(20000) }));
          const d = (await r.json()) as { job_id?: number };
          if (!r.ok || !d.job_id) throw new Error("job not started");
          if (myPick !== pickTokenRef.current) return;
          phoneJobIdRef.current = d.job_id;
          piJobSeenRef.current = d.job_id - 1;
          piJobRef.current = null;
          setPhoneJob(true);
          setStatus("Axon is solving page by page. You can lock the phone.");
          return;
        } catch (e) {
          console.warn("server batch unavailable, solving on the phone:", e);
        }
      }
      batchWorkRef.current = { images, questions: [], pagesRead: 0, next: 0, context: contextRef.current, toPi: sendToPiRef.current, speech: [], announced, skipped: [] };
      await runPhotoBatch();
    } catch (e) {
      if (myPick !== pickTokenRef.current) return;
      setError(`Photo upload failed: ${(e as Error).message}`);
      tts.setHold(false);
      setBatchBusy(false);
    }
  };
  // ── Pi camera -> this phone: the Pi only captures; the phone solves and speaks.
  const [piCamera, setPiCamera] = useState(false);
  const piCameraRef = useRef(false);
  const [piInfo, setPiInfo] = useState("");
  const [connLog, setConnLog] = useState<string[]>([]);
  const [piState, setPiState] = useState<string | null>(null);
  const piGotRef = useRef("");
  const piJobSeenRef = useRef<number | null>(null);
  const phoneJobIdRef = useRef(0);
  const [phoneJob, setPhoneJob] = useState(false);
  const piJobRef = useRef<{ id: number; pages: number; delivered: Set<number>; speech: string[]; finished: boolean; toPi: boolean } | null>(null);
  // Show the batch's photos (original bytes) without delaying any answer.
  const loadJobPhotos = async (ids: number[], token: string) => {
    const files: File[] = [];
    for (const id of ids) {
      try {
        const img = await fetch(`/api/public/pi-photo?id=${id}`, { headers: { "X-Axon-Device-Token": token }, cache: "no-store", signal: AbortSignal.timeout(20000) });
        if (img.ok) files.push(new File([await img.blob()], `pi-${id}.jpg`, { type: "image/jpeg" }));
      } catch { /* photo preview only */ }
    }
    if (files.length) setRecentPhotos(files);
  };
  const togglePiCamera = () => {
    const on = !piCameraRef.current;
    if (on && !localStorage.getItem("axon-phone-token")) {
      setPiInfo("This phone isn't paired yet. Turn on Phone output, enter the 6-digit code from your Pi, then come back here.");
      return;
    }
    piCameraRef.current = on;
    setPiCamera(on);
    localStorage.setItem("axon-pi-camera", on ? "1" : "0");
    if (on) {
      // Inside the tap: unlock sound and keep it alive with silence while waiting.
      void prepareAudio();
      tts.prefetch(["Axon connection lost, reconnecting.", "Connected."]);
      tts.beginJob();
      tts.enqueueItem({ id: crypto.randomUUID(), title: "Pi camera", steps: ["Pi camera ready. Press capture."] });
      tts.setHold(true, false);
      piJobSeenRef.current = null;
      setStatus("Waiting for a photo from your Pi…");
      setPiInfo("Connecting to Axon…");
    } else {
      tts.setHold(false);
      setStatus("Pi camera stopped.");
      setPiInfo("Pi camera is off.");
    }
  };
  // Stay ON across reloads until the user taps Stop. Phones need one touch to allow sound.
  useEffect(() => {
    if (localStorage.getItem("axon-pi-camera") !== "1" || !localStorage.getItem("axon-phone-token")) return;
    piCameraRef.current = true;
    setPiCamera(true);
    tts.prefetch(["Axon connection lost, reconnecting.", "Connected."]);
    setPiInfo("Pi camera ON (remembered). Tap anywhere once to allow sound.");
    const unlock = () => {
      if (!piCameraRef.current) return;
      void prepareAudio();
      tts.setHold(true, false);
    };
    window.addEventListener("pointerdown", unlock, { once: true });
    return () => window.removeEventListener("pointerdown", unlock);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  // Pi button commands while in Pi camera mode: repeat / previous question.
  const ttsRef = useRef(tts);
  ttsRef.current = tts;
  useEffect(() => {
    if (!piCamera) return;
    let alive = true;
    let cmdAfter: number | null = null;
    const poll = async () => {
      const token = localStorage.getItem("axon-phone-token");
      if (!token) return;
      try {
        const r = await fetch(`/api/public/pi-answer?after=999999999&cmd_after=${cmdAfter ?? 0}`, { headers: { "X-Axon-Device-Token": token }, cache: "no-store" });
        if (!r.ok || !alive) return;
        const d = (await r.json()) as { commands: { action: string }[]; cmd_cursor: number };
        const first = cmdAfter === null;
        cmdAfter = d.cmd_cursor;
        if (first) return; // ignore button presses from before
        for (const c of d.commands) {
          if (c.action === "repeat") ttsRef.current.repeatQuestion();
          else if (c.action === "prev_question") ttsRef.current.prevQuestion();
          else if (c.action === "prev") ttsRef.current.prev();
          else if (c.action === "next") ttsRef.current.next();
        }
      } catch { /* try again next tick */ }
    };
    void poll();
    const t = setInterval(() => { void poll(); }, 1500);
    return () => { alive = false; clearInterval(t); };
  }, [piCamera]);
  useEffect(() => {
    if (!piCamera && !phoneJob) return;
    let alive = true;
    let inFlight = false;
    let woke = false;
    const monitor = connectionMonitor();
    let problemShown = false;
    const notice = (text: string) => { if (alive) ttsRef.current.enqueueItem({ id: crypto.randomUUID(), title: "Connection", steps: [text] }); };
    const tick = async () => {
      if (inFlight) return;
      inFlight = true;
      const startedAt = Date.now();
      try {
        await tickOnce();
        if (alive && problemShown) { problemShown = false; setPiInfo("Connected to Axon. Answers continue where they stopped."); }
        if (alive && monitor.connected()) notice("Connected.");
      } catch (err) {
        // A check frozen by a locked phone is a pause, not a lost connection.
        if (alive && !checkWasPaused(startedAt, Date.now())) {
          const kind = classifyFailure(navigator.onLine, (err as { status?: number })?.status ?? null);
          setConnLog((log) => [`${new Date().toLocaleTimeString()} · ${kind === "offline" ? "phone offline" : kind === "server" ? "Axon server error" : "weak signal (request dropped)"}`, ...log].slice(0, 10));
          if (monitor.failed(Date.now())) notice("Axon connection lost, reconnecting.");
          if (monitor.showProblem()) { problemShown = true; setPiInfo(failureMessage(kind)); }
        }
      } finally { inFlight = false; }
    };
    // The server solves Pi batches by itself, one page at a time. This phone
    // only collects each finished answer (short requests) and plays it in order,
    // so a locked or sleeping phone can no longer stop or restart a batch.
    const tickOnce = async () => {
      const token = localStorage.getItem("axon-phone-token");
      if (!token) return;
      const r = await fetch("/api/public/pi-job", { headers: { "X-Axon-Device-Token": token }, cache: "no-store", signal: AbortSignal.timeout(CHECK_TIMEOUT_MS) });
      if (r.status === 401) { if (alive) setPiInfo("This phone's pairing was not accepted. Pair again with a new code from your Pi."); return; }
      if (!r.ok) throw Object.assign(new Error("job check failed"), { status: r.status });
      const d = (await r.json()) as { job: PiJobRow | null; items: JobItem[]; now?: string; pi?: { seen_at: string | null; pending: number } };
      if (!alive) return;
      setPiState(d.pi ? piStatusLine(d.pi.seen_at, d.pi.pending, d.now ? Date.parse(d.now) : Date.now()) : null);
      const job = d.job;
      const follow = piJobRef.current;
      if (piJobSeenRef.current === null) {
        // Ignore old finished jobs; pick up one that is still being solved.
        piJobSeenRef.current = job && job.status !== "running" ? job.id : 0;
      }
      if (job && job.id > piJobSeenRef.current && (!follow || job.id > follow.id)) {
        const cancelled = !!follow && !follow.finished;
        piJobSeenRef.current = job.id;
        piJobRef.current = { id: job.id, pages: job.pages, delivered: new Set(), speech: [], finished: false, toPi: sendToPiRef.current };
        piGotRef.current = new Date().toLocaleTimeString();
        batchWorkRef.current = null;
        ++pickTokenRef.current;
        setError(null);
        setBatchFailed(false);
        const start = `${cancelled ? "Previous batch cancelled. " : ""}${jobStartAnnouncement(job.pages)}`;
        if (!sendToPiRef.current) {
          tts.beginJob();
          tts.enqueueItem({ id: crypto.randomUUID(), title: "Solving", steps: [start] });
          tts.setHold(true);
        }
        if (woke) { woke = false; }
        if (job.id !== phoneJobIdRef.current) void loadJobPhotos(job.photo_ids.filter((id) => id > 0), token);
      }
      const cur = piJobRef.current;
      if (!job || !cur || job.id !== cur.id) {
        if (!cur || cur.finished) setPiInfo(piGotRef.current
          ? `Pi camera ON. Last photo received at ${piGotRef.current}; its answer is in the player below. Ready for the next capture.`
          : `Pi camera ON. Connected, waiting for your capture (checked ${new Date().toLocaleTimeString()}).`);
        return;
      }
      for (const item of deliverableItems(d.items, cur.delivered)) {
        cur.delivered.add(item.seq);
        const speech = itemSpeech(item, cur.pages);
        if (!speech) continue;
        const entry = { id: crypto.randomUUID(), title: speech.title, steps: speech.steps };
        if (cur.toPi) { addItem(entry, false); cur.speech.push(entry.steps.join("\n")); }
        else tts.enqueueItem(entry);
        if (item.kind === "question" && item.status === "done") hasPriorResultRef.current = true;
      }
      const questions = d.items.filter((i) => i.kind === "question");
      const answered = questions.filter((i) => cur.delivered.has(i.seq)).length;
      setBatchProgress({ done: answered, total: questions.length, pages: cur.pages });
      const allDelivered = d.items.every((i) => cur.delivered.has(i.seq));
      if (job.status === "done" && allDelivered && !cur.finished) {
        cur.finished = true;
        const skipped = skippedNames(d.items);
        if (skipped.length && !cur.toPi) tts.enqueueItem({ id: crypto.randomUUID(), title: "Finished", steps: [`All pages done. Please retake: ${skipped.join(", ")}.`] });
        if (cur.toPi && cur.speech.length) {
          await withNetworkRetry(() => fetch("/api/public/pi-say", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ text: cur.speech.join("\n\n") }) })).catch(() => setError("Answers are ready but could not be sent to the Pi."));
        }
        if (!cur.toPi) { if (piCameraRef.current) tts.setHold(true, false); else tts.setHold(false); }
        if (cur.id === phoneJobIdRef.current) { setBatchBusy(false); if (!piCameraRef.current) setPhoneJob(false); }
        setStatus(`All ${answered} answers from ${cur.pages} page${cur.pages === 1 ? "" : "s"} are ready.${skipped.length ? ` Not solved, please retake: ${skipped.join(", ")}.` : ""}`);
        setPiInfo(`Pi camera ON. Batch received at ${piGotRef.current} is finished. Ready for the next capture.`);
        return;
      }
      if (job.status === "running") {
        const reading = d.items.find((i) => i.status === "running" || i.status === "pending");
        const label = reading ? (reading.kind === "page" ? `Reading page ${reading.page} of ${cur.pages}` : `Solving ${reading.label}`) : "Solving";
        setStatus(`${label}… ${answered} answer${answered === 1 ? "" : "s"} ready so far.`);
        setPiInfo(`Pi camera ON. Batch received at ${piGotRef.current}. Axon is solving it page by page; answers play as each one is ready.`);
        const now = d.now ? Date.parse(d.now) : Date.now();
        if (now - Date.parse(job.updated_at) > STALE_STEP_MS) {
          void fetch("/api/public/pi-job", { method: "POST", headers: { "Content-Type": "application/json", "X-Axon-Device-Token": token }, body: JSON.stringify({ action: "nudge", job_id: job.id }), signal: AbortSignal.timeout(8000) }).catch(() => undefined);
        }
      }
    };
    void tick();
    let lastTick = Date.now();
    const timed = () => { lastTick = Date.now(); void tick(); };
    const t = setInterval(timed, 2500);
    // A locked phone throttles timers, but the audio player keeps running:
    // check for new answers every time a line or silence clip finishes too.
    ttsRef.current.setIdleTick(() => { if (Date.now() - lastTick > 2500) timed(); });
    const wake = () => { if (document.visibilityState !== "hidden") { woke = true; timed(); } };
    document.addEventListener("visibilitychange", wake);
    window.addEventListener("focus", wake);
    window.addEventListener("online", wake);
    return () => { alive = false; clearInterval(t); ttsRef.current.setIdleTick(null); document.removeEventListener("visibilitychange", wake); window.removeEventListener("focus", wake); window.removeEventListener("online", wake); };
  }, [piCamera, phoneJob]);
  // Class notes are used by the server when it solves Pi batches.
  useEffect(() => {
    if (!piCamera) return;
    const token = localStorage.getItem("axon-phone-token");
    if (!token) return;
    const t = setTimeout(() => {
      void fetch("/api/public/pi-job", { method: "POST", headers: { "Content-Type": "application/json", "X-Axon-Device-Token": token }, body: JSON.stringify({ action: "context", text: contextText }) }).catch(() => undefined);
    }, 1000);
    return () => clearTimeout(t);
  }, [piCamera, contextText]);

  const onPickPhoto = async (file: File | null, useProModel = false) => {
    if (!file) return;
    try {
      setStatus("Compressing photo…");
      const b64 = await fileToBase64(file);
      await handleCapture({ image_b64: b64 }, useProModel ? "pro" : "flash", true);
    } catch (e) {
      setError(`Photo upload failed: ${(e as Error).message}`);
    }
  };

  // ── PDF → per-page JPEG → analyze pipeline ─────────────────────────────
  const [pdfBusy, setPdfBusy] = useState(false);
  const [pdfProgress, setPdfProgress] = useState<{ done: number; total: number } | null>(null);

  const renderPdfToJpegs = async (
    file: File,
    onPage?: (n: number, total: number) => void,
  ): Promise<string[]> => {
    // Dynamic import so pdfjs is only loaded in the browser.
    // Use the LEGACY build — the modern build uses Map.getOrInsertComputed
    // which isn't in Safari/iOS yet and throws at runtime.
    const pdfjs = await import("pdfjs-dist/legacy/build/pdf.mjs");
    // @ts-ignore — vite-specific ?url query
    const workerUrl = (await import("pdfjs-dist/legacy/build/pdf.worker.min.mjs?url")).default;
    pdfjs.GlobalWorkerOptions.workerSrc = workerUrl;


    const buf = await file.arrayBuffer();
    const doc = await pdfjs.getDocument({ data: buf }).promise;
    const jpegs: string[] = [];
    for (let i = 1; i <= doc.numPages; i++) {
      const page = await doc.getPage(i);
      const viewport = page.getViewport({ scale: 2.0 }); // ~2x for OCR clarity
      const canvas = document.createElement("canvas");
      canvas.width = Math.min(1800, Math.round(viewport.width));
      canvas.height = Math.round(canvas.width * (viewport.height / viewport.width));
      const scale = canvas.width / viewport.width;
      const ctx = canvas.getContext("2d");
      if (!ctx) throw new Error("canvas 2d unsupported");
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      await page.render({
        canvasContext: ctx,
        viewport: page.getViewport({ scale: scale * 2.0 }),
        canvas,
      } as any).promise;
      const jpeg = canvas.toDataURL("image/jpeg", 0.85).split(",")[1] ?? "";
      jpegs.push(jpeg);
      onPage?.(i, doc.numPages);
    }
    return jpegs;
  };

  // ── PDF audio tracks (ready-made per page) ─────────────────────────────
  type PdfTrack = { id: string; title: string; url: string; text: string; bytes: number };
  const [pdfTracks, setPdfTracks] = useState<PdfTrack[]>([]);
  const [playingPdfIdx, setPlayingPdfIdx] = useState<number | null>(null);
  const pdfAudioRefs = useRef<(HTMLAudioElement | null)[]>([]);
  const pdfTracksRef = useRef<PdfTrack[]>([]);
  useEffect(() => { pdfTracksRef.current = pdfTracks; }, [pdfTracks]);

  const playPdfTrackAt = useCallback((idx: number) => {
    const tracks = pdfTracksRef.current;
    if (idx < 0 || idx >= tracks.length) return;
    pdfAudioRefs.current.forEach((a, i) => { if (a && i !== idx) { try { a.pause(); } catch { /* ignore */ } } });
    const a = pdfAudioRefs.current[idx];
    if (a) a.play().catch(() => { /* ignore */ });
  }, []);

  const bindMediaSessionToPdf = useCallback((idx: number) => {
    if (typeof navigator === "undefined" || !("mediaSession" in navigator)) return;
    const ms = navigator.mediaSession;
    const t = pdfTracksRef.current[idx];
    if (!t) return;
    try {
      ms.metadata = new MediaMetadata({
        title: t.title,
        artist: `Track ${idx + 1} of ${pdfTracksRef.current.length}`,
        album: "Smart Audio Tutor — PDF",
      });
      ms.playbackState = "playing";
      ms.setActionHandler("play", () => { const a = pdfAudioRefs.current[idx]; a?.play().catch(() => {}); });
      ms.setActionHandler("pause", () => { const a = pdfAudioRefs.current[idx]; a?.pause(); });
      ms.setActionHandler("nexttrack", () => {
        const n = idx + 1 < pdfTracksRef.current.length ? idx + 1 : 0;
        playPdfTrackAt(n);
      });
      ms.setActionHandler("previoustrack", () => {
        const p = idx - 1 >= 0 ? idx - 1 : pdfTracksRef.current.length - 1;
        playPdfTrackAt(p);
      });
      ms.setActionHandler("seekbackward", (d) => {
        const a = pdfAudioRefs.current[idx];
        if (a) a.currentTime = Math.max(0, a.currentTime - (d.seekOffset ?? 10));
      });
      ms.setActionHandler("seekforward", (d) => {
        const a = pdfAudioRefs.current[idx];
        if (a) a.currentTime = Math.min(a.duration || 0, a.currentTime + (d.seekOffset ?? 10));
      });
    } catch { /* ignore */ }
  }, [playPdfTrackAt]);

  const stepsToSpeech = (steps: string[]): string => {
    // Join into natural spoken paragraphs, add pauses between steps
    return steps
      .map((s) => s.trim().replace(/\s+/g, " "))
      .filter(Boolean)
      .join(". ")
      .replace(/\.\.+/g, ".");
  };

  // OpenAI TTS input cap is ~4096 chars. Split at sentence boundary under 3400.
  const chunkTextForTts = (text: string, max = 3400): string[] => {
    if (text.length <= max) return [text];
    const sentences = text.match(/[^.!?]+[.!?]+\s*/g) ?? [text];
    const chunks: string[] = [];
    let cur = "";
    for (const s of sentences) {
      if ((cur + s).length > max && cur) {
        chunks.push(cur.trim());
        cur = "";
      }
      cur += s;
    }
    if (cur.trim()) chunks.push(cur.trim());
    return chunks;
  };

  const fetchTtsMp3 = async (text: string): Promise<Blob> => {
    // If text needs chunking, fetch each chunk and concatenate MP3 bytes
    // (MP3 frames concat naturally — most players accept this).
    const chunks = chunkTextForTts(text);
    const blobs: Blob[] = [];
    for (const c of chunks) {
      const res = await fetch("/api/public/tts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: c, voice: "sage", speed: 0.95 }),
      });
      if (!res.ok) {
        const txt = await res.text().catch(() => "");
        throw new Error(`TTS ${res.status}: ${txt.slice(0, 160)}`);
      }
      blobs.push(await res.blob());
    }
    return new Blob(blobs, { type: "audio/mpeg" });
  };

  const onPickPdf = async (file: File | null) => {
    if (!file) return;
    setPdfBusy(true);
    setError(null);
    setPdfTracks([]);
    try {
      setStatus(`Reading PDF "${file.name}"…`);
      const pages = await renderPdfToJpegs(file, (n, total) => {
        setPdfProgress({ done: n, total });
        setStatus(`Rendering PDF page ${n} of ${total}…`);
      });
      setStatus(`PDF has ${pages.length} page(s). Solving each and building audio tracks.`);
      for (let i = 0; i < pages.length; i++) {
        setPdfProgress({ done: i + 1, total: pages.length });
        setStatus(`Page ${i + 1}/${pages.length}: solving with AI…`);
        const out = await withNetworkRetry(() => analyze({
          data: {
            image_b64: pages[i],
            contextText: contextRef.current,
            model: "deepseek",
          },
        }), { onRetry: (a) => setStatus(`Connection dropped. Reconnecting to Axon (try ${a + 1})…`) });
        const spoken = stepsToSpeech(out.steps ?? []);
        if (!spoken) continue;
        setStatus(`Page ${i + 1}/${pages.length}: generating audio…`);
        const blob = await fetchTtsMp3(spoken);
        const url = URL.createObjectURL(blob);
        setPdfTracks((prev) => [
          ...prev,
          {
            id: crypto.randomUUID(),
            title: `Page ${i + 1} — ${out.title ?? "Solution"}`,
            url,
            text: spoken,
            bytes: blob.size,
          },
        ]);
      }
      setStatus(`PDF finished. ${pages.length} audio track(s) ready below.`);
    } catch (e) {
      setError(`PDF failed: ${(e as Error).message}`);
    } finally {
      setPdfBusy(false);
      setPdfProgress(null);
    }
  };


  const testCapture = async () => {
    const dummy =
      "/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAUDBAQEAwUEBAQFBQUGBwwIBwcHBw8LCwkMEQ8SEhEPERETFhwXExQaFRERGCEYGh0dHx8fExciJCIeJBweHx7/2wBDAQUFBQcGBw4ICA4eFBEUHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh7/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAr/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFAEBAAAAAAAAAAAAAAAAAAAAAP/EABQRAQAAAAAAAAAAAAAAAAAAAAD/2gAMAwEAAhEDEQA/AL+AB//Z";
    await handleCapture({ image_b64: dummy });
  };

  const currentItem = tts.items[tts.currentItemIdx];
  const currentStep = currentItem?.steps?.[tts.stepIdx];
  const online = realtimeOnline || serverReachable;

  // Image transform style for rotation/mirror correction
  const imgStyle: React.CSSProperties = {
    transform: `${imgMirror ? "scaleX(-1) " : ""}rotate(${imgRotation}deg)`,
    transition: "transform 0.3s ease",
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/30">
      <header className="mx-auto max-w-3xl px-4 pt-8 pb-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Smart Audio Tutor</h1>
            <p className="text-sm text-muted-foreground mt-1">
              ESP32-S3-CAM → AI → your earbuds, step by step.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <a
              href="/resources"
              className="rounded-md border border-border px-3 py-1 text-xs hover:bg-muted"
            >
              Resources
            </a>
            <Badge variant={online ? "default" : "secondary"} className="gap-1">
              {online ? <Wifi className="h-3 w-3" /> : <WifiOff className="h-3 w-3" />}
              {realtimeOnline ? "Live" : serverReachable ? "Polling" : "Offline"}
            </Badge>
          </div>

        </div>
      </header>

      <main className="mx-auto max-w-3xl px-4 pb-32 space-y-4">
        {!audioUnlocked && (
          <Card className="p-4 border-amber-500/30 bg-amber-500/5">
            <div className="flex items-start gap-3">
              <Volume2 className="h-5 w-5 text-amber-600 mt-0.5" />
              <div className="flex-1">
                <p className="font-medium text-sm">Tap to enable audio on this device</p>
                <p className="text-xs text-muted-foreground mt-1">
                  iPhone and Android block speech until you tap once. Do this every time you open the
                  app. Playback may continue when locked, but new photos can wait until Safari resumes.
                </p>
              </div>
              <Button size="sm" onClick={unlockAudio}>
                Enable
              </Button>
            </div>
          </Card>
        )}

        <AxonReadiness busy={batchBusy || busy || tts.speaking} />

        <StudyPack />

        <Card className="p-4">
          <div className="flex items-start gap-3">
            {online ? <Wifi className="h-5 w-5 text-primary mt-0.5" /> : <WifiOff className="h-5 w-5 text-destructive mt-0.5" />}
            <div className="flex-1 min-w-0">
              <p className="font-medium text-sm">Bridge status</p>
              <p className="text-xs text-muted-foreground mt-1">{status}</p>
              {nextInCountdown > 0 && (
                <p className="mt-2 inline-flex items-center gap-2 rounded-md bg-primary/10 text-primary px-2 py-1 text-xs font-semibold">
                  ⏱ Next problem starts in {nextInCountdown}s…
                </p>
              )}
            </div>
            <Button size="sm" variant="outline" onClick={checkServer} className="gap-1">
              <RefreshCw className="h-3 w-3" />
              Check
            </Button>
          </div>
        </Card>

        {/* ── Camera ON/OFF card ──────────────────────────────────────────── */}
        <Card className="p-4">
          <div className="flex items-start gap-3 mb-3">
            {cameraOn === false
              ? <PowerOff className="h-5 w-5 text-destructive mt-0.5" />
              : <Power className="h-5 w-5 text-green-500 mt-0.5" />}
            <div className="flex-1 min-w-0">
              <h2 className="font-semibold text-sm flex items-center gap-2">
                🎥 Camera Control
                <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                  cameraOn === null ? "bg-muted text-muted-foreground" :
                  cameraOn ? "bg-green-500/20 text-green-600" : "bg-destructive/20 text-destructive"
                }`}>
                  {cameraOn === null ? "unknown" : cameraOn ? "ON" : "OFF"}
                </span>
              </h2>
              <p className="text-xs text-muted-foreground mt-1">
                Turn the ESP32 camera off when not in use to prevent overheating.
                The ring middle button (long press &gt;0.8s) also toggles it.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2 items-end">
            <div className="flex-1 min-w-[160px]">
              <label className="text-xs text-muted-foreground mb-1 block">ESP32 local IP</label>
              <input
                id="esp32-ip-input"
                type="text"
                placeholder="e.g. 192.168.1.45"
                value={esp32Ip}
                onChange={(e) => saveEsp32Ip(e.target.value)}
                className="w-full rounded-md border bg-background px-3 py-1.5 text-sm outline-none focus:ring-2 focus:ring-ring font-mono"
              />
              <p className="text-[10px] text-muted-foreground mt-1">
                Shown in Arduino Serial Monitor after boot (e.g. "IP: 192.168.1.45")
              </p>
            </div>
            <Button
              id="camera-toggle-btn"
              variant={cameraOn === false ? "default" : "outline"}
              size="sm"
              disabled={cameraToggling || !esp32Ip}
              onClick={toggleCameraOnEsp32}
              className="gap-2 shrink-0"
            >
              {cameraToggling
                ? <Loader2 className="h-4 w-4 animate-spin" />
                : cameraOn === false
                  ? <Power className="h-4 w-4" />
                  : <PowerOff className="h-4 w-4" />}
              {cameraOn === false ? "Turn Camera ON" : "Turn Camera OFF"}
            </Button>
          </div>
        </Card>

        <PiPhonePlayer
          enabled={phoneOutput}
          onEnabledChange={(v) => {
            setPhoneOutput(v);
            localStorage.setItem("axon-phone-output", v ? "1" : "0");
            if (v) stopTts();
          }}
        />

        <Card className="p-4">
          <div className="flex items-start gap-3 mb-3">
            <Camera className="h-5 w-5 text-primary mt-0.5" />
            <div className="flex-1 min-w-0">
              <h2 className="font-semibold text-sm">📷 Snap or upload a photo (test without ESP32)</h2>
              <p className="text-xs text-muted-foreground mt-1">
                Use your phone camera or pick a photo from the gallery. Same AI pipeline as the ESP32 —
                great for testing voice quality and step-by-step answers.
              </p>
            </div>
          </div>
          <label className="flex items-center gap-2 mb-3 text-sm font-medium cursor-pointer">
            <input
              type="checkbox"
              checked={sendToPi}
              onChange={(e) => {
                setSendToPi(e.target.checked);
                sendToPiRef.current = e.target.checked;
                localStorage.setItem("axon-send-to-pi", e.target.checked ? "1" : "0");
              }}
            />
            Speak the answer on my Pi earbuds (phone stays silent)
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <Button
              type="button"
              variant="outline"
              disabled={busy}
              onClick={() => { warmVoice(); setBatchCamera(false); setCameraOpen(true); }}
            >
              <Camera className="h-4 w-4" />
              Take photo
            </Button>
            <Button variant="outline" disabled={busy} onClick={() => {
              warmVoice(); setBatchCamera(true); setCameraOpen(true);
            }}><Layers className="h-4 w-4" /> Take several pages</Button>
            <Button variant={piCamera ? "default" : "outline"} onClick={togglePiCamera}>
              <Camera className="h-4 w-4" /> {piCamera ? "Stop Pi camera" : "Use Pi camera"}
            </Button>
            {piCamera && piState && <p className="sm:col-span-2 text-xs text-muted-foreground">{piState}</p>}
            {connLog.length > 0 && (
              <details className="sm:col-span-2 text-xs text-muted-foreground">
                <summary>Connection log ({connLog.length})</summary>
                <ul className="mt-1 space-y-0.5">{connLog.map((l, i) => <li key={i}>{l}</li>)}</ul>
              </details>
            )}
            {piInfo && (
              <p role="status" className="sm:col-span-2 rounded-md border border-border bg-muted px-3 py-2 text-sm text-foreground">{piInfo}</p>
            )}
            {cameraOpen && (
              <InstantCamera
                batch={batchCamera}
                onClose={() => setCameraOpen(false)}
                onSend={startVoiceInTap}
                onShot={(file) => { setCameraOpen(false); void onPickPhotos([file]); }}
                onBatch={(files) => { setCameraOpen(false); void onPickPhotos(files); }}
              />
            )}
            <label
              className="flex items-center justify-center gap-2 rounded-md border bg-background px-3 py-2 text-sm font-medium cursor-pointer hover:bg-accent"
              onClick={() => { void prepareAudio(); }}
            >
              <Layers className="h-4 w-4" />
              Upload photos
              <input
                type="file"
                accept="image/*"
                multiple
                className="hidden"
                disabled={busy}
                onChange={(e) => {
                  void onPickPhotos(Array.from(e.target.files ?? []));
                  e.target.value = "";
                }}
              />
            </label>
          </div>
          {batchBusy && !batchProgress && <p role="status" className="mt-3 text-sm text-muted-foreground">Preparing your pages…</p>}
          {batchProgress && <p role="status" className="mt-3 text-sm tabular-nums">{batchProgress.pages} pages · {batchProgress.done} / {batchProgress.total} answers ready</p>}
          {batchFailed && <Button variant="outline" className="mt-3 gap-2" onClick={() => { void runPhotoBatch(); }}>
            <RefreshCw className="h-4 w-4" /> Retry remaining questions
          </Button>}
          <RecentPhotos files={recentPhotos} />
          <p className="text-[10px] text-muted-foreground mt-2">
            The full solution uses your usual numbered lines and exact repeats. Voice starts automatically when ready;
            if your phone blocks it, use Play answer below.
          </p>
        </Card>

        {/* ── PDF upload → per-page audio ──────────────────────────────── */}
        <Card className="p-4">
          <div className="flex items-start gap-3 mb-3">
            <FileText className="h-5 w-5 text-primary mt-0.5" />
            <div className="flex-1 min-w-0">
              <h2 className="font-semibold text-sm">📄 Upload a PDF of questions</h2>
              <p className="text-xs text-muted-foreground mt-1">
                Each page is rendered to an image, sent to the AI, and read aloud one by one.
                Use the ring or the ▶ / ◀ buttons below to navigate between questions while walking.
              </p>
            </div>
          </div>
          <label className={`flex items-center justify-center gap-2 rounded-md border bg-background px-3 py-2 text-sm font-medium ${pdfBusy || busy ? "opacity-50" : "cursor-pointer hover:bg-accent"}`}>
            {pdfBusy ? <Loader2 className="h-4 w-4 animate-spin" /> : <FileText className="h-4 w-4" />}
            {pdfBusy
              ? pdfProgress
                ? `Working on page ${pdfProgress.done}/${pdfProgress.total}…`
                : "Reading PDF…"
              : "Choose PDF file"}
            <input
              type="file"
              accept="application/pdf,.pdf"
              className="hidden"
              disabled={pdfBusy || busy}
              onChange={(e) => {
                onPickPdf(e.target.files?.[0] ?? null);
                e.target.value = "";
              }}
            />
          </label>
          <p className="text-[10px] text-muted-foreground mt-2">
            Each page becomes a ready-made MP3 you can play, pause, seek, and skip below.
            Works with the standard media controls on your phone lock screen and Bluetooth ring.
          </p>

          {pdfTracks.length > 0 && (
            <div className="mt-4 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  🎧 {pdfTracks.length} ready audio track(s)
                </p>
                <div className="flex gap-1">
                  <Button
                    size="sm"
                    className="h-7 text-xs"
                    onClick={() => playPdfTrackAt(0)}
                  >
                    ▶ Play all
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    className="h-7 text-xs"
                    onClick={() => {
                      pdfTracks.forEach((t) => URL.revokeObjectURL(t.url));
                      setPdfTracks([]);
                      setPlayingPdfIdx(null);
                    }}
                  >
                    Clear
                  </Button>
                </div>
              </div>
              <p className="text-[10px] text-muted-foreground -mt-1">
                Tap ▶ Play all, then lock your phone. Your Bluetooth ring's play/pause/next/prev buttons
                will control these tracks from the lock screen. Each page auto-advances to the next.
              </p>
              {pdfTracks.map((t, i) => (
                <div key={t.id} className={`rounded-md border p-3 ${playingPdfIdx === i ? "bg-primary/10 border-primary/40" : "bg-muted/20"}`}>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <p className="text-sm font-medium truncate">
                      {playingPdfIdx === i ? "▶ " : ""}{t.title}
                    </p>
                    <a
                      href={t.url}
                      download={`pdf-page-${i + 1}.mp3`}
                      className="text-[10px] text-primary underline shrink-0"
                    >
                      Download
                    </a>
                  </div>
                  <audio
                    ref={(el) => { pdfAudioRefs.current[i] = el; }}
                    controls
                    preload="metadata"
                    src={t.url}
                    className="w-full"
                    onPlay={(e) => {
                      document.querySelectorAll("audio").forEach((a) => {
                        if (a !== e.currentTarget) a.pause();
                      });
                      stopTts();
                      setPlayingPdfIdx(i);
                      bindMediaSessionToPdf(i);
                    }}
                    onPause={() => {
                      if (typeof navigator !== "undefined" && "mediaSession" in navigator) {
                        try { navigator.mediaSession.playbackState = "paused"; } catch { /* ignore */ }
                      }
                    }}
                    onEnded={() => {
                      if (i + 1 < pdfTracksRef.current.length) {
                        playPdfTrackAt(i + 1);
                      } else {
                        setPlayingPdfIdx(null);
                        setStatus("All PDF tracks finished.");
                      }
                    }}
                  />
                  <p className="text-[10px] text-muted-foreground mt-1">
                    {(t.bytes / 1024).toFixed(0)} KB • {t.text.length} chars spoken
                  </p>
                </div>
              ))}
            </div>
          )}
        </Card>



        {/* ── S10 Ring map (v3) ───────────────────────────────────────────── */}
        <Card className="p-4">
          <h2 className="font-semibold text-sm mb-2">🔵 S10 Bluetooth Ring Remote (v3)</h2>
          <p className="text-xs text-muted-foreground mb-3">
            Your S10 ring connects <b>directly to the ESP32</b> over BLE — the phone does NOT need to
            be paired. Unpair it from your phone first, then the ESP32 will connect within ~8 seconds.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-2">
            <div className="rounded-md border bg-muted/30 p-3">
              <p className="text-[10px] uppercase tracking-wide text-muted-foreground mb-2 font-semibold">ESP32 side (via BLE)</p>
              <ul className="text-xs space-y-1.5 font-mono">
                <li><span className="inline-block w-28 font-bold text-primary">▲ Up</span>→ ⏹ Stop speech</li>
                <li><span className="inline-block w-28 font-bold text-primary">▼ Down</span>→ 🔴/🟢 Camera ON/OFF</li>
                <li><span className="inline-block w-28 font-bold text-primary">◀ Left</span>→ ⏮ Previous step</li>
                <li><span className="inline-block w-28 font-bold text-primary">▶ Right</span>→ ⏭ Next step</li>
                <li><span className="inline-block w-28 font-bold text-primary">⏸ Mid (short)</span>→ 📸 Capture photo</li>
                <li><span className="inline-block w-28 font-bold text-amber-600">⏸ Mid (hold &gt;0.8s)</span>→ 🔴/🟢 Camera ON/OFF</li>
              </ul>
            </div>
            <div className="rounded-md border bg-muted/30 p-3">
              <p className="text-[10px] uppercase tracking-wide text-muted-foreground mb-2 font-semibold">Phone/laptop side (keyboard mode)</p>
              <ul className="text-xs space-y-1.5 font-mono">
                <li><span className="inline-block w-20 font-bold">Enter / M</span>→ 📸 Tell ESP32 capture</li>
                <li><span className="inline-block w-20 font-bold">▲ / Vol+</span>→ 🔁 Replay step</li>
                <li><span className="inline-block w-20 font-bold">◀ Left</span>→ ⏮ Previous step</li>
                <li><span className="inline-block w-20 font-bold">▶ Right</span>→ ⏭ Next step</li>
                <li><span className="inline-block w-20 font-bold">Space</span>→ ⏹ Stop / resume</li>
              </ul>
            </div>
          </div>

          {/* Calibration guide */}
          <div className="mt-3 rounded-md border border-amber-500/30 bg-amber-500/5 p-3">
            <p className="text-xs font-semibold text-amber-700 dark:text-amber-400 mb-1">🔧 Mapping arrow buttons (your ring sends gyro data — arrows need fresh calibration)</p>
            <ol className="text-xs text-muted-foreground space-y-1 list-decimal pl-4">
              <li>Open Serial Monitor in Arduino IDE at <code className="bg-background px-1 rounded">115200</code> baud</li>
              <li>Type <code className="bg-background px-1 rounded">calibrate</code> → buttons become <b>safe</b> (no actions fire)</li>
              <li>Press each ring arrow button once → Serial Monitor shows the raw HID report bytes</li>
              <li>Share those bytes here → I'll add them to the firmware mapping</li>
              <li>Type <code className="bg-background px-1 rounded">calibrate</code> again to go live</li>
            </ol>
          </div>

          <div className="mt-3 rounded-md border bg-muted/20 p-3">
            <p className="text-xs font-semibold mb-1">🔒 Lock-screen audio (iOS &amp; Android)</p>
            <ol className="text-xs text-muted-foreground space-y-1 list-decimal pl-4">
              <li>Tap <b>Enable audio</b> at the top of this page once</li>
              <li>Connect your Bluetooth earbuds to your phone</li>
              <li>Lock the phone screen — speech keeps playing through earbuds</li>
              <li>Ring buttons control playback from the lock screen via MediaSession</li>
            </ol>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-start gap-3 mb-3">
            <FileText className="h-5 w-5 text-primary mt-0.5" />
            <div>
              <h2 className="font-semibold text-sm">Class guide / formulas for the next capture</h2>
              <p className="text-xs text-muted-foreground mt-1">
                Paste your textbook method, class notes, or formula sheet here. The AI will follow your
                teacher's exact notation (λ, ℏ, integrals, vectors…).
              </p>
            </div>
          </div>
          <textarea
            value={contextText}
            onChange={(e) => setContextText(e.target.value.slice(0, 12000))}
            placeholder="Example: In class we solve differential equations using separation of variables. Lambda (λ) in heat equations represents thermal diffusivity..."
            className="min-h-24 w-full rounded-md border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring"
          />
          <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
            <input type="file" accept=".txt,.md,.csv,.text,.pdf" onChange={(e) => loadGuideFile(e.target.files?.[0] ?? null)} />
            <span>{contextText.length}/12000 characters loaded</span>
          </div>
        </Card>

        <Card className="p-4">
          {lastImage ? (
            <div className="mb-3">
              {/* Image rotation / mirror controls */}
              <div className="flex items-center gap-1 mb-2 flex-wrap">
                <span className="text-xs text-muted-foreground mr-1">Fix orientation:</span>
                <Button
                  id="rotate-ccw-btn"
                  size="sm"
                  variant="outline"
                  className="h-7 px-2 gap-1 text-xs"
                  onClick={() => setImgRotation((r) => (r - 90 + 360) % 360)}
                  title="Rotate 90° counter-clockwise"
                >
                  <RotateCcw className="h-3 w-3" /> –90°
                </Button>
                <Button
                  id="rotate-cw-btn"
                  size="sm"
                  variant="outline"
                  className="h-7 px-2 gap-1 text-xs"
                  onClick={() => setImgRotation((r) => (r + 90) % 360)}
                  title="Rotate 90° clockwise"
                >
                  <RotateCw className="h-3 w-3" /> +90°
                </Button>
                <Button
                  id="mirror-btn"
                  size="sm"
                  variant={imgMirror ? "default" : "outline"}
                  className="h-7 px-2 gap-1 text-xs"
                  onClick={() => setImgMirror((m) => !m)}
                  title="Mirror horizontal"
                >
                  <FlipHorizontal className="h-3 w-3" /> Mirror
                </Button>
                {(imgRotation !== 0 || imgMirror) && (
                  <Button
                    id="reset-orient-btn"
                    size="sm"
                    variant="ghost"
                    className="h-7 px-2 text-xs text-muted-foreground"
                    onClick={() => { setImgRotation(0); setImgMirror(false); }}
                  >
                    Reset
                  </Button>
                )}
                <span className="text-[10px] text-muted-foreground ml-auto">
                  {imgRotation !== 0 && `${imgRotation}°`}{imgMirror && " mirrored"}
                </span>
              </div>

              <a
                href={`data:image/jpeg;base64,${lastImage}`}
                target="_blank"
                rel="noreferrer"
                className="block relative rounded-lg overflow-hidden bg-muted border mx-auto"
                style={{ maxWidth: "320px", aspectRatio: "210 / 297" }}
              >
                <img
                  src={`data:image/jpeg;base64,${lastImage}`}
                  alt="What the AI sees"
                  className="w-full h-full object-contain bg-black/5"
                  style={imgStyle}
                />
                {busy && (
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                    <Loader2 className="h-8 w-8 text-white animate-spin" />
                  </div>
                )}
              </a>
              <div className="flex flex-wrap items-center justify-between gap-2 mt-2 text-xs text-muted-foreground">
                <span>
                  ~{Math.round((lastImage.length * 3) / 4 / 1024)} KB jpeg • tap image to open full size
                  {usedModel && <span className="ml-1">• {usedModel.replace("google/", "").replace("gemini-", "Gemini ").replace("-preview", "")}</span>}
                </span>
                <Button
                  size="sm"
                  variant="outline"
                  disabled={busy}
                  onClick={() => handleCapture({ image_b64: lastImage }, "pro")}
                >
                  Re-analyze with Pro (stronger OCR)
                </Button>
              </div>
            </div>
          ) : (
            <div className="mb-3 h-40 rounded-lg bg-muted border flex items-center justify-center text-muted-foreground">
              <Camera className="h-8 w-8 mr-2" /> Waiting for first capture…
            </div>
          )}

          <div className="flex items-center gap-3">
            <div className="flex-1 min-w-0">
              <p className="text-xs uppercase text-muted-foreground tracking-wide">
                {busy ? "Analyzing image" : currentItem ? "Now reading" : "Waiting for capture"}
              </p>
              <p className="font-semibold truncate">
                {currentItem?.title ?? "Press the capture button on your ESP32"}
              </p>
              {currentStep && (
                <p className="text-sm text-muted-foreground mt-1 line-clamp-2">{currentStep}</p>
              )}
            </div>
          </div>

          {tts.playbackBlocked && currentItem && (
            <Button className="w-full mt-4 gap-2" onClick={tts.replay}>
              <Volume2 className="h-4 w-4" />
              Play answer
            </Button>
          )}

          <div className="flex items-center justify-center gap-2 mt-4">
            <Button variant="outline" size="icon" onClick={tts.prev} disabled={!currentItem}>
              <SkipBack className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="icon" onClick={tts.replay} disabled={!currentItem}>
              <RotateCcw className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="icon" onClick={tts.stop} disabled={!tts.speaking}>
              <Square className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="icon" onClick={tts.next} disabled={!currentItem}>
              <SkipForward className="h-4 w-4" />
            </Button>
          </div>

          <div className="flex items-center gap-2 mt-3">
            <span className="text-xs text-muted-foreground">Speed</span>
            <input
              type="range"
              min={0.5}
              max={1.3}
              step={0.05}
              value={tts.rate}
              onChange={(e) => tts.setRate(parseFloat(e.target.value))}
              className="flex-1"
            />
            <span className="text-xs tabular-nums w-12 text-right">{tts.rate.toFixed(2)}x</span>
          </div>

          {error && <p className="text-sm text-destructive mt-3">{error}</p>}
        </Card>

        {extracted && (
          <Card className="p-4">
            <h2 className="font-semibold mb-2 text-sm">Text the AI read from the page</h2>
            <pre className="text-xs whitespace-pre-wrap bg-muted/40 rounded p-2 max-h-48 overflow-auto">{extracted}</pre>
            <p className="text-[10px] text-muted-foreground mt-1">
              If this looks wrong or empty, the camera frame is too blurry/dark. Move closer (15–25 cm), add light, retake.
            </p>
          </Card>
        )}

        {currentItem && (
          <Card className="p-4">
              <h2 className="font-semibold mb-3">Answer / solution steps</h2>
            <ol className="space-y-2">
              {currentItem.steps.map((s, i) => (
                <li
                  key={i}
                  className={`text-sm flex gap-3 p-2 rounded-md ${
                    i === tts.stepIdx ? "bg-primary/10 font-medium" : ""
                  }`}
                >
                  <span className="text-muted-foreground tabular-nums w-6 shrink-0">{i + 1}.</span>
                  <span>{s}</span>
                </li>
              ))}
            </ol>
          </Card>
        )}

        <Card className="p-4">
          <h2 className="font-semibold mb-2 text-sm">Event log (live from ESP32)</h2>
          {log.length === 0 ? (
            <p className="text-xs text-muted-foreground">
              No ESP32 events yet. Type <code>cap</code> in Serial Monitor. If the bridge works, a row with
              type <code>capture</code> and JPEG size will appear here.
            </p>
          ) : (
            <ul className="text-xs font-mono space-y-1 max-h-48 overflow-auto">
              {log.map((e) => (
                <li key={e.id} className="flex gap-3">
                  <span className="text-muted-foreground">{e.t}</span>
                  <Badge variant="outline" className="text-[10px] py-0">{e.type}</Badge>
                  <span className="text-muted-foreground">{e.id}</span>
                  <span className="text-muted-foreground">{e.device}</span>
                  <span className="text-muted-foreground">{e.imageChars > 0 ? `${e.imageChars} chars` : "no image"}</span>
                  <span className="text-muted-foreground">{e.source}</span>
                </li>
              ))}
            </ul>
          )}
        </Card>

        {tts.items.length > 1 && (
          <Card className="p-4">
            <h2 className="font-semibold mb-3">History</h2>
            <ul className="space-y-1 text-sm">
              {tts.items.map((it, i) => (
                <li
                  key={it.id}
                  className={`p-2 rounded-md ${i === tts.currentItemIdx ? "bg-muted" : ""}`}
                >
                  <span className="text-muted-foreground tabular-nums mr-2">{i + 1}.</span>
                  {it.title}{" "}
                  <span className="text-xs text-muted-foreground">({it.steps.length} steps)</span>
                </li>
              ))}
            </ul>
          </Card>
        )}

        <Card className="p-4 bg-muted/30">
          <h2 className="font-semibold text-sm mb-2">Setup</h2>
          <ol className="text-xs text-muted-foreground space-y-1 list-decimal pl-5">
            <li>
              The app uses Gemini vision from the secure backend key, so manual photo uploads and ESP32 captures can read page images.
            </li>
            <li>
              Point your ESP32 firmware at the published URL +{" "}
              <code className="bg-background px-1 rounded">/api/public/event</code>.
            </li>
            <li>
              After flashing, open the Serial Monitor IP address like{" "}
              <code className="bg-background px-1 rounded">http://192.168.x.x/</code> to preview the camera and press Capture.
            </li>
            <li>
              For Serial Monitor testing, type <code className="bg-background px-1 rounded">cap</code> and wait for{" "}
              <code className="bg-background px-1 rounded ml-1">HTTP 200</code>. Type{" "}
              <code className="bg-background px-1 rounded">cam</code> to toggle camera ON/OFF.
            </li>
            <li>
              Open the ESP32 local dashboard and keep it open; it relays captures/buttons through your phone when ESP32 HTTPS fails.
            </li>
            <li>
              <a className="underline" href="/firmware/esp32_smart_camera.ino" download>
                Download Arduino firmware (v3)
              </a>
            </li>
          </ol>
          <Button variant="ghost" size="sm" className="mt-2" onClick={testCapture}>
            Run test capture (no camera)
          </Button>
        </Card>
      </main>
    </div>
  );
}
