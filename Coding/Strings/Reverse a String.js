// Reverse a String

const str = "sreekar teja";

// for words
console.log(str.split(" ").reverse().join(" "))

// for letters 
console.log(str.split("").reverse().join(""))


//bruteForce
for(let i = str.length-1;i>=0; i--)
{
    console.log(str[i])
}

//Variant 
//reverse letters in a word by not changing its position

const str = "sreekar teja";

const res = str
  .split(' ')
  .map(word => word.split('').reverse().join(''))
  .join(' ');

console.log(res);

// Brute Force 

let words = str.split(' ');
let res = ''
for (let word of words){
    res+= word.split('').reverse().join('')+' '
}
console.log(res.trim())





