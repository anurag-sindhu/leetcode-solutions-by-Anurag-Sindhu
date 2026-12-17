const BinaryTree = require('../javascript/binary-tree.js');

var countLevels = function (root) {
    if (!root) {
        return 0;
    }
    return 1 + countLevels(root.left);
};

var start = function (root, level) {
    const output = [];
    var getAllElementFromLevel = function (root, level, currentLevel = 1) {
        if (level === currentLevel) {
            if (root.val !== null) {
                output.push(root.val);
            }
        } else {
            getAllElementFromLevel(root.left, level, currentLevel + 1);
            getAllElementFromLevel(root.right, level, currentLevel + 1);
        }
    };
    getAllElementFromLevel(root, level);
    return output;
};

var levelOrder1 = function (root, output = []) {
    const levelsCount = countLevels(root);
    for (let index = 1; index <= levelsCount; index++) {
        const elementFromLevel = start(root, index);
        output.push(elementFromLevel);
    }
    return output;
};

var levelOrder11 = function (root) {
    const output = [];
    let q = [root];
    while (q[0]) {
        let qLen = q.length;
        const tempOutput = [];
        for (let i = 0; i < qLen; i++) {
            let curr = q.shift();
            if (curr.val) {
                tempOutput.push(curr.val);
            }
            if (curr.left) {
                q.push(curr.left);
            }
            if (curr.right) {
                q.push(curr.right);
            }
        }
        output.push(tempOutput);
    }
    return output;
};

var levelOrder = function (root) {
    let node = [root];
    const output = [];
    while (node.length) {
        let tempArray = [];
        let tempNode = [];
        while (node.length) {
            const element = node.shift();
            if (element) {
                element && element.left && tempNode.push(element.left);
                element && element.right && tempNode.push(element.right);
                element.val != null && tempArray.push(element.val);
            }
        }
        node = [...tempNode];
        tempArray.length && output.push(tempArray);
    }
    return output;
};

let binaryTree;
let res;

binaryTree = new BinaryTree();
for (const iterator of [1, 2, 3, 4, null, null, 5]) {
    //[[1],[2,3],[4,5]]
    binaryTree.add(iterator);
}
res = levelOrder(binaryTree.tree);
console.log(res);

binaryTree = new BinaryTree();
for (const iterator of [3, 9, 20, null, null, 15, 7]) {
    //[[3],[9,20],[15,7]]
    binaryTree.add(iterator);
}
res = levelOrder(binaryTree.tree);
console.log(res);

binaryTree = new BinaryTree();
for (const iterator of []) {
    binaryTree.add(iterator);
}
res = levelOrder(binaryTree.tree);
console.log(res);

binaryTree = new BinaryTree();
for (const iterator of [1, null, 3]) {
    binaryTree.add(iterator);
}
res = levelOrder(binaryTree.tree);
console.log(res);
