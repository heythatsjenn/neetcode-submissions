class Solution {
    /**
     * @param {number} n
     * @return {number}
     */
    climbStairs(n) {
        const memo = new Map()

        const dp = (n) => {
            if(n < 0) return 0
            if(n === 0) return 1

            if(memo.has(n)){
                return memo.get(n)
            }

            const result = dp(n-1) + dp(n-2)

            memo.set(n, result)

            return result
        }

        return dp(n)
    }
}

// this is kind of branching (?)
// so this is basically:
// given a number, considering you can only sum 1 and 2 to achieve it,
// how many possibilities do you have? (each 1 and each 2 is distinct)
// this is a probability problem! Dont know if I should solve it like that lol
// lets say my n is 3 and my first step is 2. I only get 1 as the rest, the only thing I can do is take one step.
// maybe I can do a recursive solution in which if I go branching and if a find a path that sums to that number I know that path is valid
// time and space complexity of that would be a bomb probably ahahahahah
// time: for each el, we have two possibilities, which might result in other 2 possibilities each and so fourth. So basically our time complexity will be 2^n
// space complexity: only one path on the call stack at a time, the path is basically the height of this balanced binary tree so its O(logn)


// algorithm
// stop condition: when reaching 0 or negative numbers. If negative numbers return 0 and if 0 return 1
// return climbStairs(n-1) + climbStairs(n-2)
