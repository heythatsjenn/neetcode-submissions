class Solution {
    /**
     * @param {number[][]} grid
     * @return {number}
     */
    maxAreaOfIsland(grid) {
        let maxArea = 0

        const exploreIsland = (row, col) => {
            if(row < 0 || col < 0 || row >= grid.length || col >=             grid[0].length || grid[row][col] === 0)
            {
                return 0
            } else {
                grid[row][col] = 0
                
                let count = 1
                count+= exploreIsland(row + 1,col)
                count+= exploreIsland(row - 1,col)
                count+= exploreIsland(row,col + 1)
                count+= exploreIsland(row,col - 1)

                return count
            }
        }


        // first find island
        for(let row = 0; row < grid.length; row++){
            for(let col = 0; col < grid[0].length; col++){
                if(grid[row][col] === 1){
                    maxArea = Math.max(exploreIsland(row,col), maxArea)
                }
            }
        }

        return maxArea
    }
}

// what i'll do in the exercise: double for for finding new islands, then if I find any '1', I will call exploreIsland.

// exploreIsland will find all elements that belong to that island through DFS. When it finds any 1, it will turn it into a 0 (a way of keeping visited cells without taking additional space). My DFS will basically be: I'll go in each direction, if its 0 it just returns, if its a 1 it goes on. 

// for keeping how many cells, I need my 'parent' call to return me the result, so I'll do that through the returns of the calls and then sum the result to the count returned. I'll sum the count of all directions and increase the returned in one

// time complexity will be O(n) bc although I am doing recursive calls, I am keeping track of visited cells, so I would only go through the 4 directions once per cell. So it would be 4 * n but we drop the constants, so n.

//space complexity will be O(n) because the number of calls in the call stack I can have at most is also O(n)