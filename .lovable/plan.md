# Never stop on a page: finish every page, always repeat answer lines

## What went wrong (found in the code)
- Page 2 was received fine. Axon then asks the AI to list the questions on that page. The AI sent back a reply with no question list, and Axon rejected it with the error you saw ("expected array, received undefined").
- That one error stopped the **whole batch**. Pages 3 and 4 were never tried, and the "Retry" button appeared instead. This breaks your rule.
- Lines only get repeated when the AI labels them "Line one:", "Line two:" and so on. When it writes a line without a label, Axon has nothing to repeat, so you hear it only once.

## Changes
1. **A page never blocks the batch.**
   - If the question list for a page comes back empty or malformed, try again, first with the same AI and then with the backup AI. Make up to 3 attempts.
   - If the page still can't be read, say "Page 2 could not be read. Please retake it. Moving to page 3." and carry on with the next page.
2. **A question never blocks the batch either.** If one question fails after its retries, say "Question 3 could not be solved. Moving on." and solve the next one. Nothing stops until every page is done.
3. **Always repeat every answer line twice**, labelled or not. Each working line is spoken and then repeated. Titles like "Question 2" and the "Page N" announcements are not repeated.
4. **No extra comments:** strengthen the answer rule so only the answer lines are spoken, with no intro, remarks or closing comments.
5. **Unchanged:** the quiet sound while solving, page-by-page order, "latest batch wins", Pi capture, the pen codes and the voice speed all stay as they are.
6. **Final message** names any skipped pages or questions, so you know what to retake.

## Tests (kept in the project)
- 4-page batch where page 2 returns a bad reply: pages 1, 3 and 4 are all solved, and page 2 is announced as skipped.
- A question that fails moves on to the next question.
- An unlabelled answer line is still repeated twice; titles are not.
- The existing 45 checks still pass.

## Technical details
- `inventoryPhotoQuestions`: treat a missing or invalid `questions` value as a retryable failure, fall back from DeepSeek to Gemini and then the gateway, and return `{questions: []}` with a `failed` flag instead of throwing a Zod error.
- `runPhotoBatch`: wrap each page inventory and each question solve in per-item try/catch with announced skips. Remove the stop-the-batch path for these cases; keep `batchFailed` only for a real total failure.
- `repeatDictationLines`: repeat any non-title working line, not only lines labelled "Line N:"; unit tests in `math-dictation.test.ts`.
