function MinWindowSubstring(strArr) { 

  const isTheSame = (obj1K, obj2) => {

    for ( const key in  obj1K){
       if (!obj2[key] || obj2[key] < obj1K[key]) return false;
    }

    return true;
  }

  const arrN = strArr[0].split('');
  const arrK = strArr[1].split('');

  let minLen =Infinity;
  let currLen = 0;
  let res = [];

  const objK = arrK.reduce( (acc, item) => {
    acc[item] = (acc[item] || 0) + 1;
    return acc;
  }, {});
  const curr = {};

  let right = 0;
  let left = 0;

  while(right < arrN.length){

    curr[arrN[right]] = (  curr[arrN[right]] || 0) + 1;
    
    while(isTheSame(objK, curr)){

      currLen = right - left + 1;

      if(currLen < minLen){
        minLen = currLen;
        res = arrN.slice(left, right + 1);
      }
      
      curr[arrN[left]]--;

      if(curr[arrN[left]] === 0){
        delete curr[arrN[left]];
      }
      left++;
     
    }

    right++;

  }
  
  return res.join(''); 

}
   
// keep this function call here 
console.log(MinWindowSubstring(readline()));