// IsoMorphic 

function isomorphic(s,t){
    if(s.length != t.length){
        return false
    }
    else{
        const mapS = new Map();
        const mapT = new Map();
        
        for(let i = 0; i< s.length ; i++){
            let c1 = s[i];
            let c2 = t[i];
            
            if(mapS.has(c1)){
                if(mapS.get(c1) !== c2){
                    return false
                }
            }
            else{
                mapS.set(c1,c2)
            }
            
            if(mapT.has(c2)){
                if(mapT.get(c2) !== c1){
                    return false
                }
            }
            else{
                mapT.set(c2,c1)
            }
        }
    }
    return true
}


const str = "paper"
const ttr = "title"

const s1 = "egg"
const s2 = "bar"

const s3 = "add"

console.log(isomorphic(str,ttr))
console.log(isomorphic(s1,s2))
console.log(isomorphic(s1,s3))

