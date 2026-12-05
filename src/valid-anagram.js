/**
 * @param {string} s
 * @param {string} t
 * @return {boolean}
 */
function isAnagram(s, t) {
  if (s.length !== t.length) return false;

  const sObj = anagramDict(s);
  const tObj = anagramDict(t);

  for (let key in sObj) {
    if (sObj[key] !== tObj[key]) return false;
  }

  return true;
}

function anagramDict(word) {
  const output = {};

  for (let char of word) {
    if (!output[char]) {
      output[char] = 1;
    } else {
      output[char] += 1;
    }
  }

  return output;
}

// Basic cases
console.log(isAnagram("anagram", "nagaram")); // true
console.log(isAnagram("rat", "car")); // false
console.log(isAnagram("listen", "silent")); // true

// Repeated characters
console.log(isAnagram("aabb", "bbaa")); // true
console.log(isAnagram("aabb", "abbb")); // false

// Different lengths
console.log(isAnagram("abc", "abcd")); // false
console.log(isAnagram("ab", "a")); // false

// Edge cases
console.log(isAnagram("a", "a")); // true
console.log(isAnagram("a", "b")); // false
console.log(isAnagram("", "")); // true
console.log(isAnagram("", "a")); // false
console.log(isAnagram("hello", "hello")); // true
