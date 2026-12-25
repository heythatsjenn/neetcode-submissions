class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */

    // não precisamos ligar pra ordem na array original
    // não precisamos exatamente dos itens, só do count de quantos foram sequencia

    longestConsecutive(nums) {
        const numsSet = new Set(nums)
        let longestSequenceCount = 0

        nums.forEach(num => {
            if(numsSet.has(num -1)){
                return
            }

            let currentCount = 1
            let currentNum = num + 1

            while(numsSet.has(currentNum)){
                numsSet.delete(currentNum)
                currentNum++
                currentCount++
            } 

            longestSequenceCount = Math.max(longestSequenceCount, currentCount)
        })

        return longestSequenceCount
    }
}


