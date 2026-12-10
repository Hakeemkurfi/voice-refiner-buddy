# Question names, Previous button, connection warning

## 1. Say the question name before each answer
Right now each answer's name ("Page 1, Question 2b") is only shown on screen and never spoken, so you hear the working start straight away.
- Every answer starts with its name spoken once, for example "Question one b." or "Page two, question three." (numbers in English words, as now).
- Whole-page notes say "Page two." before the dictation.
- Nothing else is added: no introduction, no closing remarks. Lines still repeat twice.

## 2. Make Previous really go back
Today the ◀ button (ring, earbuds, lock screen) jumps back 10 seconds inside the current line instead of going to the earlier answer, which is why it felt like it went forward or did nothing. Next also did nothing once the last answer had finished.
- ◀ once: start the current answer again from its name.
- ◀ twice quickly (or ◀ within 3 seconds of an answer starting): go to the previous answer.
- ▶ after everything has finished: replay from the last answer instead of doing nothing; ▶ during an answer goes to the next answer as now.
- Same behaviour on the Pi buttons, ring, earbuds and lock screen.

## 3. "Can't reach Axon" right after sending, and "connection lost"
First step: check the server and phone records for your latest batches to see exactly which checks failed and why (slow reply, a check cut off while the phone was locked, or a real drop). Then:
- The warning text is cleared as soon as one check succeeds, so it can't stay on screen after Axon is answering.
- A check that was only paused by the locked phone is not counted as a failure.
- Spoken "connection lost" only after a real outage (unchanged one-minute rule), and "Connected" when it comes back.
- After reconnecting, playing continues exactly where it stopped: answers already heard are not repeated and none are skipped (confirmed by a test).

## Checks
- Tests for: question name spoken first, Previous/Next targets, warning cleared after success, resume after reconnect without repeats.
- Real run with a temporary test device: 2-page batch, confirm each answer starts with its name, then remove the device.

## Technical details
- `itemSpeech` in `src/lib/pi-job.ts` prepends a spoken label step (via `spellNumbers`) for question and whole-page items; not repeated by `repeatDictationSteps`.
- `use-tts-queue.ts`: `prev` becomes question-level (restart / previous item using `previousTarget`-style 3 s rule); `next` at end replays last item. Index.tsx Pi command mapping and media session bindings updated.
- `index.tsx` follower: reset `setPiInfo` on success; ignore failures where elapsed wall time far exceeds the fetch timeout (sleep), in `src/lib/reliability.ts` with tests.
