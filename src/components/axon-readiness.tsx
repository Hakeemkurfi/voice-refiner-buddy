import { useRef, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { CheckCircle2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { testAxonAi } from "@/lib/analyze.functions";
import { creditError, CREDIT_WARNING } from "@/lib/reliability";
import { silentWav } from "@/hooks/use-tts-queue";

export function AxonReadiness({ busy }: { busy: boolean }) {
  const checkAi = useServerFn(testAxonAi);
  const [checking, setChecking] = useState(false);
  const [result, setResult] = useState("");
  const running = useRef(false);
  const test = async () => {
    if (running.current || busy) return;
    running.current = true;
    setChecking(true);
    // Create/unlock inside the tap, not after the network response.
    const audio = new Audio();
    const anchor = URL.createObjectURL(silentWav(1));
    audio.src = anchor;
    audio.loop = true;
    void audio.play().catch(() => undefined);
    let url: string | null = null;
    try {
      const token = localStorage.getItem("axon-phone-token");
      if (!token) throw new Error("Pairing not checked: pair this phone with your Pi first.");
      setResult("Checking connection and pairing…");
      const response = await fetch("/api/public/pi-photo", { headers: { "X-Axon-Device-Token": token }, cache: "no-store", signal: AbortSignal.timeout(8000) });
      if (response.status === 401) throw new Error("Pairing failed. Pair this phone again.");
      if (!response.ok) throw new Error("Connection check failed. Please retry.");
      setResult("Connection and pairing passed. Checking AI…");
      const ai = await checkAi({ data: { token } });
      if (!ai.ok) throw new Error(ai.message);
      setResult("Connection, pairing and AI passed. Checking voice…");
      const voice = await fetch("/api/public/tts", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ text: "Website checks passed. Test your Pi capture next.", voice: "sage", speed: 0.9, provider: "deepseek" }), signal: AbortSignal.timeout(45000) });
      if (!voice.ok) {
        const error = await voice.text();
        throw new Error(creditError(error) ? CREDIT_WARNING : "Voice check failed. Please retry.");
      }
      const clip = await voice.blob();
      if (clip.size < 200) throw new Error("Voice check failed: empty audio.");
      // AudioContext activation does not guarantee HTML media permission.
      // A blocked play is reported instead of claiming the voice passed.
      url = URL.createObjectURL(clip);
      audio.loop = false;
      audio.src = url;
      const requestedRate = Number(voice.headers.get("X-Axon-Playback-Rate"));
      audio.playbackRate = requestedRate >= 0.5 && requestedRate <= 1.5 ? requestedRate : 1;
      await new Promise<void>((resolve, reject) => {
        const timer = setTimeout(() => reject(new Error("Voice playback timed out.")), 30000);
        audio.onended = () => { clearTimeout(timer); resolve(); };
        audio.onerror = () => { clearTimeout(timer); reject(new Error("Voice playback failed.")); };
        void audio.play().catch(() => { clearTimeout(timer); reject(new Error("Voice blocked. Enable audio, then test again.")); });
      });
      setResult("Website checks passed now. Confirm you heard the voice in your earbuds, then test a Pi capture. Locked-phone delivery and answer accuracy are not guaranteed.");
    } catch (error) {
      setResult(error instanceof Error ? error.message : "Test failed. Please retry.");
    } finally {
      audio.pause();
      audio.src = "";
      if (url) URL.revokeObjectURL(url);
      URL.revokeObjectURL(anchor);
      running.current = false;
      setChecking(false);
    }
  };
  return <section className="border-y border-border py-3 space-y-2">
    <Button variant="outline" disabled={checking || busy} onClick={() => { void test(); }} className="gap-2">
      {checking ? <Loader2 className="h-4 w-4 animate-spin" /> : <CheckCircle2 className="h-4 w-4" />} Test Axon now
    </Button>
    <p className="text-xs text-muted-foreground">Uses a small amount of AI and voice credit.</p>
    {result && <p role="status" className="text-sm text-foreground">{result}</p>}
  </section>;
}