# Axon reliability: inspection prompt for the installed Pi assistant

Copy the following request to the assistant with access to your Pi. This is an inspection first, not permission to change the working installation.

## Website audit results

- **Passed:** a separate paired test device uploaded four original JPEG pages. The phone produced four answers, with all four question titles visible and no runtime errors. This was not your physical Pi or iPhone.
- **Passed:** connection, pairing, a real AI answer and complete voice playback through **Test Axon now** in the browser.
- **Passed:** downloaded original JPEG bytes matched the uploaded bytes exactly. A repeated send returned success without a second completion marker. An extra page after sending returned 409.
- **Passed:** simulated photo-check failures triggered the 20-second warning through the voice path; resuming checks on focus triggered the recovery announcement. The mobile view had no horizontal overflow.
- **Passed:** 55 automatic checks covering repetition, batch progress, retries, navigation, voice joining and the new reliability rules. Current preview build reports success.
- **Still needs your Pi assistant:** physical camera focus, controller behavior, service restart, power/SD-card health, actual network drops and locked-iPhone delivery. No website check can certify these remotely.
- **Confirmed remaining risks:** the server accepts the Pi's declared completed page count without verifying all page numbers first; repeated page uploads can produce multiple stored versions; retention counts stored rows rather than completed batches. The Pi must serialize uploads, avoid duplicate page versions and verify every page before sending. Further website changes for these require a separate reviewed plan, not an untested rewrite of the working flow.

## Prompt

You are the Pi-side assistant. Lovable maintains the Axon website. Inspect the actual installation and report evidence before proposing edits. Do not replace `boot.py → main.py` or install the standalone `public/pi/axon.py` over it. Preserve the working camera, Bluetooth startup, Piper settings, speech speed, device ID, private key, and UP/LEFT/RIGHT mappings.

1. Identify the real installation directory, service name, service user, settings source and installed capture/upload functions. Before any approved edit, make a readable full backup, record checksums, and give a restoration command. Never print, copy into chat, or commit keys, tokens or protected settings.
2. Confirm Pi-camera mode only captures and uploads the original JPEG, byte for byte. It must not call the solver or play answer audio on the Pi. Do not change camera tuning. Take a focus test and compare dimensions, byte count and SHA-256 before upload with the file downloaded on the paired phone.
3. Keep `POST https://axondynamics.lovable.app/api/public/pi-photo?device_id=<existing-device-id>` with `Content-Type: image/jpeg` and `X-Axon-Pi-Key` loaded from protected settings. Confirm HTTP success AND JSON `ok:true`; never beep success merely because a request returned. Use bounded connect/read timeouts and three attempts for transient failures. Authentication failures must produce a safe local failure indication, not endless retries. Do not log private headers.
4. PLAY/PAUSE remains single capture when no batch is active, and send when a batch is active. DOWN adds a page. UP/LEFT/RIGHT stay unchanged. Use a new unpredictable/unique batch name per set, at most 40 letters/digits/hyphen/underscore. Pages are 1–20. Send each JPEG with `batch` and `page`. Only after every upload is acknowledged, send an empty POST with `batch` and `done=<page count>`. Clear the batch only after `ok:true` and the expected count. An identical done retry may return `duplicate:true`; treat that as success. A 409 means the batch was already sent: never append to or reuse it. Keep failed local originals available for explicit retry.
5. Inspect, do not blindly change, restart-on-crash/reboot policy, network readiness, Bluetooth ordering, service environment loading and crash logs. Explain whether `Restart=always` or `Restart=on-failure` suits the actual service. Network ordering alone does not prove internet access. Confirm capture/upload failure cannot kill the controller loop. Check free disk space, power/undervoltage, temperature, SD-card errors and a safe policy for old captures. Never delete pending originals.
6. Test a single page; a four-page batch; failed upload; lost confirmation and retry; Wi-Fi drop/recovery; reboot; and a newer two-page confirmed batch replacing a four-page batch still processing. Individual uploads must not interrupt the old answer. Record timestamps, page counts, safe status codes and what the owner hears. Test short/long presses independently, including repeat-current and previous-question.
7. Ask the owner to run **Test Axon now** with Safari open and confirm the clip is heard through the phone-connected earbuds. Then capture one page, then four pages. Verify every page/question either has its answer or an explicit skip; compare the original questions with the answers and check worked lines repeat twice. Repeat with the iPhone locked. If Safari is suspended, delivery/commands may wait until unlock; do not claim guaranteed locked-phone operation.

