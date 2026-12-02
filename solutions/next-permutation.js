function nextPermutation(arr) {
    let i = arr.length - 2;

    // Find the first element from right which is smaller
    // than the element immediately to its right
    while (i >= 0 && arr[i] >= arr[i + 1]) {
        i--;
    }

    // If no such element exists, reverse the array
    if (i < 0) {
        return arr.reverse();
    }

    // Find the smallest element on the right greater than arr[i]
    let j = arr.length - 1;

    while (arr[j] <= arr[i]) {
        j--;
    }

    // Swap
    [arr[i], arr[j]] = [arr[j], arr[i]];

    // Sort the right part (reversing is sufficient)
    let left = i + 1;
    let right = arr.length - 1;

    while (left < right) {
        [arr[left], arr[right]] = [arr[right], arr[left]];
        left++;
        right--;
    }

    return arr;
}

console.log(nextPermutation([2, 3, 1])); //[3,1,2]
console.log(nextPermutation([1, 2, 3]));
console.log(nextPermutation([1, 3, 2])); //[2,1,3]
console.log(nextPermutation([3, 2, 1]));
console.log(nextPermutation([5, 1, 1]));
