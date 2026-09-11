/**
 * Reverse an Array in place
 */

const reverse = function (nums) {
  let left = 0;
  let right = nums.length - 1;

  while (left < right) {
    [nums[left], nums[right]] = [nums[right], nums[left]];
    left += 1;
    right -= 1;
  }

  return nums;
};

const nums = [5, 7, 2, 9];
console.log(nums);
reverse(nums);
console.log(nums);
