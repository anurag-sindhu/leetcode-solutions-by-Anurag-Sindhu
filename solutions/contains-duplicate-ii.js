var containsNearbyDuplicate1 = function (nums, k) {
    for (let index = 0; index < nums.length; index++) {
        for (let index2 = index + 1; index2 <= index + k; index2++) {
            if (nums[index2] === nums[index] && Math.abs(index - index2) <= k) {
                return true;
            }
        }
    }
    return false;
};

function isElementAvailable(arr, low, high) {
    let left = 0;
    let right = arr.length - 1;

    while (left <= right) {
        let mid = Math.floor((left + right) / 2);

        if (arr[mid] >= low && arr[mid] <= high) {
            return true;
        }

        if (arr[mid] < low) {
            left = mid + 1;
        } else {
            right = mid - 1;
        }
    }

    return false;
}

var containsNearbyDuplicate = function (nums, k) {
    const map = new Map();
    for (let index = 0; index < nums.length; index++) {
        const element = nums[index];
        const exist = map.get(element);
        if (!exist) {
            map.set(element, [index]);
        } else {
            map.set(element, [...exist, index]);
        }
    }
    let leftIndex = 0;
    let rightIndex = 0;
    for (; leftIndex < nums.length; leftIndex++) {
        const leftElement = nums[leftIndex];
        rightIndex = leftIndex + k;
        let resp = isElementAvailable(map.get(leftElement), leftIndex + 1, rightIndex);
        if (resp) {
            return true;
        }
    }
    return false;
};

console.log(containsNearbyDuplicate([1, 2, 3, 1, 2, 3], 2) === false);
console.log(containsNearbyDuplicate([1, 2, 3, 1], 3));
console.log(containsNearbyDuplicate([1, 0, 1, 1], 1));
