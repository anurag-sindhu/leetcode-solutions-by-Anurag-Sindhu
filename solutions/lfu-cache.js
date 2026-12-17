const { areTwoArrayEqual } = require('../javascript/compare-two-array.js');

var LFUCache = function (capacity) {
    this.capacity = capacity;
    this.currentCapacity = 0;
    this.map = new Map();
    this.dll = { val: null, next: null, prev: null };
    this.nodeKeyValueMap = {};
    this.nodeToInsertAt = this.dll;
};

/**
 * @param {number} key
 * @return {number}
 */
LFUCache.prototype.get = function (key) {
    if (this.map.has(key)) {
        const node = this.nodeKeyValueMap[key];
        if (node.prev) {
            node.prev.next = node.next;
        }
        if (node.next) {
            node.next.prev = node.prev;
        }
        node.prev = null;
        node.next = null;
        this.fitNode(key, node);
        return this.map.get(key);
    }
    return -1;
};
LFUCache.prototype.fitNode = function (key, newNode) {
    newNode.prev = this.nodeToInsertAt;
    this.nodeToInsertAt.next = newNode;
    this.nodeKeyValueMap[key] = this.nodeToInsertAt.next;
    this.nodeToInsertAt = this.nodeToInsertAt.next;
    return null;
};

LFUCache.prototype.put = function (key, value) {
    if (this.currentCapacity >= this.capacity) {
        //need to delete a node
        const node = this.dll.next;
        if (node.prev) {
            node.prev.next = node.next;
        }
        if (node.next) {
            node.next.prev = node.prev;
        }
        this.dll.next = node.next;
        const valOfFirstNode = node.val;
        this.map.delete(valOfFirstNode);
        this.nodeKeyValueMap[valOfFirstNode] = null;
        this.currentCapacity -= 1;
    }
    this.map.set(key, value);
    const newNode = { val: key, next: null, prev: null };
    this.currentCapacity += 1;
    return this.fitNode(key, newNode);
};

let obj;
let operations;
let values;
let res;
let output = [null];

operations = [
    'LFUCache',
    'put',
    'put',
    'get',
    'get',
    'get',
    'put',
    'put',
    'get',
    'get',
    'get',
    'get',
];

values = [[3], [2, 2], [1, 1], [2], [1], [2], [3, 3], [4, 4], [3], [2], [1], [4]];

obj = new LFUCache(...values[0]);

for (let index = 1; index < operations.length; index++) {
    output.push(obj[operations[index]](...values[index]));
}

res = areTwoArrayEqual([null, null, null, 2, 1, 2, null, null, -1, 2, 1, 4], output);
console.log({ res });

operations = ['LFUCache', 'put', 'put', 'get', 'put', 'get', 'get', 'put', 'get', 'get', 'get'];

values = [[2], [1, 1], [2, 2], [1], [3, 3], [2], [3], [4, 4], [1], [3], [4]];

obj = new LFUCache(...values[0]);

for (let index = 1; index < operations.length; index++) {
    output.push(obj[operations[index]](...values[index]));
}

res = areTwoArrayEqual([null, null, null, 1, null, -1, 3, null, -1, 3, 4], output);
console.log({ res });