Return: PASS/FAIL/NOT TESTED for each item, safe evidence, actual paths/service name, blockers and proposed minimal diffs. Wait for owner approval before edits. Keep the existing Pi-output fallback available.

## Known limits and audit observations

- Photo polling runs in the phone page; iOS can suspend it. An active audio session does not guarantee network polling. A suspended page cannot speak a connection warning until it resumes.
- Website checks verify a moment in time, not camera focus, earbud sound, future credits, full textbook accuracy or unattended reliability.
- Primary DeepSeek vision/reasoning stages have a 45-second deadline each before fallback. Additional retrieval and backup stages can take longer; this is not a 45-second limit for the entire job.
- Completed-batch protection uses retained completion markers. Use unique batch names even after old captures are removed. Check-then-write is not an atomic lock against concurrent Pi uploads; serialize upload/send on the Pi.
- Keep a human-readable copy of questions and an independent way to verify important answers. Do not depend on AI as the only source for high-stakes academic work.
- Existing scan results reported no findings, but no recent deep scan was available during this audit. Run a deep scan from the Security tab; this audit does not establish that the app is secure.
## Prompt for the Pi's AI: never lose a capture (outbox + heartbeat)

Copy this to the AI that manages the Pi:

> Change the capture upload so no photo is ever lost when Wi-Fi drops.
> 1. On every capture (single or batch page), first write the JPEG to `/home/pi/axon-outbox/<unix-ms>__<batch-or-single>__<page>.jpg` (and a `done__<batch>__<count>` marker file for a batch Send), fsync, then beep "saved".
> 2. A background uploader sends outbox files oldest first, keeping the same `batch` and `page` query values, to `POST https://axondynamics.lovable.app/api/public/pi-photo?device_id=$AXON_DEVICE_ID[&batch=B&page=N | &done=COUNT]` with `X-Axon-Pi-Key`. Use connect timeout 10 s, read timeout 60 s.
> 3. Delete a file only when the reply is HTTP 200 with JSON `ok:true`, or HTTP 409 / `duplicate:true` (already accepted). On any other failure, keep it and retry: every 5 s for the first minute, then every 15 s, forever, also after reboot (start the uploader from systemd).
> 4. Never send a `done` marker before every page of that batch has been accepted.
> 5. Say "Photo saved, waiting for internet" once when an upload fails, and "Photo sent" when it is accepted.
> 6. Every 20 s, send `POST https://axondynamics.lovable.app/api/public/pi-heartbeat?device_id=$AXON_DEVICE_ID` with `X-Axon-Pi-Key` and JSON `{"pending": <number of files in the outbox>}`. Ignore its failures (it is retried next time).
> 7. Never log the Pi key. Report back: outbox path, systemd unit name, and a test where Wi-Fi is turned off, 2 photos are captured, Wi-Fi is turned back on and both arrive.

## Answer for the Pi's AI: server duplicate handling (photo IDs)

Yes, the website now supports idempotent uploads.

- Endpoint: `POST https://axondynamics.lovable.app/api/public/pi-photo?device_id=<id>[&batch=<B>&page=<N>]`, body = JPEG, headers `X-Axon-Pi-Key`, `Content-Type: image/jpeg`, and **`X-Axon-Photo-Id: <stable unique id>`** (8–64 chars of `A-Z a-z 0-9 - _`; use a UUID created at capture time and stored in the SQLite outbox row).
- First accepted upload: `200 {"ok":true,"photo_id":<server id>,"client_id":"<your id>","bytes":n}` → mark the row sent.
- Same device + same `X-Axon-Photo-Id` again: `200 {"ok":true,"photo_id":<server id>,"client_id":"<your id>","duplicate":true}` → nothing stored or solved again; mark sent.
- Batch finish (`&batch=B&done=<count>`, empty body): repeating the same count returns `{"ok":true,"duplicate":true}`; a different count returns 409 → use a new batch name.
- Retry: timeouts, network errors, 5xx. Do not retry blindly: 400 (fix request), 401 (key/device wrong; signal locally), 409.
- Only mark sent when HTTP 200 AND `ok:true`. Without the header the old behaviour remains (a resend would make a copy).
- Send pages of a batch, all confirmed, before sending `done`.
