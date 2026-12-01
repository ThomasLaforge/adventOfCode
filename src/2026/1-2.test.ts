import { describe, expect, test } from "vitest";
import { exerciceOnePartOne, exerciceOnePartTwo } from "./1";

const exampleData = [
  57,
  57,
  55,
  57,
  76,
  78,
  57,
  45,
  43,
  78,
  43,
  76,
  43,
  78,
  57,
  45,
  57,
  76,
  43,
  43,
  76
];

describe("exercice 1", () => {
  test("part 1", () => {
    expect(exerciceOnePartOne(exampleData)).toBe(186276);
    expect(exerciceOnePartOne()).toBe(165807936);
  });
  test("part 2", () => {
    expect(exerciceOnePartTwo(exampleData)).toBe(193050);
    expect(exerciceOnePartTwo()).toBe(302342992);
  });
});
