class Solution {
    /**
     * @param {number[][]} 
     * @return {number[][]}
     */
    merge(intervals) {
        const sorted = intervals.sort((a, b) => a[0] - b[0])
        const result = []
        let currentInterval = sorted[0]

        for (let i = 1; i < sorted.length; i++) {
            const [start, end] = sorted[i]

            if (start <= currentInterval[1]) {
                currentInterval[1] = Math.max(
                    currentInterval[1], end
                )
            } else {
                result.push(currentInterval)
                currentInterval = [start, end]
            }
        }

        result.push(currentInterval)

        return result
    }
}


// so we want to merge the intervals that are one 'inside' the other
// this reminds me of mycalendar, but no idea how I solved it ahahahah

// my first idea is: sort by start of interval. Then, check if the next interval is in the previous, If it is, merge them. Do that until the end.

// ESPECIALLY bc I might return the results in any order.

// let me see recommended time and space complexity

// oh yeah, O(nlogn) smells like sorting to me ahahahahaha


// to be overlapping:

//    [.  ]
//.      [.  ].     starts before end
//            [].   all after

// all cases of starting before current window start are discarded bc the array is sorted

