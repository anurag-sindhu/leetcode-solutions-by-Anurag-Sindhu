/**
 * @param {number[]} candidates
 * @param {number} target
 * @return {number[][]}
 */
function filterCandidates(candidates, target) {
    const freq = new Map();

    return candidates.filter((num) => {
        const count = freq.get(num) || 0;

        if (count >= target) return false;

        freq.set(num, count + 1);
        return true;
    });
}

function getSuffixSums(candidates) {
    const suffixSum = new Array(candidates.length + 1).fill(0);

    for (let i = candidates.length - 1; i >= 0; i--) {
        suffixSum[i] = candidates[i] + suffixSum[i + 1];
    }
    return suffixSum.slice(0, candidates.length);
}
var combinationSum21 = function (candidates, target) {
    candidates = filterCandidates(candidates, target);
    candidates.sort((a, b) => a - b);
    const suffixSums = getSuffixSums(candidates);
    const result = {};
    function combinationSum2Helper(candidates, index = 0, sum = 0, indexInvolve = '') {
        if (sum == 0 && (index == 3 || index == 4)) {
            console.log('');
        }
        if (index == 3 || index == 4) {
            console.log('');
        }
        for (let tempIndex = index; tempIndex < candidates.length; tempIndex++) {
            if (sum + candidates[tempIndex] === target) {
                result[`${indexInvolve}_${tempIndex}`] = true;
            }
        }
        for (let tempIndex = index; tempIndex < candidates.length; tempIndex++) {
            const requiresSum = target - sum;
            if (sum + candidates[tempIndex] < target && suffixSums[tempIndex] >= requiresSum) {
                combinationSum2Helper(
                    candidates,
                    tempIndex + 1,
                    sum + candidates[tempIndex],
                    `${indexInvolve}_${tempIndex}`,
                );
            } else {
                break;
            }
        }
    }
    combinationSum2Helper(candidates);
    const uniqueCombinations = [
        ...new Map(
            Object.keys(result).map((key) => {
                const combination = key
                    .split('_')
                    .filter(Boolean)
                    .map((index) => candidates[Number(index)]);

                return [JSON.stringify(combination), combination];
            }),
        ).values(),
    ];

    console.log(uniqueCombinations);
    return uniqueCombinations;
};

var combinationSum2 = function (candidates, target) {
    candidates.sort((a, b) => a - b);
    const res = [];

    function dfs(target, start, comb) {
        if (target < 0) {
            return;
        }

        if (target === 0) {
            res.push(comb.slice());
            return;
        }

        for (let i = start; i < candidates.length; i++) {
            if (i > start && candidates[i] === candidates[i - 1]) {
                continue;
            }

            if (candidates[i] > target) {
                break;
            }

            dfs(target - candidates[i], i + 1, comb.concat(candidates[i]));
        }
    }

    dfs(target, 0, []);
    return res;
};

console.log(
    combinationSum2(
        (candidates = [
            1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1,
            1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1,
            1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1,
            1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1,
        ]),
        (target = 30),
    ),
);
console.log(combinationSum2((candidates = [3, 1, 3, 5, 1, 1]), (target = 8)));
/**
 * [[1,1,1,5],[1,1,3,3],[3,5]]
 */
console.log(combinationSum2((candidates = [1, 2, 2, 2, 5]), (target = 5)));
console.log(
    combinationSum2(
        (candidates = [
            1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1,
            1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1,
            1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1,
            1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1,
        ]),
        (target = 30),
    ),
);
console.log(combinationSum2((candidates = [2, 5, 2, 1, 2]), (target = 5)));
console.log(
    combinationSum2(
        (candidates = [
            10, 1, 2, 10, 1, 2, 7, 6, 1, 5, 10, 1, 2, 10, 1, 2, 7, 6, 1, 5, 10, 1, 2, 10, 1, 2, 7,
            6, 1, 5, 10, 1, 2, 10, 1, 2, 7, 6, 1, 5, 10, 1, 2, 10, 1, 2, 7, 6, 1, 5, 10, 1, 2, 10,
            1, 2, 7, 6, 1, 5, 10, 1, 2, 10, 1, 2, 7, 6, 1, 5, 10, 1, 2, 10, 1, 2, 7, 6, 1, 5, 10, 1,
            2, 10, 1, 2, 7, 6, 1, 5, 10, 1, 2, 10, 1, 2, 7, 6, 1, 5, 10, 1, 2, 10, 1, 2, 7, 6, 1, 5,
            10, 1, 2, 10, 1, 2, 7, 6, 1, 5,
        ]),
        (target = 8),
    ),
);
console.log(combinationSum2((candidates = [2, 5, 2, 1, 2]), (target = 5)));
console.log(combinationSum2());
