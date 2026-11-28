class Solution {
    /**
     * @param {character[][]} grid
     * @return {number}
     */
numIslands(grid) {
    let islandCount = 0

    function exploreIsland(row, col) {
        if(grid[row]?.[col] === '0' || row < 0 || col < 0 ||
            row >= grid.length || col >= grid[0].length){
            return
        } else {
            grid[row][col] = '0'

            exploreIsland(row, col + 1)
            exploreIsland(row, col - 1)
            exploreIsland(row + 1, col)
            exploreIsland(row - 1, col)
        }
    }

    for (let row = 0; row < grid.length; row++) {
        for (let col = 0; col < grid[0].length; col++) {
            if(grid[row][col] === '1'){
                islandCount++
                exploreIsland(row, col)
            }
        }
    }

    return islandCount
}
}

// so, islands are isolated groups of 1s
// how do we differentiate what is an island and what is not? (like, is that one separate)
// idea: BFS bc we are going to neighbor check, if we find a one neighboring another one, that, my brother, is also part of the island!
// how do we do the logic of going into "current island mode"? bc we are going to add zeroes to the list also
// first try: when finding a one, increment island count and have subqueue only for water, bc focus will be on adjacent ones



///
