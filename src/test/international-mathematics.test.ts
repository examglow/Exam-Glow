import { describe, it, expect } from "bun:test";
import { INTERNATIONAL_MATHEMATICS_CORE, INTERNATIONAL_MATHEMATICS_EXTENDED } from "../lib/notes/international-mathematics";

describe("Cambridge IGCSE International Mathematics (0607) Core & Extended", () => {
  for (const [tierLabel, subj, expectedId] of [
    ["Core", INTERNATIONAL_MATHEMATICS_CORE, "international-mathematics-core"],
    ["Extended", INTERNATIONAL_MATHEMATICS_EXTENDED, "international-mathematics"],
  ] as const) {
    it(`${tierLabel} tier should have correct metadata and 10 sequential chapters`, () => {
      expect(subj.id).toBe(expectedId);
      expect(subj.chapters.length).toBe(10);
      subj.chapters.forEach((ch, idx) => {
        expect(ch.number).toBe(idx + 1);
        expect(ch.title.length).toBeGreaterThan(5);
        expect(ch.intro.length).toBeGreaterThan(20);
        expect(ch.subheadings.length).toBeGreaterThanOrEqual(1);
      });
    });

    it(`${tierLabel} tier should be strictly text-only with NO figures or image links`, () => {
      subj.chapters.forEach((ch) => {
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

    it(`${tierLabel} tier subheadings must have examinerTips, commonMistakes, and recap`, () => {
      subj.chapters.forEach((ch) => {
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
  }
});
