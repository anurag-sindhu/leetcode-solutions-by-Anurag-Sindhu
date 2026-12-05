function getNeighbors(array, rowIndex, columnIndex) {
    const neighbors = [];
    if (array[rowIndex] && array[rowIndex][columnIndex - 1] !== undefined) {
        neighbors.push({
            rowIndex: rowIndex,
            columnIndex: columnIndex - 1,
        });
    }
    if (array[rowIndex] && array[rowIndex][columnIndex + 1] !== undefined) {
        neighbors.push({
            rowIndex: rowIndex,
            columnIndex: columnIndex + 1,
        });
    }
    if (array[rowIndex - 1] && array[rowIndex - 1][columnIndex] !== undefined) {
        neighbors.push({
            rowIndex: rowIndex - 1,
            columnIndex: columnIndex,
        });
    }
    if (array[rowIndex + 1] && array[rowIndex + 1][columnIndex] !== undefined) {
        neighbors.push({
            rowIndex: rowIndex + 1,
            columnIndex: columnIndex,
        });
    }
    return neighbors;
}

var exist1 = function (board, word) {
    let finalResult = false;
    function existHelper(
        board,
        word,
        wordIndex = 0,
        addressed = {},
        rowIndex = 0,
        columnIndex = 0,
    ) {
        const key = `${rowIndex}_${columnIndex}`;
        if (addressed[key]) {
            return;
        }
        if (board[rowIndex][columnIndex] === word[wordIndex]) {
            if (wordIndex + 1 >= word.length) {
                finalResult = true;
                return;
            }
            const neighbors = getNeighbors(board, rowIndex, columnIndex);
            addressed[key] = true;
            for (const element of neighbors) {
                if (!finalResult) {
                    existHelper(
                        board,
                        word,
                        wordIndex + 1,
                        addressed,
                        element.rowIndex,
                        element.columnIndex,
                    );
                }
            }
            addressed[key] = false;
        }
        return;
    }

    for (let rowIndex = 0; rowIndex < board.length; rowIndex++) {
        for (let columnIndex = 0; columnIndex < board[rowIndex].length; columnIndex++) {
            existHelper(board, word, 0, {}, rowIndex, columnIndex);
        }
    }

    return finalResult;
};

var exist = function (board, word) {
    const backTrack = {};
    const frequency = {};

    for (const row of board) {
        for (const char of row) {
            frequency[char] = (frequency[char] || 0) + 1;
        }
    }

    for (const char of word) {
        if (!frequency[char]) {
            return false;
        }
        frequency[char]--;
    }

    // Start from the less frequent end
    if (frequency[word[0]] > frequency[word[word.length - 1]]) {
        word = word.split('').reverse().join('');
    }
    function existHelper(
        board,
        word,
        wordIndex = 0,
        addressed = {},
        rowIndex = 0,
        columnIndex = 0,
        result = '',
    ) {
        // console.log(`${foundSoFar}____${yetToFound}`);
        const neighbors = getNeighbors(board, rowIndex, columnIndex);
        const key = `${rowIndex}_${columnIndex}`;
        if (addressed[key]) {
            return false;
        }
        if (!word[wordIndex]) {
            throw true;
        }
        if (board[rowIndex] && board[rowIndex][columnIndex] === word[wordIndex]) {
            const yetToFound = word.slice(wordIndex + 1);
            if (!yetToFound) {
                throw true;
            }
            if (backTrack[key] && backTrack[key][yetToFound]) {
                throw true;
            }
            const foundSoFar = word.slice(0, wordIndex + 1);
            if (!backTrack[key]) {
                backTrack[key] = {};
            }
            backTrack[key][foundSoFar] = true;
            addressed[key] = true;
            for (const neighbor of neighbors) {
                existHelper(
                    board,
                    word,
                    wordIndex + 1,
                    addressed,
                    neighbor.rowIndex,
                    neighbor.columnIndex,
                    `${result}${word[wordIndex]}`,
                );
                console.log(result);
            }
        }
    }

    for (let rowIndex = 0; rowIndex < board.length; rowIndex++) {
        for (let columnIndex = 0; columnIndex < board[rowIndex].length; columnIndex++) {
            try {
                existHelper(board, word, 0, {}, rowIndex, columnIndex);
            } catch (err) {
                return err;
            }
        }
    }

    return false;
};

var exist11 = function (board, word) {
    const rows = board.length;
    const cols = board[0].length;

    if (word.length > rows * cols) return false;
    const frequency = {};

    for (const row of board) {
        for (const char of row) {
            frequency[char] = (frequency[char] || 0) + 1;
        }
    }

    for (const char of word) {
        if (!frequency[char]) {
            return false;
        }
        frequency[char]--;
    }

    // Start from the less frequent end
    if (frequency[word[0]] > frequency[word[word.length - 1]]) {
        word = word.split('').reverse().join('');
    }

    function existHelper(rowIndex, columnIndex, wordIndex = 0) {
        if (wordIndex === word.length) return true;

        if (
            rowIndex < 0 ||
            rowIndex >= rows ||
            columnIndex < 0 ||
            columnIndex >= cols ||
            board[rowIndex][columnIndex] !== word[wordIndex]
        ) {
            return false;
        }

        const char = board[rowIndex][columnIndex];

        // Mark visited
        board[rowIndex][columnIndex] = '#';

        const found =
            existHelper(rowIndex - 1, columnIndex, wordIndex + 1) ||
            existHelper(rowIndex + 1, columnIndex, wordIndex + 1) ||
            existHelper(rowIndex, columnIndex - 1, wordIndex + 1) ||
            existHelper(rowIndex, columnIndex + 1, wordIndex + 1);

        // Restore original value
        board[rowIndex][columnIndex] = char;

        return found;
    }

    for (let rowIndex = 0; rowIndex < rows; rowIndex++) {
        for (let columnIndex = 0; columnIndex < cols; columnIndex++) {
            if (existHelper(rowIndex, columnIndex)) {
                return true;
            }
        }
    }

    return false;
};

console.log(
    exist(
        [
            ['A', 'A', 'A', 'A', 'A', 'A'],
            ['A', 'A', 'A', 'A', 'A', 'A'],
            ['A', 'A', 'A', 'A', 'A', 'A'],
            ['A', 'A', 'A', 'A', 'A', 'A'],
            ['A', 'A', 'A', 'A', 'A', 'A'],
            ['A', 'A', 'A', 'A', 'A', 'A'],
        ],
        (word = 'AAAAAAAAAAAAAAB'),
    ),
);

console.log(
    exist(
        (board = [
            ['A', 'B', 'C', 'E'],
            ['S', 'F', 'C', 'S'],
            ['A', 'D', 'E', 'E'],
        ]),
        (word = 'ABCCED'),
    ),
);

console.log(exist((board = [['a']]), (word = 'a')) == true);

console.log(
    exist(
        [
            ['A', 'B', 'C', 'E'],
            ['S', 'F', 'C', 'S'],
            ['A', 'D', 'E', 'E'],
        ],
        (word = 'ABCB'),
    ),
);

console.log(
    exist(
        (board = [
            ['A', 'B', 'C', 'E'],
            ['S', 'F', 'C', 'S'],
            ['A', 'D', 'E', 'E'],
        ]),
        (word = 'SEE'),
    ),
);

console.log(
    exist(
        [
            ['C', 'A', 'A'],
            ['A', 'A', 'A'],
            ['B', 'C', 'D'],
        ],
        'AAB',
    ),
);
