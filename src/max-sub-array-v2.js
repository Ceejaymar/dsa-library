function maxSubArraySum(nums) {
  let sum = 0;
  let max = -Infinity;

  for (let i = 0; i < nums.length; i++) {
    if (sum < 0) sum = 0;
    sum += nums[i];
    if (sum > max) max = sum;
  }

  return max;
}

// Basic cases
console.log(maxSubArraySum([-2, 1, -3, 4, -1, 2, 1, -5, 4])); // 6
console.log(maxSubArraySum([5, 4, -1, 7, 8])); // 23
console.log(maxSubArraySum([1, 2, 3, 4, 5])); // 15

// // All negative numbers
console.log(maxSubArraySum([-5, -2, -8])); // -2
console.log(maxSubArraySum([-8, -3, -6, -2, -5, -4])); // -2

// // Single element
console.log(maxSubArraySum([1])); // 1
console.log(maxSubArraySum([-1])); // -1
console.log(maxSubArraySum([0])); // 0

// // Zeros
console.log(maxSubArraySum([0, 0, 0])); // 0
console.log(maxSubArraySum([-3, 0, -2])); // 0

// // Maximum subarray at the beginning
console.log(maxSubArraySum([4, 3, -10, 2, 1])); // 7

// // Maximum subarray at the end
console.log(maxSubArraySum([-5, -2, 4, 3, 1])); // 8

// // Maximum subarray in the middle
console.log(maxSubArraySum([-5, 3, 4, -1, 2, -10])); // 8

// // Negative numbers worth keeping
console.log(maxSubArraySum([5, -2, 4])); // 7
console.log(maxSubArraySum([10, -3, -2, 8])); // 13

// // Large negative interruptions
console.log(maxSubArraySum([2, 3, -100, 4, 5])); // 9
console.log(maxSubArraySum([10, -20, 5])); // 10

// // Multiple subarrays with the same maximum
console.log(maxSubArraySum([3, -3, 3])); // 3

// Kadane's algorithm
// Time: O(n)
// Space: O(1)
