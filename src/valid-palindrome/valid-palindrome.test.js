import { describe, test, expect } from "bun:test";
import { validPalindrome } from "./valid-palindrome.js";

describe("validPalindrome", () => {
  test.each([
    // Basic cases
    ["racecar", true],
    ["table", false],
    ["tot", true],
    ["abba", true],
    ["abca", false],

    // Case-insensitive
    ["RaceCar", true],
    ["Aa", true],
    ["AbBa", true],
    ["AbC", false],

    // Spaces and punctuation
    ["A man, a plan, a canal: Panama", true],
    ["No lemon, no melon", true],
    ["race a car", false],
    ["Was it a car or a cat I saw?", true],
    ["a.", true],
    [".a", true],
    ["a!b?a", true],

    // Numbers and letters
    ["12321", true],
    ["12345", false],
    ["a1b1a", true],
    ["0P", false],
    ["1a2a1", true],
    ["1a2b1", false],

    // Edge cases
    ["", true],
    [" ", true],
    ["   ", true],
    ["...", true],
    ["!@#$%", true],
    ["a", true],
    ["1", true],
    ["ab", false],
    ["aa", true],
  ])("validPalindrome(%j) returns %j", (input, expected) => {
    expect(validPalindrome(input)).toBe(expected);
  });
});
