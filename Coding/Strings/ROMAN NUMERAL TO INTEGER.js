//  ROMAN NUMERAL TO INTEGER

const map = {
    I: 1,
    V: 5,
    X: 10,
    L: 50,
    C: 100,
    D: 500,
    M: 1000
  };
  const str = "MCMIV"
  
  function roman(str, map){
      let total = 0
      for (let i = 0; i< str.length; i++)
      {
          let current = map[str[i]]
          let next = map[str[i + 1]]
          
          if( next && current < next){
              total -= current
          }
          else{
              total+=current
          }
          console.log(total,current)
      }
      console.log(total)
  }
  
  roman(str,map);

