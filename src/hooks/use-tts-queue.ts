import { creditError, CREDIT_WARNING } from "@/lib/reliability";
import { useCallback, useEffect, useRef, useState } from "react";
import { PHONE_VOICE_RATE } from "@/lib/photo-batch";

export type TtsItem = { id: string; title: string; steps: string[] };
type VoiceClip = { blob: Blob; playbackRate: number };

// A silent anchor played by the SAME audio element during a real screen tap.
// iPhone browsers then allow that element to start the answer after the slow
// photo-solving request finishes. A separate temporary Audio object does not
// reliably unlock this queue's player.
export const SILENT_AUDIO_ANCHOR =
  "data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQAAAAA=";

// Keep the phone's player busy with looping silence. Called synchronously
// inside the tap that sends a photo, and again whenever the next voice clip is
// still downloading, so a locked iPhone never sees a silent gap and never
// suspends Axon before the answer arrives.
export function startBridge(audio: HTMLAudioElement, silenceUrl: string): void {
  if (audio.loop && audio.src === silenceUrl && !audio.paused) return;
  audio.onplay = null;
  audio.onended = null;
  audio.onerror = null;
  audio.loop = true;
  audio.src = silenceUrl;
  audio.playbackRate = 1;
  void audio.play().catch(() => undefined);
}

export async function primeAudioElement(audio: HTMLAudioElement): Promise<void> {
  audio.loop = false;
  audio.onplay = null;
  audio.onended = null;
  audio.onerror = null;
  audio.src = SILENT_AUDIO_ANCHOR;
  audio.playbackRate = 1;
  await audio.play();
  audio.pause();
  audio.currentTime = 0;
}

// TTS hook that plays REAL audio bytes from /api/public/tts. A single
// HTMLAudioElement preserves lock-screen playback and earbud media controls.
// Browser speech remains a fallback for voice-service/network failures only.
export const TTS_FETCH_TIMEOUT_MS = 30_000;
/** Longest a line may take before the player moves on (its length at the playback speed, plus 8 s). */
export function lineWatchdogMs(seconds: number, playbackRate: number): number {
  return Math.round((seconds / Math.max(0.5, playbackRate)) * 1000) + 8000;
}
const PREFETCH_AHEAD = 3;

