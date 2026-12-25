class Solution {
    /**
     * @param {number} n
     * @param {number[][]} edges
     * @return {number}
     */
    countComponents(n, edges) {
        const connections = {}
        const visited = new Set()
        let count = 0

        edges.forEach(edge => {
            if(!connections[edge[0]]){
                connections[edge[0]] = []
            }
            if(!connections[edge[1]]){
                connections[edge[1]] = []
            }

            connections[edge[0]].push(edge[1])
            connections[edge[1]].push(edge[0])
        })

        const exploreConnected = (node) => {
            visited.add(node)

            connections[node]?.forEach(neighbor => {
                if(!visited.has(neighbor)){
                    exploreConnected(neighbor)
                }
            })
        }

        for(let node = 0; node < n; node++){
            if(!visited.has(node)){
                exploreConnected(node)
                count++
            }
        }

        return count

    }
}

// pergunta: um node pode se conectar a mais de um node? resposta: sim

// baseado nisso, to pensando em fazer um DFS cada vez que eu vou explorar conexoes
// mas pensando bem, num contexto nao circular eu preciso fazer isso 
// pera ai... tinha uma estrutura de dados mo boa pra representar diferentes grupos e conectalos quando a hora chegar.
// eu posso talvez fazer o seguinte... pra cada node que eu passar eu verifico: quais nodes conectam a ele e vou fazendo o caminho contrario (qual node conecta a esse node tb?) e o caminho normal. Ele conecta a que node? que conecta a que outro node?
// eu vou precisar de um loop pra reiniciar meu DFS toda fez que eu ja tiver explorado todos os nodes daquele grupo

// mais ou menos assim:

// vou passando de node por node
// to num node X
// vou tickando todos os nodes que se conectam a esse, os que se conectam a esses tb e assim eternamente
// tb ticko todos os nodes que ele se conecta a, e assim eternamente
// no final disso, preciso arranjar algum criterio pra subir o counter

// 0: 1.    passa por aqui primeiro. Tira o 0
// 1: 2, 0. branches, mas o 0 ja sumiu. Tira o 1
// 2: 1 acaba aqui
// posso ter uma prop em relacao a profundidade. Se a profundidade for 0 e o numero ja n tiver la na array de deps esquece que ele ja pertence a algum outro grupo

// ok, entao se tivr varias relacoes vamos explorar todas elas, se tiver uma s'o de boas tb, se n tiver nenhuma ta tranquilo. O que importa eh n ter sido olhada antes. 

// nao preciso do depth! ja tenho o array de visited