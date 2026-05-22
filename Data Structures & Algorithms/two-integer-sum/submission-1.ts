class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums: number[], target: number): number[] {
        const countMap = new Map<number, number>();

        for(let i = 0; i < nums.length; i++) {
            const neededNum = target - nums[i];

            if(countMap.has(neededNum)) {
                return [countMap.get(neededNum), i]
            }

            countMap.set(nums[i] ,i);
        }

        return []
    }
}
