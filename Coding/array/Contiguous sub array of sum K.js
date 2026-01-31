//Contiguous sub array of sum K Prefix Model

const arr = [5, 1, 3, 1, 3, 2];
const k = 8;

const freq = new Map();
let prefix = 0;

for(let i = 0; i< arr.length; i++){
    prefix+= arr[i];
    console.log(freq)
    if(freq.has(prefix - k)){
        console.log(freq)
        let start = freq.get(prefix - k) + 1;
        let end = i
        console.log(arr.slice(start,end+1))
        break;
    }
    else if(!freq.has(prefix)){
        freq.set(prefix,i)
    }
    else{
        console.log([], "no sum found for sub array")
    }
}


