function maxSubarraySum(nums, num) {
  if (num > nums.length) return null;

  let max;
  let temp = 0;

  for (let i = 0; i < num; i++) {
    temp += nums[i];
  }

  max = temp;

  for (let i = 1; i < nums.length - num + 1; i++) {
    temp += nums[i + num - 1] - nums[i - 1];

    max = Math.max(max, temp);
  }

  return max;
}

// Basic cases
console.log(maxSubarraySum([1, 2, 5, 2, 8, 1, 5], 2)); // 10
console.log(maxSubarraySum([1, 2, 5, 2, 8, 1, 5], 4)); // 17
console.log(maxSubarraySum([4, 2, 1, 6], 1)); // 6
console.log(maxSubarraySum([4, 2, 1, 6, 2], 4)); // 13

// // Negative numbers
console.log(maxSubarraySum([-3, -2, -5, -1], 2)); // -5
console.log(maxSubarraySum([-2, 5, -1, 3, -4], 3)); // 7
console.log(maxSubarraySum([-5, -2, -8], 1)); // -2

// // Zeros and duplicates
console.log(maxSubarraySum([0, 0, 0], 2)); // 0
console.log(maxSubarraySum([2, 2, 2, 2], 3)); // 6

// // Maximum at the beginning
console.log(maxSubarraySum([8, 7, 1, 2, 3], 2)); // 15

// // Maximum at the end
console.log(maxSubarraySum([1, 2, 3, 8, 9], 2)); // 17

// // Edge cases
console.log(maxSubarraySum([5], 1)); // 5
console.log(maxSubarraySum([1, 2, 3], 3)); // 6
console.log(maxSubarraySum([1, 2], 3)); // null
console.log(maxSubarraySum([], 2)); // null

// Time O(n)
// Space O(1)
