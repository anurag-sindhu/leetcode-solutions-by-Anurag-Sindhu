var AuthenticationManager = function (timeToLive) {
    this.time_to_live = timeToLive;
    this.tokenExpirationMap = new Map();
    this.queue = [];
    this.head = 0;
};

AuthenticationManager.prototype.generate = function (token, currentTime) {
    const expirationTime = currentTime + this.time_to_live;

    this.tokenExpirationMap.set(token, expirationTime);
    this.queue.push([token, expirationTime]);
};

AuthenticationManager.prototype.renew = function (token, currentTime) {
    if (!this.tokenExpirationMap.has(token)) {
        return;
    }

    const expirationTime = this.tokenExpirationMap.get(token);

    if (expirationTime <= currentTime) {
        this.tokenExpirationMap.delete(token);
        return;
    }

    const newExpirationTime = currentTime + this.time_to_live;

    this.tokenExpirationMap.set(token, newExpirationTime);
    this.queue.push([token, newExpirationTime]);
};

AuthenticationManager.prototype.countUnexpiredTokens = function (currentTime) {
    while (this.head < this.queue.length && this.queue[this.head][1] <= currentTime) {
        const [token, expirationTime] = this.queue[this.head];

        if (this.tokenExpirationMap.get(token) === expirationTime) {
            this.tokenExpirationMap.delete(token);
        }
        this.head++;
    }

    return this.tokenExpirationMap.size;
};

let obj;
let operations;
let values;
let res;
let output = [null];

operations = [
    'AuthenticationManager',
    'generate',
    'generate',
    'countUnexpiredTokens',
    'generate',
    'renew',
    'renew',
    'countUnexpiredTokens',
];

values = [[5], ['aaa', 1], ['aab', 2], [6], ['bbb', 7], ['aaa', 8], ['bbb', 10], [15]];

obj = new AuthenticationManager(...values[0]);

for (let index = 1; index < operations.length; index++) {
    output.push(obj[operations[index]](...values[index]));
}

res = areTwoArrayEqual([null, 'kimchi', 'ramen', null, 'sushi', null, 'ramen'], output);
console.log({ res });

operations = [
    'AuthenticationManager',
    'renew',
    'generate',
    'countUnexpiredTokens',
    'generate',
    'renew',
    'renew',
    'countUnexpiredTokens',
];

values = [[5], ['aaa', 1], ['aaa', 2], [6], ['bbb', 7], ['aaa', 8], ['bbb', 10], [15]];

obj = new AuthenticationManager(...values[0]);

for (let index = 1; index < operations.length; index++) {
    output.push(obj[operations[index]](...values[index]));
}

res = areTwoArrayEqual([null, 'kimchi', 'ramen', null, 'sushi', null, 'ramen'], output);
console.log({ res });

/**
 * Your AuthenticationManager object will be instantiated and called as such:
 * var obj = new AuthenticationManager(timeToLive)
 * obj.generate(tokenId,currentTime)
 * obj.renew(tokenId,currentTime)
 * var param_3 = obj.countUnexpiredTokens(currentTime)
 */
