class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number}
     */

    search(nums, target) {
        let p1 = 0
        let p2 = nums.length - 1

        // Find the rotation pivot
        while (p1 < p2) {
            const middle = Math.floor((p1 + p2) / 2)

            if (nums[middle] > nums[p2]) {
                p1 = middle + 1
            } else {
                p2 = middle
            }
        }

        const pivot = p1

        p1 = 0
        p2 = nums.length - 1

        // Binary search over the virtually sorted array
        while (p1 <= p2) {
            const middle = Math.floor((p1 + p2) / 2)
            const realIndex = (middle + pivot) % nums.length

            if (nums[realIndex] === target) {
                return realIndex
            }

            if (nums[realIndex] < target) {
                p1 = middle + 1
            } else {
                p2 = middle - 1
            }
        }

        return -1
    }
}

// I thought: if this were a simple sorted array i would use binary search, beautiful!
// but it is not, so how do I approach it? if I run a binary search its gonna go crazy. unless I try to find the lowest element while that, but that also doesnt seem right
// so what if I do a binary search to find the damn moment? Idk what to do later when I find where the array goes cuckoo, maybe save the number and so some math to do the correct binary search?. Like considering the array starts from that number, then if our pointer gets past it we subtract the array length from it?
// nice so I'm now aware of the number of rotations! what do I do with it?
// I can do a normal binary search starting at 0 and length-1, but do some math sourcery when acessing the elements value (and returning the index)
//math sourcery: if my pointer is lower than the rotation number, sum it
// if its bigger or equal, subtract it

//[9.1,2,3,4,5,6,7,8]