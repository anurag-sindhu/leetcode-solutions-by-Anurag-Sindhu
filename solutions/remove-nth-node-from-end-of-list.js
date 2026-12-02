const singlyLinkedList = require('../javascript/singlyLinkedList');

function count(head, nodeNum = 0) {
    if (!head) {
        return nodeNum;
    }
    return count(head.next, nodeNum + 1);
}

var removeNthFromEnd = function (head, n) {
    const totalNodes = count(head);
    function removeNthFromEndHelper(head, n, nodeNum = 0) {
        if (!head) {
            return null;
        }
        head.next = removeNthFromEndHelper(head.next, n, nodeNum + 1);
        if (n == totalNodes - nodeNum) {
            return head.next;
        }
        return head;
    }
    return removeNthFromEndHelper(head, n);
};

console.log(removeNthFromEnd(singlyLinkedList([1]).head, 1));
console.log(removeNthFromEnd(singlyLinkedList([1, 2, 3, 4, 5]).head, 2));
console.log(removeNthFromEnd(singlyLinkedList([1, 2]).head, 1));
console.log(removeNthFromEnd((head = [1]), (n = 1)));
console.log(removeNthFromEnd((head = [1, 2]), (n = 1)));
