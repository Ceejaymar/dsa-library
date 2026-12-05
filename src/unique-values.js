function countUniqueValues(arr) {
  if (!arr.length) return 0;
  let slow = 0;
  let fast = 1;

  while (fast < arr.length) {
    if (arr[slow] !== arr[fast]) {
      slow++;
      arr[slow] = arr[fast];
    }
    fast++;
  }
  console.log(arr);
  return slow + 1;
}

// Basic cases
console.log(countUniqueValues([1, 1, 1, 1, 2])); // 2
console.log(countUniqueValues([1, 2, 3, 4, 5])); // 5
console.log(countUniqueValues([1, 2, 2, 3, 3, 4, 5, 5])); // 5

// // Negative numbers
console.log(countUniqueValues([-3, -2, -2, -1, 0, 1])); // 5
console.log(countUniqueValues([-5, -5, -3, -3, -1])); // 3
console.log(countUniqueValues([-2, -1, -1, 0, 0, 1, 2])); // 5

// // All identical values
console.log(countUniqueValues([2, 2, 2, 2])); // 1
console.log(countUniqueValues([0, 0, 0])); // 1

// // Edge cases
console.log(countUniqueValues([])); // 0
console.log(countUniqueValues([1])); // 1
console.log(countUniqueValues([1, 1])); // 1
console.log(countUniqueValues([1, 2])); // 2
console.log(countUniqueValues([-1, 0, 1])); // 3

// Time		O(n)
// Space	O(1)
