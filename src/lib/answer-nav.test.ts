import { describe, expect, it } from "bun:test";
import { nextAnswer, previousAnswer, withSpokenLabel } from "./answer-nav";

const items = [
  { title: "Solving", steps: ["Solving in progress."] },
  { title: "Page 1, Question 1a", steps: ["x = 2"] },
  { title: "Page 2", steps: ["Page 1 is finished. Next, page 2 of 2."] },
  { title: "Page 2, Question 2", steps: ["y = 3"] },
];

describe("spoken question names", () => {
  it("starts each answer with its name", () => {
    expect(withSpokenLabel("Question 1b", ["Line one", "Line one"])).toEqual(["Question 1b.", "Line one", "Line one"]);
  });
  it("does not say the name twice", () => {
    expect(withSpokenLabel("Question 2", ["Question 2. x = 1"])).toEqual(["Question 2. x = 1"]);
  });
});

describe("previous and next buttons", () => {
  it("previous restarts the current answer when it has played a while", () => {
    expect(previousAnswer(items, 3, 10_000)).toBe(3);
  });
  it("previous right after an answer starts goes to the earlier answer", () => {
    expect(previousAnswer(items, 3, 1_000)).toBe(1);
  });
  it("previous on a status line goes to the answer before it", () => {
    expect(previousAnswer(items, 2, 500)).toBe(1);
  });
  it("next goes to the following answer, skipping status lines", () => {
    expect(nextAnswer(items, 1)).toBe(3);
  });
  it("next after the last answer replays the last answer", () => {
    expect(nextAnswer(items, 3)).toBe(3);
  });
});
