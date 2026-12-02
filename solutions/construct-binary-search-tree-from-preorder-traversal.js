function TreeNode(val) {
    this.val = val;
    this.left = this.right = null;
}

const bstFromPreorder = function (preorder) {
    let preorderIndex = 0;

    function dfs(maxValue) {
        if (preorderIndex >= preorder.length) {
            return;
        }
        if (maxValue < preorder[preorderIndex]) {
            return;
        }
        const currValue = preorder[preorderIndex++];
        const node = new TreeNode(currValue);
        node.left = dfs(currValue);
        node.right = dfs(maxValue);
        return node;
    }

    const resp = dfs(Infinity);
    return resp;
};

let binaryTree;
let res;
res = bstFromPreorder([8, 5, 1, 7, 10, 12]);
console.log(res);

res = bstFromPreorder([1, 3]);
console.log(res);
