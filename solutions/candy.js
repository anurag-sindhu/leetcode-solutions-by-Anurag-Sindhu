var candy = function (ratings) {
    let count = 0;
    let index = 0;
    let currentElement = null;
    let nextElement = null;
    let lastWeight = 0;
    let pivotIndex = null;
    let pivotIndexWeight = 0;
    let trendSize = 0;
    while (index < ratings.length && nextElement !== undefined) {
        currentElement = ratings[index];
        nextElement = ratings[index + 1];
        while (
            index < ratings.length &&
            nextElement > currentElement &&
            nextElement !== undefined
        ) {
            lastWeight += 1;
            pivotIndex = index;
            pivotIndexWeight += 1;
            count += pivotIndexWeight;
            index += 1;
            currentElement = ratings[index];
            nextElement = ratings[index + 1];
        }
        while (
            index < ratings.length &&
            nextElement === currentElement &&
            nextElement !== undefined
        ) {
            lastWeight = 1;
            index += 1;
            currentElement = ratings[index];
            nextElement = ratings[index + 1];
            count += 1;
        }
        while (
            index < ratings.length &&
            nextElement < currentElement &&
            nextElement !== undefined
        ) {
            lastWeight = 1;
            index += 1;
            currentElement = ratings[index];
            nextElement = ratings[index + 1];
            count += 1;
            trendSize += 1;
        }
        if (pivotIndexWeight) {
            count += Math.max(pivotIndexWeight, trendSize + 1) - pivotIndexWeight;
            pivotIndex = null;
            pivotIndexWeight = 0;
        }
        while (trendSize) {
            count += trendSize;
            trendSize--;
        }
        console.log('');
    }
    return count;
};
1+2+3+4+5
console.log(candy((ratings = [1, 2, 3, 4, 9, 8, 7, 6, 5, 4, 3, 2, 1])) === 55);
console.log(candy((ratings = [1, 2, 3, 4, 4, 4, 9, 8, 7, 6, 5, 4, 3, 2, 1])) === 18);
console.log(candy((ratings = [1, 6, 10, 8, 7, 3, 2])) === 18);
console.log(candy((ratings = [1, 2, 87, 87, 87, 2, 1])) === 13);
console.log(candy((ratings = [1, 3, 2, 2, 1])) === 7);
console.log(candy((ratings = [1, 2, 2])));
console.log(candy((ratings = [1, 2, 3, 4])));
console.log(candy((ratings = [5, 4, 3, 2])));
console.log(candy((ratings = [1, 0, 2])));
