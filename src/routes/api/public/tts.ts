import { createFileRoute } from "@tanstack/react-router";
import { spellNumbers } from "@/lib/spoken-numbers";
import { createHash, createHmac } from "crypto";
import { Mp3Encoder } from "@breezystack/lamejs";

// Server-side TTS proxy. Every provider has automatic backups; the browser can
// request DeepSeek first to use the owner's DeepSeek balance instead of credits.
// Returns audio/mpeg bytes so the Pi / browser can play through a real
// HTMLAudioElement — the only way audio keeps playing when the screen locks.

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

const TENCENT_HOST = "tts.tencentcloudapi.com";
const TENCENT_SERVICE = "tts";
const TENCENT_VERSION = "2019-08-23";
const TENCENT_REGION = process.env.TENCENT_REGION || "ap-guangzhou";

function sha256Hex(input: string | Buffer) {
  return createHash("sha256").update(input).digest("hex");
}

function hmacSha256(key: string | Buffer, msg: string | Buffer): Buffer {
  return createHmac("sha256", key).update(msg).digest();
}

function signTencentRequest(
  secretId: string,
  secretKey: string,
  payload: string,
  timestamp: number,
  date: string,
) {
  const method = "POST";
  const canonicalUri = "/";
  const canonicalQueryString = "";
  const canonicalHeaders = `content-type:application/json\nhost:${TENCENT_HOST}\n`;
  const signedHeaders = "content-type;host";
  const hashedPayload = sha256Hex(payload);

  const canonicalRequest =
    `${method}\n${canonicalUri}\n${canonicalQueryString}\n${canonicalHeaders}\n${signedHeaders}\n${hashedPayload}`;

  const credentialScope = `${date}/${TENCENT_SERVICE}/tc3_request`;
  const stringToSign =
    `TC3-HMAC-SHA256\n${timestamp}\n${credentialScope}\n${sha256Hex(canonicalRequest)}`;

  const secretDate = hmacSha256("TC3" + secretKey, date);
  const secretService = hmacSha256(secretDate, TENCENT_SERVICE);
  const secretSigning = hmacSha256(secretService, "tc3_request");
  const signature = hmacSha256(secretSigning, stringToSign).toString("hex");

  return `TC3-HMAC-SHA256 Credential=${secretId}/${credentialScope}, SignedHeaders=${signedHeaders}, Signature=${signature}`;
}

function tencentVoiceType(voice?: string | number): number {
  if (typeof voice === "number") return voice;
  const known: Record<string, number> = {
    sage: 1001,
    alloy: 1002,
    echo: 1002,
    fable: 1004,
    onyx: 1002,
    nova: 1003,
    shimmer: 1003,
  };
  return known[voice ?? ""] ?? 1001; // 1001 = clear English female
}

// Classroom dictation slowdown: answers are spoken this much slower than a
// client asks for, so every written step can be copied down. One knob for all
// three voice providers; the Pi's own AXON_SPEED setting sits on top of it.
const DICTATION_SLOWDOWN = 0.25;

function requestedSpeed(speed?: number): number {
  const s = Number(speed) || 0.9;
  return Math.min(1.5, Math.max(0.5, s - DICTATION_SLOWDOWN));
}

function openaiToTencentSpeed(speed?: number): number {
  // OpenAI speed is 0.5–1.5; Tencent Speed is -2 to 2.
  const s = requestedSpeed(speed);
  return Math.round(Math.min(2, Math.max(-2, (s - 1) * 4)) * 10) / 10;
}

