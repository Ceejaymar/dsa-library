/**
 * Ignores alphanumeric
 * case-sensitive
 * @param {string} s
 * @return {boolean}
 */

// export function validPalindrome(s) {
//   let leftIndex = 0;
//   let rightIndex = s.length - 1;

//   while (leftIndex < rightIndex) {
//     const leftChar = s[leftIndex].toLowerCase();
//     const rightChar = s[rightIndex].toLowerCase();
//     if (!/[a-z0-9]/i.test(leftChar)) {
//       leftIndex++;
//     } else if (!/[a-z0-9]/i.test(rightChar)) {
//       rightIndex--;
//     } else if (leftChar !== rightChar) {
//       return false;
//     } else {
//       leftIndex++;
//       rightIndex--;
//     }
//   }
//   return true;
// }

// Time	Space
// Time O(n)
// Space O(1) because fixed variables

// V2
export function validPalindrome(s) {
  const clean = s.toLowerCase().replace(/[^a-z0-9]/g, "");

  return clean.split("").every((char, i) => {
    return char === clean[clean.length - i - 1];
  });
}

// Time	Space
// Time O(n)
// Space O(n) because clean can grow proportional to input
