// min steps to make arrayproduct and sum non zero

const arr=[ -1,-1,0,0];
let steps = 0;
let sum = 0;

for(let i = 0; i< arr.length ; i++){
    if(arr[i] == 0){
        steps++
        arr[i]++
    }
    sum += arr[i]
}

if(sum == 0){
    steps++
    arr[0] = arr[0] < 0 ? 1: arr[0]++
}

console.log(steps,arr)

