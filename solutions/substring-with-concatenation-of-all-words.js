var findSubstring1 = function (array, words) {
    const output = [];
    const wordsObject = {};
    let wordsLength = 0;
    for (const iterator of words) {
        if (wordsObject[iterator]) {
            wordsObject[iterator] += 1;
        } else {
            wordsObject[iterator] = 1;
        }
        wordsLength = iterator.length;
    }
    const isCorrect = (str) => {
        const tempObject = {};
        for (let index = 0; index < str.length; index += wordsLength) {
            const stringSub = str.substring(index, index + wordsLength);
            if (tempObject[stringSub]) {
                tempObject[stringSub] += 1;
            } else {
                tempObject[stringSub] = 1;
            }
        }
        for (const key in wordsObject) {
            if (tempObject[key] !== wordsObject[key]) {
                return false;
            }
        }
        return true;
    };
    for (let index = 0; index < array.length; index++) {
        const stringSub = array.substring(index, index + wordsLength);
        if (wordsObject[stringSub]) {
            if (isCorrect(array.substring(index, index + wordsLength * words.length))) {
                output.push(index);
            }
        }
    }
    return output;
};

function matchExactBatchesWithFreq(str, x, lookupMap) {
    // 1. Sum all required frequencies from lookupMap
    let totalBatches = 0;
    for (const count of lookupMap.values()) {
        totalBatches += count;
    }

    // 2. Fail fast if string length doesn't match the exact total required characters
    if (str.length !== totalBatches * x) {
        return false;
    }

    // 3. Clone lookupMap so the original argument stays untouched
    const remaining = new Map(lookupMap);

    // 4. Slice in batches of x and decrement counts
    for (let i = 0; i < str.length; i += x) {
        const batch = str.slice(i, i + x);
        const count = remaining.get(batch);

        // Missing key or frequency already exhausted
        if (!count) {
            return false;
        }

        remaining.set(batch, count - 1);
    }

    // Because total length matched and no batch exceeded its quota, all frequencies are now 0
    return true;
}

var findSubstring = function (s, words) {
    const wordsCount = words[0].length;
    const output = [];
    const map = new Map();

    for (const element of words) {
        map.set(element, map.has(element) ? map.get(element) + 1 : 1);
    }

    for (let index = 0; index < s.length; index++) {
        const cut = s.slice(index, index + wordsCount * words.length);
        if (matchExactBatchesWithFreq(cut, wordsCount, map)) {
            output.push(index);
        }
    }
    return output;
};

console.log(
    findSubstring((s = 'wordgoodgoodgoodbestword'), (words = ['word', 'good', 'best', 'word'])),
);

console.log(findSubstring((s = 'barfoothefoobarman'), (words = ['foo', 'bar'])));
console.log(findSubstring((s = 'baarfoothefoobarman'), (words = ['foo', 'bar'])));
console.log(findSubstring((s = 'barfoofoobarthefoobarman'), (words = ['bar', 'foo', 'the'])));
