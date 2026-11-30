class Solution {
    /**
     * @param {number[][]} intervals
     * @param {number[]} newInterval
     * @return {number[][]}
     */
    insert(intervals, newInterval) {
        const result = []
        let inserted = false

        for (let i = 0; i < intervals.length; i++) {
            const currentInterval = intervals[i]

            const isBefore = currentInterval[1] < newInterval[0]
            const isAfter = currentInterval[0] > newInterval[1]

            if (isBefore) {
                result.push(currentInterval)
            } else if (isAfter) {
                if (!inserted) {
                    result.push(newInterval)
                    inserted = true
                }

                result.push(currentInterval)
            } else {
                newInterval[0] = Math.min(
                    currentInterval[0], newInterval[0]
                )
                newInterval[1] = Math.max(
                    currentInterval[1], newInterval[1]
                )
            }
        }

        if (!inserted) {
            result.push(newInterval)
        }

        return result
    }
}



// can I have multiple candidates for where to put it?
// I dont think so since the array is non overlapping
// so, for me its this:
// we go looking and if we find a position in which our start time is higher (or equal to the last) and lower (or equal) to the next, we found our spot
// then, we have to decide:
// if its just going there between the two (non overlapping case)
// or if its going to merge with one of the two, and which one its going to be
// we can do this:
// find a position in which our start is lower or equal to the element on the lefts end or the end is bigger or equal to the el on the right's start
// if no overlap, just slice the array to add that element and return
// if overlap, just merge the two elements
// time complexity O(n) bc we only iterate through the array + if we need to add the el to beginning of array
// space complexity of 0 bc god already blessed us with a sorted array. Amen

//cases:
// no overvap:
// first el
// last el
// between two items
// overlap:
// merge with right
// merge with left
// merge with both

// how do we know if we are in any of those situations?
// first el: end is lower than right's start
// last el: start bigger than left's end
// between: start bigger than left's end and end lower than right's start
// merge with right: start bigger than left's end and end bigger than right's start
// merge with left: start lower than left's end and end lower than right's start
// merge with both: start lower than left's end and end bigger than rights start

// lets organize this:
// end lower than rights start:
// if also 