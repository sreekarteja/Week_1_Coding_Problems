// works only for similar prefix character strings else need to use trie data structure

const arr = ["flower", "flight","flow","flaw"];

arr.sort();

let first = arr[0];
let last = arr[arr.length - 1];
let i = 0;

while(i<first.length && i<last.length){
    if(first[i] != last[i]){
        break;
    }
    i++
}
console.log(first.substring(0,i), arr)

