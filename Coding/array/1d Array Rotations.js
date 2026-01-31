// 1d Array Rotations

const arr = [1,2,3,4,5];
const k = 2;
const n =  arr.length;
let r = k%n;

//clockWise   4,5,3,2,1
console.log(arr.slice(n-r).concat(arr.slice(0,n-r)))

//anticlockWise 3,4,5,1,2

console.log(arr.slice(r).concat(arr.slice(0,r)))

