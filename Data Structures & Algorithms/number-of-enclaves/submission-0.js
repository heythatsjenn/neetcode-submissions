class Solution {
    /**
     * @param {number[][]} grid
     * @return {number}
     */
    numEnclaves(grid) {
        let counter = 0

        // declare DFS that will basically take off the land off the map if its reachable by a certain point
        const exploreCell = (row, col) => {
            if(row >= grid.length || row < 0 || col >= grid[0].length
            || col < 0 || grid[row][col] === 0){
                return
            }


            grid[row][col] = 0

            exploreCell(row,col + 1)
            exploreCell(row,col - 1)
            exploreCell(row + 1,col)
            exploreCell(row - 1,col)
        }

        //get all land cells that are in the border and take them out of the map, along with 
        for(let row  = 0; row < grid.length ; row++){
            for(let col  = 0; col < grid[0].length ; col++){
                const touchesBorder =
                row === 0 || row === grid.length -1 
                || col == 0 || col === grid[0].length -1

                if(!touchesBorder || grid[row][col] === 0){
                    continue
                }

                console.log('exploring cell')
                console.log(row, col)

            exploreCell(row, col)
            }
        }

        // now if all works out and god loves me all thats left to do is get any land left and that is out answer

        grid.forEach(row => {
            row.forEach(cell => {
                if(cell === 1){
                    counter++
                }
            })
        })

        return counter
    }
}
