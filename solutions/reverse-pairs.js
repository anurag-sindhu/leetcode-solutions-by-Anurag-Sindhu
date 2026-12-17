const binarySearchMinIndexGreaterThanSearch = (arr, search) => {
    let left = 0,
        right = arr.length - 1,
        ans = null;
    while (left <= right) {
        let mid = Math.floor((left + right) / 2);
        if (arr[mid] >= search) {
            ans = mid;
            right = mid - 1;
        } else {
            left = mid + 1;
        }
    }
    return ans;
};

function merge(left = [], right = []) {
    let leftIndex = 0;
    let rightIndex = 0;
    const resp = [];
    while (leftIndex < left.length || rightIndex < right.length) {
        if (leftIndex < left.length && rightIndex < right.length) {
            if (left[leftIndex] > right[rightIndex]) {
                resp.push(right[rightIndex]);
                rightIndex++;
            } else {
                resp.push(left[leftIndex]);
                leftIndex++;
            }
        } else if (leftIndex < left.length) {
            resp.push(left[leftIndex]);
            leftIndex++;
        } else {
            resp.push(right[rightIndex]);
            rightIndex++;
        }
    }
    return resp;
}

var reversePairs = function (nums) {
    let output = 0;
    let arr = merge([nums[0]], []);
    for (let index = 1; index < nums.length; index++) {
        const element = nums[index];
        console.log('');
        const resp = binarySearchMinIndexGreaterThanSearch(arr, element * 2 + 1);
        if (resp !== null) {
            output += arr.length - resp;
        }
        arr = merge(arr, [element]);
    }

    return output;
};

console.log(reversePairs([1, 3, 2, 3, 1]));
console.log(reversePairs([2, 4, 3, 5, 1]));
