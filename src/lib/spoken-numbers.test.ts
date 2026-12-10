import { describe, expect, it } from "bun:test";
import { spellNumbers } from "./spoken-numbers";

describe("numbers are spoken in English, never as Chinese digits", () => {
  it("says page numbers in English words", () => {
    expect(spellNumbers("Page 1 could not be read. Moving to page 2.")).toBe("Page one could not be read. Moving to page two.");
  });
  it("says decimals digit by digit after point", () => {
    expect(spellNumbers("e equals 1.602 times ten")).toBe("e equals one point six zero two times ten");
  });
  it("says whole numbers fully", () => {
    expect(spellNumbers("In 1909 there were 45 and 1,000 and 118")).toBe("In one thousand nine hundred and nine there were forty-five and one thousand and one hundred and eighteen");
  });
  it("separates numbers glued to letters", () => {
    expect(spellNumbers("2x plus x2")).toBe("two x plus x two");
  });
  it("says ordinals", () => {
    expect(spellNumbers("the 1st and 3rd and 20th line")).toBe("the first and third and twentieth line");
  });
  it("leaves text without digits unchanged", () => {
    expect(spellNumbers("Repeat. x equals two.")).toBe("Repeat. x equals two.");
  });
});
