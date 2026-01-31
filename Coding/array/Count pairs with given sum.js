//Count pairs with given sum

arr.sort((a,b) => a-b);

let low = 0;
let high = arr.length - 1;
let pairs = 0;

while (low < high) {
    let sum = arr[low] + arr[high];

    if (sum === k) {
        pairs++;
        low++;
        high--;
    } else if (sum < k) {
        low++;
    } else {
        high--;
    }
}

console.log(pairs);



// Optimal 

const arr = [5, 1, 3, 1, 3];
const k = 6;

let pairs = 0;
const freq = new Map();

for (let num of arr) {
    let complement = k - num;

    if (freq.has(complement)) {
        pairs += freq.get(complement);
    }

    freq.set(num, (freq.get(num) || 0) + 1);
}

console.log(pairs); // 4




