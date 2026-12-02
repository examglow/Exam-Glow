import { describe, it, expect } from "bun:test";
import { TURKISH } from "../lib/notes/turkish";

describe("Cambridge IGCSE First Language Turkish (0513)", () => {
  it("should have correct metadata and 6 sequential chapters", () => {
    expect(TURKISH.id).toBe("turkish");
    expect(TURKISH.code).toBe("0513");
    expect(TURKISH.chapters.length).toBe(6);
    TURKISH.chapters.forEach((ch, idx) => {
      expect(ch.number).toBe(idx + 1);
      expect(ch.title.length).toBeGreaterThan(5);
      expect(ch.intro.length).toBeGreaterThan(20);
      expect(ch.subheadings.length).toBeGreaterThanOrEqual(1);
    });
  });

  it("should be strictly text-only with NO figures or image links", () => {
    TURKISH.chapters.forEach((ch) => {
      ch.subheadings.forEach((sub) => {
        expect((sub as any).figure).toBeUndefined();
        expect(sub.body).not.toContain("/diagrams/");
        expect(sub.body).not.toContain(".svg");
        expect(sub.body).not.toContain(".png");
      });
    });
  });

  it("every subheading must have examinerTips, commonMistakes, and recap", () => {
    TURKISH.chapters.forEach((ch) => {
      ch.subheadings.forEach((sub) => {
        expect(sub.examinerTips!.length).toBeGreaterThanOrEqual(1);
        expect(sub.commonMistakes!.length).toBeGreaterThanOrEqual(1);
        expect(sub.recap!.length).toBeGreaterThanOrEqual(1);
      });
    });
  });
});
