class Solution {
    /**
     * @param {number[][]} grid
     * @return {number}
     */
    orangesRotting(grid) {
        const queue = []
        let currQueueEl = 0

        let minuteCount = 0

        // add all rotten fruit to queue
        for(let row = 0; row < grid.length; row++){
            for(let col = 0; col < grid[0].length; col++){
                if(grid[row][col] === 2){
                    queue.push([row,col])
                }
            }
        }

        let activeRottingFruits = queue.length

        while(currQueueEl < queue.length){
            const [currRow, currCol] = queue[currQueueEl]

            const directionOffsets = [[0,1],[0,-1], [-1,0], [1,0]]
            const neighbors = directionOffsets.map(
                ([row, col]) => [row + currRow, col + currCol]
            )

            neighbors.forEach(([row, col]) => {
                const isOutBounds = row < 0 || col < 0 ||
                row >= grid.length || col >= grid[0].length

                const isFresh = grid[row]?.[col] === 1

                if(isOutBounds || !isFresh){
                    return
                } else {
                    queue.push([row, col])
                    grid[row][col] = 2
                }

            })

            currQueueEl++

            if (currQueueEl >= activeRottingFruits) {
                if (queue.length > activeRottingFruits) {
                    minuteCount++
                }
                activeRottingFruits = queue.length
            }
        }

        // verify if any fresh fruit left
        for(let row = 0; row < grid.length; row++){
            for(let col = 0; col < grid[0].length; col++){
                if(grid[row][col] === 1){
                    minuteCount = -1
                }
            }
        }

        return minuteCount

    }
    
    }

    // if adjacent to rotten fruit, fruit rots too

    //[ 0 , 1, 2]
    //[ 1 , 1 ,1]
    //[ 1 , 0 ,2]

    //[ 0 , 2, 2]
    //[ 1 , 2 ,2]
    //[ 1 , 0 ,0]

    //[ 0 , 2, 2]
    //[ 2 , 2 ,2]
    //[ 1 , 0 ,0]

    //[ 0 , 2, 2]
    //[ 2 , 2 ,2]
    //[ 2 , 0 ,0]

    // edge cases:
    // empty matrix
    // matrix of all 1s
    // matrix of all 2s
    // matrix has 2 but is unable to infect

    // brainstorming:

    //how to spread: each minute, take all the twos and spread in 4 directions. I dont like this bc I dont know how many minutes it will take. The biggest the matrix the slowest this could be

    // We could: go through the matrix once, count the quantity of ones
    // Then do DFS to spread the rot 
    // how can we know how many minutes? maybe the number of calls?
    // wait... maybe BFS is better, bc we can add infected fruit to the queue! Fruit that was already rotten before dont rot any more food! And each time we add completely new elements to the queue we are at another minute. This happens until we have visited all elements!

    // actual approach:

    // BFS counting the 'waves'. We will have a queue, every time we renovate the queue we are at another wave, which means another minute. I wont even implement a visited hash map, I will alter the matrix for memory gain

    // Time complexity: O(n) bc we only visit each cell once.
    // Space complexity: O(n) bc the queue can hold O(n) elements. Especially that I'm using a pointer and not taking elements off my array bc Javascript doesnt have a native queue

  // as I was doing the exercise I noticed a flaw and a solution! My queue has to start with all of the rotten fruits! Else the other rotten fruit are not going to spread!

  //also, to know when a wave has stopped and we are at a new wave, here's the logic: the wave stops when all of the previous rotten fruit have already rotten. In code, this means getting the length of the queue previously, then when our pointer is past that, we are at a new wave and update the variable for it


