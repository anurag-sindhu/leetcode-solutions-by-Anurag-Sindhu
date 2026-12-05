function getRowColFromLabel(board, num) {
    const n = board.length;
    const idx = num - 1;

    // Calculate row from top
    const rowFromBottom = Math.floor(idx / n);
    const rowIndex = n - 1 - rowFromBottom;

    // Alternating column logic based on row from the bottom
    const columnIndex = rowFromBottom % 2 === 0 ? idx % n : n - 1 - (idx % n);

    return { rowIndex, columnIndex };
}

var snakesAndLadders1 = function (board) {
    const query = [[1, 0]];
    const rowCount = board.length;
    const labelAdd = {};
    let minSteps = Infinity;
    while (query.length) {
        const [label, steps] = query.shift();
        if (labelAdd[label] == undefined) {
            labelAdd[label] = {};
        }
        if (label > rowCount * rowCount) {
            continue;
        }
        if (label == rowCount * rowCount) {
            minSteps = Math.min(minSteps, steps);
        }
        const till = Math.min(label + 6, rowCount * rowCount);
        for (let index = label + 1; index <= till; index++) {
            let nextLabel = index;
            const rowCol = getRowColFromLabel(board, nextLabel);
            const { rowIndex, columnIndex } = rowCol;
            if (board[rowIndex] && board[rowIndex][columnIndex] !== -1) {
                const rowCol = getRowColFromLabel(board, board[rowIndex][columnIndex]);
                nextLabel = board[rowIndex][columnIndex];
            }
            if (labelAdd[label][nextLabel] <= steps + 1) {
                continue;
            }
            labelAdd[label][nextLabel] = steps + 1;
            query.push([nextLabel, steps + 1]);
        }
    }
    return minSteps === Infinity ? -1 : minSteps;
};

var snakesAndLadders = function (board) {
    const query = [[1, 0]];
    const labelAdd = {};
    let minSteps = Infinity;
    while (query.length) {
        const [label, steps] = query.shift();
        if (label == board.length * board.length) {
            minSteps = Math.min(minSteps, steps);
        }
        if (labelAdd[label] == undefined) {
            labelAdd[label] = {};
        }

        const tillStep = Math.min(label + 6, board.length * board.length);
        for (let index = label + 1; index <= tillStep; index++) {
            let nextLabel = index;
            const { rowIndex, columnIndex } = getRowColFromLabel(board, nextLabel);

            if (board[rowIndex][columnIndex] != -1) {
                nextLabel = board[rowIndex][columnIndex];
            }
            if (labelAdd[label][nextLabel] <= steps + 1) {
                continue;
            }
            labelAdd[label][nextLabel] = steps + 1;
            query.push([nextLabel, steps + 1]);
        }
    }
    return minSteps === Infinity ? -1 : minSteps;
};

console.log(
    12 ==
        snakesAndLadders(
            (board = [
                [-1, 231, -1, 173, -1, -1, 46, 39, 30, -1, -1, -1, -1, -1, -1, 172, -1],
                [287, -1, -1, -1, -1, -1, -1, -1, -1, 66, -1, 205, -1, 28, -1, -1, -1],
                [141, -1, -1, -1, 43, -1, -1, 200, -1, -1, -1, 147, -1, 224, -1, -1, -1],
                [215, 89, 231, 80, 12, 214, 25, -1, -1, -1, -1, -1, 281, -1, 133, 237, -1],
                [-1, -1, -1, -1, 55, -1, 177, 172, -1, -1, -1, -1, -1, 284, 229, -1, -1],
                [-1, 45, 112, -1, -1, 33, -1, -1, -1, -1, -1, -1, -1, -1, -1, 178, 266],
                [-1, 128, -1, -1, 191, 219, -1, 140, -1, -1, -1, -1, -1, -1, 141, -1, -1],
                [-1, 105, -1, -1, -1, -1, -1, 173, -1, -1, -1, -1, -1, -1, -1, 181, -1],
                [-1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1],
                [-1, -1, -1, 78, 219, -1, 56, -1, 117, -1, -1, 88, -1, 44, 103, -1, 243],
                [-1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1],
                [-1, -1, -1, -1, 233, -1, 218, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1],
                [201, 136, -1, -1, -1, -1, -1, -1, -1, -1, -1, 184, 68, -1, -1, 107, -1],
                [-1, -1, -1, -1, -1, 185, -1, -1, -1, -1, 52, -1, -1, -1, -1, -1, -1],
                [-1, -1, -1, -1, 52, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1],
                [-1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1],
                [-1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1],
            ]),
        ),
);

console.log(
    8 ==
        snakesAndLadders(
            (board = [
                [-1, -1, 128, -1, -1, -1, 136, -1, -1, -1, 109, -1],
                [-1, -1, -1, -1, -1, 103, -1, -1, 56, 10, -1, -1],
                [-1, -1, -1, -1, -1, -1, 116, -1, -1, -1, -1, -1],
                [-1, -1, -1, -1, -1, -1, -1, -1, 50, -1, 67, 107],
                [-1, 40, -1, -1, -1, 20, -1, 59, -1, 67, -1, -1],
                [-1, -1, -1, -1, -1, -1, 112, 133, 111, -1, -1, -1],
                [-1, -1, 112, -1, 74, -1, -1, -1, -1, -1, -1, -1],
                [23, -1, 115, -1, 129, 126, -1, -1, -1, -1, -1, -1],
                [106, 143, 81, -1, -1, -1, -1, -1, -1, -1, -1, -1],
                [-1, -1, -1, -1, -1, -1, -1, -1, 26, 102, 1, 29],
                [26, -1, -1, -1, -1, -1, -1, -1, 27, -1, -1, -1],
                [-1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1],
            ]),
        ),
);

console.log(
    4 ==
        snakesAndLadders(
            (board = [
                [-1, -1, -1, -1, -1, -1],
                [-1, -1, -1, -1, -1, -1],
                [-1, -1, -1, -1, -1, -1],
                [-1, 35, -1, -1, 13, -1],
                [-1, -1, -1, -1, -1, -1],
                [-1, 15, -1, -1, -1, -1],
            ]),
        ),
);
console.log(
    -1 ===
        snakesAndLadders(
            (board = [
                [1, 1, -1],
                [1, 1, 1],
                [-1, 1, 1],
            ]),
        ),
);

console.log(
    2 ===
        snakesAndLadders(
            (board = [
                [-1, 4, -1],
                [6, 2, 6],
                [-1, 3, -1],
            ]),
        ),
);
console.log(
    snakesAndLadders(
        (board = [
            [-1, -1],
            [-1, -1],
        ]),
    ),
);

console.log(
    snakesAndLadders(
        (board = [
            [-1, -1],
            [-1, 1],
        ]),
    ),
);

console.log(
    snakesAndLadders(
        (board = [
            [-1, -1],
            [-1, 3],
        ]),
    ),
);

console.log(
    getRowColFromLabel(
        (board = [
            [-1, -1, -1, -1, -1, -1],
            [-1, -1, -1, -1, -1, -1],
            [-1, -1, -1, -1, -1, -1],
            [-1, 35, -1, -1, 13, -1],
            [-1, -1, -1, -1, -1, -1],
            [-1, 15, -1, -1, -1, -1],
        ]),
        7,
    ),
);

console.log(
    getRowColFromLabel(
        (board = [
            [-1, -1, -1, -1, -1],
            [-1, -1, -1, -1, -1],
            [-1, -1, -1, -1, -1],
            [-1, 35, -1, -1, 13],
            [-1, -1, -1, -1, -1],
        ]),
        5,
    ),
);
