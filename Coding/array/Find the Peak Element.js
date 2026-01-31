// Find the Peak Element
const arr = [2,3,1,5,6,4]

let low = 0;
let high = arr.length - 1;

while(low < high){
    let mid = Math.floor((low + high) /2);
    if(arr[mid] < arr[mid + 1]){
        low = mid + 1
    }
    else{
        high = mid
    }
}
// low, high returns the index
console.log(arr[low])


// Brute force 
for(let i = 1; i < arr.length - 1 ; i++){
    if(arr[i] > arr[i + 1] && arr[i] > arr[i-1])
    {
        console.log(arr[i]);
        break;
    }
}

