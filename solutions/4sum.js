/**
[-497,-473,-465,-462,-450,-445,-411,-398,-398,-392,-382,-376,-361,-359,-353,-347,-329,-328,-317,-307,-273,-230,-228,-227,-217,-199,-190,-175,-155,-151,-122,-102,-97,-96,-95,-87,-85,-84,-73,-71,-51,-50,-39,-24,-19,-1,-1,7,22,25,27,37,40,43,45,51,72,91,97,108,119,121,122,123,127,156,166,171,175,180,203,211,217,218,224,231,245,293,297,299,300,318,326,336,353,358,376,391,405,423,445,451,459,464,471,486,487,488,]
 */
var fourSum1 = function (nums, target) {
    const tempObj = {};
    const arrObj = [];
    const arr = [];
    nums.sort((a, b) => a - b); //[-2,-1,0,0,1,2]
    let leftIndex = null;
    let rightIndex = null;
    for (let index = nums.length - 1; index >= 0; index--) {
        if (!tempObj[nums[index]]) {
            tempObj[nums[index]] = 0;
        }
        tempObj[nums[index]] += 1;
        arrObj[index] = tempObj;
    }

    for (let index = 0; index < nums.length - 1 - 1 - 1; index++) {
        if (index != 0) {
            const currNum = nums[index];
            const prevNum = nums[index - 1];
            if (currNum == prevNum) {
                continue;
            }
        }
        for (let firstSubIndex = index + 1; firstSubIndex < nums.length - 1 - 1; firstSubIndex++) {
            if (firstSubIndex != index + 1) {
                const currNum = nums[firstSubIndex];
                const prevNum = nums[firstSubIndex - 1];
                if (currNum == prevNum) {
                    continue;
                }
            }
            leftIndex = firstSubIndex + 1;
            rightIndex = nums.length - 1;
            let tempSum = nums[index] + nums[firstSubIndex] + nums[leftIndex] + nums[rightIndex];
            while (leftIndex < rightIndex) {
                if (tempSum > target) {
                    let lastNum = nums[rightIndex--];
                    let nextNum = nums[rightIndex];
                    while (lastNum == nextNum) {
                        rightIndex--;
                        nextNum = nums[rightIndex];
                    }
                } else if (tempSum < target) {
                    let lastNum = nums[leftIndex++];
                    let nextNum = nums[leftIndex];
                    while (lastNum == nextNum) {
                        leftIndex++;
                        nextNum = nums[leftIndex];
                    }
                } else if (tempSum == target) {
                    arr.push([nums[index], nums[firstSubIndex], nums[leftIndex], nums[rightIndex]]);
                    let lastNum = nums[leftIndex++];
                    let nextNum = nums[leftIndex];
                    while (lastNum == nextNum) {
                        leftIndex++;
                        nextNum = nums[leftIndex];
                    }
                }
                tempSum = nums[index] + nums[firstSubIndex] + nums[leftIndex] + nums[rightIndex];
                console.log(tempSum);
            }
        }
    }
    return arr;
};
var fourSum = function (nums, target) {
    const tempObj = {};
    const arrObj = [];
    const arr = [];
    nums.sort((a, b) => a - b); //[-2,-1,0,0,1,2]
    let leftIndex = null;
    for (let index = nums.length - 1; index >= 0; index--) {
        if (!tempObj[nums[index]]) {
            tempObj[nums[index]] = 0;
        }
        tempObj[nums[index]] += 1;
        arrObj[index] = { ...tempObj };
    }

    for (let index = 0; index < nums.length - 1 - 1 - 1; index++) {
        if (index != 0) {
            const currNum = nums[index];
            const prevNum = nums[index - 1];
            if (currNum == prevNum) {
                continue;
            }
        }
        for (let firstSubIndex = index + 1; firstSubIndex < nums.length - 1 - 1; firstSubIndex++) {
            if (firstSubIndex != index + 1) {
                const currNum = nums[firstSubIndex];
                const prevNum = nums[firstSubIndex - 1];
                if (currNum == prevNum) {
                    continue;
                }
            }
            leftIndex = firstSubIndex + 1;

            while (leftIndex < nums.length - 1) {
                let tempSum = nums[index] + nums[firstSubIndex] + nums[leftIndex];
                let requiredSum = target - tempSum;
                if (arrObj[leftIndex + 1][requiredSum]) {
                    arr.push([nums[index], nums[firstSubIndex], nums[leftIndex], requiredSum]);
                }
                let lastNum = nums[leftIndex++];
                let nextNum = nums[leftIndex];
                while (lastNum == nextNum) {
                    leftIndex++;
                    nextNum = nums[leftIndex];
                }
            }
        }
    }
    return arr;
};
console.log(fourSum((nums = [2, 2, 2, 2, 2]), (target = 8)));
console.log(fourSum((nums = [-2, -1, 0, 0, 1, 2]), (target = 0)));
console.log(fourSum((nums = [1, 0, -1, 0, -2, 2]), (target = 0)));
console.log(
    fourSum(
        (nums = [
            -497, -473, -465, -462, -450, -445, -411, -398, -398, -392, -382, -376, -361, -359,
            -353, -347, -329, -328, -317, -307, -273, -230, -228, -227, -217, -199, -190, -175,
            -155, -151, -122, -102, -97, -96, -95, -87, -85, -84, -73, -71, -51, -50, -39, -24, -19,
            -1, -1, 7, 22, 25, 27, 37, 40, 43, 45, 51, 72, 91, 97, 108, 119, 121, 122, 123, 127,
            156, 166, 171, 175, 180, 203, 211, 217, 218, 224, 231, 245, 293, 297, 299, 300, 318,
            326, 336, 353, 358, 376, 391, 405, 423, 445, 451, 459, 464, 471, 486, 487, 488,
        ]),
        (target = 2251),
    ),
);
