function mul(s1,s2){
    if(s1 === '0' || s2 === '0')
        return 0
    let m = s1.length
    let n = s2.length
    const result = new Array(m+n).fill(0);
    
    for(let i = m-1;i>=0; i--){
        let x = s1[i] - '0'
        for(let j = n-1; j>=0; j--){
            let y = s2[j] - '0'
            let sum = result[i + j + 1] + x*y
            result[i+j+1] = sum%10;
            result[i+j]+= Math.floor(sum/10);
        }
    }
    
    while(result[0] === 0){
        result.shift();
    }
    return result.join('')
}

const s1 = "12345678"
const s2 = "12345678"

console.log(mul(s1,s2))


// Brute Force Approach
console.log(BigInt(s1) * BigInt(s2)) 

Or 

console.log(s1*s2)



// In JavaScript, all numbers (except BigInt) are stored as 64-bit floating-point numbers (IEEE-754)
Only 53 bits are available for integer precision, so for larger numbers we dont get accurate values



