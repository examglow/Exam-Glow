import { describe, it, expect } from "bun:test";
import { PSYCHOLOGY } from "../lib/notes/psychology";

describe("Cambridge IGCSE Psychology (0266) 2027-2029 Syllabus Notes", () => {
  it("should have correct subject metadata", () => {
    expect(PSYCHOLOGY.id).toBe("psychology");
    expect(PSYCHOLOGY.code).toBe("0266");
    expect(PSYCHOLOGY.chapters.length).toBe(7);
  });

  it("should have all syllabus chapters numbered 1 to 7 in sequence", () => {
    PSYCHOLOGY.chapters.forEach((ch, idx) => {
      expect(ch.number).toBe(idx + 1);
      expect(ch.title.length).toBeGreaterThan(5);
      expect(ch.intro.length).toBeGreaterThan(20);
      expect(ch.subheadings.length).toBeGreaterThanOrEqual(1);
    });
  });

  it("should be strictly text-only with NO figures or image links", () => {
    PSYCHOLOGY.chapters.forEach((ch) => {
      ch.subheadings.forEach((sub) => {
        expect((sub as any).figure).toBeUndefined();
        expect(sub.body).not.toContain("/diagrams/");
        expect(sub.body).not.toContain(".svg");
        expect(sub.body).not.toContain(".png");
        expect(sub.body).not.toContain(".jpg");
        expect(sub.body).not.toContain(".webp");
      });
    });
  });

  it("every subheading must have rich academic examinerTips, commonMistakes, and recap", () => {
    PSYCHOLOGY.chapters.forEach((ch) => {
      ch.subheadings.forEach((sub) => {
        expect(sub.examinerTips).toBeDefined();
        expect(sub.examinerTips!.length).toBeGreaterThanOrEqual(1);
        sub.examinerTips!.forEach((tip) => expect(tip.length).toBeGreaterThan(15));

        expect(sub.commonMistakes).toBeDefined();
        expect(sub.commonMistakes!.length).toBeGreaterThanOrEqual(1);
        sub.commonMistakes!.forEach((m) => expect(m.length).toBeGreaterThan(15));

        expect(sub.recap).toBeDefined();
        expect(sub.recap!.length).toBeGreaterThanOrEqual(1);
        sub.recap!.forEach((r) => expect(r.length).toBeGreaterThan(15));
      });
    });
  });
});
