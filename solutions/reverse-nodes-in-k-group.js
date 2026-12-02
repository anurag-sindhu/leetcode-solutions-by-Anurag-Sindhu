const singlyLinkedList = require('../javascript/singlyLinkedList');
// class countList {
//     constructor() {
//         this.counting = 0;
//         this.tempRef = null;
//     }
//     count(list) {
//         this.tempRef = list;
//         while (this.tempRef) {
//             this.counting += 1;
//             this.tempRef = this.tempRef.next;
//         }
//         return this.counting;
//     }
// }

// class reverseList {
//     constructor() {
//         this.newList = null;
//     }
//     reverse(head, prev) {
//         let next = null;

//         while (head !== null) {
//             next = head.next;
//             head.next = prev;
//             prev = head;
//             head = next;
//         }
//         return prev;
//     }
// }

// class Node {
//     constructor(data, next = null) {
//         this.val = data;
//         this.next = next;
//     }
// }

// function cutSubNodesAsPerTheSizeGiven(head, size, cutSubNodes = new Node()) {
//     function cutSubNodesAsPerTheSizeGivenHelper(head, HelperSize, cutSubNodes) {
//         if (head == null || HelperSize === 0) {
//             return head;
//         }
//         const save = head;
//         head = head.next;
//         save.next = null;
//         cutSubNodes.next = save;
//         return cutSubNodesAsPerTheSizeGivenHelper(head, (HelperSize -= 1), cutSubNodes.next);
//     }
//     const leftHead = cutSubNodesAsPerTheSizeGivenHelper(head, size, cutSubNodes);
//     return { cutSubNodes: cutSubNodes.next, leftHead };
// }

// var reverseKGroup1 = function (head, size) {
//     const totalNode = new countList().count(head);
//     const lastNodesToBeSkipped = totalNode % size;
//     function splitNodesAsPerSize(head, size, nodesExplored = 0) {
//         if (totalNode - lastNodesToBeSkipped === nodesExplored) {
//             return head;
//         }
//         const { cutSubNodes, leftHead } = cutSubNodesAsPerTheSizeGiven(head, size);
//         const response = splitNodesAsPerSize(leftHead, size, (nodesExplored += size));
//         return new reverseList().reverse(cutSubNodes, response);
//     }
//     return splitNodesAsPerSize(head, size);
// };

// var reverseKGroup11 = function (head, size) {
//     function reverseKGroupHelper(head, size, num = 0, totalNum = 0, arr = [], arrIndex = 0) {
//         if (head) {
//             if (arr.length == size) {
//                 arrIndex = 0;
//                 arr = [];
//             }
//             arr.push(head.val);
//             reverseKGroupHelper(head.next, size, (num + 1) % size, totalNum + 1, arr, arrIndex + 1);
//             if (arr.length == size) {
//                 const arrIndexToReplaceWith = arrIndex + size - 1 - arrIndex * 2;
//                 const numToReplaceWith = arr[arrIndexToReplaceWith];
//                 head.val = numToReplaceWith;
//             }
//         }
//     }
//     reverseKGroupHelper(head, size);
//     return head;
// };

function count(head, num = 0) {
    if (!head) {
        return num;
    }
    return count(head.next, num + 1);
}

var reverseKGroup = function (head, size) {
    const totalNode = count(head);
    function reverseKGroupHelper(curr, size, currentNodeCount = 0) {
        if (!curr) {
            return curr;
        }
        if (totalNode - currentNodeCount < size) {
            return curr;
        }
        let temp = null;
        let prev = null;
        const firstDummyNode = { next: curr };
        for (let index = 0; index < size; index++) {
            currentNodeCount += 1;
            temp = curr;
            curr = curr.next;
            temp.next = prev;
            prev = temp;
        }
        const resp = reverseKGroupHelper(curr, size, currentNodeCount);
        firstDummyNode.next.next = resp;
        return prev;
    }

    const resp = reverseKGroupHelper(head, size);
    return resp;
};

console.log(reverseKGroup(singlyLinkedList((head = [1, 2, 3, 4, 5, 6, 7, 8])).head, (k = 3)));
console.log(reverseKGroup(singlyLinkedList((head = [1, 2, 3, 4, 5, 6, 7, 8, 9])).head, (k = 3)));
console.log(
    reverseKGroup(singlyLinkedList((head = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10])).head, (k = 3)),
);
console.log(reverseKGroup(singlyLinkedList((head = [1, 2, 3, 4, 5])).head, (k = 2)));
console.log(reverseKGroup(singlyLinkedList((head = [1, 2, 3, 4, 5])).head, (k = 3)));
