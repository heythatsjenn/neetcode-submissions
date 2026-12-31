class Solution {
    findKthLargest(nums, k) {
        const minHeap = []

        const pushToHeap = (num) => {
            minHeap.push(num)

            let currentPos = minHeap.length - 1

            while (currentPos > 0) {
                const currentVal = minHeap[currentPos]
                const parentPos = Math.floor((currentPos - 1) / 2)
                const parentVal = minHeap[parentPos]

                if (currentVal >= parentVal) {
                    break
                }

                minHeap[parentPos] = currentVal
                minHeap[currentPos] = parentVal
                currentPos = parentPos
            }
        }

        const replaceMin = (num) => {
            minHeap[0] = num

            let currentPos = 0

            while (true) {
                const leftPos = currentPos * 2 + 1
                const rightPos = currentPos * 2 + 2

                let smallestPos = currentPos

                if (
                    leftPos < minHeap.length &&
                    minHeap[leftPos] < minHeap[smallestPos]
                ) {
                    smallestPos = leftPos
                }

                if (
                    rightPos < minHeap.length &&
                    minHeap[rightPos] < minHeap[smallestPos]
                ) {
                    smallestPos = rightPos
                }

                if (smallestPos === currentPos) {
                    break
                }

                const currentVal = minHeap[currentPos]

                minHeap[currentPos] = minHeap[smallestPos]
                minHeap[smallestPos] = currentVal

                currentPos = smallestPos
            }
        }

        nums.forEach(num => {
            if (minHeap.length < k) {
                pushToHeap(num)
            } else if (num > minHeap[0]) {
                replaceMin(num)
            }
        })

        return minHeap[0]
    }
}

// relembrando oq eh heap (esqueci ahahahah)
// arvore binaria completa
// a unica regra eh: se min heap o pai eh necessariamente menor
// se for max heap eh exatamente o contrario
// pra ter o kth largest podemos ter um heap de tamanho k e ele ser min heap
// a regra pode ser: se esse elemento for maior que o menor elemento,
// chutamos o menor elemento e damos lugar pra ele
// so que precisamos organizar o heap depois desse movimento 
// (vai q ele eh maior q um filho)
// ai a gente faz um sift down
// antes disso a gente tem que ter o heap em si ne ahahahahah