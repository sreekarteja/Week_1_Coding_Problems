//Min steps to make the array zero

//Brute Force
const arr = [2,3,1]
const arr1 = [...arr]
let maxi = 0;
let steps = 0;
for(let i = 0; i< arr.length ; i++){
  while(arr[i]!=0){
  if(arr[i] != 0 && arr[i] > 0){
    arr[i]--
    console.log(arr)
    steps ++;
  }
}
}


// if wanted to find the steps  expected Solution
for(let i = 0; i< arr1.length; i++){
    if(arr1[i] > maxi){
        maxi = arr1[i];
    }
}
console.log(maxi)


