var MinStack = function () {
    this.stack = [];
    this.minStack = [];
    this.minVar = Infinity;
    //maintain another array which has smallest element till now
    // because element will be psuhed from top and removed from top, in the sequance
    //need an var which has last eligible smallest element
};

/**
 * @param {number} value
 * @return {void}
 */
MinStack.prototype.push = function (value) {
    this.stack.push(value);
    if (this.minStack.length) {
        this.minStack.push(
            Math.min(
                value,
                (this.minStack.length && this.minStack[this.minStack.length - 1]) ?? Infinity,
            ),
        );
    } else {
        this.minStack.push(value);
    }
    return null;
};

/**
 * @return {void}
 */
MinStack.prototype.pop = function () {
    this.stack.pop();
    this.minStack.pop();
    return null;
};

/**
 * @return {number}
 */
MinStack.prototype.top = function () {
    return this.stack[this.stack.length - 1];
};

/**
 * @return {number}
 */
MinStack.prototype.getMin = function () {
    return this.minStack[this.minStack.length - 1];
};

let obj;
let operations;
let values;

operations = [
    'MinStack',
    'push',
    'push',
    'push',
    'push',
    'getMin',
    'pop',
    'getMin',
    'pop',
    'getMin',
    'pop',
    'getMin',
];
values = [[], [2], [0], [3], [0], [], [], [], [], [], [], []];

obj = new MinStack(...values[0]);

for (let index = 1; index < operations.length; index++) {
    console.log(obj[operations[index]](...values[index]));
    //[null,null,null,null,null,0,null,0,null,0,null,2]
}

operations = [
    'MinStack',
    'push',
    'push',
    'push',
    'getMin',
    'pop',
    'getMin',
    'pop',
    'getMin',
    'pop',
    'push',
    'push',
    'push',
    'getMin',
    'pop',
    'top',
    'getMin',
    'pop',
    'getMin',
    'pop',
];
values = [[], [0], [1], [0], [], [], [], [], [], [], [-2], [-1], [-2], [], [], [], [], [], [], []];

obj = new MinStack(...values[0]);

for (let index = 1; index < operations.length; index++) {
    console.log(obj[operations[index]](...values[index]));
    //[null,null,null,null,0,null,0,null,0,null,null,null,null,-2,null,-1,-2,null,-2,null]
}

operations = ['MinStack', 'push', 'push', 'push', 'getMin', 'pop', 'top', 'getMin'];
values = [[], [-2], [0], [-3], [], [], [], []];

obj = new MinStack(...values[0]);

for (let index = 1; index < operations.length; index++) {
    console.log(obj[operations[index]](...values[index]));
    //[null,null,null,null,-3,null,0,-2]
}
