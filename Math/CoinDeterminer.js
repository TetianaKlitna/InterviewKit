function CoinDeterminer(num) { 
  
  const coins = [ 1, 5, 7, 9,  11];

  const dp = [];
  for(let i = 0; i <= num; i++){
    if(i === 0)   dp.push(0);
    else dp.push(Infinity);
  }
  
  for(let i = 1; i <= num; i++){
    
    for(let j = 0; j < coins.length; j++){

      const coin = coins[j];
      
      if(i >= coin){
        dp[i] = Math.min(dp[i], dp[i-coin] + 1)
      }

    }
  }

  return dp[num]

}
   
// keep this function call here 
console.log(CoinDeterminer(readline()));
