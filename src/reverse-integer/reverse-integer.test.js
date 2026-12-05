import { describe, test, expect } from "bun:test";
import { reverseInteger } from "./reverse-integer.js";

describe("reverseInteger", () => {
  test.each([
    // Positive integers
    [123, 321],
    [4567, 7654],
    [123456789, 987654321],

    // Negative integers
    [-123, -321],
    [-4567, -7654],
    [-987, -789],

    // Trailing zeros
    [120, 21],
    [1000, 1],
    [12300, 321],
    [-120, -21],
    [-1000, -1],

    // Internal zeros
    [102, 201],
    [1002, 2001],
    [10203, 30201],

    // Repeated digits
    [111, 111],
    [1122, 2211],
    [9999, 9999],

    // Palindromes
    [121, 121],
    [1221, 1221],
    [-121, -121],

    // Edge cases
    [0, 0],
    [1, 1],
    [-1, -1],
    [9, 9],
    [10, 1],
    [-10, -1],

    // Valid large integers
    [1463847412, 2147483641],
    [-1463847412, -2147483641],
    [1000000000, 1],
    [-1000000000, -1],

    // Positive overflow
    [1534236469, 0],
    [1563847412, 0],
    [2147483647, 0],

    // Negative overflow
    [-1534236469, 0],
    [-1563847412, 0],
    [-2147483648, 0],

    // Near the 32-bit boundaries
    [1463847413, 0],
    [-1463847413, 0],
    [2000000001, 1000000002],
    [-2000000001, -1000000002],
  ])("reverseInteger(%i) returns %i", (input, expected) => {
    expect(reverseInteger(input)).toBe(expected);
  });
});
