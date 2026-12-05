/**
 * Problem:
 * Given an array of integers and a target,
 * return the indices of two numbers that add up to the target.
 *
 * Time:
 * O(?)
 *
 * Space:
 * O(?)
 */

function twoSum(nums, target) {
  const viewed = {};

  for (let i = 0; i < nums.length; i++) {
    const pair = target - nums[i];

    if (viewed.hasOwnProperty(nums[i])) {
      return [viewed[nums[i]], i];
    }

    viewed[pair] = i;
  }

  return [];
}

// Tests
console.log(twoSum([2, 7, 11, 15], 9)); // expected: [0, 1]
console.log(twoSum([3, 2, 4], 6)); // expected: [1, 2]
console.log(twoSum([3, 3], 6)); // expected: [0, 1]

/*
Time: O(n) — You iterate through the array once. Object lookups and insertions are O(1) on average.

Space: O(n) — In the worst case, you store almost every element's complement in your object.
*/
