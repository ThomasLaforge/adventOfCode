import { describe, expect, test } from "vitest";
import { exerciceTwoPartOne, exerciceTwoPartTwo } from "./2";
import { exerciceThreePartTwo } from "./3";

describe("2026 - jour 3", () => {
  describe("exercice 2", () => {
    describe("examples", () => {
      test("square", () => {
        expect(exerciceThreePartTwo([
            "#...#",
            ".....",
            ".....",
            ".....",
            "#...#"
        ])).toBe(1);
      });
    });
  });
});