export function useTtsQueue(opts?: { mediaSession?: boolean }) {
  const mediaSessionOn = opts?.mediaSession ?? true;
  const [items, setItems] = useState<TtsItem[]>([]);
  const [currentItemIdx, setCurrentItemIdx] = useState(0);
  const [stepIdx, setStepIdx] = useState(0);
  const [speaking, setSpeaking] = useState(false);
  const [playbackBlocked, setPlaybackBlocked] = useState(false);
  const [rate, setRate] = useState(PHONE_VOICE_RATE);
  const [voice] = useState<string>("sage");

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const manualStopRef = useRef(false);
  const currentItemIdxRef = useRef(0);
  const stepIdxRef = useRef(0);
  const flatRef = useRef<{ itemIdx: number; stepIdx: number; text: string }[]>([]);
  const tokenRef = useRef(0); // cancels stale playbacks
  const itemsRef = useRef<TtsItem[]>([]);
  const runningRef = useRef(false);
  const pendingRef = useRef(false); // a voice clip is downloading for the current line
  // Voice clips fetched ahead of time (next line loads while this one plays),
  // each retried so one network hiccup does not stop the answer mid-way.
  // DeepSeek has no server-side speed setting, so its response carries the
  // playback rate; Lovable/Tencent/OpenAI responses return 1 (already slowed).
  const voiceCacheRef = useRef(new Map<string, Promise<VoiceClip>>());
  const readyVoiceRef = useRef(new Set<string>());
  const silenceUrlRef = useRef<string | null>(null);
  const silenceUrl = () => {
    if (!silenceUrlRef.current) silenceUrlRef.current = URL.createObjectURL(silentWav(1));
    return silenceUrlRef.current;
  };

  useEffect(() => {
    currentItemIdxRef.current = currentItemIdx;
  }, [currentItemIdx]);

  useEffect(() => {
    stepIdxRef.current = stepIdx;
  }, [stepIdx]);

  useEffect(() => {
    const flat: { itemIdx: number; stepIdx: number; text: string }[] = [];
    items.forEach((it, i) =>
      it.steps.forEach((s, j) => flat.push({ itemIdx: i, stepIdx: j, text: s })),
    );
    flatRef.current = flat;
  }, [items]);

  const ensureAudio = useCallback(() => {
    if (typeof window === "undefined") return null;
    if (!audioRef.current) {
      const a = new Audio();
      a.preload = "auto";
      // Important on iOS: a real <audio> element with real bytes keeps the
      // MediaSession + background audio alive when the screen locks.
      audioRef.current = a;
    }
    return audioRef.current;
  }, []);

  const fetchVoice = useCallback(
    (text: string): Promise<VoiceClip> => {
      const key = `${voice}|${rate}|${text}`;
      const cache = voiceCacheRef.current;
      const hit = cache.get(key);
      if (hit) return hit;
      const attempt = async (): Promise<VoiceClip> => {
        let lastErr: unknown;
        for (let i = 0; i < 4; i++) {
          try {
            const res = await fetch("/api/public/tts", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ text, voice, speed: rate, provider: "deepseek" }),
              // A stuck download must never freeze the answer: give up and retry.
              signal: AbortSignal.timeout(TTS_FETCH_TIMEOUT_MS),
            });
            if (!res.ok) { const detail = await res.text(); throw new Error(creditError(detail) ? CREDIT_WARNING : `tts ${res.status}`); }
            const blob = await res.blob();
            if (blob.size < 200) throw new Error("empty voice clip");
            const requestedRate = Number(res.headers.get("X-Axon-Playback-Rate"));
            return { blob, playbackRate: requestedRate >= 0.5 && requestedRate <= 1.5 ? requestedRate : 1 };
          } catch (e) {
            lastErr = e;
            if (creditError(e)) throw e;
            await new Promise((r) => setTimeout(r, 600 * (i + 1)));
          }
        }
        throw lastErr;
      };
      const p = attempt();
      p.then(() => readyVoiceRef.current.add(key), () => cache.delete(key));
      cache.set(key, p);
      if (cache.size > 40) {
        const first = cache.keys().next().value;
        if (first !== undefined) cache.delete(first);
      }
      return p;
    },
    [voice, rate],
  );

  const unlockAudio = useCallback(async (): Promise<boolean> => {
    const audio = ensureAudio();
    if (!audio) return false;
    tokenRef.current++; // cancel any older status announcement or answer
    manualStopRef.current = true;
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    try {
      await primeAudioElement(audio);
      manualStopRef.current = false;
      setSpeaking(false);
      setPlaybackBlocked(false);
      return true;
    } catch {
      setSpeaking(false);
      setPlaybackBlocked(true);
      return false;
    }
  }, [ensureAudio]);

  // Speak via backend MP3 (preferred) with SpeechSynthesis fallback.
  const speak = useCallback(
    (text: string, onEnd?: () => void) => {
      if (typeof window === "undefined") return;
      const myToken = ++tokenRef.current;
      manualStopRef.current = false;
      // Every line ends exactly once, even if the phone's player or voice
      // silently freezes: a watchdog moves on to the next line.
      let lineDone = false;
      let guard: ReturnType<typeof setTimeout> | undefined;
      const finishLine = () => {
        if (lineDone || myToken !== tokenRef.current) return;
        lineDone = true;
        clearTimeout(guard);
        setSpeaking(false);
        if (!manualStopRef.current && onEnd) onEnd();
      };
      const armGuard = (ms: number, check: () => boolean) => {
        clearTimeout(guard);
        guard = setTimeout(() => {
          if (lineDone || myToken !== tokenRef.current) return;
          if (manualStopRef.current || check()) armGuard(5000, check); // paused by the user, or still progressing
          else finishLine();
        }, ms);
      };

      const fallbackToSpeech = () => {
        if (myToken !== tokenRef.current) return;
        if (!("speechSynthesis" in window)) {
          setPlaybackBlocked(true);
          return;
        }
        window.speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(text);
        u.rate = rate;
        u.pitch = 1;
        u.lang = "en-US";
        u.onstart = () => {
          setPlaybackBlocked(false);
          setSpeaking(true);
        };
        u.onend = finishLine;
        u.onerror = finishLine;
        const words = text.split(/\s+/).length;
        armGuard(lineWatchdogMs(words * 0.5, rate), () => false);
        window.speechSynthesis.speak(u);
      };

      const audio = ensureAudio();
      if (!audio) return fallbackToSpeech();

      pendingRef.current = true;
      // Clip not downloaded yet: fill the wait with silence on the same player.
      if (!readyVoiceRef.current.has(`${voice}|${rate}|${text}`)) startBridge(audio, silenceUrl());
      fetchVoice(text)
        .then(async (clip) => {
          if (myToken === tokenRef.current) pendingRef.current = false;
          if (myToken !== tokenRef.current) return;
          const url = URL.createObjectURL(clip.blob);
          audio.loop = false;
          audio.src = url;
          audio.playbackRate = clip.playbackRate;
          let lastTime = -1;
          const progressing = () => { const moved = audio.currentTime > lastTime + 0.2; lastTime = audio.currentTime; return moved && !audio.ended; };
          audio.onplay = () => {
            if (myToken === tokenRef.current) {
              setPlaybackBlocked(false);
              setSpeaking(true);
              const seconds = Number.isFinite(audio.duration) && audio.duration > 0 ? audio.duration : text.split(/\s+/).length * 0.5;
              lastTime = audio.currentTime;
              armGuard(lineWatchdogMs(seconds, clip.playbackRate), progressing);
            }
          };
          audio.onended = () => {
            URL.revokeObjectURL(url);
            finishLine();
          };
          audio.onerror = () => {
            URL.revokeObjectURL(url);
            if (myToken !== tokenRef.current) return;
            setSpeaking(false);
            fallbackToSpeech();
          };
          // Paused by the earbuds while the clip downloaded: stay paused.
          if (manualStopRef.current) { setSpeaking(false); return; }
          armGuard(15000, progressing); // play() itself can hang on a sleeping phone
          try {
            await audio.play();
          } catch (error) {
            URL.revokeObjectURL(url);
            if (myToken !== tokenRef.current) return;
            setSpeaking(false);
            // Autoplay rejection needs another real tap. SpeechSynthesis is
            // blocked by the same policy and can silently stall the queue.
            if ((error as DOMException).name === "NotAllowedError") {
              runningRef.current = false;
              setPlaybackBlocked(true);
              return;
            }
            fallbackToSpeech();
          }
        })
        .catch((error) => {
          if (creditError(error) && myToken === tokenRef.current && "speechSynthesis" in window) {
            const warning = new SpeechSynthesisUtterance(CREDIT_WARNING);
            warning.lang = "en-US";
            warning.rate = rate;
            warning.onend = () => fallbackToSpeech();
            warning.onerror = () => fallbackToSpeech();
            window.speechSynthesis.cancel();
            window.speechSynthesis.speak(warning);
            pendingRef.current = false;
            return;
          }
          if (myToken === tokenRef.current) pendingRef.current = false;
          // A temporary voice-service failure must not disable backend audio
          // for every later line. Try the good voice again on the next step.
          fallbackToSpeech();
        });
    },
    [rate, voice, ensureAudio, fetchVoice],
  );

  const idleTickRef = useRef<(() => void) | null>(null);
  const setIdleTick = useCallback((fn: (() => void) | null) => { idleTickRef.current = fn; }, []);
  const holdRef = useRef(false);
  const holdSinceRef = useRef(0);
  const holdRemindRef = useRef(true);
  const playSilence = useCallback((onEnd: () => void) => {
    const audio = ensureAudio();
    const myToken = ++tokenRef.current;
    if (!audio) { setTimeout(() => { if (myToken === tokenRef.current) onEnd(); }, 1500); return; }
    const url = URL.createObjectURL(silentWav(1.5));
    audio.loop = false;
    audio.src = url;
    audio.playbackRate = 1;
    audio.onplay = null;
    const done = () => { URL.revokeObjectURL(url); if (myToken === tokenRef.current && !manualStopRef.current) onEnd(); };
    audio.onended = done;
    audio.onerror = () => { URL.revokeObjectURL(url); setTimeout(() => { if (myToken === tokenRef.current && !manualStopRef.current) onEnd(); }, 1500); };
    audio.play().catch(() => { URL.revokeObjectURL(url); setTimeout(() => { if (myToken === tokenRef.current && !manualStopRef.current) onEnd(); }, 1500); });
  }, [ensureAudio]);

  // Keep one continuous audio session alive across pages of a batch.
  // remind=false keeps the session alive with silence only (waiting for a Pi photo).
  const setHold = useCallback((on: boolean, remind = true) => {
    holdRef.current = on;
    holdRemindRef.current = remind;
    holdSinceRef.current = Date.now();
  }, []);

  const findFlatIdx = useCallback((ii: number, si: number) => {
    return flatRef.current.findIndex((f) => f.itemIdx === ii && f.stepIdx === si);
  }, []);

  const playFrom = useCallback(
    (ii: number, si: number) => {
      const flat = flatRef.current;
      const start = findFlatIdx(ii, si);
      if (start < 0) return;
      runningRef.current = true;
      const playIdx = (k: number) => {
        idleTickRef.current?.();
        // New answers may arrive while this line plays. Never capture an old tail.
        const currentFlat = flatRef.current;
        if (k >= currentFlat.length) {
          // While a multi-page batch is still solving, hold the same audio
          // session open with short silence (and an occasional spoken
          // reminder) so the next page continues without another tap.
          if (holdRef.current && !manualStopRef.current) {
            const waited = Date.now() - holdSinceRef.current;
            if (waited > 25000 && holdRemindRef.current) {
              holdSinceRef.current = Date.now();
              speak("Still solving the next part.", () => playIdx(k));
            } else {
              playSilence(() => playIdx(k));
            }
            return;
          }
          runningRef.current = false;
          return;
        }
        holdSinceRef.current = Date.now();
        const cur = currentFlat[k];
        if (!cur) return;
        currentItemIdxRef.current = cur.itemIdx;
        stepIdxRef.current = cur.stepIdx;
        setCurrentItemIdx(cur.itemIdx);
        setStepIdx(cur.stepIdx);
        speak(cur.text, () => playIdx(k + 1));
        // Download the next lines while this one plays, so a weak or sleeping
        // connection later cannot leave a gap in the answer.
        for (const nxt of currentFlat.slice(k + 1, k + 1 + PREFETCH_AHEAD)) void fetchVoice(nxt.text).catch(() => undefined);
      };
      playIdx(start);
    },
    [findFlatIdx, speak, fetchVoice, playSilence],
  );

  const addItem = useCallback(
    (item: TtsItem, autoPlay = true) => {
      const next = [...itemsRef.current, item];
      itemsRef.current = next;
      flatRef.current = next.flatMap((it, itemIdx) => it.steps.map((text, stepIdx) => ({ itemIdx, stepIdx, text })));
      setItems(next);
      if (autoPlay) playFrom(next.length - 1, 0);
    },
    [playFrom],
  );

  const enqueueItem = useCallback((item: TtsItem) => {
    const newIndex = itemsRef.current.length;
    addItem(item, false);
    // During playback (including voice download) leave the current line alone.
    // Explicit pause/stop and autoplay rejection must also remain respected.
    // Also recover a stalled queue: "running" but nothing playing or loading.
    const a = audioRef.current;
    const speechBusy = typeof window !== "undefined" && "speechSynthesis" in window && window.speechSynthesis.speaking;
    const stalled = runningRef.current && !pendingRef.current && (!a || a.paused) && !speechBusy;
    if ((!runningRef.current || stalled) && !manualStopRef.current) playFrom(newIndex, 0);
  }, [addItem, playFrom]);

  // Short status line ("Solving in progress") that keeps the phone's player
  // active during long solving. Never interrupts an answer already playing.
  const announce = useCallback((text: string) => {
    if (runningRef.current) return;
    speak(text);
  }, [speak]);

  // Start a new photo job NOW (call inside the tap): drop the old answers,
  // stop the old voice, and start the player with silence straight away.
  const beginJob = useCallback(() => {
    const audio = ensureAudio();
    tokenRef.current++;
    runningRef.current = false;
    pendingRef.current = false;
    manualStopRef.current = false;
    if (typeof window !== "undefined" && "speechSynthesis" in window) window.speechSynthesis.cancel();
    itemsRef.current = [];
    flatRef.current = [];
    setItems([]);
    setCurrentItemIdx(0);
    setStepIdx(0);
    holdRef.current = true;
    holdRemindRef.current = true;
    holdSinceRef.current = Date.now();
    if (audio) startBridge(audio, silenceUrl());
  }, [ensureAudio]);

  const prefetch = useCallback((texts: string[]) => {
    texts.forEach((t) => void fetchVoice(t).catch(() => undefined));
  }, [fetchVoice]);

  const speakNow = useCallback((text: string) => speak(text), [speak]);

  const stop = useCallback(() => {
    runningRef.current = false;
    manualStopRef.current = true;
    tokenRef.current++;
    try {
      if (audioRef.current) audioRef.current.loop = false;
      audioRef.current?.pause();
      if (audioRef.current) audioRef.current.currentTime = 0;
    } catch { /* ignore */ }
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setSpeaking(false);
  }, []);

  // NEXT = skip to next QUESTION (item). Loops back to first item at end.
  const next = useCallback(() => {
    const flat = flatRef.current;
    if (flat.length === 0) return;
    const curItem = currentItemIdxRef.current;
    // find first flat entry belonging to next item
    let targetItem = curItem + 1;
    const totalItems = items.length;
    if (targetItem >= totalItems) targetItem = 0; // loop
    const jump = flat.find((f) => f.itemIdx === targetItem);
    if (!jump) return;
    stop();
    setTimeout(() => playFrom(jump.itemIdx, jump.stepIdx), 80);
  }, [items.length, stop, playFrom]);

  // PREV = seek back 10 seconds inside the current audio (memorization rewind).
  // If the current audio has no seekable position (short clip / speech-synth),
  // fall back to previous spoken step.
  const prev = useCallback(() => {
    const a = audioRef.current;
    if (a && !a.paused && Number.isFinite(a.currentTime) && a.currentTime > 0.5) {
      const target = Math.max(0, a.currentTime - 10);
      try {
        a.currentTime = target;
        return;
      } catch { /* fall through */ }
    }
    const ii = currentItemIdxRef.current;
    const si = stepIdxRef.current;
    const k = findFlatIdx(ii, si);
    const flat = flatRef.current;
    if (k <= 0) {
      stop();
      setTimeout(() => playFrom(ii, si), 80);
      return;
    }
    const p = flat[k - 1];
    if (!p) return;
    stop();
    setTimeout(() => playFrom(p.itemIdx, p.stepIdx), 80);
  }, [findFlatIdx, stop, playFrom]);

  // Restart the current question from its first line (Pi "repeat" button).
  const repeatQuestion = useCallback(() => {
    const ii = currentItemIdxRef.current;
    if (!flatRef.current.some((f) => f.itemIdx === ii)) return;
    stop();
    setTimeout(() => playFrom(ii, 0), 80);
  }, [stop, playFrom]);

  // Go back to the start of the previous question (Pi "previous" button).
  const prevQuestion = useCallback(() => {
    const ii = Math.max(0, currentItemIdxRef.current - 1);
    if (!flatRef.current.some((f) => f.itemIdx === ii)) return;
    stop();
    setTimeout(() => playFrom(ii, 0), 80);
  }, [stop, playFrom]);

  const replay = useCallback(() => {
    const ii = currentItemIdxRef.current;
    const si = stepIdxRef.current;
    stop();
    // This also serves as the visible "Play answer" recovery after an iPhone
    // autoplay rejection: prime the real player during this button tap.
    void unlockAudio().then(() => playFrom(ii, si));
  }, [stop, unlockAudio, playFrom]);

  // Pause / resume without destroying position — used by lock-screen play/pause
  // and the "stop / continue" ring button.
  const pauseResume = useCallback(() => {
    const a = audioRef.current;
    if (a && !a.paused) {
      manualStopRef.current = true;
      try { a.pause(); } catch { /* ignore */ }
      setSpeaking(false);
      return;
    }
    if (a && a.src && a.currentTime > 0 && a.currentTime < (a.duration || Infinity)) {
      manualStopRef.current = false;
      a.play().then(() => {
        setPlaybackBlocked(false);
        setSpeaking(true);
      }).catch(() => setPlaybackBlocked(true));
      return;
    }
    // Nothing paused — replay current step using an unlocked player.
    const ii = currentItemIdxRef.current;
    const si = stepIdxRef.current;
    void unlockAudio().then(() => playFrom(ii, si));
  }, [playFrom, unlockAudio]);

  // Media Session — lock-screen / earbud / Bluetooth-ring controls
  useEffect(() => {
    if (!mediaSessionOn) return; // Phone Audio Mode owns the lock-screen controls
    if (typeof navigator === "undefined" || !("mediaSession" in navigator)) return;
    const ms = navigator.mediaSession;
    const cur = items[currentItemIdx];
    ms.metadata = new MediaMetadata({
      title: cur?.title ?? "Smart Audio Tutor",
      artist: cur?.steps?.[stepIdx] ?? "Press capture on your ESP32",
      album: "ESP32-S3-CAM",
    });
    ms.playbackState = speaking ? "playing" : "paused";
    const bind = (action: MediaSessionAction, fn: () => void) => {
      try { ms.setActionHandler(action, fn); } catch { /* unsupported */ }
    };
    bind("play", pauseResume);
    bind("pause", pauseResume);
    bind("nexttrack", next);
    bind("previoustrack", prev);
    bind("seekbackward", prev);
    bind("seekforward", next);
  }, [mediaSessionOn, items, currentItemIdx, stepIdx, speaking, next, prev, replay, stop, pauseResume]);

  return {
    items,
    currentItemIdx,
    stepIdx,
    speaking,
    playbackBlocked,
    rate,
    setRate,
    addItem,
    enqueueItem,
    setHold,
    setIdleTick,
    beginJob,
    prefetch,
    speakNow,
    announce,
    unlockAudio,
    next,
    prev,
    replay,
    repeatQuestion,
    prevQuestion,
    stop,
    pauseResume,
  };
}

export function silentWav(seconds: number): Blob {
  const rate = 8000;
  const n = Math.floor(rate * seconds);
  const buf = new ArrayBuffer(44 + n * 2);
  const v = new DataView(buf);
  const w = (o: number, t: string) => { for (let i = 0; i < t.length; i++) v.setUint8(o + i, t.charCodeAt(i)); };
  w(0, "RIFF"); v.setUint32(4, 36 + n * 2, true); w(8, "WAVE"); w(12, "fmt ");
  v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
  v.setUint32(24, rate, true); v.setUint32(28, rate * 2, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true);
  w(36, "data"); v.setUint32(40, n * 2, true);
  return new Blob([buf], { type: "audio/wav" });
}
