class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    rob(nums) {
        const memo = {}

        const robHouse = (pos, hasFirst = false) => {
            if(pos >= nums.length) return 0

            let hasFirstHouse = hasFirst
            if(pos === 0){
                hasFirstHouse = true
            }

            if(memo[[pos,hasFirst]] !== undefined){
                return memo[[pos, hasFirst]]
            }

            let result

            if(pos === nums.length - 1 && hasFirst === true){
                result = robHouse(pos + 1, hasFirst)
            } else {
                result = Math.max(robHouse(pos + 1, hasFirst), nums[pos] + robHouse(pos + 2, hasFirstHouse))
            }

            memo[[pos, hasFirst]] = result
            return result
        }

        return robHouse(0)
    }
}
