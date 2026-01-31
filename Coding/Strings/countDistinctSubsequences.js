function countDistinctSubsequences(str) {
    const mod = 10 ** 9 + 7;
    const n = str.length;

    const dp = new Array(n + 1).fill(0);
    dp[0] = 1;  // empty subsequence

    const last = Array(26).fill(-1);

    for (let i = 1; i <= n; i++) {
        dp[i] = (2 * dp[i - 1]) % mod;

        let idx = str[i - 1].charCodeAt(0) - 97;
        if (last[idx] !== -1) {
            dp[i] = (dp[i] - dp[last[idx] - 1] + mod) % mod;
        }

        last[idx] = i;
    }

    return dp[n];
}

console.log(countDistinctSubsequences("gfg"));  // 7
console.log(countDistinctSubsequences("ggg"));  // 4


