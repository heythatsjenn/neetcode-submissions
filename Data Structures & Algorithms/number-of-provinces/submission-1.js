class Solution {
    /**
     * @param {number[][]} isConnected
     * @return {number}
     */
    findCircleNum(isConnected) {
        const unionArr = []
        let count = 0

        const find = (x) => {
            while (unionArr[x] !== x) {
                x = unionArr[x]
            }

            return x
        }

        for(let row = 0; row < isConnected.length; row++){
            for(let col = 0; col < isConnected[0].length; col++){
                // initialize union array element if not already
                if(unionArr[row] === undefined){
                    unionArr[row] = row
                }
                if(unionArr[col] === undefined){
                    unionArr[col] = col
                }

                console.log('*')
                console.log(unionArr)

                if(isConnected[row][col] === 1){
                    const root1 = find(row)
                    const root2 = find(col)

                    if (root1 !== root2) {
                        unionArr[root1] = root2
                    }
                }

                console.log(unionArr)
                console.log('*')

            }
        }


        unionArr.forEach((element, index) => {
            if(element === index){
                count++
            }
        })

        return count

    }
}

// this is a problem about finding connections (direct and indirect)
// a group of cities is a province 
// so the problem basically asks us to group cities that are connected directly and indirectly and count how many
// first and only thing that comes to mind: UNION FIND
// I'll union find, then pass through my array looking only for the nodes that point to themselves. Those are the parents of each group. The number of parents is the number of groups!

// algorithm:
// create array with N spaces, N being width of matrix. In it, each element will point to itself X
// then, iterate through the matrix X
// skip iteractions with same row and col => actually not needed!
// if false their relation just continue X
// if their relationship is true, just check if they have the same parent. If they do. do nothing. X
// If they dont, one of their parents point to the other now X
// final loop just to see which indexes point to themselves



