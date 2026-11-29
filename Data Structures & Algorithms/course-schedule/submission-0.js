class Solution {
    canFinish(numCourses, prerequisites) {
        const adjList = {}

        prerequisites.forEach(([course, dependency]) => {
            if (!adjList[course]) {
                adjList[course] = []
            }

            adjList[course].push(dependency)
        })

        const visiting = new Set()
        const validated = new Set()

        const exploreCourse = (course) => {
            if (validated.has(course)) {
                return true
            }

            if (visiting.has(course)) {
                return false
            }

            visiting.add(course)

            const dependencies = adjList[course] || []

            for (const dependency of dependencies) {
                if (!exploreCourse(dependency)) {
                    return false
                }
            }

            visiting.delete(course)
            validated.add(course)

            return true
        }

        for (let course = 0; course < numCourses; course++) {
            if (!exploreCourse(course)) {
                return false
            }
        }

        return true
    }
}

// 0 ideia de como resolver, na real ahahahahaha deixa eu pensar!
// o problema é quando temos uma dependencia circular
// ela pode ser diretona, tipo 0 depende do 1, 1 depende do 0
// ou mais sutil: 1 dep 0, 0 dep 2, 2 dep 1
// minha primeira ideia é contar numero de conexoes por numero de vertices
// será que dá certo? naquele exemplo de cima, o 0 dep 2, 1 dep 2, 0 dep 1
// acabei de provar que eu estou errada ahahahahah essa combinação acima funcionaria
// e se a gente primeiro tirar um "tempo" pra organizar a lista por quem é o mais necessário. 
// Ex: 0 dep 2 => 2 é o mais necessário, depois o 0
// 1 dep 2 => 2 continua sendo o mais necessário, 0 e 1 empatados
// 0 depende do 1 => aí desempata, o 1 é mais necessário que ele

// pensando naquele exemplo que não deu certo:

// 1 dep 0 : 0 é o mais importante
// 0 dep 2 : 2 é o mais importante, 0 em 2o, 1 em 3o
// 2 dep 1 : 1 é o mais importante (aí bugou, ele era o menos importante)

// 1: 0
// 0: 2
// 2: 3, 1
// 3

// podemos ter uma linked list?

// no exemplo certinho teriamos 2 => 0 , depois 2 => 0 e 1, depois 2 => 1 => 0

// a cada iteração vamos ajustando as prioridades
// aí no exemplo errado
// 2 => 0 => 1 
// aí na hora de inserir, daria mas feriria a regra do 0 => 1. Mas como saber?

//AAAAAAAAAAAAAA


// ah, já sei! um caminho que talvez o não mais otimizado seria:
// agrupar numa adjacency list
// pra cada item a gente vai seguindo os itens que sao conectados a ele (tipo numa fila msm)
// aí a gente vai marcando os que a gente já visitou pq bem, se terminaram não tem mais nada pra comprovar. Se a gente acabar voltando pra um item que ja visitamos achamos nosso loop