async function tencentTts(text: string, voice: string | number | undefined, speed: number) {
  const secretId = process.env.TENCENT_SECRET_ID;
  const secretKey = process.env.TENCENT_SECRET_KEY;
  if (!secretId || !secretKey) {
    return { ok: false, status: 500, fallback: "local", hint: "Tencent credentials not configured" } as const;
  }

  const sessionId = `axon-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
  const payload = JSON.stringify({
    Text: text,
    SessionId: sessionId,
    ModelType: 1,
    VoiceType: tencentVoiceType(voice),
    Volume: 0,
    Speed: openaiToTencentSpeed(speed),
    Codec: "mp3",
    SampleRate: 16000,
  });

  const timestamp = Math.floor(Date.now() / 1000);
  const date = new Date(timestamp * 1000).toISOString().slice(0, 10);
  const authorization = signTencentRequest(secretId, secretKey, payload, timestamp, date);

  const res = await fetch(`https://${TENCENT_HOST}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Host: TENCENT_HOST,
      "X-TC-Action": "TextToVoice",
      "X-TC-Version": TENCENT_VERSION,
      "X-TC-Region": TENCENT_REGION,
      "X-TC-Timestamp": String(timestamp),
      Authorization: authorization,
    },
    body: payload,
  });

  const txt = await res.text().catch(() => "");
  let json: { Response?: { Audio?: string; Error?: { Code?: string; Message?: string } } } = {};
  try {
    json = JSON.parse(txt);
  } catch {
    // non-JSON error
  }

  if (!res.ok || json.Response?.Error) {
    const code = json.Response?.Error?.Code ?? `HTTP ${res.status}`;
    const msg = json.Response?.Error?.Message ?? txt.slice(0, 200);
    return {
      ok: false,
      status: res.ok ? 500 : res.status,
      fallback: "local",
      hint: `Tencent TTS error: ${code} — ${msg}`,
    } as const;
  }

  const audioB64 = json.Response?.Audio;
  if (!audioB64) {
    return { ok: false, status: 500, fallback: "local", hint: "Tencent returned no audio" } as const;
  }

  return { ok: true, audio: Buffer.from(audioB64, "base64") } as const;
}

async function openaiTts(text: string, voice: string, speed: number) {
  const key = process.env.OPENAI_API_KEY;
  if (!key) return { ok: false, status: 500, fallback: "local", hint: "OpenAI key not configured" } as const;

  const res = await fetch("https://api.openai.com/v1/audio/speech", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: "gpt-4o-mini-tts",
      input: text,
      voice: voice ?? "sage",
      speed: requestedSpeed(speed),
      response_format: "mp3",
      instructions:
        "Speak as a calm, patient tutor dictating math step by step on the phone. " +
        "Pause slightly between clauses. Keep a warm conversational tone. " +
        "Pronounce every math word fully so the listener can write it down.",
    }),
  });

  if (!res.ok) {
    const txt = await res.text().catch(() => "");
    return {
      ok: false,
      status: res.status,
      fallback: "local",
      hint: res.status === 402 ? "OpenAI voice unavailable (no credit). Use the device voice." : undefined,
      detail: txt.slice(0, 300),
    } as const;
  }

  const buf = Buffer.from(await res.arrayBuffer());
  return { ok: true, audio: buf } as const;
}

type PcmWav = { samples: Int16Array; sampleRate: number };

// DeepSeek streams a WAV with unknown (0xffffffff) RIFF/data lengths. Read the
// actual received bytes instead of trusting those placeholders, then encode MP3
// so the existing Pi player and the phone receive the same format as before.
export function decodePcmWav(bytes: Buffer): PcmWav {
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const tag = (at: number) => bytes.toString("ascii", at, at + 4);
  if (bytes.length < 44 || tag(0) !== "RIFF" || tag(8) !== "WAVE") throw new Error("DeepSeek returned invalid WAV audio");
  let sampleRate = 0;
  let channels = 0;
  let bits = 0;
  let format = 0;
  let dataAt = -1;
  let dataLength = 0;
  for (let at = 12; at + 8 <= bytes.length;) {
    const id = tag(at);
    const declared = view.getUint32(at + 4, true);
    const start = at + 8;
    const available = bytes.length - start;
    const length = declared === 0xffffffff ? available : Math.min(declared, available);
    if (id === "fmt " && length >= 16) {
      format = view.getUint16(start, true);
      channels = view.getUint16(start + 2, true);
      sampleRate = view.getUint32(start + 4, true);
      bits = view.getUint16(start + 14, true);
    } else if (id === "data") {
      dataAt = start;
      dataLength = length - (length % 2);
      break;
    }
    at = start + length + (length % 2);
  }
  if (format !== 1 || channels !== 1 || bits !== 16 || sampleRate < 8000 || dataAt < 0 || dataLength < 2) {
    throw new Error("DeepSeek returned empty or unsupported WAV audio");
  }
  const samples = new Int16Array(dataLength / 2);
  for (let i = 0; i < samples.length; i++) samples[i] = view.getInt16(dataAt + i * 2, true);
  return { samples, sampleRate };
}

