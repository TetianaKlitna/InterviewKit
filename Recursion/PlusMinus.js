function PlusMinus(num) { 

  const arr = String(num).split('').map(Number);

  const rec = (prev, ind, res) => {


    if(ind >= arr.length){
      if(prev === 0) return res;
      return 'not possible';
    }

   
    const resRight =  rec(prev - arr[ind], ind + 1, res + "-");
    if(resRight !==  'not possible') return resRight;
    
    const resLeft =  rec(prev + arr[ind], ind + 1, res + "+");

    return resLeft
  }
  
  return rec(arr[0], 1, ''); 

}
   
// keep this function call here 
console.log(PlusMinus(readline()));

// +/-
//  199

//  1 + 9 + 9
//  1 - 9 - 9
//  1 + 9 - 9
//  1 - 9 + 9
//  pow(2, 2) = 4



//  26712
//  pow(2, 4) =16

// 1 +  9  10 + 9 = 19
//            - 9 = 1
//   -  9  -8 + 9 = 11
//            - 9 = -17
           