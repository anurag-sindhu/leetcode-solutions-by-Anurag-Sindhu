const BinaryTree = require('../javascript/binary-tree.js');

var zigzagLevelOrder1 = function (root, output = [], level = 0) {
    if (!root) {
        return [];
    }
    if (!output[level]) {
        output[level] = [];
    }
    if (root.val || root.val === 0) {
        if (level % 2 === 0) {
            output[level].push(root.val);
        } else {
            output[level].unshift(root.val);
        }
    }

    zigzagLevelOrder(root.left, output, level + 1);
    zigzagLevelOrder(root.right, output, level + 1);
    return output;
};

var zigzagLevelOrder = function (root) {
    const nodeToTraverseFromLeftToRight = [root];
    const nodeToTraverseFromRightToLeft = [];
    const output = [];
    let level = 0;
    while (nodeToTraverseFromLeftToRight.length || nodeToTraverseFromRightToLeft.length) {
        if (level % 2) {
            let tempArray = [];
            while (nodeToTraverseFromRightToLeft.length) {
                const element = nodeToTraverseFromRightToLeft.pop();
                if (element) {
                    element && element.right && nodeToTraverseFromLeftToRight.push(element.right);
                    element && element.left && nodeToTraverseFromLeftToRight.push(element.left);
                    element.val != null && tempArray.push(element.val);
                }
            }
            tempArray.length && output.push(tempArray);
        } else {
            let tempArray = [];
            while (nodeToTraverseFromLeftToRight.length) {
                const element = nodeToTraverseFromLeftToRight.pop();
                if (element) {
                    element && element.left && nodeToTraverseFromRightToLeft.push(element.left);
                    element && element.right && nodeToTraverseFromRightToLeft.push(element.right);
                    element.val != null && tempArray.push(element.val);
                }
            }
            tempArray.length && output.push(tempArray);
        }
        level += 1;
    }
    return output;
};

let res;
let binaryTree;

binaryTree = new BinaryTree();
for (const iterator of [0, 2, 4, 1, null, 3, -1, 5, 1, null, 6, null, 8]) {
    //[[0],[4,2],[1,3,-1],[8,6,1,5]]
    binaryTree.add(iterator);
}
res = zigzagLevelOrder(binaryTree.tree);
console.log(res);

binaryTree = new BinaryTree();
for (const iterator of [3, 9, 20, null, null, 15, 7]) {
    //[[3],[20,9],[15,7]]
    binaryTree.add(iterator);
}
res = zigzagLevelOrder(binaryTree.tree);
console.log(res);

binaryTree = new BinaryTree();
for (const iterator of [1, 2, 3, 4, null, null, 5]) {
    //[[1],[3,2],[4,5]]
    binaryTree.add(iterator);
}
res = zigzagLevelOrder(binaryTree.tree);
console.log(res);

binaryTree = new BinaryTree();
for (const iterator of [3, 9, 20, 11, 12, 15, 7]) {
    binaryTree.add(iterator);
}
res = zigzagLevelOrder(binaryTree.tree);
console.log(res);

binaryTree = new BinaryTree();
for (const iterator of []) {
    binaryTree.add(iterator);
}
res = zigzagLevelOrder(binaryTree.tree);
console.log(res);

binaryTree = new BinaryTree();
for (const iterator of [1]) {
    binaryTree.add(iterator);
}
res = zigzagLevelOrder(binaryTree.tree);
console.log(res);