export function pcmWavToMp3(bytes: Buffer): Buffer {
  const { samples, sampleRate } = decodePcmWav(bytes);
  const encoder = new Mp3Encoder(1, sampleRate, 128);
  const encoded: Buffer[] = [];
  for (let at = 0; at < samples.length; at += 1152) {
    const part = encoder.encodeBuffer(samples.subarray(at, at + 1152));
    if (part.length) encoded.push(Buffer.from(part.buffer, part.byteOffset, part.byteLength));
  }
  const tail = encoder.flush();
  if (tail.length) encoded.push(Buffer.from(tail.buffer, tail.byteOffset, tail.byteLength));
  if (!encoded.length) throw new Error("DeepSeek audio conversion failed");
  return Buffer.concat(encoded);
}

async function deepseekTts(text: string, voice: string | number | undefined) {
  const key = process.env.DEEPSEEK_API_KEY;
  if (!key) return { ok: false, status: 500, hint: "DeepSeek key not configured" } as const;
  try {
    const res = await fetch("https://api.deepseek.com/v1/tools/tts", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        // This voice reads digits in Chinese; numbers are sent as English words.
        text: spellNumbers(text),
        voice_id: voice === "tide" || voice === "onyx" || voice === "echo" ? "tide" : "stella",
        format: "wav",
        filter_markdown: false,
      }),
      signal: AbortSignal.timeout(45_000),
    });
    if (!res.ok) {
      const detail = (await res.text().catch(() => "")).slice(0, 300);
      return {
        ok: false,
        status: res.status,
        hint: res.status === 402 ? "DeepSeek voice unavailable (insufficient balance)." : `DeepSeek voice failed (${res.status}).`,
        detail,
      } as const;
    }
    const wav = Buffer.from(await res.arrayBuffer());
    return { ok: true, audio: pcmWavToMp3(wav) } as const;
  } catch (error) {
    return { ok: false, status: 502, hint: `DeepSeek voice failed: ${(error as Error).message.slice(0, 180)}` } as const;
  }
}

async function gatewayTts(text: string, voice: string, speed: number) {
  const key = process.env.LOVABLE_API_KEY;
  if (!key) {
    return { ok: false, status: 500, fallback: "local", hint: "No TTS credentials configured" } as const;
  }

  const res = await fetch("https://ai.gateway.lovable.dev/v1/audio/speech", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: "openai/gpt-4o-mini-tts",
      input: text,
      voice: voice ?? "sage",
      speed: requestedSpeed(speed),
      response_format: "mp3",
      stream_format: "audio",
      instructions:
        "Speak as a calm, patient tutor dictating math step by step on the phone. " +
        "Pause slightly between clauses. Keep a warm conversational tone. " +
        "Pronounce every math word fully so the listener can write it down.",
    }),
  });

  if (!res.ok) {
    const txt = await res.text().catch(() => "");
    return {
      ok: false,
      status: res.status,
      fallback: "local",
      hint: res.status === 402 ? "Hosted voice unavailable (no credit). Use the device voice." : undefined,
      detail: txt.slice(0, 300),
    } as const;
  }

  const buf = Buffer.from(await res.arrayBuffer());
  return { ok: true, audio: buf } as const;
}

