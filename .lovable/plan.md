# Shape-based circuit drawings + duplicate-safe Pi photos

## 1. Draw circuits from shapes you know
New drawing style for every circuit (live answers and the exam pack):
- Start with the overall shape: "Draw a rectangle, about twice as wide as tall." Two loops become "two rectangles side by side sharing the middle line", a bridge becomes "a diamond", and so on.
- Then place each part on a named side and position of that shape: "top line, near the right end", "left vertical line, at its centre", "bottom line, a third of the way from the left".
- Each part uses one fixed symbol, said the same way every time:
  - resistor: small box drawn over the line (or zigzag), label R1 = 4 Ω beside it
  - voltage source: small circle on the line, + on the named side, value written next to it
  - current source: small circle with an arrow inside pointing the named way
  - dependent source: small diamond
  - open terminals: "leave a gap in the line and write a and b at the two ends"
  - switch, capacitor, inductor: gap with a slanted line / two short parallel lines / a row of small bumps
- Finish with arrows and labels: current direction, voltage polarity (+ / −), node letters at the corners.
- Never use "from the tip of U2"-style directions.

Example of how it will sound: "Draw line one: Draw a rectangle. Draw line two: On the left vertical line, at its centre, draw a small circle; plus at the top; write U S equals five volts. Draw line three: On the top line, at its centre, draw a small box; write R one equals two ohms; draw an arrow to the right above it, label i…"

Applies to: Axon's solving rules (phone and Pi), the "drawing required" rule, and the drawing directions in all 79 drawing parts of the checked exam pack, which get rewritten in this style and re-indexed. Circuit values and answers stay unchanged; tests confirm this.

## 2. Answer for the Pi's AI: duplicate-safe uploads
Today Axon has no photo ID: resending a single photo or a batch page it already accepted makes a second copy (and a single photo would be solved twice). A finished "send" is already safe to repeat.

Add:
- The Pi sends a header `X-Axon-Photo-Id` (its own unique ID, e.g. a UUID made when the photo is taken, kept in its outbox).
- Axon stores it; if the same device sends the same ID again, it replies `{ok:true, id, duplicate:true}` without storing or solving again. Every success reply includes the ID so the Pi can mark it sent.
- Without the header, behaviour is unchanged (old Pi code keeps working).
- Update the Pi guide with the exact contract, plus a short ready-to-paste answer for the Pi's AI (endpoint, headers, replies 200/duplicate/409/401/5xx and which to retry).

## Technical details
- Migration: `pi_photos.client_id text` nullable + unique index `(device_id, client_id)`.
- `pi-photo.ts`: validate header (`^[A-Za-z0-9_-]{8,64}$`), lookup before upload, insert with client_id; on unique-violation race return duplicate. Test in `reliability`/new test for the rule.
- `math-dictation.ts` CIRCUITS + `DRAWING_REQUIRED` rewritten to shape-first wording; script rewrites pack Draw lines, re-index chunks, rerun circuit-exam tests.
