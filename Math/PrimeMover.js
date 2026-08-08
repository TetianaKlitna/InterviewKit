function PrimeMover(num) { 


  const isPrime = (n) => {
     if(n < 2) return false;
     for(let div = 2; div <= Math.sqrt(n); div++){
      if (n % div === 0) return false;
     }
     return true;
  }
  
  let currCnt = 0;
  let currNum = 0;
  while(currCnt !== num){  
    currNum++;
    if(isPrime(currNum)){
      currCnt++;
    } 
  }
  return currNum; 

}
   
// keep this function call here 
console.log(PrimeMover(readline()));