// Long inputs make the voice models drop words ("skipping"). Every request is
// split into short pieces (one dictation line or sentence each), each piece is
// voiced on its own, and the MP3 pieces are joined back in order.
const PIECE_MAX = 260;
export function splitForVoice(text: string): string[] {
  const parts = text
    .replace(/\s*\n+\s*/g, "\n")
    .split(/(?<=[.!?])\s+|\n|(?<!Repeat |Repeat draw |draw )(?=\b(?:Repeat )?(?:draw )?line [a-z-]+:)/i)
    .map((p) => p.trim())
    .filter(Boolean);
  const out: string[] = [];
  for (const part of parts) {
    let rest = part;
    while (rest.length > PIECE_MAX) {
      const cut = Math.max(rest.lastIndexOf(", ", PIECE_MAX), rest.lastIndexOf(" equals ", PIECE_MAX));
      const at = cut > 80 ? cut + 1 : rest.lastIndexOf(" ", PIECE_MAX);
      out.push(rest.slice(0, at > 0 ? at : PIECE_MAX).trim());
      rest = rest.slice(at > 0 ? at : PIECE_MAX).trim();
    }
    if (rest) out.push(rest);
  }
  return out;
}

// The voice model reads "Label: text" like a script speaker tag and often
// drops the label ("Repeat line one:" vanished in 5 of 12 test runs; with a
// full stop instead of the colon it was spoken 11 of 11 times). So every
// "word: " becomes "word. " before voicing. Ratios like 2:3 have no space and
// stay as they are.
export function voiceText(piece: string): string {
  return piece.replace(/([A-Za-z0-9)\]])\s*:\s+/g, "$1. ").trim();
}

type Voiced = { ok: true; audio: Buffer } | { ok: false };

async function voicePieces(
  pieces: string[],
  one: (t: string) => Promise<Voiced>,
): Promise<Buffer | null> {
  const results: (Buffer | null)[] = new Array(pieces.length).fill(null);
  let next = 0;
  let failed = false;
  const worker = async () => {
    while (!failed && next < pieces.length) {
      const i = next++;
      const say = voiceText(pieces[i]!);
      const attempt = async (): Promise<Voiced> => {
        try { return await one(say); } catch { return { ok: false }; }
      };
      let r = await attempt();
      if (!r.ok) r = await attempt(); // one retry per piece
      if (!r.ok) { failed = true; return; }
      results[i] = r.audio;
    }
  };
  await Promise.all(Array.from({ length: Math.min(4, pieces.length) }, worker));
  if (failed || results.some((b) => !b)) return null;
  return joinWithPauses(pieces, results as Buffer[]);
}

type FrameInfo = { at: number; header: Uint8Array; rate: number; length: number; samples: number };

const BITRATES_V1 = [0, 32, 40, 48, 56, 64, 80, 96, 112, 128, 160, 192, 224, 256, 320];
const BITRATES_V2 = [0, 8, 16, 24, 32, 40, 48, 56, 64, 80, 96, 112, 128, 144, 160];

