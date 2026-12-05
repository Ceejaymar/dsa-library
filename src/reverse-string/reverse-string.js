// export function reverseString(str) {
//   let reversed = "";
//   for (let i = str.length - 1; i >= 0; i--) {
//     reversed += str[i];
//   }

//   return reversed;
// }

// Time: O(n);
// Space: O(n);

// V2
// function reverseString(str) {
//   return str.split("").reverse().join("");
// }

// Time: O(n);
// Space: O(n);

// V3

export function reverseString(str) {
  let reversed = "";

  for (let char of str) {
    reversed = char + reversed;
  }

  return reversed;
}

// V4
// export function reverseString(str) {
//   return str.split("").reduce((acc, char) => char + acc, "");
// }
