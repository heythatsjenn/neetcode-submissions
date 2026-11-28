// class Solution {
//     shortestBridge(grid) {
//         const queue = []
//         let currQueueEl = 0
//         const directions = [[0,1], [0,-1], [1,0], [-1,0]]

//         for (let row = 0; row < grid.length; row++) {
//             for (let col = 0; col < grid[0].length; col++) {
//                 if (grid[row][col] === 1) {
//                     queue.push([row, col])
//                     grid[row][col] = 2
//                     break
//                 }
//             }
//             if (queue.length > 0) break
//         }

//         while (currQueueEl < queue.length) {
//             const [currRow, currCol] = queue[currQueueEl]
//             currQueueEl++

//             const neighborCandidates = directions.map(
//                 ([row, col]) => [currRow + row, currCol + col]
//             )

//             neighborCandidates.forEach(([row, col]) => {
//                 if (
//                     row < 0 || col < 0 ||
//                     row >= grid.length ||
//                     col >= grid[0].length ||
//                     grid[row][col] !== 1
//                 ) {
//                     return
//                 }

//                 queue.push([row, col])
//                 grid[row][col] = 2
//             })
//         }

//         currQueueEl = 0
//         let currDistance = 0
//         let currLayerEls = queue.length

//         while (currQueueEl < queue.length) {

//             if (currQueueEl === currLayerEls) {
//                 currLayerEls = queue.length
//                 currDistance++
//             }

//             const [currRow, currCol] = queue[currQueueEl]
//             currQueueEl++

//             const neighborCandidates = directions.map(
//                 ([row, col]) => [currRow + row, currCol + col]
//             )

//             for (const [row, col] of neighborCandidates) {
//                 if (
//                     row < 0 || col < 0 ||
//                     row >= grid.length ||
//                     col >= grid[0].length
//                 ) {
//                     continue
//                 }

//                 if (grid[row][col] === 1) {
//                     return currDistance
//                 }

//                 if (grid[row][col] !== 0) {
//                     continue
//                 }

//                 queue.push([row, col])
//                 grid[row][col] = 2
//             }
//         }
//     }
// }

// esse exercício quer que eu encontre o shortest path entre uma ilha e outra
// seria o shortest path pela água, então no caminho ignoramos 1s
// o problema que eu ainda não sei resolver: pra achar o shortest path eu começo por onde?
// alternativas:
// 1. não escolher um tile especifico, fazer de todos pra todos
// downside: infinitas comparações ahahahahaha
// 2. ver entre os tiles das ilhas qual a menor diferença de coordenadas 
// (tb requer um trabalhinho chato)
// isso nos leva a outro problema: como vamos fazer pra identificar as ilhas? precisamos disso? Eu acredito fortemente que sim. Se não, como diferenciamos entre um 1 qualquer e os 1 que vamos usar pra fazer o shortest path?

// acho que já sei! a ideia é: o BFS se desdobra como camadas (tipo de uma cebola)
// a cada camada que ele frequenta, eu posso guardar a qual camada pertence aquele node (isso a partir do top left), aí enquanto isso eu tb descubro quais 1s estão numa ilha, aí depois eu pego as camadas da outra ilha, comparo com essa primeira ilha até obter a menor diferença

// opa, refinando: eu posso primeiro identificar quais nodes são pertencentes a ilha e depois fazer uma outra iteração saindo de um ponto qualquer da primeira ilha, se eu encontrar um outro node dessa mesma ilha eu não atualizo o counter de distancia. Faço isso até chegar no primeiro elemento da outra ilha que eu conseguir achar (tudo isso com BFS)

class Solution {
    shortestBridge(grid) {
        const queue = []
        let queuePtr = 0
        let waveCounter = 0
        const visited = {}

        //given a land, find all of the land connected to it
        //to get the whole island. Add all those elements to queue
        const exploreIsland = (row, col) => {
            if(row < 0 || col < 0 || row >= grid.length || 
            col >= grid[0].length || grid[row][col] === 0){
                return
            }
            queue.push([row, col])
            grid[row][col] = 0

            exploreIsland(row + 1,col)
            exploreIsland(row - 1,col)
            exploreIsland(row,col + 1)
            exploreIsland(row,col - 1)
        }
    
        // find first land of grid
       for(let row = 0; row<grid.length; row++){
        for(let col = 0; col<grid.length && !queue.length ; col++){
            if(grid[row][col] === 1){
                exploreIsland(row,col)
            }
        }
       }

       let currentWaveEls = queue.length

        while(queuePtr < queue.length){
            const [currRow, currCol] = queue[queuePtr]

            const directions = [[0,1], [0,-1], [1,0], [-1,0]]
            const neighborCoordinates = directions.map(
                ([row, col]) => [currRow + row, currCol + col]
            )

            for (let [row, col] of neighborCoordinates){
                if(row < 0 || col < 0 || row >= grid.length || 
                    col >= grid[0].length || grid[row][col] === 'visited'){
                    continue
                }

                if(grid[row][col] === 1) {
                    return waveCounter
                } else {
                    grid[row][col] = 'visited'
                    queue.push([row, col])
                }
            }

            queuePtr++
            
            if(queuePtr >= currentWaveEls){
                waveCounter++
                currentWaveEls = queue.length
            }

        }

        return waveCounter
    }
}

// gotta find the minimum number of 0s I must flip to connect two islands
// that means finding the smallest distance from an island to another
// lets consider that there are only two islands (confirmed!)
// I know this! Like waves in the sea, If we make the island vibrate, the place of the island hit by that the quickest will be the nearest
// all of that to say I think the answer is multi source BFS! We'll make waves and find out how many of those were needed to reach the other island. Does it make sense? So I expect something like this:

// my code:
// find first island by going in order and finding the first one
// then, DFS until all the land from that island is found
// assuming we can change the grid, I'll set all explored nodes to 0 and add them to a queue
// queue which I will use to start the multi-source BFS
// in that, I will get my current element, get its neighbors
// then see if each neighbor is in bounds and if its not 1
// if its 1 I'll just return the current wave count
// if its water I'll add it to the queue
// I'll know a wave is done when my queue pointer (I'll use a pointer for the queue bc javascript doesnt have a native queue) is bigger than the waveElsCount
// waveElsCount will start as queue.length and every time a wave is done it will reset to the queue length





















