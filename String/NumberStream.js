function NumberStream(str) { 

  let l = 0;
  let r = 0;

  while(r < str.length){
    if(str[l] !== str[r]){
      if(r-l >= str[l]){
         return true;
      }

      l = r;
    }

    if(r === str.length - 1){
      if(r-l + 1 >= str[l]){
         return true;
      }
    }

    r++;
  }
  return false; 

}
   
// keep this function call here 
console.log(NumberStream(readline()));