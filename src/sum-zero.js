function sumZero(arr) {
  let l = 0;
  let r = arr.length - 1;

  while (l < r) {
    if (arr[l] + arr[r] > 0) {
      r--;
      continue;
    } else if (arr[l] + arr[r] < 0) l++;

    if (arr[l] + arr[r] === 0) return [arr[l], arr[r]];
  }

  return undefined;
}

// Basic cases
console.log(sumZero([-3, -2, -1, 0, 1, 2, 3])); // [-3, 3]
console.log(sumZero([-4, -3, -2, -1, 0, 1, 2, 5])); // [-2, 2]
console.log(sumZero([-2, -1, 0, 1, 3])); // [-1, 1]

// // No matching pair
console.log(sumZero([-2, 0, 1, 3])); // undefined
console.log(sumZero([1, 2, 3])); // undefined
console.log(sumZero([-3, -2, -1])); // undefined

// // Duplicates
console.log(sumZero([-2, -2, 0, 2, 2])); // [-2, 2]
console.log(sumZero([0, 0])); // [0, 0]

// // Edge cases
console.log(sumZero([])); // undefined
console.log(sumZero([0])); // undefined
console.log(sumZero([-1, 1])); // [-1, 1]
console.log(sumZero([-1, 2])); // undefined

// // Multiple valid pairs (return the first pair)
console.log(sumZero([-5, -3, -1, 1, 3, 5])); // [-5, 5]

// Time	O(n)	Each iteration moves one pointer inward.
// Space	O(1)	You only store a fixed number of variables.
