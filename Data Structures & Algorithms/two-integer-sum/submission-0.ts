class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums: number[], target: number): number[] {
        const numsMap = new Map<number, number>();

        for (let i = 0; i < nums.length; i++) {
            const currNum = nums[i];
            const neededNum = target - currNum;

            if (numsMap.has(neededNum)) {
                return [numsMap.get(neededNum)!, i];
            }

            numsMap.set(currNum, i);
        }

        return [];
    }
}
