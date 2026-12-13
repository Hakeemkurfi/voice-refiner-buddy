# Connection warnings, drawing questions, and corrections list

## What the records show
- Axon's server answered every check from your phone today. The only failures were checks your phone started and then dropped before the reply arrived (at 05:47:15, 05:48:42, 05:51:03). That happens when the phone's signal drops for a moment or the phone is locked or switching networks. Axon's server never went down.
- Your latest phasor question ("Draw the phasor graph") did get Draw lines. An earlier one ("find the equivalent resistance", circuit redrawn as b) skipped the redrawing. Nothing checks that a "draw" question actually got drawing directions.

## 1. Connection warning: say the real reason, fix itself, no refresh
- The phone will tell apart three cases and show the right message: "Your phone is offline", "Weak signal, still trying", or "Axon's server had a problem". The spoken "connection lost" is only for a real outage of more than a minute.
- When the phone comes back online or is unlocked, Axon checks immediately and continues the answers where they stopped, so you never need to refresh.
- If the answer follower stopped, it restarts itself automatically.
- A small "Connection log" under the status will list the last few dropped checks with time and reason, so we can see if it is your network.

## 2. "Draw" questions always get drawing directions
- If a question says draw, sketch, graph, plot, diagram, redraw, or phasor diagram, the answer must contain Draw lines (physical directions, like start at the top left, move right...).
- If the answer comes back without them, Axon solves that question once more insisting on the drawing; the drawing comes before the calculation.
- The same rule applies on the server, on the phone fallback, and single photos.

## 3. Corrections list for your teacher
- I will give you the list of pages where the printed answer is wrong, in chat, in plain words (page, what is printed, what is correct). Already found: pages 11(b), 14, 28–29, 30, 31, 48–49, 58, 64–65, 66–67, 72, 73 and 77, 76, 78–79, 87–88.

## Technical details
- `src/lib/reliability.ts`: classify failures (`navigator.onLine` false, aborted/timeout, HTTP 5xx); tests per case.
- `src/routes/index.tsx` and `pi-phone-player.tsx`: `online` and `visibilitychange` listeners trigger an immediate poll; follower watchdog restarts the loop; keep last 10 failures for the log.
- `src/lib/math-dictation.ts`: `needsDrawing(question)` and `hasDrawLines(steps)` with tests; `pi-job.server.ts` and `analyze.functions.ts` re-solve once with a drawing-required instruction when missing.
