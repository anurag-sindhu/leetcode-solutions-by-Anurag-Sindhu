var minMutation = function (beginWord, endWord, wordList) {
    const set = new Set(wordList);

    const queue = [];
    queue.push(beginWord);

    const visited = new Set();
    visited.add(beginWord);

    let changes = 0;

    while (queue.length > 0) {
        const size = queue.length;

        for (let i = 0; i < size; i++) {
            const word = queue.shift();
            if (word === endWord) {
                return changes;
            }

            for (let j = 0; j < word.length; j++) {
                for (let k = 65; k <= 90; k++) {
                    const arr = word.split('');
                    arr[j] = String.fromCharCode(k);
                    const str = arr.join('');

                    if (set.has(str) && !visited.has(str)) {
                        queue.push(str);
                        visited.add(str);
                    }
                }
            }
        }
        changes++;
    }

    return -1;
};

console.log(minMutation((start = 'AACCGGTT'), (end = 'AACCGGTA'), (bank = [])) === -1);

console.log(minMutation((start = 'AACCGGTT'), (end = 'AACCGGTA'), (bank = ['AACCGGTA'])) === 1);

/**
 * AAAACCCC -> [] -> 'AAAACCCA''AAACCCCC -> AAACCCCA 
'AAAACCCA'
'AACCCCCA'
'AAACCCCC'
 */
console.log(
    minMutation('AAAACCCC', 'CCCCCCCC', [
        'AAAACCCA',
        'AAACCCCA',
        'AACCCCCA',
        'AACCCCCC',
        'ACCCCCCC',
        'CCCCCCCC',
        'AAACCCCC',
        'AACCCCCC',
    ]) === 4,
);

console.log(
    minMutation(
        (start = 'AACCGGTT'),
        (end = 'AAACGGTA'),
        (bank = ['AACCGGTA', 'AACCGCTA', 'AAACGGTA']),
    ) === 2,
);

console.log(
    minMutation(
        (start = 'AACCGGTT'),
        (end = 'AAACGGTA'),
        (bank = ['AACCGGTA', 'AACCGCTA', 'AAACGGTA']),
    ) === 2,
);

console.log(
    minMutation(
        (start = 'AAAAACCC'),
        (end = 'AACCCCCC'),
        (bank = ['AAAACCCC', 'AAACCCCC', 'AACCCCCC']),
    ) === 3,
);
