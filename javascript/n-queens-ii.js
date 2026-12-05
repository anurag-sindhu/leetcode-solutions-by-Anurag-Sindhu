function queenAttacks(n, row, col) {
    const directions = [
        [-1, 0],
        [1, 0],
        [0, -1],
        [0, 1],
        [-1, -1],
        [-1, 1],
        [1, -1],
        [1, 1],
    ];
    const result = { [`${row}_${col}`]: true }; // queen's own square

    for (const [dr, dc] of directions) {
        let r = row + dr,
            c = col + dc;
        while (r >= 0 && r < n && c >= 0 && c < n) {
            result[`${r}_${c}`] = true;
            r += dr;
            c += dc;
        }
    }
    return result;
}

var totalNQueens = function (n) {
    let output = {};
    let count = 0;

    function fit(row, occupied, fitted) {
        if (Object.keys(fitted).length === n) {
            for (const key in fitted) {
                const [row, column] = key.split('_');
                output[`${row}_${column}`] = true;
            }
            // console.log(fitted); // uncomment to see each solution
            return 1;
        }
        let resp = 0;
        for (let column = 0; column < n; column++) {
            let key = `${row}_${column}`;
            if (occupied[key]) {
                continue;
            }
            // new object, so the parent's `occupied` stays untouched
            const newOccupied = { ...queenAttacks(n, row, column), ...occupied };
            fitted[key] = true;
            resp += fit(row + 1, newOccupied, fitted); // add, don't overwrite
            delete fitted[key]; // remove the key, not set false
        }
        return resp;
    }

    // first queen goes somewhere in row 0
    for (let columnIndex = 0; columnIndex < n; columnIndex++) {
        const occupied = queenAttacks(n, 0, columnIndex);
        const fitted = { [`0_${columnIndex}`]: true };
        const resp = fit(1, occupied, fitted);
        count += resp;
        if (resp) {
        }
    }

    return count;
};

console.log(totalNQueens((n = 6)) == 4);
console.log(totalNQueens((n = 4)));
console.log(totalNQueens((n = 1)));
