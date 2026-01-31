// Find Pangram ( a string must contain all the alphabets) 

let s = "The quick brown fox jumps over the lazy dog";
let s2 = "Hello Sreekar"

function findPangram(str){
    if(str.length < 26){
        return false
    }
    else{
        const seen = new Array(26).fill(false);
        for (let chars of str.toLowerCase()){
            let code = chars.charCodeAt(0) - 97;
            console.log(chars, chars.charCodeAt(0)-97)
            
            if(code >= 0 && code <= 26){
                seen[code] = true
            }
        }
        return seen.every(v => v === true)
    }
}

console.log(findPangram(s));
console.log(findPangram(s2));

