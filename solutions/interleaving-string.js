/**
 * https://gemini.google.com/app/1390cfe662069158
 * Imagine building the target string s3 character by character.
 * At any moment, if you have picked $i$ characters from s1 and $j$ characters from s2,
 *  you have placed a total of $i + j$ characters.
 */

function isInterleave(s1, s2, s3) {
    const m = s1.length;
    const n = s2.length;
    const l = s3.length;

    if (m + n !== l) {
        return false;
    }

    // Initialize a 2D array filled with false
    const dp = Array.from({ length: m + 1 }, () => Array(n + 1).fill(false));
    dp[0][0] = true;

    // Fill the 0th column
    for (let i = 1; i <= m; i++) {
        dp[i][0] = dp[i - 1][0] && s1[i - 1] === s3[i - 1];
    }

    // Fill the 0th row
    for (let j = 1; j <= n; j++) {
        dp[0][j] = dp[0][j - 1] && s2[j - 1] === s3[j - 1];
    }

    // Fill the rest of the DP table
    for (let i = 1; i <= m; i++) {
        for (let j = 1; j <= n; j++) {
            const temp1 = dp[i - 1][j] && s1[i - 1] === s3[i + j - 1];
            const temp2 = dp[i][j - 1] && s2[j - 1] === s3[i + j - 1];
            dp[i][j] = temp1 || temp2;
        }
    }

    return dp[m][n];
}

function isInterleave1(s1, s2, s3) {
    const m = s1.length;
    const n = s2.length;
    const l = s3.length;

    if (m + n !== l) {
        return false;
    }

    const memo = new Map();

    function isPossible(s1Index = 0, s2Index = 0, s3Index = 0) {
        if (s3Index === l) {
            return true;
        }

        const key = `${s1Index}-${s2Index}`;

        if (memo.has(key)) {
            return memo.get(key);
        }

        const a = s1[s1Index];
        const b = s2[s2Index];
        const c = s3[s3Index];

        let result = false;

        if (a === c && s1Index < m) {
            result = isPossible(s1Index + 1, s2Index, s3Index + 1);
        }

        if (!result && b === c && s2Index < n) {
            result = isPossible(s1Index, s2Index + 1, s3Index + 1);
        }

        memo.set(key, result);

        return result;
    }

    return isPossible();
}

console.log(isInterleave((s1 = 'aabcc'), (s2 = 'dbbca'), (s3 = 'aadbbcbcac')) === true);
console.log(isInterleave((s1 = 'aabcc'), (s2 = 'dbbca'), (s3 = 'aadbbbaccc')) === false);
console.log(isInterleave((s1 = 'a'), (s2 = 'b'), (s3 = 'ab')) === true);
console.log(isInterleave('anurag', 'sindhu', 'anuragsindhu') === true);
console.log(isInterleave('a', '', 'c') === false);
console.log(isInterleave((s1 = ''), (s2 = ''), (s3 = '')) === true);
console.log(
    isInterleave(
        'abababababababababababababababababababababababababababababababababababababababababababababababababbb',
        'babababababababababababababababababababababababababababababababababababababababababababababababaaaba',
        'abababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababbb',
    ) === false,
);
console.log(isInterleave((s1 = 'a'), (s2 = 'b'), (s3 = 'a')) === false);
