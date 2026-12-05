class Node {
    constructor(data) {
        this.val = data;
        this.left = null;
        this.right = null;
    }
}
/**
 * Definition for a binary tree node.
 * function TreeNode(val, left, right) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.left = (left===undefined ? null : left)
 *     this.right = (right===undefined ? null : right)
 * }
 */
/**
 * @param {number[]} nums
 * @return {TreeNode}
 */
var sortedArrayToBST = function (nums) {
    if (!nums.length) {
        return null;
    }
    const midIndex = Math.floor(nums.length / 2);
    const midElement = nums[midIndex];
    const tree = { val: midElement, left: null, right: null };
    if (nums.length == 1) {
        return tree;
    }
    tree.right = sortedArrayToBST(nums.slice(midIndex + 1));
    tree.left = sortedArrayToBST(nums.slice(0, midIndex));
    return tree;
};

let resp = null;

resp = sortedArrayToBST([0, 1, 2, 3, 4, 5]);
console.log(resp);

resp = sortedArrayToBST([-1, 0, 1, 2]);
console.log(resp);
resp = sortedArrayToBST([-10, -3, 0, 5, 9]);
console.log(resp);
//[0,-3,9,-10,null,5]
resp = sortedArrayToBST([1, 2, 3]);
console.log(resp);
resp = sortedArrayToBST([1, 2, 3, 4]);
console.log(resp);
resp = sortedArrayToBST([0, 1, 2, 3, 4, 5]);
console.log(resp);
// [3, 1, 5, 0, 2, 4];
resp = sortedArrayToBST([1, 3]);
console.log(resp);
//[3,1]