// First MPEG Layer III audio frame (skips an ID3 tag if present).
export function firstFrame(buf: Uint8Array): FrameInfo | null {
  let i = 0;
  if (buf[0] === 0x49 && buf[1] === 0x44 && buf[2] === 0x33 && buf.length > 10) {
    i = 10 + (((buf[6]! & 0x7f) << 21) | ((buf[7]! & 0x7f) << 14) | ((buf[8]! & 0x7f) << 7) | (buf[9]! & 0x7f));
  }
  for (; i + 3 < buf.length; i++) {
    if (buf[i] !== 0xff || (buf[i + 1]! & 0xe0) !== 0xe0) continue;
    const ver = (buf[i + 1]! >> 3) & 3; // 3 = MPEG1, 2 = MPEG2, 0 = MPEG2.5
    const layer = (buf[i + 1]! >> 1) & 3; // 1 = Layer III
    const bi = buf[i + 2]! >> 4;
    const idx = (buf[i + 2]! >> 2) & 3;
    if (ver === 1 || layer !== 1 || idx === 3 || bi === 0 || bi === 15) continue;
    const base = [44100, 48000, 32000][idx]!;
    const rate = ver === 3 ? base : ver === 2 ? base / 2 : base / 4;
    const kbps = (ver === 3 ? BITRATES_V1 : BITRATES_V2)[bi]!;
    const length = Math.floor(((ver === 3 ? 144000 : 72000) * kbps) / rate);
    return { at: i, header: buf.slice(i, i + 4), rate, length, samples: ver === 3 ? 1152 : 576 };
  }
  return null;
}

export function mp3SampleRate(buf: Uint8Array): number | null {
  return firstFrame(buf)?.rate ?? null;
}

// Silence built from the voice's own frame header: same MPEG version, sample
// rate, bitrate and channel mode, so the joined file is one uniform stream
// (players never see a format change, and duration estimates stay correct).
// Zero side info + zero main data decodes as digital silence.
export function silenceLike(audio: Uint8Array, seconds: number): Buffer | null {
  const f = firstFrame(audio);
  if (!f) return null;
  const header = Buffer.from(f.header);
  header[1] = header[1]! | 0x01; // no CRC
  header[2] = header[2]! & ~0x02; // no padding byte
  const frame = Buffer.alloc(f.length);
  header.copy(frame, 0);
  const count = Math.max(1, Math.round((seconds * f.rate) / f.samples));
  return Buffer.concat(Array.from({ length: count }, () => frame));
}

export const PAUSE_SECONDS = { lead: 1.3, short: 0.4, long: 0.65, tail: 0.4 } as const;

// A new dictation line (or its repeat) gets a longer pause before it; every
// other piece gets a short breath so its first syllable is never clipped.
const LINE_START = /^(?:repeat\s+)?(?:draw\s+)?line\b/i;
export function pauseBefore(piece: string, index: number): "short" | "long" {
  return index > 0 && LINE_START.test(piece) ? "long" : "short";
}

export function joinWithPauses(pieces: string[], audio: Buffer[]): Buffer {
  const first = audio[0];
  const lead = first ? silenceLike(first, PAUSE_SECONDS.lead) : null;
  const short = first ? silenceLike(first, PAUSE_SECONDS.short) : null;
  const long = first ? silenceLike(first, PAUSE_SECONDS.long) : null;
  const tail = first ? silenceLike(first, PAUSE_SECONDS.tail) : null;
  if (!lead || !short || !long || !tail) return Buffer.concat(audio);
  // Strip anything before each piece's first audio frame (ID3 tags etc.)
  // so only clean frames are joined.
  const clean = audio.map((a) => {
    const f = firstFrame(a);
    return f && f.at > 0 ? a.subarray(f.at) : a;
  });
  const out: Buffer[] = [];
  // Longer lead-in at the very start: Bluetooth earbuds and audio devices
  // take about a second to wake, which otherwise swallows the first words.
  out.push(lead);
  clean.forEach((a, i) => {
    if (i > 0) out.push(pauseBefore(pieces[i] ?? "", i) === "long" ? long : short);
    out.push(a);
  });
  out.push(tail);
  return Buffer.concat(out);
}

