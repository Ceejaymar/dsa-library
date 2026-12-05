function constructNote(message, letters) {
  if (message.length > letters.length) return false;

  const dictionary = {};

  for (let char of message) {
    const key = char.toLowerCase();
    dictionary[key] = (dictionary[key] || 0) + 1;
  }

  let remaining = message.length;

  for (let char of letters) {
    const key = char.toLowerCase();

    if (dictionary[key]) {
      dictionary[key] -= 1;
      remaining -= 1;
    }

    if (remaining === 0) return true;
  }

  return false;
}

// Basic cases
console.log(constructNote("abc", "abcdef")); // true
console.log(constructNote("abc", "cba")); // true
console.log(constructNote("hello", "helloworld")); // true
console.log(constructNote("abc", "abd")); // false

// Repeated characters
console.log(constructNote("aabb", "abab")); // true
console.log(constructNote("aabb", "abbb")); // false
console.log(constructNote("hello", "helo")); // false
console.log(constructNote("aaa", "aaaaa")); // true

// // Case-insensitive comparisons
console.log("case sensitive");
console.log(constructNote("Hello", "helloworld")); // true
console.log(constructNote("hello", "HELLOWORLD")); // true
console.log(constructNote("HeLLo", "hEllO")); // true
console.log(constructNote("ABC", "cba")); // true
console.log(constructNote("AAA", "aaa")); // true
console.log(constructNote("aA", "aa")); // true
console.log(constructNote("aAa", "aABb")); // false
console.log(constructNote("Hello", "HELO")); // false
console.log(constructNote("aAbB", "Aabb")); // true

// Different lengths
console.log(constructNote("abc", "ab")); // false
console.log(constructNote("ab", "abcde")); // true
console.log(constructNote("abc", "abc")); // true

// // Edge cases
console.log(constructNote("", "")); // true
console.log(constructNote("", "abc")); // true
console.log(constructNote("abc", "")); // false
console.log(constructNote("a", "A")); // true
console.log(constructNote("a", "b")); // false
console.log(constructNote("AA", "a")); // false
console.log(constructNote("z", "ABCDEF")); // false

// Time:	O(m + n)	Traverse both strings once.
// Space:	O(1)
