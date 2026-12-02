import { describe, it, expect } from "bun:test";
import { URDU } from "../lib/notes/urdu";

describe("Cambridge IGCSE Urdu as a Second Language (0539)", () => {
  it("should have correct metadata and 6 sequential chapters", () => {
    expect(URDU.id).toBe("urdu");
    expect(URDU.code).toBe("0539");
    expect(URDU.chapters.length).toBe(6);
    URDU.chapters.forEach((ch, idx) => {
      expect(ch.number).toBe(idx + 1);
      expect(ch.title.length).toBeGreaterThan(5);
      expect(ch.intro.length).toBeGreaterThan(20);
      expect(ch.subheadings.length).toBeGreaterThanOrEqual(1);
    });
  });

  it("should be strictly text-only with NO figures or image links", () => {
    URDU.chapters.forEach((ch) => {
      ch.subheadings.forEach((sub) => {
        expect((sub as any).figure).toBeUndefined();
        expect(sub.body).not.toContain("/diagrams/");
        expect(sub.body).not.toContain(".svg");
        expect(sub.body).not.toContain(".png");
      });
    });
  });

  it("every subheading must have examinerTips, commonMistakes, and recap", () => {
    URDU.chapters.forEach((ch) => {
      ch.subheadings.forEach((sub) => {
        expect(sub.examinerTips!.length).toBeGreaterThanOrEqual(1);
        expect(sub.commonMistakes!.length).toBeGreaterThanOrEqual(1);
        expect(sub.recap!.length).toBeGreaterThanOrEqual(1);
      });
    });
  });
});
