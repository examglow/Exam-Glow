import { describe, it, expect } from "bun:test";
import { PHYSICAL_EDUCATION } from "../lib/notes/physical-education";

describe("Cambridge IGCSE Physical Education (0413) 2027-2028 Syllabus Notes", () => {
  it("should have correct subject metadata", () => {
    expect(PHYSICAL_EDUCATION.id).toBe("physical-education");
    expect(PHYSICAL_EDUCATION.code).toBe("0413");
    expect(PHYSICAL_EDUCATION.chapters.length).toBe(5);
  });

  it("should have all syllabus chapters numbered 1 to 5 in sequence", () => {
    PHYSICAL_EDUCATION.chapters.forEach((ch, idx) => {
      expect(ch.number).toBe(idx + 1);
      expect(ch.title.length).toBeGreaterThan(5);
      expect(ch.intro.length).toBeGreaterThan(20);
      expect(ch.subheadings.length).toBeGreaterThanOrEqual(1);
    });
  });

  it("should be strictly text-only with NO figures or image links", () => {
    PHYSICAL_EDUCATION.chapters.forEach((ch) => {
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
    PHYSICAL_EDUCATION.chapters.forEach((ch) => {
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
