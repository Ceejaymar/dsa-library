import { describe, test, expect } from "bun:test";
import { reverseString } from "./reverse-string.js";

describe("reverseString", () => {
  test.each([
    // Basic cases
    ["hello", "olleh"],
    ["world", "dlrow"],
    ["JavaScript", "tpircSavaJ"],

    // Uppercase and lowercase
    ["Hello", "olleH"],
    ["ABCdef", "fedCBA"],

    // Spaces
    ["hello world", "dlrow olleh"],
    [" hi ", " ih "],
    ["   ", "   "],

    // Numbers and special characters
    ["12345", "54321"],
    ["hello!", "!olleh"],
    ["a@b#c", "c#b@a"],

    // Repeated characters
    ["aaaa", "aaaa"],
    ["aabbcc", "ccbbaa"],

    // Palindromes
    ["racecar", "racecar"],
    ["abba", "abba"],

    // Edge cases
    ["", ""],
    ["a", "a"],
    ["ab", "ba"],

    // Unicode
    ["a😊b", "b😊a"],
    ["café", "éfac"],
  ])("reverseString(%j) returns %j", (input, expected) => {
    expect(reverseString(input)).toBe(expected);
  });
});
