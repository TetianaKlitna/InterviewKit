function PowersofTwo(num) { 

  while(num %2 === 0){
    num /= 2;
    if(num === 1) return true;
  }

  return false; 

}
   
// keep this function call here 
console.log(PowersofTwo(readline()));