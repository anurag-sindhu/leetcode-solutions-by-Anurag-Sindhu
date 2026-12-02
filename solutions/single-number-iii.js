var singleNumber = function (nums) {
    let xor = 0;

    // XOR all numbers. The result contains the XOR of the two unique numbers.
    for (let num of nums) {
        xor ^= num;
    }

    // Find the first bit that is different between the two unique numbers.
    let bit = 0;
    while (((xor >> bit) & 1) === 0) {
        bit++;
    }

    let num1 = 0;
    let num2 = 0;
    console.log(10 >> 1); //1010 -> 101
    // Divide numbers into two groups based on that bit.
    for (let num of nums) {
        if ((num >> bit) & 1) {
            num1 ^= num;
        } else {
            num2 ^= num;
        }
    }

    return [num1, num2];
};
/**
 * 110
 * 0 -> 2 2
 * 1 -> 1 1 3 5
 * 011
 * 101
 */

console.log(singleNumber([1, 2, 1, 3, 2, 5]));
console.log(singleNumber([1, 1, 1, 2]));
console.log(singleNumber([1, 1, 1, 2, 2, 2, 3, 4, 4, 4]));
console.log(singleNumber([2, 2, 2, 3]));
console.log(singleNumber([30000, 500, 100, 30000, 100, 30000, 100]));
console.log(singleNumber([0, 1, 0, 1, 0, 1, 99]));
console.log(singleNumber([1, 1, 1, 2, 2, 2, 3, 3, 3, 4, 4, 4, 5]));
