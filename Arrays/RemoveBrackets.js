function RemoveBrackets(str) { 

  const stack = [];
  for(let i = 0; i < str.length; i++){
    if(str[i] === '(') stack.push(str[i])
    else{
      if(stack.length > 0 && stack[stack.length - 1] === '(') stack.pop();
      else stack.push(str[i])
    }
  }
  return stack.length; 

}
   
// keep this function call here 
console.log(RemoveBrackets(readline()));