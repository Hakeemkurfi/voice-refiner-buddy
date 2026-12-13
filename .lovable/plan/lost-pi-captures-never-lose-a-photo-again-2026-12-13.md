# Lost Pi captures: never lose a photo again

## What the records show
- Axon's server received Pi photos at 13:04, 13:16, 13:30, 13:41 and 14:01 (your time), and solved every one.
- Between 13:41 and 14:01 **no photo from the Pi reached Axon at all**. The three "lost" captures never left the Pi successfully, so nothing was lost on the phone or on Axon's side. The 14:01 photo was the first to get through.
- So the problem is the Pi's own internet connection or its upload giving up, not your phone. The "Can't reach Axon" on the phone at the same time suggests the Wi-Fi/hotspot both devices use was weak right then.

## Fix
1. **Pi outbox (for your Pi's AI):** every capture is saved to a folder on the Pi first, then sent. If sending fails, the Pi keeps retrying (every 5 s, then every 15 s) until Axon confirms it, even after a reboot. Photos are deleted only after Axon says "ok". The Pi beeps/says "Photo saved, waiting for internet" and "Photo sent" so you know.
2. **Pi heartbeat:** the Pi tells Axon "I'm alive, N photos waiting" every 20 s. Axon records it.
3. **Phone shows the Pi's state:** "Pi online, 0 photos waiting" or "Pi has 2 photos waiting to send (Pi offline since 13:42)". Then you know at once it's the Pi's network, not Axon.

## Technical details
- New public route `/api/public/pi-heartbeat` (device id + Pi key, same check as pi-photo) updating `pi_devices.last_seen_at`, `pending_uploads`.
- Migration: add those two columns.
- `/api/public/pi-job` GET returns them; `index.tsx` shows the line in the Pi camera status.
- Update `public/pi/RELIABILITY_AUDIT.md` with a copy-paste prompt for the Pi's AI describing the outbox, retry schedule, ok:true confirmation, duplicate-safe resend, and heartbeat.
