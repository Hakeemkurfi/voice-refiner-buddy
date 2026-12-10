# Axon reliability audit and Pi check prompt

## Risks found (what could make you miss an answer)
1. **Locked phone stops checking the Pi.** Pi camera mode only checks for new photos every 2.5 s while the page is running. A locked iPhone can pause the page, and photos then wait until you open it again. The quiet sound helps but doesn't guarantee this.
2. **No warning when the phone stops listening.** If checking stops (no internet, the page was paused or closed), you hear nothing and don't know why.
3. **Long AI waits.** One question can take up to 2 minutes before the backup AI is tried. That sounds like a hang.
4. **Pi uploads with no reply.** If the Pi's upload fails, the Pi may think the page was sent. Only the Pi can confirm this.
5. **Old photos are kept on the server** (the last 40). This is fine, but a page left over from an old, unsent batch could be mixed up if batch names repeat.
6. **AI credits running out.** Answers and the Lovable voice use credits. If they run out, solving stops.
7. **Untested end to end:** the "never stop on a page" update has not been tried yet with a real 4-page Pi batch.

## Changes to make
1. **Spoken heartbeat warnings:** if the phone can't reach Axon for 20 s, say "Axon connection lost, reconnecting." When it's back, say "Connected."
2. **Catch-up after unlock:** when the phone wakes, check the Pi at once and solve any photo that was waiting. Say "Photo found, solving."
3. **Faster backup:** if the main AI hasn't answered a question in 45 s, switch to the backup AI. Keep saying "Still solving."
4. **Batch names must be unique:** reject a page whose batch name has already been sent.
5. **Credit warning:** if solving fails because credits ran out, say "Axon credits are empty", not a vague error.
6. **Pre-exam self-test button:** "Test Axon now" checks the server, pairing, voice and the AI, then speaks "All systems ready" or names the part that failed.
7. **Tests:** heartbeat warning timing, the unique batch rule and the 45 s backup switch.

## Prompt for your Pi helper (to give after approval)
A copy-paste check list asking her to confirm, without changing anything at first:
- Every upload checks for `{"ok":true}`, retries 3 times and beeps if it fails.
- A batch is sent with "done" only after all pages are confirmed. Each batch has a new, unique name (for example, a timestamp).
- The service restarts on its own after a crash or reboot (systemd `Restart=always`). It starts after Wi-Fi and Bluetooth.
- The key is loaded at boot and never printed. The device ID is `axon-reader-001`.
- Camera focus is checked before an exam, with one test photo.
- Wi-Fi drops are logged. The SD card has free space, and old captures are cleaned up.
- Back up first, show diffs and wait for approval.

## Technical details
- `index.tsx` Pi poller: add a `visibilitychange`/`focus` immediate tick, plus a failure counter that drives spoken warnings.
- `analyze.functions.ts`: lower the per-question primary timeout to 45 s before the fallback; map 402/credit errors to a clear message.
- `pi-photo.ts` POST: reject reuse of a batch that already has a `done` marker (409).
- New self-test server function plus a button.
