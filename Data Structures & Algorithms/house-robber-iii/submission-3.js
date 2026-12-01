/**
 * Definition for a binary tree node.
 * class TreeNode {
 *     constructor(val = 0, left = null, right = null) {
 *         this.val = val;
 *         this.left = left;
 *         this.right = right;
 *     }
 * }
 */
class Solution {
    /**
     * @param {TreeNode} root
     * @return {number}
     */
    rob(root) {
        const canRobMemo = new Map()
        const cannotRobMemo = new Map()

        const robHouse = (node, canRob) => {
            if (!node) return 0

            const memo = canRob
                ? canRobMemo
                : cannotRobMemo

            if (memo.has(node)) {
                return memo.get(node)
            }

            const skip =
                robHouse(node.left, true) +
                robHouse(node.right, true)

            let result

            if (!canRob) {
                result = skip
            } else {
                const take = node.val +
                    robHouse(node.left, false) +
                    robHouse(node.right, false)

                result = Math.max(skip, take)
            }

            memo.set(node, result)

            return result
        }

        return robHouse(root, true)
    }
}
