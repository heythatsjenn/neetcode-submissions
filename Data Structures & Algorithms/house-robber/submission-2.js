class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    rob(nums) {
        const memo = new Map()
        const robHouse = (nums, index) => {
            if(index > nums.length-1) return 0
            if(index === nums.length-1){
                return nums[index]
            }

            if(memo.has(index)){
                return memo.get(index)
            }

            const result =  Math.max(robHouse(nums,index + 1), nums[index] + robHouse(nums,index+2))

            memo.set(index, result)

            return result

        }

        return robHouse(nums, 0)
    }
}

// I couldnt play GTA bc of studying... this is close enough ahahaha

// I cant rob houses that are next to each other and want to know
// what is my maximum profit
// my first idea is to get the richest houses and then choose to 
// rob them in a way I dont get the neighbor houses
// but idk, doesnt seem right, seems like it wont work
// OH
// I have an idea! What about traversing the array?
// meh nevermind
// 


// [0,9,10,8,3,7,0]
// [0,9,0,8,0,7,0]
// [0,0,10,0,3,7,0]

