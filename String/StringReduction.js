function StringReduction(str) { 

  while(str.match(/ab|ba|ac|bc|cb|ca/)){
    str = str.replace(/ab|ba/, "c");
    str = str.replace(/ac|ca/, "b");
    str = str.replace(/bc|cb/, "a");
  }
  return str.length; 

}
   
// keep this function call here 
console.log(StringReduction(readline()));