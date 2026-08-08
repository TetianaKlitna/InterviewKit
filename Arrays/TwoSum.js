function TwoSum(arr) { 

  let res = '';

  const sum = arr[0];
  const freq = {};

  for(let i = 1; i < arr.length; i++){
    freq[arr[i]] = (freq[arr[i]] || 0) + 1;
  }


  for(let i = 1; i < arr.length; i++){
      const find = sum - arr[i];
      if(freq[find] && freq[arr[i]]){
        if(find !== arr[i]){
          if(res === ''){
            res += `${arr[i]},${find}`;
          }else{
            res += ` ${arr[i]},${find}`;
          }

          freq[find]--;
          freq[arr[i]]--;

          if(freq[find] === 0) delete freq[find];
          if(freq[arr[i]] === 0) delete freq[arr[i]];

        }else{
          if(freq[find] >=2){

            if(res === ''){
              res += `${arr[i]},${find}`;
            }else{
              res += ` ${arr[i]},${find}`;
            }

            freq[find] = freq[find] - 2;
            if(freq[find] === 0) delete freq[find];
          }
        }

        
      }

  }
  return res.length === 0? -1: res; 

}
   
// keep this function call here 
console.log(TwoSum(readline()));