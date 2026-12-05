class Node {
    constructor() {
        this.keys = {};
        this.end = false;
        this.setEnd = function () {
            this.end = true;
        };
        this.isEnd = function () {
            return this.end;
        };
    }
}

var WordDictionary = function () {
    this.store = new Node();
};

WordDictionary.prototype.addWord = function (word, tree = this.store) {
    if (!word) {
        return;
    }
    const executedString = word.substring(0, 1);
    if (!tree.keys[executedString]) {
        tree.keys[executedString] = new Node();
    }
    const leftString = word.substring(1);
    if (!leftString) {
        tree.keys[executedString].setEnd();
        return;
    }
    WordDictionary.prototype.addWord(leftString, tree.keys[executedString]);
};

WordDictionary.prototype.search = function (word, tree = this.store, currentIndex = 0) {
    if (!tree) {
        return false;
    }
    if (currentIndex === word.length) {
        if (tree.isEnd()) {
            return true;
        }
        return false;
    }
    if (word[currentIndex] === '.') {
        for (const key in tree.keys) {
            if (WordDictionary.prototype.search(word, tree.keys[key], currentIndex + 1)) {
                return true;
            }
        }
        return WordDictionary.prototype.search(word, tree[word[currentIndex]], currentIndex + 1);
    } else {
        return WordDictionary.prototype.search(
            word,
            tree.keys[word[currentIndex]],
            currentIndex + 1,
        );
    }
};

let obj;
let operations;
let values;
operations = [
    'WordDictionary',
    'addWord',
    'addWord',
    'addWord',
    'search',
    'search',
    'search',
    'search',
];
values = [[], ['bad'], ['dad'], ['mad'], ['pad'], ['bad'], ['.ad'], ['b..']];

obj = new WordDictionary(...values[0]);

for (let index = 1; index < operations.length; index++) {
    console.log(obj[operations[index]](...values[index]));
    //[-1,null,null,null,null,1,null,2]
}
