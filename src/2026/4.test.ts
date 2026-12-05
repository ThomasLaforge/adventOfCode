import { describe, expect, test } from "vitest";
import { getPatternSize, isPatternPossible } from "./4";

describe("2026 - jour 4", () => {
  describe("exercice 1", () => {
    describe("examples", () => {
      test("full rgb", () => {
        expect(isPatternPossible("rgbrgbrgb", "rgb")).toBe(true);
      });
      test("miss a little rgb", () => {
        expect(isPatternPossible("rgbrgbrg", "rgb")).toBe(true);
      });
      
      test("miss more rgb", () => {
        expect(isPatternPossible("rgbrgbr", "rgb")).toBe(true);
      });

      test("reuse the color learned from a later block", () => {
        expect(isPatternPossible("r?rb", "r?")).toBe(true);
        expect(isPatternPossible("r?rbrg", "r?")).toBe(false);
      });
    });

    describe("examples", () => {
      test("rgbrgbrgbr", () => {
        expect(getPatternSize("rgbrgbrgbr")).toBe(3);
      });
      
      test("?rv", () => {
        expect(getPatternSize("?rv")).toBe(2);
      });
      
      test("o??v???y", () => {
        expect(getPatternSize("o??v???y")).toBe(5);
      });
      
      test("??bg?v??", () => {
        expect(getPatternSize("??bg?v??")).toBe(4);
      });
      
      test("??b?????", () => {
        expect(getPatternSize("??b?????")).toBe(1);
      });
      
      test("???", () => {
        expect(getPatternSize("???")).toBe(1);
      });
    });
  });
});
