import { describe, expect, test } from "vitest";
import { exerciceTwoPartOne, exerciceTwoPartTwo } from "./2";

describe("2026 - jour 2", () => {
  describe("exercice 1", () => {
    describe("simples", () => {
      test("r", () => {
        expect(exerciceTwoPartOne("r")).toBe(6);
      });
      test("o", () => {
        expect(exerciceTwoPartOne("o")).toBe(1);
      });
      test("oo", () => {
        expect(exerciceTwoPartOne("oo")).toBe(1+6);
      });
      
      test("or", () => {
        expect(exerciceTwoPartOne("or")).toBe(1+5);
      });
    });
    describe("examples", () => {
      test("obbvbr", () => {
        expect(exerciceTwoPartOne("obbvb")).toBe(16);
      });
      test("roygbv", () => {
        expect(exerciceTwoPartOne("roygbv")).toBe(11);
      });
      
      test("vbgyor", () => {
        expect(exerciceTwoPartOne("vbgyor")).toBe(30);
      });
      
      test("vvvvvv", () => {
        expect(exerciceTwoPartOne("vvvvvv")).toBe(35);
      });
    });
    
  });

  describe("exercice 2", () => {
    describe("examples", () => {
      test("rybryb", () => {
        expect(exerciceTwoPartTwo("rybryb")).toBe(32);
      });
      test("vrvbvg", () => {
        expect(exerciceTwoPartTwo("vrvbvg")).toBe(33);
      });
      
      test("groovyyoyo", () => {
        expect(exerciceTwoPartTwo("groovyyoyo")).toBe(55);
      });
      
      test("roygbvroygbvroygbv", () => {
        expect(exerciceTwoPartTwo("roygbvroygbvroygbv")).toBe(103);
      });
    });
    
  });
});
