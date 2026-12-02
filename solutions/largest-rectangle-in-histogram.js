var largestRectangleArea = function (height) {
    if (height == null || height.length == 0) {
        return 0;
    }
    let lessFromLeft = []; // idx of the first bar the left that is lower than current
    let lessFromRight = []; // idx of the first bar the right that is lower than current
    lessFromRight[height.length - 1] = height.length;
    lessFromLeft[0] = -1;

    for (let i = 1; i < height.length; i++) {
        let p = i - 1;

        while (p >= 0 && height[p] >= height[i]) {
            p = lessFromLeft[p];
        }
        lessFromLeft[i] = p;
    }

    for (let i = height.length - 2; i >= 0; i--) {
        let p = i + 1;

        while (p < height.length && height[p] >= height[i]) {
            p = lessFromRight[p];
        }
        lessFromRight[i] = p;
    }

    let maxArea = 0;
    for (let i = 0; i < height.length; i++) {
        maxArea = Math.max(maxArea, height[i] * (lessFromRight[i] - lessFromLeft[i] - 1));
    }

    return maxArea;
};
console.log(largestRectangleArea((heights = [2, 1, 5, 6, 2, 3])));
console.log(largestRectangleArea((heights = [2, 4])));
