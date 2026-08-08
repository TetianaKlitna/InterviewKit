function QuestionsMarks(str) { 
  
  let findPair = false;

  for(let i = 0; i < str.length; i++){

      for(let j = i + 1; j < str.length; j++){
          if(Number(str[i]) + Number(str[j]) === 10){
            let cnt = 0;
            for(let k = i + 1; k < j; k++){
              if(str[k] === '?') cnt++;
            }
            if(cnt < 3) return false;
            else findPair = true;
          }
      }

     }
 
  return findPair; 

}
   
// keep this function call here 
console.log(QuestionsMarks(readline()));