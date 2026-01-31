// sum & prod of min and max in Array

const arr=[ 5,1,3,11,3];
const k = 6;
let min = Infinity
let max = -Infinity

for(let i =0; i< arr.length ; i++){
    if(arr[i] < min){
        min = arr[i]
    }
    if(arr [i] > max){
        max = arr[i]
    }
}

console.log(min* max, min + max )

