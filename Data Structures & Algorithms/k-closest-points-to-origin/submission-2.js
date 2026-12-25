class Solution {
    /**
     * @param {number[][]} points
     * @param {number} k
     * @return {number[][]}
     */
    kClosest(points, k) {
    const sortedPoints = points.sort((a, b) =>
        (a[0] ** 2 + a[1] ** 2) -
        (b[0] ** 2 + b[1] ** 2)
    )

    return sortedPoints.slice(0, k)
    }
}
