class Solution {
    /**
     * @param {number} n
     * @param {number[][]} edges
     * @return {number}
     */
    countCompleteComponents(n, edges) {
      const connections = {}
      const visited = new Set()
      let counter = 0

      // initialize connections object

      edges.forEach(edge => {
        if(!connections[edge[0]]){
            connections[edge[0]] = []
        }
        if(!connections[edge[1]]){
            connections[edge[1]] = []
        }
        connections[edge[1]].push(edge[0])
        connections[edge[0]].push(edge[1])
      })  

      const exploreConnections = (node, component) => {
            visited.add(node)
            component.push(node)

            connections[node]?.forEach(neighbor => {
                if (!visited.has(neighbor)) {
                    exploreConnections(neighbor, component)
                }
            })
        }

        for (let i = 0; i < n; i++) {
            if (!visited.has(i)) {
                const component = []

                exploreConnections(i, component)

                const isComplete = component.every(node =>
                    (connections[node]?.length ?? 0) ===
                    component.length - 1
                )

                if (isComplete) {
                    counter++
                }
            }
        }

        return counter
    }
}