export const Route = createFileRoute("/api/public/tts")({
  server: {
    handlers: {
      OPTIONS: async () => new Response(null, { status: 204, headers: CORS }),

      POST: async ({ request }) => {
        try {
          const body = (await request.json().catch(() => ({}))) as {
            text?: string;
            voice?: string | number;
            speed?: number;
            provider?: "deepseek" | "lovable";
          };
          const text = (body.text ?? "").toString().slice(0, 20000);
          if (!text.trim()) {
            return new Response(
              JSON.stringify({ error: "text required" }),
              { status: 400, headers: { "Content-Type": "application/json", ...CORS } },
            );
          }

          const pieces = splitForVoice(text);
          const mp3 = (audio: Buffer, provider: string) =>
            new Response(new Uint8Array(audio), {
              status: 200,
              headers: {
                "Content-Type": "audio/mpeg",
                "Cache-Control": "public, max-age=86400",
                "X-Axon-Voice-Provider": provider,
                // DeepSeek has no speed setting. Phone players use this value;
                // other providers already rendered the requested speed.
                ...(provider === "deepseek" ? { "X-Axon-Playback-Rate": String(requestedSpeed(body.speed ?? 0.85)) } : {}),
                ...CORS,
              },
            });

          let deepseek: Awaited<ReturnType<typeof deepseekTts>> | undefined;
          const renderDeepseek = async () => {
            const audio = await voicePieces(pieces, async (t) => {
              const r = await deepseekTts(t, body.voice);
              if (!r.ok) deepseek = r;
              return r.ok ? { ok: true, audio: r.audio } : { ok: false };
            });
            if (audio) return mp3(audio, "deepseek");
            return null;
          };
          // Explicit phone preference uses the owner's DeepSeek balance first.
          if (body.provider === "deepseek") {
            const response = await renderDeepseek();
            if (response) return response;
          }

          // Direct Pi-output requests keep the speed-controlled Lovable default;
          // every phone player explicitly requests DeepSeek first.
          let gateway: Awaited<ReturnType<typeof gatewayTts>> | undefined;
          const gAudio = await voicePieces(pieces, async (t) => {
            const r = await gatewayTts(t, String(body.voice ?? "sage"), body.speed ?? 0.85);
            if (!r.ok) gateway = r;
            return r.ok ? { ok: true, audio: r.audio } : { ok: false };
          });
          if (gAudio) return mp3(gAudio, "lovable");

          // DeepSeek is the next automatic backup when not explicitly first.
          if (body.provider !== "deepseek") {
            const response = await renderDeepseek();
            if (response) return response;
          }

          // Tencent Cloud backup (your account, no Lovable credits).
          let tencent: Awaited<ReturnType<typeof tencentTts>> | undefined;
          const tAudio = await voicePieces(pieces, async (t) => {
            const r = await tencentTts(t, body.voice, body.speed ?? 0.85);
            if (!r.ok) tencent = r;
            return r.ok ? { ok: true, audio: r.audio } : { ok: false };
          });
          if (tAudio) return mp3(tAudio, "tencent");

          // Your own OpenAI account backup.
          let openai: Awaited<ReturnType<typeof openaiTts>> | undefined;
          const oAudio = await voicePieces(pieces, async (t) => {
            const r = await openaiTts(t, String(body.voice ?? "sage"), body.speed ?? 0.85);
            if (!r.ok) openai = r;
            return r.ok ? { ok: true, audio: r.audio } : { ok: false };
          });
          if (oAudio) return mp3(oAudio, "openai");

          // All failed — tell the client to fall back to its own voice.
          return new Response(
            JSON.stringify({
              error: "All TTS providers failed",
              fallback: "local",
              deepseekHint: deepseek && "hint" in deepseek ? deepseek.hint : undefined,
              tencentHint: tencent && "hint" in tencent ? tencent.hint : undefined,
              openaiHint: openai && "hint" in openai ? openai.hint : undefined,
              gatewayHint: gateway && "hint" in gateway ? gateway.hint : undefined,
            }),
            { status: 502, headers: { "Content-Type": "application/json", ...CORS } },
          );
        } catch (e) {
          return new Response(
            JSON.stringify({ error: (e as Error).message, fallback: "local" }),
            { status: 500, headers: { "Content-Type": "application/json", ...CORS } },
          );
        }
      },
    },
  },
});
